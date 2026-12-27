import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze } from '../src/impact.ts'
import type { Change } from '../src/model.ts'
import { rank, sensitivePaths } from '../src/risk.ts'
import { render } from '../src/render.ts'

async function measure(filename: string, source: string, consumers: Record<string, string> = {}, before?: string) {
  const file: Change = { filename, status: before ? 'modified' : 'added', additions: 68, deletions: 0 }
  const sources = new Map(Object.entries(consumers))
  sources.set(filename, source)
  const impact = await analyze([file], sources, before ? new Map([[filename, before]]) : undefined)
  file.edit = impact.edits?.get(filename)
  const ranked = rank([file], [], impact.edges)[0]!
  const body = render({ files: [ranked], total: 1, head: 'a123456', base: 'b123456', warnings: [], lines: 68,
    url: 'https://github.com/acme/demo/pull/3', impact })
  return { ranked, impact, body }
}

const enforcement = 'export function check(input) { return crypto.timingSafeEqual(crypto.createHmac("sha256", key).digest(), input) }'
const state = 'const AuthContext = createContext(null); export const useAuth = () => useContext(AuthContext)'

// Reduced from jasper-ui #1477. The getter calls a method defined later in the class.
const debugFile = 'src/app/service/debug.service.ts'
const debugUsers = {
  'src/main.ts': `import { DebugService } from './app/service/debug.service'
    const debug = inject(DebugService)
    config.load$.pipe(switchMap(() => debug.init$))`,
  'src/app/service/debug.service.spec.ts': `import { DebugService } from './debug.service'
    const service = TestBed.inject(DebugService)
    ;(service as any).getDebugToken('', 'ROLE_ADMIN')`,
}
function debugService(inject: boolean, guard: string, key = 'key') {
  const imports = ['Injectable', inject && 'inject', guard === 'isDevMode()' && 'isDevMode'].filter(Boolean)
  return `import { ${imports.join(', ')} } from '@angular/core'
    ${guard === 'environment.dev' ? "import { environment } from '../../environments/environment'" : ''}
    @Injectable({ providedIn: 'root' })
    export class DebugService {
      ${inject ? 'private config = inject(ConfigService)' : 'constructor(private config: ConfigService) {}'}
      get init$() {
        if (location.search.includes('debug=')) return this.getDebugToken('', role)
        if (${guard} && !location.search.includes('anon=')) {
          return from(this.getDebugToken('+user/chris', 'ROLE_ADMIN').then(jwt => this.config.token = jwt))
        }
        return of(null)
      }
      private async getDebugToken(tag: string, role: string) {
        const payload = { tag, role }
        return signJwt(payload, ${key})
      }
    }`
}

test('jasper-ui #1477 separates injection, the auto-login condition and the signing call', async () => {
  const before = debugService(false, 'isDevMode()')
  for (const [after, edit, score] of [
    [debugService(true, 'isDevMode()'), 'auth-other', 48],
    [debugService(false, 'environment.dev'), 'auth-guard', 73],
    [debugService(true, 'environment.dev'), 'auth-guard', 73],
    [debugService(false, 'isDevMode()', 'newKey'), 'auth-enforcement', 88],
    [debugService(true, 'environment.dev', 'newKey'), 'auth-enforcement', 88],
  ] as const) {
    const { ranked, impact } = await measure(debugFile, after, debugUsers, before)
    assert.equal(ranked.edit, edit)
    assert.equal(ranked.score, score)
    assert.equal(ranked.tier, score === 48 ? 'Skim' : 'Read closely')
    assert.equal(rank([ranked], [], [])[0]!.score, score - 8)
    assert.deepEqual(impact.edges.map(e => e.importer), Object.keys(debugUsers))
    assert.match(ranked.reasons.join(), /1 value import,1 test reference \(0 points\)/)
  }
})

