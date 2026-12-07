// Exercise 2 of chapter 2: the tree of Listing 2.2, then the bundles the headless profile stacks.
// Book: Chapter 2, section 2.10
// Run: node solutions/ch02_ex2.ts (after ch02/hello.ts)

// region: ex2
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const home = process.env.BOOK_DSH_HOME ?? '.dsh-home'
const tree = spawnSync(process.execPath, [join(import.meta.dirname, '..', 'ch02', 'home.ts')], { encoding: 'utf8' }) // ① the listing, as it is
console.log(tree.stdout.trimEnd())
const manifest = JSON.parse(readFileSync(join(home, 'profiles', 'headless', 'package.json'), 'utf8')) as { dsh: { profile: { bundles: string[] } } } // ② the profile's manifest
console.log(`bundles: ${manifest.dsh.profile.bundles.join(', ')}`)
// endregion
