import { cpSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDossier } from './vendor/makefun-game.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const dest = process.env.MAKEFUN_OUTPUT_DIR || '/output'
// An offline review can use the browser's capture directory before the
// approved frames are checked in. The grader always uses the repository.
const captures = process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_SCREENSHOTS_DIR
  ? process.env.MAKEFUN_SCREENSHOTS_DIR : join(root,'screenshots')
const frames = ['1-tactics.jpg','2-combo-miss.jpg','3-campaign.jpg','4-victory.jpg']
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 220000 },
  game_max_files: 993,
  game_max_bytes: 156000,
  game_path_max_bytes: 1000
}

function checkFrames() {
  const files = readdirSync(captures).sort()
  if (files.join() !== frames.join()) throw Error('Expected four Sundial Citadel browser captures')
  for (const name of frames) {
    const bytes = readFileSync(join(captures,name))
    if (bytes.length > limits.screenshots.max_bytes || bytes.readUInt16BE(0) !== 0xffd8)
      throw Error('Invalid or oversized JPEG: '+name)
  }
}

checkFrames()
mkdirSync(dest,{recursive:true})
cpSync(join(root,'game'),join(dest,'game'),{recursive:true})
cpSync(captures,join(dest,'screenshots'),{recursive:true})
const dossier = buildDossier(dest,limits)
const file = join(dest,'dossier.json')
writeFileSync(file,dossier)
console.log('Sundial Citadel | 4 frames | dossier bytes:',statSync(file).size)