test('guards include branch changes, early exits, short circuits and local helpers', async () => {
  const helper = 'const make = () => jwt.sign(payload, key); function issue() { return make() }'
  for (const [a, b] of [
    ['if (dev) signJwt(p)', 'signJwt(p)'],
    ['if (dev) signJwt(p); else skip()', 'if (dev) skip(); else signJwt(p)'],
    ['if (dev) return null; return verifyToken(t)', 'if (!dev) return null; return verifyToken(t)'],
    ['if (dev) { throw err } authorize(user)', 'if (live) { throw err } authorize(user)'],
    ['dev && signToken(p)', 'dev || signToken(p)'],
    ['if (dev) signToken(p); signToken(q)', 'signToken(p); if (dev) signToken(q)'],
    ['dev ? issue() : null; ' + helper, 'live ? issue() : null; ' + helper],
    ['if (ok) checkPermission(x)', 'if (ok && ready) checkPermission(x)'],
  ] as const) {
    for (const [before, after] of [[a, b], [b, a]] as const) {
      const { ranked } = await measure('service.ts', 'function run(){' + after + '}', {}, 'function run(){' + before + '}')
      assert.equal(ranked.edit, 'auth-guard', after)
      assert.equal(ranked.score, 65)
    }
  }
})

test('neighboring conditions and unrelated edits leave the enforcement floor off', async () => {
  for (const source of [
    'if (debug) log(); if (ok) jwt.verify(token, key)',
    'if (ok) { log(debug); return signJwt(payload, key) }',
    'function other(){ if (debug) return } function issue(){ return signToken(p) }',
    'class A { issue(){signToken(p)} } class B { issue(){} run(){if(debug) this.issue()} }',
    'function issue() { if (debug) log(); return issue() || signToken(p) }',
    enforcement + '; if (debug) log()',
  ]) {
    const { ranked } = await measure('service.ts', source.replace('debug', 'verbose'), {}, source)
    assert.equal(ranked.edit, 'auth-other', source)
    assert.equal(ranked.score, 40)
    assert.doesNotMatch(ranked.reasons.join(), /signature enforcement/)
  }
  const a = 'if (dev) sanitizeHtml(markup)'
  assert.equal((await measure('render.ts', a.replace('dev', 'live'), {}, a)).ranked.edit, 'logic')
})

test('direct changes take priority and unchanged guards respect path and test rules', async () => {
  const chained = 'const mac = createHmac(alg, key).update(data).digest(); timingSafeEqual(mac, sig)'
  for (const [before, after] of [
    [chained, chained.replace('data', 'body')],
    [enforcement, enforcement.replace('key', 'newKey')],
    [enforcement, enforcement.replace('timingSafeEqual', 'compare')],
    ['return verifySignature(sig)', 'return !verifySignature(sig)'],
    ['if (ok) authorize(user)', 'if (ready) authorize(admin)'],
    ['if (dev) verifyToken(t)', 'if (dev) check(t)'],
  ] as const) {
    const { ranked } = await measure('service.ts', after, {}, before)
    assert.equal(ranked.edit, 'auth-enforcement')
    assert.equal(ranked.score, 80)
  }
  const before = 'if (ok) signJwt(p); log(1)'
  const guard = before.replace('ok', 'ready')
  const other = before.replace('1', '2')
  assert.equal((await measure('auth.interceptor.ts', other, {}, before)).ranked.score, 40)
  assert.equal((await measure('auth.interceptor.ts', guard, {}, before)).ranked.score, 65)
  for (const source of [guard, other]) {
    assert.equal((await measure('service.spec.ts', source, {}, before)).ranked.score, 20)
    const { ranked } = await measure('service.ts', source, {}, before)
    assert.equal(rank([ranked], sensitivePaths('{"sensitivePaths":["service.ts"]}'), [])[0]!.score, 90)
  }
})

