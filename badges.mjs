import {readFileSync,writeFileSync} from 'node:fs'
const repo=process.argv[2]
if(!/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo))throw Error('Usage: node badges.mjs OWNER/REPO')
const readme=new URL('README.md',import.meta.url)
writeFileSync(readme,readFileSync(readme,'utf8').replace(/(badge\/best-fishing-game-20261213-1200\/)[:\w{}.-]+\/[:\w{}.-]+\/(rank|reward)\.svg/g,
 (_,base,type)=>base+repo+'/'+type+'.svg'))
