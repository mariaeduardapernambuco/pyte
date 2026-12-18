const urls=[
 'https://openlibrary.org/search.json?title=Kindred&author=Butler&limit=1&fields=title,key,cover_i',
 'https://itunes.apple.com/search?term=bacurau&country=BR&media=movie&entity=movie&limit=2',
 'https://store.steampowered.com/api/storesearch/?term=Hades&l=brazilian&cc=BR',
 'https://api.tvmaze.com/search/shows?q=Dark',
 'https://www.wikidata.org/w/api.php?action=wbsearchentities&search=bacurau&language=pt&format=json&limit=2',
 'https://www.googleapis.com/books/v1/volumes?q=intitle:Kindred&maxResults=1'
]
await Promise.all(urls.map(async url=>{
 const service=new URL(url).hostname
 try{
  const r=await fetch(url,{signal:AbortSignal.timeout(9000),headers:{'User-Agent':'Pyte/2.0 (+https://github.com/mariaeduardapernambuco/pyte)'}})
  const body=await r.json()
  console.log('Lookup',service,r.status,body.numFound??body.resultCount??body.total??body.totalItems??body.search?.length??body.length)
 }catch(e){console.log('Lookup',service,e.cause?.code||e.message.slice(0,70))}
}))