test('two production callers suffice for enforcement, while tests stay visible and add zero', async () => {
  const testFiles = {
    'guard.spec.ts': "import {check} from './guard'; check(x)",
    '__tests__/example.ts': "import {check} from '../guard'; check(y)",
  }
  const testsOnly = await measure('guard.ts', enforcement, testFiles)
  assert.equal(testsOnly.ranked.score, 80)
  assert.equal(testsOnly.ranked.edit, 'auth-enforcement')
  assert.match(testsOnly.body, /2 test references \(0 points\)/)
  assert.match(testsOnly.body, /-\.->\|test\|/)
  const first = { ...testFiles, 'request.ts': "import {check} from './guard'; check(x); check(y)" }
  assert.equal((await measure('guard.ts', enforcement, first)).ranked.score, 90)
  const prod = { ...first, 'middleware.ts': "import {check as validate} from './guard'; validate(x)" }
  const both = await measure('guard.ts', enforcement, prod)
  assert.equal(both.ranked.score, 100)
  assert.match(both.body, /2 direct callers/)
  assert.equal(both.impact.edges.length, 4)
})

test('client state distinguishes three invoked actions from two readers and honors configured paths', async () => {
  const { ranked, impact, body } = await measure('AuthContext.tsx', state, {
    'App.tsx': "import { useAuth } from './AuthContext'; const { loading } = useAuth()",
    'Profile.tsx': "import { useAuth } from './AuthContext'; const auth = useAuth(); display(auth.user)",
    'Login.tsx': "import { useAuth as hook } from './AuthContext'; const { login: go } = hook(); go()",
    'Form.tsx': "import { useAuth } from './AuthContext'; useAuth().register()",
    'Layout.tsx': "import { useAuth } from './AuthContext'; const { user, logout } = useAuth(); logout()",
  })
  assert.equal(ranked.edit, 'auth-state')
  assert.equal(ranked.score, 80)
  assert.deepEqual(impact.edges.map(e => e.kind), ['read', 'read', 'write', 'write', 'write'])
  assert.match(body, /3 state-changing callers/)
  assert.match(body, /2 read-only consumers/)
  assert.match(body, /-->\|reads\|/)
  assert.match(body, /-->\|writes\|/)
  const rules = sensitivePaths('{"sensitivePaths":["AuthContext.tsx"]}')
  assert.equal(rank([ranked], rules, [])[0]!.score, 90)
  assert.equal(rank([ranked], rules, impact.edges)[0]!.score, 95)
})

test('enforcement takes precedence over UI signals, including when it is removed', async () => {
  const mixed = state + '; verifySessionToken(token)'
  assert.equal((await measure('provider.tsx', mixed)).ranked.score, 80)
  assert.equal((await measure('provider.tsx', state, {}, mixed)).ranked.edit, 'auth-enforcement')
  assert.equal((await measure('provider.tsx', state + '; jwt.verify(token, key)')).ranked.edit, 'auth-enforcement')
  assert.equal((await measure('provider.tsx', state + '; sanitizeHtml(text)')).ranked.edit, 'security-call')
  const plain = await measure('AuthContext.tsx', "const x = 'useState(auth)'; // useContext(AuthContext)")
  assert.equal(plain.ranked.score, 35)
  assert.equal(plain.ranked.edit, 'logic')
  const invalid = await measure('AuthContext.tsx', state + '; if (')
  assert.equal(invalid.ranked.edit, 'unknown')
  assert.equal(invalid.ranked.score, 80)
  assert.equal((await measure('auth.test.ts', mixed)).ranked.score, 30)
})

test('auth state needs its own binding and cannot relax an independent sensitive path', async () => {
  const reader = 'const { user } = useAuth(); const [loading, setLoading] = useState(false)'
  const owner = 'const [isAuthenticated, setIsAuthenticated] = useState(false)'
  assert.equal((await measure('settings.tsx', reader)).ranked.score, 35)
  assert.equal((await measure('useAuth.ts', owner)).ranked.score, 50)
  assert.equal((await measure('billing/AuthContext.tsx', state)).ranked.score, 80)
})

