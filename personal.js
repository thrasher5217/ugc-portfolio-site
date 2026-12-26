const select = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
function showPage() {
  const hash = location.hash
  const active = ['#work','#writing'].includes(hash) ? hash : '#about'
  all('main section').forEach(section => section.hidden = !section.matches(active))
  all('nav a').forEach(link => {
    if (link.hash === active) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  })
  if (hash === '#story' || hash === '#videos') select(hash).scrollIntoView()
  else window.scrollTo(0,0)
}
window.addEventListener('hashchange',showPage)
showPage()

const portrait = select('.portrait')
const setPortrait = value => portrait.setAttribute('aria-pressed',String(value))
portrait.onpointerenter = e => { if (e.pointerType === 'mouse') setPortrait(true) }
portrait.onpointerleave = e => { if (e.pointerType === 'mouse') setPortrait(false) }
portrait.onclick = () => setPortrait(portrait.getAttribute('aria-pressed') !== 'true')

// Keep additional photos off the network until a reader opens their chapter.
const photos = new Map(all('button[data-photo] img').map(img => [
  img.parentElement.dataset.photo, {src: img.src, alt: img.alt}
]))
const extras = {
  jet: ['jet.jpg', 'Inside a private jet cabin'],
  cash: ['cash.jpg', 'Ty holding a stack of bills like a phone'],
  coast: ['ugc-coast.png', 'Ty looking out over the coast at sunset'],
  city: ['ugc-city.png', 'Ty on a balcony overlooking the city'],
  call: ['ugc-call.png', 'Ty taking a call beside his laptop overlooking the water'],
  million: ['coach-million.png', 'A creator calls Ty the best coach they have had and recalls reaching one million views together.'],
  potential: ['coach-potential.png', 'A creator thanks Ty for seeing their potential when others doubted them.'],
  trial: ['coach-trial.png', 'A creator thanks Ty for sticking with them through their trial and says they want to make more videos.'],
  shoutout: ['coach-shoutout.png', 'Best coach shout out Ty'],

  grad: ['graduation.jpg', 'Ty in a maroon graduation cap and gown'],
  ebay: ['ebay-inventory.jpg', 'Shelves packed with boxes and bottles of eBay inventory'],
  phones: ['shop-phones.jpg', 'A long row of overlapping phones on a desk beside a laptop'],
  insurance: ['life-insurance.jpg', 'Ty and a woman smiling and giving a thumbs-up in a living room'],
  plate: ['pizza.jpg', 'The Mustang with the PZZA MNY plate'],
  cars: ['jaguar.jpg', 'A green Jaguar in the Target parking lot'],
  bmw: ['bmw.jpg', 'A white BMW coupe'],
  jeep: ['jeep.png', 'A Jeep with antlers and a red nose'],
  bike: ['kawasaki.jpg', 'A green Kawasaki motorcycle'],
  acura: ['acura.jpg', 'A Loyola Chicago decal on an Acura TL'],
  closing: ['closing.png', 'Cove Realty closing announcement for a Lake Zurich home'],
  saltines: ['saltines.jpg', 'A trunk packed with cases of saltines']
}
for (const [id,[file,alt]] of Object.entries(extras)) {
  photos.set(id, {src:'assets/story/'+file, alt})
}
// These overlapping post, account and campaign metrics are individual highlights.
const highlights = {
  reel: ['higgsfield-ig-reel-insights.png', 'Higgsfield · Instagram Reel · 6,344,719 views'],
  clankIG: ['highlights/clank-reels.png', 'Clank World · Instagram Reels · 1.9M, 644K and 380K views'],
  clankMore: ['highlights/clank-more.png', 'Clank World · More Instagram Reels from @tys_yappin'],
  tiktok: ['higgsfield-tiktok-insights.png', 'Higgsfield · TikTok video · 743.7K views'],
  clankTT: ['clank-tiktok-grid.png', 'Clank World · TikTok posts · 244.5K and 162.7K views'],
  leaderboard: ['discord-leaderboard.png', 'GOOD Marketing · 9.5M views across 40 posts in 14 days'],
  account: ['higgsfield-ig-profile.jpg', 'Higgsfield · Instagram account · 7.3M views in 30 days'],
  clank: ['clank-dashboard.jpg', 'Clank World · 1.2M views at the time of this dashboard snapshot'],
  airlearn: ['highlights/AirLearn.jpg', 'AirLearn · Video still · 6M+ views per portfolio'],
  regen: ['highlights/Cluely-Regen.jpg', 'Cluely (Regen) · Video still · 2M+ views per portfolio'],
  areum: ['highlights/cluely-areum.jpg', 'Cluely (Areum) · Video still · 1M+ campaign views per portfolio']
}
photos.set('live35', {src:'assets/IMG_0208.PNG', alt:'TikTok Shop revenue of $3,398.74 during a 4 hour 56 minute livestream with 35K viewers'})
photos.set('live49', {src:'assets/IMG_0210.PNG', alt:'TikTok Shop revenue of $3,307.55 during a 4 hour 27 minute livestream with 49K viewers'})
const chapters = [
  ['live35','live49'],
  Object.keys(highlights),
  ['prof','classroom','lectern','profStats','payout'],
  ['potential','trial','million','shoutout'],
  ['coast','call','city'],
  ['dollar','cash','sockets','job','mustang','plate'],
  ['cars','bmw','jeep','bike','acura'],
  ['insurance'],
  ['closing'],
  ['fba','room','saltines','driveway'],
  ['grad'],
  ['phones'],
  ['ebay']
]
photos.set('payout', {src:'assets/discord-10k-payout.png', alt:'Higgsfield payout announcement for Ty’s video'})
const captions = {
  prof:'Higgsfield · 8M views across platforms', classroom:'From the lecture hall', lectern:'Back at the lectern',
  profStats:'Instagram · 6,344,719 views', payout:'Higgsfield · $10,050 for one video',
  live35:'MagCubic · $3,398.74 in sales · 35K viewers',
  live49:'MagCubic · $3,307.55 in sales · 49K viewers',
  cash:'New phone who dis', coast:'Thx UGC', call:'Taking a call', city:'The view from the balcony',
  million:'GOOD Marketing · Working together',
  potential:'GOOD Marketing · Seeing potential',
  trial:'GOOD Marketing · Making it out of trial',
  shoutout:'GOOD Marketing · A shout-out',
  grad:'Loyola University Chicago · Class of 2025',
  ebay:'My eBay inventory.',
  phones:'My TikTok Shop setup.',
  insurance:'My life insurance days.',
  dollar:'An early interest in finance.', sockets:'My first inventory · February 2018',
  job:'Fresh out of training · January 2018', mustang:'A good chunk of my paycheck · July 2018',
  plate:'PZZA MNY', cars:'The Jaguar', bmw:'The BMW', jeep:'The Christmas Jeep',
  bike:'The Kawasaki', acura:'Loyola University Chicago, rear window edition.',
  closing:'Lake Zurich · Closed June 7, 2024', fba:'Packing day', room:'The dining room',
  saltines:'A trunk full of saltines', driveway:'Ready to ship'
}
for (const [id, [file, caption]] of Object.entries(highlights)) {
  photos.set(id, {src:'assets/'+file, alt:caption})
  captions[id] = caption
}
photos.set('profStats', photos.get('reel'))
const viewer = select('dialog[aria-label="Photo viewer"]')
const jetViewer = select('#jet-video')
const jetVideo = jetViewer.querySelector('video')
jetViewer.querySelector('.close').onclick = () => jetViewer.close()
jetViewer.onclick = e => { if (e.target === jetViewer) jetViewer.close() }
jetViewer.onclose = () => {
  jetVideo.pause()
  jetVideo.currentTime = 0
}
const peek = select('.peek')
let album, current
function displayPhoto(index) {
  current = (index + album.length) % album.length
  const key = album[current]
  Object.assign(viewer.querySelector('img'), photos.get(key))
  const count = album.length > 1 ? (current+1)+' / '+album.length+' · ' : ''
  select('.controls span').textContent = count + captions[key]
}
all('[data-photo]').forEach(button => {
  const key = button.dataset.photo
  const chapter = chapters.find(ids => ids.includes(key))
  button.setAttribute('aria-haspopup','dialog')
  button.onclick = () => {
    peek.hidden = true
    if (key === 'jet') {
      jetViewer.showModal()
      jetVideo.play().catch(() => { jetVideo.poster = photos.get(key).src })
      return
    }
    album = chapter
    for (const arrow of all('.controls button')) arrow.hidden = album.length === 1
    displayPhoto(album.indexOf(key))
    viewer.showModal()
  }
  if (button.querySelector('img') || !button.closest('article,.intro')) return
  button.onpointerenter = event => {
    if (event.pointerType !== 'mouse') return
    const rect = button.getBoundingClientRect()
    const keys = {prof:['classroom','prof'],live35:['live35','live49'],coast:['city','coast'],reel:['clankIG','reel'],plate:['mustang','plate'],cars:['cars','bmw'],fba:['fba','room']}[key] || [key]
    peek.replaceChildren(...keys.map(id => Object.assign(new Image(), photos.get(id))))
    peek.style.left = Math.max(8,Math.min(innerWidth-240,rect.left+rect.width/2-115))+'px'
    peek.style.top = (rect.top > 210 ? rect.top-197 : rect.bottom+20)+'px'
    peek.hidden = false
  }
  button.onpointerleave = () => peek.hidden = true
})
viewer.querySelector('.close').onclick = () => viewer.close()
select('.controls button:first-child').onclick = () => displayPhoto(current-1)
select('.controls button:last-child').onclick = () => displayPhoto(current+1)
viewer.onclick = e => { if(e.target === viewer) viewer.close() }
viewer.onkeydown = e => {
  if(e.key === 'ArrowLeft') displayPhoto(current-1)
  if(e.key === 'ArrowRight') displayPhoto(current+1)
}
let touchStart
viewer.ontouchstart = e => touchStart = e.touches.length === 1 ? e.touches[0] : null
viewer.ontouchend = e => {
  if (!touchStart) return
  const end = e.changedTouches[0]
  const dx = end.clientX - touchStart.clientX
  if (Math.abs(dx) > Math.max(50,Math.abs(end.clientY-touchStart.clientY))) {
    displayPhoto(current + (dx < 0 ? 1 : -1))
  }
}

