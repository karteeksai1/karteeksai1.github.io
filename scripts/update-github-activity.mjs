import { readFile, writeFile } from 'node:fs/promises'

const response = await fetch('https://github-contributions.vercel.app/api/v1/karteeksai1?y=last')
if (!response.ok) throw new Error(`Contribution API returned ${response.status}`)

const data = await response.json()
const count = data.total ?? data.totalContributions ?? data.years?.reduce((sum, year) => sum + Number(year.total || 0), 0)
if (!Number.isFinite(count)) throw new Error('Contribution count was not present in the API response')

let previous = null
try {
  previous = JSON.parse(await readFile('public/github-activity.json', 'utf8'))
} catch {
  // The first scheduled run creates the file.
}

if (previous?.count === count) {
  console.log(`Contribution count is unchanged at ${count}`)
  process.exit(0)
}

await writeFile('public/github-activity.json', `${JSON.stringify({ count, updatedAt: new Date().toISOString() }, null, 2)}\n`)
console.log(`Saved ${count} GitHub contributions`)
