import {readFileSync, writeFileSync, copyFileSync, mkdirSync} from 'node:fs'
import {join} from 'node:path'

// MyST's hydrated application expects HTTP at the build root. Provide a
// separate relative-link view of the rendered articles for Finder and subfolders.
export function addLocalPreview(out) {
  const dest = join(out,'preview')
  mkdirSync(dest,{recursive:true})
  const pages = [
    ['/', 'index.html', 'Home'],
    ['/pages/about-me', 'about-me.html', 'About Me'],
    ['/pages/featured', 'featured.html', 'Featured Work'],
    ['/pages/recording-studio-photos', 'recording-studio-photos.html', 'Recording Studio Photos']
  ]
  const files = new Map(pages.map(([route,file])=>[route,file]))
  copyFileSync('pages/videos/reuben-coleman-showreel.mp4',join(dest,'showreel.mp4'))
  copyFileSync('tools/preview.css',join(dest,'preview.css'))
  for (const [route, filename, title] of pages) {
    const path=join(out,route.slice(1),'index.html')
    const html=readFileSync(path,'utf8')
    const content=html.match(/<div id="skip-to-article"><\/div>([\s\S]+?)<div class="myst-backmatter-parts"/)
    if (!content) throw Error('Missing MyST article in '+path)
    let body=content[1]
      .replace(/<a [^>]*aria-label="Link to this Section"[^>]*>¶<\/a>/g,'')
      .replace(/<svg\b[\s\S]*?<\/svg>/g,'')
      .replaceAll('<!-- -->','')
      .replace(/\b(src|href)="(\/[^"]*)"/g,(_,attr,url)=>{
        const page=files.get(url)
        if(page) return attr+'="'+page+'"'
        if(!url.startsWith('/_public/')) throw Error('Unexpected local path '+url)
        return attr+'="..'+url+'"'
      })
    if (route==='/') {
      const embed=/<div style="text-align:center"[^>]*><div [^>]*><iframe [^>]*>[\s\S]*?<\/iframe><\/div><\/div>/
      if(!embed.test(body)) throw Error('Missing showreel')
      body=body.replace(embed,'<video controls playsinline preload="metadata" aria-label="Audio engineering showreel" src="showreel.mp4"></video>')
    }
    if (filename==='featured.html') {
      body = body.replace(/<p><a ([^>]*?)href="(\.\.\/_public\/[^"]+\.(mp4|wav))"([^>]*)>([\s\S]*?)<\/a><\/p>/g,(_,a,url,ext,b,label)=>{
        const tag=ext==='mp4'?'video':'audio'
        const name=label.replace(/<[^>]+>/g,'').replace(/^(Watch the |Listen to the )/i,'')
        return '<section><h2>'+name+'</h2><'+tag+' controls playsinline preload="metadata" aria-label="'+name+'" src="'+url+'"></'+tag+'><p><a href="'+url+'">Open '+ext.toUpperCase()+' file</a></p></section>'
      })
    }
    const heading=route==='/' || filename==='about-me.html'?'Reuben A. Coleman':title
    const links=pages.map(([,file,text])=>'<a href="'+file+'"'+(file===filename?' aria-current="page"':'')+'>'+text+'</a>').join(' ')
    const page=['<!doctype html><html lang="en"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">',
      '<title>'+title+' | Reuben A. Coleman</title><link rel="icon" href="../favicon.ico">',
      '<link rel="stylesheet" href="preview.css"></head><body>',
      '<header><nav aria-label="Portfolio">'+links+'</nav></header>',
      '<main><article><h1>'+heading+'</h1>',route==='/'?'<p class="role">Audio Engineer</p>':'',body,
      '</article><footer><a href="index.html">Reuben A. Coleman</a><a href="mailto:rcolenanaudioeng@gmail.com">Email</a></footer></main></body></html>'].join('\n')
    writeFileSync(join(dest,filename),page)
    const depth=route==='/'?'':'../../'
    const boot='(function(){const route='+JSON.stringify(route)+';const path=location.pathname.replace(/index\\.html$/,"").replace(/\\/$/,"")||"/";if(location.protocol==="file:" || path!==route){const here=new URL(location.href);if(!here.pathname.endsWith("/")&&!here.pathname.endsWith("/index.html"))here.pathname+="/";const next=new URL("'+depth+'preview/'+filename+'",here);next.hash=location.hash;location.replace(next.href)}document.currentScript.remove()})()'
    writeFileSync(path,html.replace('<head>','<head><script>'+boot+'</script>'))
  }
}
