import { writeFile } from 'node:fs/promises'

const response = await fetch('https://github-contributions.vercel.app/api/v1/karteeksai1?y=last')
if (!response.ok) throw new Error(`Contribution API returned ${response.status}`)

const data = await response.json()
const count = data.total ?? data.totalContributions ?? data.years?.reduce((sum, year) => sum + Number(year.total || 0), 0)
if (!Number.isFinite(count)) throw new Error('Contribution count was not present in the API response')

await writeFile('public/github-activity.json', `${JSON.stringify({ count, updatedAt: new Date().toISOString() }, null, 2)}\n`)
console.log(`Saved ${count} GitHub contributions`)
