const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const { pathToFileURL } = require('node:url')

const root = path.resolve(__dirname, '..')
// Use the asset contents so returning visitors pick up new layouts and scripts.
function versionedAsset(name) {
  const digest = createHash('sha256').update(fs.readFileSync(path.join(root, 'assets', name))).digest('hex')
  return 'assets/' + name + '?v=' + digest.slice(0, 12)
}
const stylesheet = versionedAsset('wiki.css')
const controls = versionedAsset('wiki.js')
let searchIndex
const site = 'https://alexxx1407.github.io/aura-origins-wiki/'
const repository = 'https://github.com/Alexxx1407/aura-origins-wiki'
const topics = [
  [
    "Getting-started",
    "Getting started",
    "Install on either loader, find the school and cast your first skill."
  ],
  [
    "Abilities",
    "Ability directory",
    "Compare 36 families, specializations, alternate moves and skill slots."
  ],
  [
    "Combat-and-copying",
    "Combat and copying",
    "Catch an incoming shot, place a barrier or combine copied powers."
  ],
  [
    "Destruction",
    "Destruction and debris",
    "Read the impact, dodge falling blocks and learn how crews rebuild."
  ],
  [
    "Progression",
    "Progression and rewards",
    "Compare variants, mastery bonuses, prestige and roll probabilities."
  ],
  [
    "Wellston",
    "Life at Wellston",
    "Explore your storyline, school life, casino tables and housing."
  ],
  [
    "Factions",
    "Factions and investigations",
    "Compare five careers, join EMBER and follow a witness report."
  ],
  [
    "Parties-and-raids",
    "Parties, raids and bosses",
    "Find a boss, plan a party run and look up all 36 fragment rewards."
  ],
  [
    "Arsenal",
    "Arsenal",
    "Equip a gun and a melee weapon, buy ammunition and repair your loadout."
  ],
  [
    "Game-Master",
    "Game Master",
    "Host 11 match types with custom teams, arenas and powers."
  ],
  [
    "Field-guide",
    "Gameplay gallery",
    "Watch four moves and compare three impacts on the same surface."
  ],
  [
    "Audio-and-settings",
    "Sound and accessibility",
    "Choose a theme, tune impact effects and adjust injury detail."
  ],
  [
    "Versions",
    "Update guide",
    "Catch up on the changes from 3.0.0 through 3.4.1."
  ],
  [
    "Release-1.1",
    "Archive · 1.1",
    "Historical release notes for the original 1.1 update."
  ]
]
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const plain = value => value.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g, ' ').trim()
const slug = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-')
const page = id => id === 'README' ? 'index.html' : id + '.html'
const a = (target,label) => '<a href="' + target + '">' + escape(label) + '</a>'
const arrow = '<span class="arrow" aria-hidden="true">→</span>'
const logo = '<span class="brand-mark" aria-hidden="true">A</span><span>AURA <b>ORIGINS</b></span>'
const top = `<header class="mast"><div class="mast-inner"><a class="brand" href="index.html" aria-label="Aura Origins wiki home">${logo}</a><span class="brand-kind">Player wiki</span><div class="search"><label class="sr" for="wiki-search">Search the wiki</label><span class="lens" aria-hidden="true"></span><input id="wiki-search" type="search" placeholder="Search the wiki" autocomplete="off"><kbd aria-hidden="true">/</kbd><div id="search-results" hidden></div></div><button id="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false">Guides <span aria-hidden="true">☰</span></button></div></header>`
const figures = {}
function nav(current) {
  const item = (id,name) => `<a href="${page(id)}"${current===id?' aria-current="page"':''}>${escape(name)}</a>`
  return `<nav id="main-nav" aria-label="Wiki guides"><p>Player guide</p>${item('README','Wiki home')}${topics.filter(t=>!t[0].startsWith('Release-')).map(([id,title])=>item(id,title)).join('')}</nav>`
}
function frame(id,title,summary,inside) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} · Aura Origins Wiki</title><meta name="description" content="${escape(summary)}"><meta name="theme-color" content="#151a2e"><link rel="canonical" href="${site}${id==='README'?'':page(id)}"><meta property="og:title" content="${escape(title)} · Aura Origins"><meta property="og:description" content="${escape(summary)}"><meta property="og:image" content="${site}images/295/campus.jpg"><link rel="icon" href="assets/icon.png"><link rel="stylesheet" href="${stylesheet}"><script src="${searchIndex}" defer></script><script src="${controls}" defer></script></head><body class="${id==='README'?'home':'guide'}"><a class="skip" href="#content">Skip to content</a>${top}${inside}<footer><div><span>Aura Origins <i> / </i> 3.4.1</span><span>A Minecraft fan project inspired by <em>unOrdinary</em> by uru-chan.</span>${a(repository,'Wiki on GitHub')} ${a('Release-1.1.html','Archive')}</div></footer></body></html>`
}
function home() {
  const section = id => topics.find(r=>r[0]===id)
  const feature = (id,shot,label,alt) => {
    const [,title,desc]=section(id)
    return '<a class="card" href="'+page(id)+'"><img loading="lazy" src="'+shot+'" alt="'+escape(alt)+'"><div><span class="tag">'+label+'</span><h3>'+escape(title)+arrow+'</h3><p>'+escape(desc)+'</p></div></a>'
  }
  const main=[
    feature('Abilities','media/295/moon-sickle.jpg','01 · Powers','A turquoise crescent leaving a player’s hand'),
    feature('Wellston','images/295/campus.jpg','02 · School','Wellston High and the practice court'),
    feature('Parties-and-raids','images/295/zirian.jpg','03 · Encounters','Zirian waiting outside the school'),
    feature('Combat-and-copying','images/295/copy.jpg','04 · Technique','Combined manifestations in black and gold'),
    feature('Factions','images/295/daily.jpg','05 · Reputation','A student checks the news outside school'),
    feature('Arsenal','images/295/aegis.jpg','06 · Equipment','Sovereign Aegis in the weapon viewer'),
  ].join('')
  const refs=['Game-Master','Progression','Audio-and-settings','Field-guide','Destruction','Versions'].map(id=>{
    const [,title,desc]=section(id)
    return '<a class="reference" href="'+page(id)+'"><div><h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></div>'+arrow+'</a>'
  }).join('')
  return frame('README','Player wiki','Explore Wellston in Aura Origins 3.4.1. Find moves, raid fragments, faction ranks and weapons for Minecraft 1.21.1.',
    nav('README')+'<main id="content" class="home-content"><section class="hero"><div class="hero-text"><div class="eyebrow">Player wiki <span> / </span> 3.4.1</div><h1><img src="images/295/crest.png" alt="Aura Origins"></h1><p>Start at level 0.1. Learn your first move, challenge a Royal or take your friends into a raid.</p><div class="hero-actions"><a class="start" href="Getting-started.html">Start playing '+arrow+'</a><a class="community-link" href="https://www.curseforge.com/minecraft/mc-mods/aura-origins/files/all">Get the mod</a></div><small>Minecraft Java 1.21.1 <span>·</span> Fabric and NeoForge</small></div><figure><img src="images/295/corridor.jpg" alt="Two students face off in the hallway, from the Aura Origins title screen"></figure></section>'+
    '<section class="shelf feature295"><div><span class="tag">What’s new · 3.4.1</span><h2>After the impact</h2><p>Rubble now stays where it lands for about five seconds. Blood pools spread more smoothly, and repair crews can find a way around bystanders.</p><a href="Versions.html">Read recent changes '+arrow+'</a><br><a href="Destruction.html">Explore destruction &amp; debris '+arrow+'</a></div><a href="Destruction.html"><img src="images/340/lightning.png" alt="Lightning strikes a stone platform in Aura Origins"></a></section>'+
    '<div class="shortcuts"><strong>Quick answers</strong><a href="Factions.html#how-to-join-ember">Join EMBER</a><a href="Wellston.html#become-king-queen-jack-or-ace">Become King</a><a href="Parties-and-raids.html#all-36-raids">Find a fragment</a><a href="Arsenal.html#where-weapons-drop">Weapon odds</a><a href="Audio-and-settings.html#reduce-or-disable-graphic-effects">Reduce gore</a></div>'+
    '<section class="shelf"><h2>Explore the game</h2><div class="cards">'+main+'</div></section>'+
    '<section class="shelf ref"><h2>Player handbook</h2><div class="references">'+refs+'</div></section><p class="endnote">Extreme injury detail requires confirmation. <a href="Audio-and-settings.html">Review your settings</a> before fighting.</p></main>')
}
function clip(id,alt) {
  const src='media/295/'+id
  return '<figure class="shot footage"><a href="'+src+'.gif" aria-label="Play '+escape(alt)+'"><img loading="lazy" src="'+src+'.jpg" alt="'+escape(alt)+'"><span>▶ Play clip</span></a><figcaption>'+escape(alt)+'</figcaption></figure>'
}
async function build() {
  const articles = []
  const {marked} = await import(pathToFileURL(require.resolve('marked')).href)
  const index = [{title:'Wiki home',section:'',text:'Aura Origins 3.4.1 player wiki',url:'index.html'}]
  for (const [id,title,description] of topics) {
    const md = fs.readFileSync(path.join(root,id+'.md'),'utf8')
    let html = marked.parse(md).replace(/<h1[^>]*>[\s\S]*?<\/h1>/,'').replace(/<p><a href="README\.md">Wiki home<\/a> · <a[^>]+>[^<]+<\/a><\/p>/,'')
    html = html.replace(/href="([\w.-]+)\.md(#[^"]*)?"/g,(_,name,anchor)=>'href="'+page(name)+(anchor||'')+'"')
    if(id==='Release-1.1')html='<p><strong>Historical guide.</strong> These are the original 1.1 notes. For current installation instructions see <a href="Getting-started.html">Getting started</a>.</p>'+html
    const sections = []
    const ids = new Set()
    html = html.replace(/<h([23])>(.*?)<\/h\1>/g,(_,depth,content)=>{
      const name = plain(content)
      const stem = slug(name)
      let key=stem
      for(let i=2;ids.has(key);i++) key=stem+'-'+i
      ids.add(key)
      sections.push({name,key,depth:Number(depth)})
      return `<h${depth} id="${key}">${content}</h${depth}>`
    })
    if(!id.startsWith('Release-'))index.push({title,section:'',text:description,url:page(id)})
    const chunks=html.split(/<h[23] id="[^"]+">.*?<\/h[23]>/)
    for (const [i,section] of sections.entries()) {
      if(id.startsWith('Release-'))continue
      const text=plain(chunks[i+1]||'')
      index.push({title,section:section.name,text,url:page(id)+'#'+section.key})
    }
    if(id==='Abilities') {
      let currentHeading=''
      html=html.replace(/<h2 id="([^"]+)">[\s\S]*?<\/h2>|<tr>\s*<td><strong>([^<]+)<\/strong><\/td>\s*<td>([\s\S]*?)<\/td>\s*<\/tr>/g,(tag,key,name,summary)=>{
        if(key) {currentHeading=key;return tag}
        const stem=slug(name)
        const anchor=ids.has(stem)?currentHeading+'-'+stem:stem
        ids.add(anchor)
        index.push({title:plain(name),section:currentHeading==='original-techniques'?'Original Techniques':'Ability directory',text:plain(summary),url:page(id)+'#'+anchor})
        return tag.replace('<tr>',`<tr id="${anchor}">`)
      })
    }
    if(['Parties-and-raids','Arsenal'].includes(id)){
      let currentSection=''
      html=html.replace(/<h[23] id="([^"]+)">[\s\S]*?<\/h[23]>|<tr>([\s\S]*?)<\/tr>/g,(row,section,content)=>{
        if(section){currentSection=section;return row}
        const cells=[...content.matchAll(/<td(?: [^>]*)?>([\s\S]*?)<\/td>/g)].map(r=>r[1])
        const raid=id==='Parties-and-raids'
        if(raid && (cells.length!==4 || currentSection==='compare-rewards-before-entering'))return row
        // Factory rows list the base model followed by a set of fixed builds.
        if(!raid && currentSection==='factory-builds' && cells.length===2){
          const model=plain(cells[0])
          const anchor='builds-'+slug(model)
          if(ids.has(anchor))return row
          ids.add(anchor)
          const builds=plain(cells[1]).split(', ')
          const prefix=model==='HK MP5A5'?'MP5A5':model
          for(const name of builds)index.push({title:prefix+' '+name,section:'Factory builds',text:model+' · '+builds.join(', '),url:page(id)+'#'+anchor})
          return row.replace('<tr>', '<tr id="'+anchor+'">')
        }
        if(!raid && cells.length<3)return row
        const title=raid?plain(cells[0]):plain(cells.join(' ').match(/<strong>([^<]+)<\/strong>/)?.[1]||'')
        if(!title||raid&&/^\d+$/.test(title))return row
        const anchor=(raid?'raid-':'weapon-')+slug(title)
        if(ids.has(anchor))return row
        ids.add(anchor)
        index.push({title,section:raid?'Raid \u00b7 '+plain(cells[1]):'Arsenal',text:plain(cells.join(' \u00b7 ')),url:page(id)+'#'+anchor})
        return row.replace('<tr>', '<tr id="'+anchor+'">')
      })
    }
    html=html.replace(/<p><img src="media\/295\/([\w-]+)\.jpg" alt="([^"]*)"\s*\/?><\/p>/g,(_,name,alt)=>clip(name,plain(alt)))
    html=html.replace(/<table>/g,'<div class="table-wrap" tabindex="0" role="region" aria-label="Scrollable reference table"><table>').replace(/<\/table>/g,'</table></div>')
    html=html.replace(/<p>(<img src="images\/([^"]+)" alt="([^"]*)"\s*\/?>)<\/p>/g,(_,img,file,alt)=>`<figure class="shot"><a href="images/${file}" aria-label="Open full image: ${alt}">${img.replace('<img ','<img loading="lazy" ')}</a><figcaption>${escape(figures[file]||plain(alt))}</figcaption></figure>`)
    if(id==='Audio-and-settings') html=html.replace('<p><a href="media/', '<audio controls preload="none" aria-label="Six ability pairs recorded in multiplayer" src="media/ability-comparisons.ogg"></audio><p><a href="media/')
    const onPage=sections.filter(s=>s.depth===2).map(s=>a('#'+s.key,s.name)).join('')
    const article=`<div class="layout">${nav(id)}<main class="article" id="content"><div class="crumb">${a('index.html','Wiki home')} <span>/</span> Player handbook</div><h1>${escape(title)}</h1><div class="prose">${html}</div></main><aside class="toc" aria-label="On this page"><p>On this page</p>${onPage}</aside></div>`
    articles.push([id,title,description,article])
  }
  fs.writeFileSync(path.join(root,'assets/search-index.js'),'window.wikiSearch = '+JSON.stringify(index).replace(/</g,'\\u003c')+';\n')
  searchIndex = versionedAsset('search-index.js')
  for (const args of articles) fs.writeFileSync(path.join(root, page(args[0])), frame(...args))
  fs.writeFileSync(path.join(root,'index.html'),home())
  fs.writeFileSync(path.join(root,'.nojekyll'),'')
  console.log(`Built ${topics.length+1} pages and ${index.length} search entries.`)
}
build().catch(error=>{console.error(error);process.exitCode=1})
