import { inspect, parsePull } from '../src/github.ts'
import { render } from '../src/render.ts'

try {
  const report = await inspect(parsePull(process.argv[2] ?? ''), process.env.GITHUB_TOKEN)
  console.log(render(report))
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Could not inspect PR')
  process.exitCode = 1
}
