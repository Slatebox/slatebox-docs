import {readFile, readdir, stat} from 'node:fs/promises'
import {join, dirname} from 'node:path'
import {marked} from 'marked'
import './check-museum.mjs'
import './check-theatre.mjs'
import './check-recording-workshop.mjs'
const root='dist'
async function walk(dir){return(await Promise.all((await readdir(dir,{withFileTypes:true})).map(entry=>entry.isDirectory()?walk(join(dir,entry.name)):join(dir,entry.name)))).flat()}
const files=(await walk(root)).filter(f=>f.endsWith('.html')), errors=[]
const guideIndex=await readFile(join(root,'llms.txt'),'utf8')
const guideLinks=new Set([...guideIndex.matchAll(/\]\((https:\/\/docs\.slatebox\.com\/[^)]+\.md)\)/g)].map(match=>match[1]))
const publishedGuides = new Set(guideLinks)
for(const file of files){
  const doc=await readFile(file,'utf8')
  const source=new URL(file.slice(root.length).replace(/index\.html$/,''),'https://docs.slatebox.com')
  const markdown=doc.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)">/)?.[1]
  if(markdown) {
    if(!guideLinks.delete(markdown)) errors.push(file+' missing or duplicate agent index entry')
    const prompt=doc.match(/<pre[^>]*data-agent-prompt[^>]*>([\s\S]*?)<\/pre>/)?.[1]
    const mirror='https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype'+new URL(markdown).pathname
    if(!guideIndex.includes(']('+mirror+')')) errors.push(file+' missing direct Markdown mirror in agent index')
    if(!prompt?.includes(markdown) || !prompt.includes(mirror) || !doc.includes('data-copy-agent')) errors.push(file+' missing copyable guide prompt')
    const raw=await readFile(join(root,new URL(markdown).pathname),'utf8')
    marked.walkTokens(marked.lexer(raw), token => {
      if (token.type !== 'link') return
      const url = new URL(token.href, markdown)
      if (url.origin === source.origin && url.pathname.endsWith('.md') && !publishedGuides.has(url.origin + url.pathname)) {
        errors.push(markdown + ' links to an unpublished Markdown path ' + url.pathname)
      }
    })
    if(!raw.startsWith('# ')) errors.push(file+' missing Markdown title')
    const rawPrompt=raw.match(/^## Agent prompt\n\n```text\n([\s\S]*?)\n```/m)?.[1]
    const escaped=rawPrompt?.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
    if(!rawPrompt || escaped!==prompt) errors.push(file+' HTML and Markdown agent prompts differ')
  }
  if(!doc.includes('<h1'))errors.push(file+' missing title')
  for(const match of doc.matchAll(/(?:href|src)="([^"]+)"/g)){
    const link=new URL(match[1].replaceAll('&amp;','&'),source)
    if(link.origin!==source.origin)continue
    let target=join(root,link.pathname)
    try{if((await stat(target)).isDirectory())target=join(target,'index.html');await stat(target)}
    catch{errors.push(file+' links to missing '+link.pathname);continue}
    if(link.hash&&target.endsWith('.html')){
      const id=decodeURIComponent(link.hash.slice(1))
      if(!(await readFile(target,'utf8')).includes('id="'+id+'"'))errors.push(file+' missing target '+link.pathname+link.hash)
    }
  }
}
if(guideLinks.size) errors.push('Agent index points to missing pages: '+[...guideLinks].join(', '))
// Agents and crawlers: llms-full.txt holds every guide the index lists, robots.txt welcomes the AI crawlers by name,
// and every page's JSON-LD parses (a page with a "## Questions" section is a FAQPage of those questions).
const full=await readFile(join(root,'llms-full.txt'),'utf8').catch(()=>'')
for (const link of publishedGuides) if(!full.includes('Source: '+link)) errors.push('llms-full.txt lacks '+link)
const robots=await readFile(join(root,'robots.txt'),'utf8')
for (const bot of ['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-User','PerplexityBot','Google-Extended','Applebot-Extended','CCBot','meta-externalagent']) if(!new RegExp('^User-agent: '+bot+'$','m').test(robots)) errors.push('robots.txt does not name '+bot)
if(/^Disallow:\s*\/\S*/m.test(robots) || !robots.includes('Sitemap: https://docs.slatebox.com/sitemap.xml')) errors.push('robots.txt disallows something or lacks the sitemap')
for(const file of files){
  for(const [,body] of (await readFile(file,'utf8')).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
    try{JSON.parse(body)}catch(error){errors.push(file+' JSON-LD does not parse: '+error.message)}
  }
}
for(const page of ['using-slatebox/use-from-your-agent','using-slatebox']) if(!(await readFile(join(root,page,'index.html'),'utf8')).includes('"@type":"FAQPage"')) errors.push(page+' has no FAQPage')
const legacy=JSON.parse(await readFile('scripts/legacy-routes.json','utf8'))
for (const [url, ids] of Object.entries(legacy)){
  const doc=await readFile(join(root,url,'index.html'),'utf8')
  for(const id of ids) if(!doc.includes('id="'+id+'"')) errors.push('Lost legacy anchor '+url+'#'+id)
}
// Search engines: each Markdown mirror names its HTML page as canonical (dist/_headers, read by Netlify), so the .md
// files stay fetchable for agents without competing with the pages; and the sitemap lists only real, indexable pages
// whose own canonical is the listed address (no redirect stubs, no noindex).
const headerRules=new Map([...(await readFile(join(root,'_headers'),'utf8').catch(()=>'')).matchAll(/^(\/\S+)\n  Link: <([^>]+)>; rel="canonical"$/gm)].map(m=>[m[1],m[2]]))
const canonicalOf=doc=>doc.match(/<link rel="canonical" href="([^"]+)">/)?.[1]
for (const guide of publishedGuides) {
  const mdPath=new URL(guide).pathname, canonical=headerRules.get(mdPath)
  if(!canonical){errors.push('_headers gives '+mdPath+' no canonical HTML page');continue}
  const page=await readFile(join(root,new URL(canonical).pathname,'index.html'),'utf8').catch(()=>'')
  if(canonicalOf(page)!==canonical || !page.includes('<link rel="alternate" type="text/markdown" href="'+guide+'">')) errors.push('_headers: '+mdPath+' points at '+canonical+', which is not its HTML page')
}
for (const mdPath of headerRules.keys()) if(!publishedGuides.has('https://docs.slatebox.com'+mdPath)) errors.push('_headers names '+mdPath+', which is not a published guide')
const sitemap=[...(await readFile(join(root,'sitemap.xml'),'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
for (const loc of sitemap) {
  const page=await readFile(join(root,new URL(loc).pathname,'index.html'),'utf8').catch(()=>null)
  if(page===null) errors.push('sitemap lists '+loc+', which was not built')
  else if(/<meta name="robots" content="[^"]*noindex/.test(page) || /http-equiv="refresh"/.test(page) || canonicalOf(page)!==loc) errors.push('sitemap lists '+loc+', which is a redirect, noindex or names another canonical')
}
// The overview pages point readers at slatebox.com's open-source page, the Miro comparison and the recipes.
for (const [page, hrefs] of [['index.html',['https://slatebox.com/open-source/']],['using-slatebox/index.html',['https://slatebox.com/open-source/','https://slatebox.com/compare/open-source-miro-alternative/','https://slatebox.com/recipes/']]]) {
  const doc=await readFile(join(root,page),'utf8')
  for (const href of hrefs) if(!doc.includes('href="'+href+'"')) errors.push(page+' does not link '+href)
}
// slatebox.com retired its /use-cases/ pages (they now 301 to unrelated recipes), so no built page, Markdown mirror
// or agent index may link there. Point at a docs example under /assets/examples/, a matching recipe or the app instead.
for (const file of (await walk(root)).filter(f=>/\.(html|md|txt|xml|json)$/.test(f))) {
  if(/slatebox\.com\/use-cases\//.test(await readFile(file,'utf8'))) errors.push(file+' links to slatebox.com/use-cases/, which no longer exists')
}
if(errors.length)throw Error([...new Set(errors)].join('\n'))
console.log(files.length+' HTML files passed internal link and anchor checks.')
