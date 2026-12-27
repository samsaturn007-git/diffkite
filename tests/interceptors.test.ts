import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze } from '../src/impact.ts'
import type { Change } from '../src/model.ts'
import { rank, sensitivePaths } from '../src/risk.ts'

// Reduced from jasper-ui #1477. All three interceptors move from class providers
// to the same functional chain. The signing arguments in the first stay intact.
const main = 'src/main.ts'
const paths = ['auth', 'csrf', 'rate-limit'].map(name => 'src/http/' + name + '.interceptor.ts')
const oldMain = `
  import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
  import { AuthInterceptor } from './http/auth.interceptor'
  import { CsrfInterceptor } from './http/csrf.interceptor'
  import { RateLimitInterceptor } from './http/rate-limit.interceptor'
  bootstrapApplication(App, {providers: [
    provideHttpClient(withInterceptorsFromDi()),
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: CsrfInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: RateLimitInterceptor, multi: true}
  ]})`
const newMain = `
  import { provideHttpClient, withInterceptors as chain, withXhr } from '@angular/common/http'
  import { authInterceptor as attach } from './http/auth.interceptor'
  import { csrfInterceptor } from './http/csrf.interceptor'
  import { rateLimitInterceptor } from './http/rate-limit.interceptor'
  bootstrapApplication(App, {providers: [
    provideHttpClient(withXhr(), chain([attach, csrfInterceptor, rateLimitInterceptor]))
  ]})`
const signer = 'token() { return signJwt(payload, key) }'
const before = [
  `class AuthInterceptor { ${signer} intercept(r, next) { return next.handle(r) } }`,
  'class CsrfInterceptor { intercept(r, next) { return next.handle(r.clone({withCredentials: isDevMode()})) } }',
  'class RateLimitInterceptor { intercept(r, next) { return next.handle(r).pipe(retry(3)) } }',
]
const after = [
  `export const authInterceptor: HttpInterceptorFn = (r, next) => inject(Tokens).intercept(r, next)
   class Tokens { ${signer} intercept(r, next) { return next(r) } }`,
  'export const csrfInterceptor: HttpInterceptorFn = (r, next) => next(r.clone({withCredentials: environment.dev}))',
  'export const rateLimitInterceptor: HttpInterceptorFn = (r, next) => next(r).pipe(retry(3))',
]

async function compare(entry = newMain, oldEntry = oldMain, name = 'auth', source = after[0]!, importer = main) {
  const rename = (text: string) => text.replaceAll('auth.interceptor', name + '.interceptor')
  const targets = paths.map(rename)
  const sources = new Map([[importer, rename(entry)]])
  const base = new Map([[importer, rename(oldEntry)]])
  for (const [i, path] of targets.entries()) {
    base.set(path, before[i]!)
    sources.set(path, i === 0 ? source : after[i]!)
    sources.set(path.replace('.ts', '.spec.ts'), "import './" + path.slice('src/http/'.length, -3) + "'")
  }
  const changes: Change[] = [...targets, importer].map(filename =>
    ({ filename, status: 'modified', additions: 12, deletions: 13 }))
  const impact = await analyze(changes, sources, base)
  for (const file of changes) file.edit = impact.edits?.get(file.filename)
  const files = rank(changes, [], impact.edges)
  return { files: [...targets, importer].map(p => files.find(f => f.filename === p)!), impact }
}

test('jasper-ui #1477 ranks all three registered interceptors equally, independent of names', async () => {
  for (const name of ['auth', 'request']) {
    const { files, impact } = await compare(newMain, oldMain, name)
    assert.deepEqual(files.map(f => f.score), [73, 73, 73, 65])
    for (const file of files.slice(0, 3)) {
      assert.equal(file.tier, 'Read closely')
      assert.match(file.reasons.join(), /interceptor registration/i)
      assert.match(file.reasons.join(), /1 value import,1 test reference \(0 points\)/)
      assert.equal(impact.edges.filter(e => e.target === file.filename).length, 2)
    }
    assert.match(files[3]!.reasons.join(), /interceptor registration/i)
  }
})

test('unchanged registrations, test-only chains and incidental imports do not elevate unrelated edits', async () => {
  const stable = await compare(newMain + '; start()', newMain)
  assert.deepEqual(stable.files.map(f => f.score), [48, 48, 48, 40])
  const testsOnly = await compare(newMain, oldMain, 'auth', after[0], 'src/app.spec.ts')
  assert.deepEqual(testsOnly.files.slice(0, 3).map(f => f.score), [40, 40, 40])
  const partial = newMain.replace('attach, csrfInterceptor, rateLimitInterceptor', 'csrfInterceptor')
  const one = await compare(partial, newMain.replace('attach, csrfInterceptor, rateLimitInterceptor', ''))
  assert.deepEqual(one.files.map(f => f.score), [48, 73, 48, 65])
  const fake = await compare(newMain.replace('@angular/common/http', 'unrelated'), 'start()')
  assert.deepEqual(fake.files.map(f => f.score), [48, 48, 48, 40])
})

test('registration removal, order, direct checks, formatting and configured globs retain their priority', async () => {
  const removed = await compare('start()', oldMain)
  assert.deepEqual(removed.files.map(f => f.score), [65, 65, 65, 65])
  const swap = await compare(newMain.replace('attach, csrfInterceptor', 'csrfInterceptor, attach'), newMain)
  assert.deepEqual(swap.files.map(f => f.score), [73, 73, 48, 65])
  const direct = await compare(newMain, oldMain, 'auth', after[0]!.replace('payload, key', 'payload, newKey'))
  assert.equal(direct.files[0]!.score, 88)
  assert.equal(direct.files[0]!.edit, 'auth-enforcement')
  const format = await compare(newMain, oldMain, 'auth', '  ' + before[0])
  assert.equal(format.files[0]!.score, 5)
  const rules = sensitivePaths('{"sensitivePaths":["src/http/**"]}')
  assert.equal(rank([format.files[0]!], rules, format.impact.edges)[0]!.score, 90)
  assert.equal(rank([format.files[1]!], rules, format.impact.edges)[0]!.score, 95)
})

test('application config and aliases resolve to the same chain, while component providers stay local', async () => {
  const config = newMain.replace('bootstrapApplication(App,', 'export const config: ApplicationConfig =')
    .trimEnd().slice(0, -1)
  const alias = "import { bootstrapApplication as start } from '@angular/platform-browser';\n" +
    newMain.replace('bootstrapApplication', 'start').replaceAll('attach', 'addHeaders')
  const stable = await compare(config + '; loaded()', alias)
  assert.deepEqual(stable.files.map(f => f.score), [48, 48, 48, 40])
  const added = await compare(config, 'start()')
  assert.deepEqual(added.files.map(f => f.score), [73, 73, 73, 65])
  const local = await compare(newMain.replace('bootstrapApplication(App,', 'Component('), 'start()')
  assert.deepEqual(local.files.map(f => f.score), [48, 48, 48, 40])
})

test('a missing comparison keeps the conservative fallback during a registration change', async () => {
  const invalid = await compare(newMain, oldMain, 'auth', 'if (')
  assert.equal(invalid.files[0]!.edit, 'unknown')
  assert.equal(invalid.files[0]!.score, 88)
  assert.match(invalid.files[0]!.reasons.join(), /without syntax comparison/)
})
