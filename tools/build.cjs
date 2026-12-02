const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const root = path.resolve(__dirname, '..')
const site = 'https://alexxx1407.github.io/aura-origins-wiki/'
const repository = 'https://github.com/Alexxx1407/aura-origins-wiki'
const topics = [
  ['Release-1.1', 'Version 1.1', 'Read what changed in combat, Wellston, raids and rewards.'],
  ['Getting-started', 'Getting started', 'Install the mod, awaken your first ability and learn the default controls.'],
  ['Abilities', 'Ability directory', 'Look up all 30 ability families, their six skill slots and alternate techniques.'],
  ['Combat-and-copying', 'Combat and copying', 'Aim and release a charge, raise your guard or equip a copied ability.'],
  ['Wellston', 'Wellston', 'Learn the landmarks, follow a quest and find your way around campus.'],
  ['Parties-and-raids', 'Parties, raids and bosses', 'Form a party, enter a raid and find legendary encounters in the field.'],
  ['Progression', 'Progression and rewards', 'Train your ability and earn rewards from quests, scrolls and the Battle Pass.'],
  ['Audio-and-settings', 'Audio and accessibility', 'Hear ability comparisons and adjust sound, subtitles and visual effects.']
]
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const plain = value => value.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g, ' ').trim()
const slug = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-')
const page = id => id === 'README' ? 'index.html' : id + '.html'
const a = (target,label) => '<a href="' + target + '">' + escape(label) + '</a>'
const arrow = '<span class="arrow" aria-hidden="true">→</span>'
const logo = '<span class="brand-mark" aria-hidden="true">A</span><span>AURA <b>ORIGINS</b></span>'
const top = `<header class="mast"><div class="mast-inner"><a class="brand" href="index.html" aria-label="Aura Origins wiki home">${logo}</a><span class="brand-kind">Player wiki</span><div class="search"><label class="sr" for="wiki-search">Search the wiki</label><span class="lens" aria-hidden="true"></span><input id="wiki-search" type="search" placeholder="Search the wiki" autocomplete="off"><kbd aria-hidden="true">/</kbd><div id="search-results" hidden></div></div><button id="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false">Guides <span aria-hidden="true">☰</span></button></div></header>`
const image = (src,alt,style='') => `<img src="images/${src}.jpg" alt="${escape(alt)}"${style}>`
const figures = {
  'ability.jpg':'Overcurrent Bolt in a fight on the streets of Wellston.',
  'wellston-map.jpg':'The in-game map shows the streets, named landmarks and controls.',
  'raid.jpg':'The laboratory inside the Security Perimeter raid.',
  'audio-settings.jpg':'The six volume controls in the Audio menu.'
}
const cards = [
  ['Abilities','ability','Blue lightning branching from a caster toward a moving opponent','Ability directory','Find your family and learn what each of its six skills does.'],
  ['Wellston','wellston-map','Wellston map with streets and named landmarks','Explore Wellston','Track a quest, choose a street and recognize the city’s landmarks.'],
  ['Parties-and-raids','raid','Interior of a Security Perimeter laboratory','Parties and raids','Invite a teammate, choose a trial and know where to meet the boss.']
]
function nav(current) {
  const item = (id,name) => `<a href="${page(id)}"${current===id?' aria-current="page"':''}>${escape(name)}</a>`
  return `<nav id="main-nav" aria-label="Wiki guides"><p>Player guide</p>${item('README','Wiki home')}${topics.map(([id,title])=>item(id,title)).join('')}</nav>`
}
function frame(id,title,summary,inside) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} · Aura Origins Wiki</title><meta name="description" content="${escape(summary)}"><meta name="theme-color" content="#122e2c"><link rel="canonical" href="${site}${id==='README'?'':page(id)}"><meta property="og:title" content="${escape(title)} · Aura Origins"><meta property="og:description" content="${escape(summary)}"><meta property="og:image" content="${site}images/hero.jpg"><link rel="icon" href="assets/icon.png"><link rel="stylesheet" href="assets/wiki.css"><script src="assets/search-index.js" defer></script><script src="assets/wiki.js" defer></script></head><body class="${id==='README'?'home':'guide'}"><a class="skip" href="#content">Skip to content</a>${top}${inside}<footer><div><span>Aura Origins <i> / </i> v1.1</span><span>A Minecraft fan project inspired by <em>unOrdinary</em> by uru-chan.</span>${a(repository,'Wiki on GitHub')}</div></footer></body></html>`
}
function home() {
  const guideCards = cards.map(([id,img,alt,title,desc])=>`<a class="card" href="${page(id)}">${image(img,alt)}<div><h3>${title} ${arrow}</h3><p>${desc}</p></div></a>`).join('')
  const rest = [topics[0],topics[2],topics[5],topics[6]].map(([id,title,description])=>`<a class="reference" href="${page(id)}"><div><h3>${title}</h3><p>${escape(description)}</p></div>${arrow}</a>`).join('')
  return frame('README','Player wiki','The illustrated player guide to all 30 abilities, Wellston and raids in Aura Origins v1.1.',
    `${nav('README')}<main id="content" class="home-content"><section class="hero"><div class="hero-text"><div class="eyebrow">Player wiki <span> / </span> v1.1</div><h1>Aura Origins</h1><p>Awaken your ability, explore Wellston and face its toughest bosses with your party.</p><div class="hero-actions"><a class="start" href="Getting-started.html">Start playing ${arrow}</a><a class="community-link" href="https://discord.gg/URM2F8Bk7P">Join the Discord</a></div><small>Minecraft Java 1.21.1 <span>·</span> NeoForge</small></div><figure>${image('hero','The signed brick and glass entrance to Wellston High')}<figcaption>Wellston High</figcaption></figure></section><section class="shelf"><h2>Explore the wiki</h2><div class="cards">${guideCards}</div></section><section class="shelf ref"><h2>Player handbook</h2><div class="references">${rest}</div></section></main>`)
}
async function build() {
  const {marked} = await import(pathToFileURL(require.resolve('marked')).href)
  const index = [{title:'Wiki home',section:'',text:'Aura Origins v1.1 player wiki',url:'index.html'}]
  for (const [id,title,description] of topics) {
    const md = fs.readFileSync(path.join(root,id+'.md'),'utf8')
    let html = marked.parse(md).replace(/<h1[^>]*>[\s\S]*?<\/h1>/,'').replace(/<p><a href="README\.md">Wiki home<\/a> · <a[^>]+>[^<]+<\/a><\/p>/,'')
    html = html.replace(/href="([\w-]+)\.md(#[^"]*)?"/g,(_,name,anchor)=>'href="'+page(name)+(anchor||'')+'"')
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
    index.push({title,section:'',text:description,url:page(id)})
    const chunks=html.split(/<h[23] id="[^"]+">.*?<\/h[23]>/)
    for (const [i,section] of sections.entries()) {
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
    html=html.replace(/<table>/g,'<div class="table-wrap" tabindex="0" role="region" aria-label="Scrollable reference table"><table>').replace(/<\/table>/g,'</table></div>')
    html=html.replace(/<p>(<img src="images\/([^"]+)" alt="([^"]*)"\s*\/?>)<\/p>/g,(_,img,file,alt)=>`<figure class="shot"><a href="images/${file}" aria-label="Open full image: ${alt}">${img}</a><figcaption>${escape(figures[file]||plain(alt))}</figcaption></figure>`)
    if(id==='Audio-and-settings') html=html.replace('<p><a href="media/', '<audio controls preload="none" aria-label="Six ability pairs recorded in multiplayer" src="media/ability-comparisons.ogg"></audio><p><a href="media/')
    const onPage=sections.filter(s=>s.depth===2).map(s=>a('#'+s.key,s.name)).join('')
    const article=`<div class="layout">${nav(id)}<main class="article" id="content"><div class="crumb">${a('index.html','Wiki home')} <span>/</span> Player handbook</div><h1>${escape(title)}</h1><div class="prose">${html}</div></main><aside class="toc" aria-label="On this page"><p>On this page</p>${onPage}</aside></div>`
    fs.writeFileSync(path.join(root,page(id)),frame(id,title,description,article))
  }
  fs.writeFileSync(path.join(root,'assets/search-index.js'),'window.wikiSearch = '+JSON.stringify(index).replace(/</g,'\\u003c')+';\n')
  fs.writeFileSync(path.join(root,'index.html'),home())
  fs.writeFileSync(path.join(root,'.nojekyll'),'')
  console.log(`Built ${topics.length+1} pages and ${index.length} search entries.`)
}
build().catch(error=>{console.error(error);process.exitCode=1})