test('each importer contributes its strongest operation, including aliases, writes and namespace calls', async () => {
  const { ranked, impact } = await measure('store.ts', 'export const state = {}', {
    'query.ts': "import { getUser as load } from './store'; load(); load()",
    'mutate.ts': "import { setUser as apply } from './store'; apply(user)",
    'both.ts': "import * as s from './store'; s.getUser(); s.updateUser(user); s.getUser()",
    'assign.ts': "import { state } from './store'; state.user.value = 1",
    'inspect.ts': "import { state } from './store'; show(state.value)",
    'plain.ts': "import { useAuth } from './store'; const { login } = useAuth(); // login()",
    'indirect.ts': "import { useAuth } from './store'; const ctx = useAuth(); ctx.logout()",
  })
  assert.deepEqual(impact.edges.map(e => e.kind), ['read', 'write', 'write', 'write', 'read', 'read', 'write'])
  assert.equal(rank([ranked], [], impact.edges.slice(0, 1))[0]!.score, 37)
  assert.equal(rank([ranked], [], impact.edges.slice(1, 2))[0]!.score, 45)
  assert.equal(ranked.score, 65)
})

test('readers and test references cannot unlock a maximum even on large sensitive changes', async () => {
  const { ranked, impact } = await measure('auth.ts', 'export function getUser() {return user}', {
    'a.ts': "import {getUser} from './auth'; getUser()",
    'b.ts': "import {getUser} from './auth'; getUser()",
    'a.test.ts': "import {setUser} from './auth'; setUser(x)",
    'tests/d.ts': "import {setUser} from '../auth'; setUser(x)",
  })
  assert.equal(ranked.score, 39)
  assert.equal(rank([{ ...ranked, additions: 600 }], [], impact.edges)[0]!.score, 69)
  assert.equal(rank([{ ...ranked, edit: 'auth-enforcement', additions: 600 }], [], impact.edges)[0]!.score, 95)
})

test('authentication names are hints when parsed and conservative fallbacks otherwise', async () => {
  for (const filename of ['auth.ts', 'src/session/service.ts', 'OAuthCallback.ts', 'LoginPage.tsx']) {
    const before = 'export function label() { return "a" }'
    const after = before.replace('"a"', '"b"')
    const { ranked } = await measure(filename, after, {}, before)
    assert.equal(ranked.score, 40)
    assert.doesNotMatch(ranked.reasons.join(), /security or payment path/)
    assert.equal((await measure(filename, after, {}, 'if (')).ranked.score, 80)
    assert.equal(rank([{ ...ranked, edit: undefined }], [], [])[0]!.score, 80)
    assert.equal(rank([{ ...ranked, status: 'renamed', previous_filename: 'lib.ts' }], [], [])[0]!.score, 90)
    const rules = sensitivePaths('{"sensitivePaths":["**/*.ts","**/*.tsx"]}')
    assert.ok(rank([ranked], rules, [])[0]!.score >= 90)
  }
  const before = 'export const label = 1'
  const after = before.replace('1', '2')
  assert.equal((await measure('billing/auth.ts', after, {}, before)).ranked.score, 85)
  assert.equal((await measure('src/login.ts', 'export type X = string')).ranked.score, 35)
})

test('token creation, access denial and registered authentication middleware outrank filename hints', async () => {
  for (const name of ['src/auth.ts', 'src/ordinary.ts']) {
    for (const source of [
      'createSessionToken(user, team)',
      'function canRead(){ if (!account.signedIn()) return false; return true }',
      'router.use(authenticateToken)',
      'router.get("/me", limiter, authenticateToken, readProfile)',
    ]) {
      assert.equal((await measure(name, source)).ranked.score, 80)
      assert.equal((await measure(name, 'log()', {}, source)).ranked.edit, 'auth-enforcement')
    }
    const route = 'router.get("/me", authenticateToken, show)'
    assert.equal((await measure(name, route.replace('show', 'load'), {}, route)).ranked.score, 40)
    assert.equal((await measure(name, route.replace('/me', '/team'), {}, route)).ranked.score, 80)
    assert.equal((await measure(name, 'const label = signedIn() ? "me" : "home"')).ranked.score, 35)
  }
})
