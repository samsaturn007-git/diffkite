// Build the small, intentionally broken checkout from the film in a fresh temporary repository.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const root = mkdtempSync(join(tmpdir(), 'diffkite-'))
const repo = join(root, 'shop')
mkdirSync(repo)
const git = (...args) => execFileSync('git', ['-c', 'user.name=Diffkite demo', '-c', 'user.email=demo@example.org',
  '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=' + join(root, 'no-hooks'), ...args], { cwd: repo })
const write = (name, data) => writeFileSync(join(repo, name), data + '\n')
git('init', '-q', '-b', 'main')
mkdirSync(join(repo, 'src'))
mkdirSync(join(repo, 'tests'))
write('src/checkout.ts', `export function shipping(total: number, method: string) {
  if (method === 'pickup') return 0
  return total >= 50 ? 0 : 6
}`)
write('src/cart.ts', `import { shipping } from './checkout.ts'
export const cart = (total: number) => total + shipping(total, 'delivery')`)
write('src/receipt.ts', `import { shipping } from './checkout.ts'
export const receipt = (total: number, method: string) => total + shipping(total, method)`)
write('tests/shipping.test.ts', `import test from 'node:test'
import assert from 'node:assert/strict'
import { shipping } from '../src/checkout.ts'
test('Free pickup', () => assert.equal(shipping(30, 'pickup'), 0))`)
write('src/banner.ts', "export const banner = 'Free shipping from $50'")
write('README.md', 'Free shipping starts at $50. Pickup is always free.')
git('add', '.')
git('commit', '-qm', 'Offer free pickup and free shipping from $50')
write('src/checkout.ts', `export function shipping(total: number, method: string) {
  return total >= 75 ? 0 : 6
}`)
write('src/banner.ts', "export const banner = 'Free shipping from $75'")
write('README.md', 'Free shipping starts at $75. Pickup is always free.')
write('tests/delivery.test.ts', `import test from 'node:test'
import assert from 'node:assert/strict'
import { shipping } from '../src/checkout.ts'
test('Delivery threshold', () => {
  assert.equal(shipping(74, 'delivery'), 6)
  assert.equal(shipping(75, 'delivery'), 0)
})`)
writeFileSync(join(root, 'brief.json'), JSON.stringify({
  requirements: [
    { text: 'Free shipping from $75', paths: ['src/checkout.ts'], contains: ['total >= 75'], tests: ['Delivery threshold'] },
    { text: 'Keep pickup free', paths: ['src/checkout.ts'], preserve: ["method === 'pickup'"], tests: ['Free pickup'] },
  ],
  scope: ['src/**', 'tests/**', 'README.md'],
}, null, 2) + '\n')
console.log(repo)
