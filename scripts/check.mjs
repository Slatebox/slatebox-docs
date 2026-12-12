import {readFile, readdir, stat} from 'node:fs/promises'
import {join, dirname, resolve} from 'node:path'
import {existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {installPackages} from './mcp-package.mjs'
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
// Claims the docs make must match what is shipped (posture audit 2026-12-11).
const sources=['Using-Slatebox','Examples','Developers','Installation']
const markdownFiles=[...(await Promise.all(sources.map(walk))).flat().filter(f=>f.endsWith('.md')),'readme.md']
const features=JSON.parse(await readFile('scripts/features.json','utf8'))
// (a) The phone app is in no store yet. While "phone-app-stores" is off, every phone page says it is coming and to use the
// phone's browser; once it is on, the phones page links both stores and each link answers 200 (a real listing).
const STORE_NOTE="The phone app is coming to the App Store and Google Play; until then, open your address in the phone's browser."
if(typeof features['phone-app-stores']!=='boolean') errors.push('scripts/features.json does not switch phone-app-stores')
const storeLink=/https:\/\/(?:apps\.apple\.com|play\.google\.com)\/[^"'\s<)]+/g
const phonePages=['installation/phones-for-your-own-server','installation/install-with-docker','installation/own-cloudflare-tunnel','installation/phones-on-a-private-network']
for(const page of phonePages){
  const doc=await readFile(join(root,page,'index.html'),'utf8').catch(()=>'')
  if(!doc){errors.push(page+' was not built');continue}
  const plain=doc.replaceAll('&#39;',"'").replaceAll('&rsquo;',"'").replaceAll('’',"'")
  if(features['phone-app-stores']===false){
    if(!plain.includes(STORE_NOTE)) errors.push(page+' does not say the phone app is coming to the stores (phone-app-stores is off)')
    // On a page about phones, the note comes before the first line that names the app (posture audit 2026-12-13).
    const body=(plain.split(/<\/h1>/)[1]??'').replace(/<section class="agent-tools"[\s\S]*?<\/section>/,'')
    const firstApp=body.replace(STORE_NOTE,'').search(/phone app|app for iPhone/i)
    if(/<h1[^>]*>[^<]*Phones/.test(plain)&&firstApp>=0&&!(body.indexOf(STORE_NOTE)>=0&&body.indexOf(STORE_NOTE)<=firstApp)) errors.push(page+' names the phone app before saying it is coming to the stores')
    if(storeLink.test(doc)) errors.push(page+' links a store listing while phone-app-stores is off')
    storeLink.lastIndex=0
  } else if(plain.includes(STORE_NOTE)) errors.push(page+' still says the phone app is coming, but phone-app-stores is on')
}
if(features['phone-app-stores']===true){
  const doc=await readFile(join(root,phonePages[0],'index.html'),'utf8')
  const links=[...new Set(doc.match(storeLink)??[])].map(l=>l.replaceAll('&amp;','&'))
  for(const host of ['apps.apple.com','play.google.com']) if(!links.some(l=>new URL(l).host===host)) errors.push(phonePages[0]+' does not link '+host+' while phone-app-stores is on')
  for(const link of links){
    const status=await fetch(link,{redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (docs link check)'}}).then(r=>r.status,e=>'error '+e.message)
    if(status!==200) errors.push(link+' answers '+status+': the store listing is not live, so phone-app-stores must stay off')
  }
}
// (b) The tools table says "trash" and "cannot be undone" exactly where the app's tool descriptions do (APP_DIR: an app
// checkout holding community/main, read from that ref so it is never a stale copy; skipped when there is none).
const git=(dir,...args)=>{try{return execFileSync('git',['-C',dir,...args],{stdio:'pipe',maxBuffer:64<<20}).toString()}catch{return null}}
const appDir=[process.env.APP_DIR,'../app','../app.slatebox.com'].filter(Boolean).map(d=>resolve(d)).find(d=>existsSync(join(d,'web/app/server/actions/generated/exec-tool.json')))
const appTools=appDir&&git(appDir,'show','refs/remotes/community/main:web/app/server/actions/generated/exec-tool.json')
if(!appTools){
  if(process.env.REQUIRE_APP==='1') errors.push('REQUIRE_APP=1 and no app checkout with community/main found: set APP_DIR')
  else console.log('SKIPPED: no app checkout with community/main beside the docs (set APP_DIR): the tools table\'s trash and undo wording was not compared with the app')
} else {
  const described=new Map(JSON.parse(appTools).typed.map(t=>[t.name,t.description.split('\n')[0]]))
  const permanent=/cannot be undone|no undo/i, forGood=/cannot be undone|no undo|for good/i
  const mcpPage=await readFile('Developers/SlateboxAPI/mcp.md','utf8')
  for(const [,name,text] of mcpPage.matchAll(/^\| `([a-z_]+)` \| (?:Reads|Writes) \| [^|]+ \| (.+) \|$/gm)){
    const app=described.get(name)
    if(!app) continue
    if(permanent.test(text)&&!permanent.test(app)) errors.push('mcp.md: '+name+' says it cannot be undone, but the app says: '+app)
    if(permanent.test(app)&&!forGood.test(text)) errors.push('mcp.md: '+name+' does not warn it is for good, but the app says: '+app)
    const days=app.match(/trash for (\d+) days/i)?.[1]
    if(days&&!new RegExp('trash for '+days+' days','i').test(text)) errors.push('mcp.md: '+name+' does not say the slate stays in the trash for '+days+' days, as the app says: '+app)
  }
  // The same rule for the HTTP API's request tables, against the app's OpenAPI descriptions (the same actions).
  const openapi=JSON.parse(git(appDir,'show','refs/remotes/community/main:web/app/server/actions/generated/openapi.json')??'{"paths":{}}')
  let compared=0
  for(const file of (await walk('Developers/SlateboxAPI')).filter(f=>f.endsWith('.md'))){
    for(const [,method,path,text] of (await readFile(file,'utf8')).matchAll(/^\| `(GET|POST|PUT|PATCH|DELETE) (\/api\/v1\/[^`\s]+)` \| (.+) \|$/gm)){
      const op=(openapi.paths?.[path]??openapi.paths?.[path.replace(/^\/api\/v1/,'')])?.[method.toLowerCase()]
      if(!op) continue
      compared++
      const app=[op.summary,op.description].filter(Boolean).join(' ')
      if(permanent.test(text)&&!permanent.test(app)) errors.push(file+': '+method+' '+path+' says it cannot be undone, but the app says: '+app.slice(0,200))
      const days=app.match(/trash[^.]*?(\d+) days/i)?.[1]
      if(days&&!new RegExp('trash for '+days+' days','i').test(text)) errors.push(file+': '+method+' '+path+' does not say the slate stays in the trash for '+days+' days, as the app says: '+app.slice(0,200))
    }
  }
  if(compared<10) errors.push('only '+compared+' HTTP API rows matched the app\'s OpenAPI paths: the comparison is not running')
}
// (c) No "is coming" (or "coming soon") on a line that names a command the published slatebox package already has.
{
  const {project,cleanup}=await installPackages('slatebox-docs-cli-')
  try{
    const manifest=JSON.parse(await readFile(join(project,'node_modules/slatebox/package.json'),'utf8'))
    const cli=await readFile(join(project,'node_modules/slatebox/src/cli.mjs'),'utf8')
    const commands=[...cli.matchAll(/\{ name: '([a-z][a-z-]*)', usage:/g)].map(m=>m[1])
    if(commands.length<10) errors.push('could not read the command list of slatebox@'+manifest.version+' (found '+commands.length+')')
    const named=new RegExp('\\bslatebox (?:'+commands.join('|')+')\\b')
    for(const file of markdownFiles){
      (await readFile(file,'utf8')).split('\n').forEach((line,i)=>{
        if(/\bis coming\b|\bcoming soon\b/i.test(line)&&named.test(line)) errors.push(file+':'+(i+1)+' says "is coming" next to a command slatebox@'+manifest.version+' already has: '+line.match(named)[0])
      })
    }
  } finally {await cleanup()}
}
// (e) A switch held for a release must not stay held once that release is out (posture audit 2026-12-13: "auto-updates"
// stayed off for weeks after slatebox 0.3.0 reached npm, hiding a shipped feature). Each held switch names the
// condition readme.md gives for turning it on; when the condition is met and the switch is still off, the docs
// under-claim and this fails. Switches turned on by an owner check (such as "miro-import") have no entry.
{
  const atLeast=(version,floor)=>{const a=version.split('.').map(Number),b=floor.split('.').map(Number);return a[0]-b[0]||a[1]-b[1]||a[2]-b[2]}
  const npmLatest=async name=>{
    const res=await fetch((process.env.NPM_REGISTRY||'https://registry.npmjs.org').replace(/\/$/,'')+'/'+name+'/latest',{headers:{accept:'application/json'}})
    if(!res.ok) throw Error('npm answered '+res.status+' for '+name)
    return (await res.json()).version
  }
  const held=[
    ['auto-updates','slatebox 0.3.0 or newer is on npm (it has slatebox updates and --no-auto-updates)',async()=>atLeast(await npmLatest('slatebox'),'0.3.0')>=0],
  ]
  for(const [name,condition,met] of held){
    if(typeof features[name]!=='boolean'){errors.push('scripts/features.json does not switch '+name);continue}
    if(features[name]) continue
    const now=await met().catch(e=>{errors.push('could not check whether '+name+' can be turned on: '+e.message);return false})
    if(now) errors.push('scripts/features.json holds '+name+', but its condition is met: '+condition+'. Turn it on and update readme.md')
  }
}
// (f) LTI 1.3 is real but, on Slatebox Cloud, no LMS is registered and a school cannot register one itself (claims
// audit 2026-12-13 P1-2). Any page that says an LMS opens Slatebox through LTI says, in the same paragraph, how to
// get a registration link (the same sentence as slatebox.com).
{
  const LTI_STEP="On Slatebox Cloud, ask us for a registration link (contact form, topic LTI); on your own Slatebox, an admin makes one in Admin › Integration apps."
  for(const file of markdownFiles){
    for(const paragraph of (await readFile(file,'utf8')).split(/\n\s*\n/)){
      if(/\bLTI\b/.test(paragraph)&&!paragraph.includes(LTI_STEP)) errors.push(file+' mentions LTI without the registration-link sentence: '+LTI_STEP)
    }
  }
}
// (d) "Visual intelligence" is the retired category name: no source file and no built page uses it.
const retired=/visual[ ]intelligence/i
const tracked=(()=>{try{return execFileSync('git',['grep','-l','-i','-E','visual[ ]intelligence','--',':!scripts/check.mjs',':!scripts/check-mcp-docs.mjs'],{stdio:['ignore','pipe','ignore']}).toString().trim()}catch{return ''}})()
if(tracked) errors.push('"visual intelligence" is retired; say the team canvas for people and agents: '+tracked.split('\n').join(', '))
for(const file of (await walk(root)).filter(f=>/\.(html|md|txt|json)$/.test(f))) if(retired.test(await readFile(file,'utf8'))) errors.push(file+' says "visual intelligence"')
// The header and footer of every page link slatebox.com, so crawlers and readers reach the site from any guide.
for(const file of files){
  const doc=await readFile(file,'utf8')
  const head=doc.match(/<header class="mast">[\s\S]*?<\/header>/)?.[0]??'', foot=doc.match(/<footer class="foot">[\s\S]*?<\/footer>/)?.[0]??''
  if(!head) continue // examples and redirect stubs have no docs layout
  if(!head.includes('href="https://slatebox.com/"')) errors.push(file+' header does not link https://slatebox.com/')
  if(!foot.includes('href="https://slatebox.com/"')) errors.push(file+' footer does not link https://slatebox.com/')
}
if(errors.length)throw Error([...new Set(errors)].join('\n'))
console.log(files.length+' HTML files passed internal link and anchor checks.')