const clipPlayer = select('#clip-player')
const clip = clipPlayer.querySelector('video')
for (const tile of all('[data-clip]')) {
  tile.setAttribute('aria-haspopup','dialog')
  tile.onclick = () => {
    clipPlayer.setAttribute('aria-label',tile.getAttribute('aria-label'))
    clip.src = 'assets/' + tile.dataset.clip
    clipPlayer.showModal()
    clip.play().catch(() => { /* Native playback controls remain available. */ })
  }
}
clipPlayer.querySelector('.close').onclick = () => clipPlayer.close()
clipPlayer.onclick = event => { if (event.target === clipPlayer) clipPlayer.close() }
clipPlayer.onclose = () => {
  clip.removeAttribute('src')
  clip.load()
}

const facebookPlayer = select('#facebook-player')
const reelFrame = facebookPlayer.querySelector('iframe')
select('#teamily').onclick = () => {
  const url = new URL('https://www.facebook.com/plugins/video.php')
  url.search = new URLSearchParams({
    href: facebookPlayer.querySelector('a').href,
    show_text: 'false', autoplay: 'true', width: '360', height: '640'
  })
  facebookPlayer.showModal()
  reelFrame.src = url.href
}
facebookPlayer.querySelector('.close').onclick = () => facebookPlayer.close()
facebookPlayer.onclick = event => { if (event.target === facebookPlayer) facebookPlayer.close() }
facebookPlayer.onclose = () => reelFrame.removeAttribute('src')
