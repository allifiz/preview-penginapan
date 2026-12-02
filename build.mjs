import { mkdir, writeFile } from 'node:fs/promises';

const brand = 'Kampung Sumber Alam Resort';
const official = 'https://resort-kampungsumberalam.com';
const uploads = official + '/wp-content/uploads/';
const booking = 'https://be.dip.id/booking/cekrooms?keyid=9dd581618cf12284f0e72f99c9316523';
const email = 'reservation@resort-kampungsumberalam.com';
const phone = 'tel:+62262238000';
const wa = (message = '') => 'https://wa.me/6281112117838' + (message ? '?text=' + encodeURIComponent(message) : '');
const map = 'https://www.google.com/maps/search/?api=1&query=Kampung%20Sumber%20Alam%20Resort%20Cipanas%20Garut';
const nav = [['/tentang/','Tentang'],['/menginap/','Menginap'],['/wellness/','Wellness'],['/pengalaman/','Pengalaman'],['/dining/','Kuliner'],['/acara/','Acara'],['/galeri/','Galeri'],['/kontak/','Kontak']];

const pictures = {
  resort:['jr.jpg','Kolam teratai dan bangunan kayu di resort'],
  bungalow:['pndkk.jpg','Deretan bungalow di tepi kolam'],
  suite:['suite-11.jpg','Interior kamar dengan aksen kayu'],
  villa:['sbttt.jpg','Kolam pribadi Signature Villa satu kamar tidur'],
  villa2:['sbt-1.jpg','Signature Villa dua kamar tidur'],
  grand:['dlx.jpg','Grand Thermal Pool Suite'],
  spa:['Pitaloka-SPA-1-scaled.jpg','Pitaloka Spa'],
  soak:['Private-Pool-Babakan-Siluhur-1-b-scaled.jpg','Tamu berendam di kolam resort'],
  family:['RAD_9521-newwewew.jpg','Kegiatan keluarga di resort'],
  food:['Jajanan-Pasar-12-scaled.jpg','Sajian jajanan pasar'],
  event:['akad.png','Penataan acara akad dari galeri resort'],
};

const rooms = [
  ['thermal-bungalow','Thermal Bungalow','Bungalow','bungalow','Bungalow bernuansa kampung Sunda dengan suasana tepi kolam.','Jelajahi penginapan dengan arsitektur kayu dan suasana kampung. Hubungi resort untuk memastikan fasilitas pada unit yang dipilih.'],
  ['thermal-pool-suite','Thermal Pool Suite','Suite','suite','Pilihan suite untuk beristirahat dan menikmati pengalaman berendam.','Suite untuk tamu yang ingin menjadikan pengalaman berendam bagian dari liburan di Cipanas.'],
  ['grand-thermal-pool-suite','Grand Thermal Pool Suite','Suite','grand','Pilihan suite untuk waktu bersama keluarga.','Grand Thermal Pool Suite ditawarkan sebagai pilihan menginap untuk keluarga yang ingin menikmati pengalaman air panas.'],
  ['signature-private-villa-1-br','Signature Private Villa 1 BR','Vila','villa','Vila satu kamar tidur dengan kolam pribadi.','Area dalam dan luar ruang serta kolam pribadi memberi ruang untuk menikmati waktu berdua.'],
  ['signature-private-villa-2-br','Signature Private Villa 2 BR','Vila','villa2','Vila dua kamar tidur dan kolam pribadi.','Pilihan untuk menikmati ruang bersama dengan keluarga atau rombongan kecil.'],
];

const escape = (value) => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const link = (url, label, cls = 'button') => `<a class="${cls}" href="${escape(url)}">${label}</a>`;
const book = (label = 'Cek ketersediaan') => link(booking,label,'button primary');
const photo = (key, eager = false) => {
  const [file, alt] = pictures[key];
  return `<img src="${uploads + file}" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
};
const kawung = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true"><path d="M24 24C9 16 18 4 24 1c6 3 15 15 0 23Zm0 0C16 39 4 30 1 24c3-6 15-15 23 0Zm0 0c15 8 6 20 0 23-6-3-15-15 0-23Zm0 0C32 9 44 18 47 24c-3 6-15 15-23 0Z"/></svg>';
const flourish = '<span class="flourish" aria-hidden="true">' + kawung + '</span>';

function fern() {
  const leaf = '<path d="M0 0C-17 -9 -28 -23 -28 -36C-10 -24 -3 -15 0 0ZM0 0C13 -12 23 -22 28 -34C12 -30 4 -19 0 0Z"/>';
  const branches = [0, 1, 2, 3, 4, 5].map((step) =>
    `<g transform="translate(${100 - step * 6} ${217 - step * 26}) rotate(${-20 + step * 4}) scale(${1 - step * .105})">${leaf}</g>`
  ).join('');
  return `<g><path d="M106 228Q84 159 67 69Q67 49 57 34" fill="none" stroke="currentColor" stroke-width="2"/>${branches}</g>`;
}

const botanicals = `<svg class="botanical-art" width="250" height="225" viewBox="0 0 250 225" aria-hidden="true">
  <g fill="currentColor" opacity=".68" transform="translate(-23 -15)">${fern()}</g>
  <g fill="currentColor" opacity=".42" transform="translate(12 98) rotate(-23) scale(.7)">${fern()}</g>
  <g fill="none" stroke="currentColor" stroke-width="1.1" transform="translate(118 140)">
    <path d="M32 79Q28 50 48 25M32 79Q19 59 5 61M35 80Q58 59 80 65"/>
    <path fill="#687850" d="M32 73C10 81-4 68-7 54c16-5 37 2 39 19Zm4 2C49 54 71 53 93 61 86 78 56 87 36 75Z"/>
    <path fill="#c79579" d="M48 25C26 25 15 11 16 2c15 0 27 9 32 23Zm0 0C33 17 33 1 42-13c12 10 13 26 6 38Zm0 0C45 9 58 0 72-4c0 15-10 26-24 29Zm0 0C59 10 71 11 85 12c-7 11-20 17-37 13Z"/>
    <path stroke="#f0cbb0" d="M48 25Q45 5 42-13M48 25Q30 11 16 2M48 25Q63 9 72-4"/>
  </g></svg>`;

const intro = (label, title, desc, image, actions = '') => `<section class="intro"><div class="shell split"><div class="copy"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="lead">${desc}</p>${actions && `<div class="actions">${actions}</div>`}</div><div class="intro-frame">${photo(image,true)}<span class="corner-kawung">${kawung}</span></div></div></section>`;
const band = (title, description, actions) => `<section class="band"><div class="shell split"><div><h2>${title}</h2><p>${description}</p></div><div class="actions">${actions}</div></div></section>`;
const notes = (items) => `<div class="notes">${items.map(([title,desc]) => `<article><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>`;
const roomCard = ([slug,name,type,image,short]) => `<article class="room" data-type="${type}"><a class="tile" href="/menginap/${slug}/">${photo(image)}<div><p class="eyebrow">${type}</p><h3>${name}</h3><p>${short}</p><span class="under">Lihat detail <span aria-hidden="true">↗</span></span></div></a></article>`;
const feature = (image, label, title, desc, actions) => `<section class="shell feature split">${photo(image)}<div><p class="eyebrow">${label}</p><h2>${title}</h2><p>${desc}</p><div class="actions">${actions}</div></div></section>`;
const pages = [
  ['/', 'Beranda', `<section class="hero royal-hero">
    <div class="shell royal-grid">
      <div class="hero-copy"><p class="eyebrow">Cipanas · Garut</p><h1><span>Kampung</span><span>Sumber Alam</span><em>Resort</em></h1><p>Air panas alami dan suasana kampung Sunda di kaki Gunung Guntur.</p><div class="actions">${book()}</div></div>
      <div class="royal-visual"><div class="royal-arch">${photo('resort',true)}</div><div class="royal-inset">${photo('bungalow')}</div></div>
      <span class="hero-kawung">${kawung}</span>
    </div>
    ${botanicals}
    <svg class="royal-wave" viewBox="0 0 1440 125" preserveAspectRatio="none" aria-hidden="true"><path d="M0 121Q720-108 1440 121V125H0Z" fill="#f5eee1"/><path d="M0 121Q720-108 1440 121" fill="none" stroke="#bd9858" stroke-width="2"/><path d="M0 126Q720-103 1440 126" fill="none" stroke="#c8ad77"/></svg>
  </section>
  <section class="royal-stay"><div class="shell">
    <div class="royal-heading">${flourish}<h2>Akomodasi</h2><p>Pilih bungalow, suite, atau vila untuk menikmati suasana Kampung Sumber Alam.</p></div>
    <div class="grid royal-rooms">${[rooms[0],rooms[1]].map(roomCard).join('')}</div>
    <div class="royal-more">${link('/menginap/','Lihat semua penginapan','button')}</div>
  </div>${botanicals}</section>
    ${feature('soak','Wellness','Berendam di air panas alami','Luangkan waktu untuk berendam atau mencari pengalaman relaksasi di Pitaloka Spa.',link('/wellness/','Jelajahi wellness'))}
    ${band('Rencanakan kunjungan','Temukan kegiatan untuk keluarga dan teman seperjalanan.',link('/pengalaman/','Lihat pengalaman','button light') + link('/kontak/','Lokasi dan kontak','button light'))}`],
  ['/tentang/','Tentang',intro('Tentang resort','Kampung di kaki Gunung Guntur','Kampung Sumber Alam berada di Cipanas, Garut. Air panas alami dan karakter kampung Sunda membentuk pengalaman menginap di sini.','resort',link('/galeri/','Lihat galeri'))+`<section class="shell section"><h2>Air hangat dan keramahan Sunda</h2>${notes([['Beristirahat','Ambil jeda dan nikmati suasana resort tanpa terburu-buru.'],['Berendam','Mata air panas alami menjadi bagian dari pengalaman di Cipanas.'],['Berkumpul','Bungalow, vila, dan ruang bersama memberi tempat untuk menghabiskan waktu dengan orang terdekat.']])}</section>`+band('Kenali pilihan menginap','Jelajahi bungalow, suite, dan vila.',link('/menginap/','Lihat penginapan','button light'))],
  ['/menginap/','Menginap',intro('Akomodasi','Bungalow, suite, dan vila','Bandingkan pilihan berdasarkan tipe penginapan, lalu cek tanggal dan tarif di portal reservasi resort.','bungalow',book())+`<section class="shell section"><h2>Pilihan penginapan</h2><div class="filters" role="group" aria-label="Filter tipe penginapan" hidden>${['Semua','Bungalow','Suite','Vila'].map((t,i)=>`<button type="button" class="button" data-filter="${t}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><p class="sr" id="filter-status" role="status"></p><div class="grid" id="room-list">${rooms.map(roomCard).join('')}</div><p class="source">${link(official+'/accomodation/','Katalog lengkap di situs resort','under')}</p></section>`],
  ...rooms.map(([slug,name,type,image,short,description]) => [
    '/menginap/'+slug+'/',name, intro(type,name,short,image,book()+link('/menginap/','Semua penginapan'))+
    `<section class="shell section detail"><h2>Tentang penginapan ini</h2><div><p>${description}</p><p>Portal reservasi menampilkan ketersediaan dan tarif sesuai tanggal perjalanan. Untuk pertanyaan tentang unit, hubungi tim resort.</p>${link(wa('Halo, saya ingin bertanya tentang '+name+'.'),'Tanya tipe ini via WhatsApp','under')}</div></section>`+
    band('Cek tanggal perjalanan','Pilih tanggal dan jumlah tamu di portal reservasi resort.',book())
  ]),
  ['/wellness/','Wellness',intro('Wellness','Air hangat dari Cipanas','Berendam di air panas alami dan mengenal pilihan relaksasi di Kampung Sumber Alam.','soak',link(wa('Halo, saya ingin bertanya tentang pengalaman wellness.'),'Tanya layanan wellness'))+feature('spa','Pitaloka Spa','Waktu untuk relaksasi','Tanyakan pilihan perawatan dan jadwal langsung ke tim resort.',link('/kontak/','Hubungi resort'))+`<section class="shell section"><h2>Pilihan berendam</h2>${notes([['Pagi hari','Awali hari dengan berendam sebelum menjelajahi resort.'],['Menjelang malam','Situs resort mencantumkan pengalaman berendam saat matahari terbenam dan pada malam hari.'],['Kolam privat','Tanyakan pilihan pengalaman air panas privat atau tipe vila yang sesuai.']])}</section>`],
  ['/pengalaman/','Pengalaman',intro('Pengalaman','Waktu bersama di Garut','Habiskan waktu dengan keluarga melalui permainan Sunda, kegiatan luar ruang, dan pengalaman berendam.','family',link('/kontak/','Tanya jadwal kegiatan'))+`<section class="shell section"><h2>Pilih aktivitas</h2>${notes([['Tegal Pangulinan','Kenali permainan tradisional Sunda bersama keluarga.'],['Jalan santai dan piknik','Jelajahi suasana alam resort dan tanyakan pilihan piknik keluarga.'],['Thermal Reset 2D1N','Program yang diperkenalkan resort untuk menikmati berendam, relaksasi, dan suasana alam.']])}</section>`+band('Lengkapi kunjungan','Cari pengalaman air panas atau kenali pilihan kuliner Sunda.',link('/wellness/','Jelajahi wellness','button light')+link('/dining/','Lihat kuliner','button light'))],
  ['/dining/','Kuliner',intro('Kuliner','Cita rasa Sunda','Kenali kuliner Sunda dan sajian seperti jajanan pasar di Kampung Sumber Alam.','food',link(wa('Halo, saya ingin bertanya tentang pilihan menu dan layanan makan di resort.'),'Tanya menu dan layanan makan'))+`<section class="shell section detail"><h2>Makan bersama di resort</h2><div><p>Untuk menu yang tersedia, jam layanan, dan kebutuhan makan rombongan, hubungi tim resort.</p>${link('/acara/','Lihat pilihan acara','under')}</div></section>`],
  ['/acara/','Acara',intro('Acara','Berkumpul di Kampung Sumber Alam','Jajaki pilihan ulang tahun, acara keluarga, pertunangan, akad, atau pernikahan intim.','event',link(wa('Halo, saya ingin bertanya tentang paket acara di Kampung Sumber Alam.'),'Tanya paket acara'))+`<section class="shell section"><h2>Pilihan acara</h2>${notes([['Ulang tahun','Paket ulang tahun dan ulang tahun anak tercantum di situs resort.'],['Pertunangan dan akad','Tanyakan tanggal, ruang yang tersedia, dan kebutuhan penataan acara.'],['Pernikahan intim','Diskusikan jumlah tamu dan rincian acara dengan tim resort.']])}</section>`+band('Bahas rencana acara','Sertakan tanggal perkiraan dan jumlah tamu saat menghubungi resort.',link('mailto:'+email+'?subject=Pertanyaan%20paket%20acara','Kirim email','button light')+link('/kontak/','Lihat kontak','button light'))],
  ['/galeri/','Galeri',`<section class="shell section gallery-head"><p class="eyebrow">Galeri</p><h1>Suasana Kampung Sumber Alam</h1><p class="lead">Lihat lebih dekat penginapan dan pengalaman di resort.</p><div class="grid gallery">${['resort','bungalow','suite','villa','soak','food'].map(key=>`<figure><a href="${uploads + pictures[key][0]}" data-gallery>${photo(key)}<figcaption>${pictures[key][1]}</figcaption></a></figure>`).join('')}</div><dialog aria-labelledby="photo-label"><form method="dialog"><button class="button" autofocus>Tutup foto</button></form><img alt=""><p id="photo-label"></p></dialog></section>`],
  ['/kontak/','Kontak',intro('Kontak & lokasi','Kunjungi kami di Cipanas','Kampung Sumber Alam Resort berada di Cipanas, Garut, Jawa Barat.','resort',link(map,'Buka Google Maps','button primary'))+`<section class="shell section"><h2>Hubungi tim resort</h2><div class="notes"><article><h3>Telepon</h3>${link(phone,'(0262) 238000','under')}</article><article><h3>WhatsApp</h3>${link(wa(),'0811-1211-7838','under')}</article><article><h3>Email</h3>${link('mailto:'+email,email,'under')}</article></div></section>`+band('Sudah punya tanggal?','Cek tarif dan pilihan yang tersedia di portal reservasi.',book())],
];

const client = `
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const choice = event.target.closest('button[data-filter]');
    if (!choice) return;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === choice));
    }
    let count = 0;
    for (const room of document.querySelectorAll('#room-list .room')) {
      room.hidden = choice.dataset.filter !== 'Semua' && room.dataset.type !== choice.dataset.filter;
      if (!room.hidden) count++;
    }
    document.querySelector('#filter-status').textContent = count + ' penginapan ditampilkan';
  });
}
const gallery = document.querySelector('.gallery');
if (gallery) {
  const dialog = document.querySelector('dialog');
  const image = dialog.querySelector('img');
  gallery.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery]');
    if (!trigger || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    const caption = trigger.querySelector('img').alt;
    image.src = trigger.href;
    image.alt = caption;
    dialog.querySelector('#photo-label').textContent = caption;
    dialog.showModal();
    dialog.addEventListener('close', () => trigger.focus(), {once:true});
  });
}
`;

function layout(path, title, body) {
  const links = nav.map(([url,label]) => `<a href="${url}" ${path.startsWith(url) ? 'aria-current="'+(path === url ? 'page' : 'location')+'"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="description" content="Konsep redesign Kampung Sumber Alam Resort oleh Sangkara Karya.">
<title>${title} | ${brand}</title><link rel="stylesheet" href="/styles.css">
<link rel="icon" href="${uploads}cropped-favicon-1-32x32.png">
</head>
<body class="botanical">
<a class="skip" href="#main">Lewati ke konten</a>
<div class="preview">Pratinjau desain oleh Sangkara Karya</div>
<header class="site-header"><div class="shell navbar">
<a class="brand" href="/" aria-label="Beranda Kampung Sumber Alam Resort"><img src="${uploads}cropped-favicon-1-192x192.png" alt=""><span>Kampung Sumber Alam<small>RESORT · GARUT</small></span></a>
<button class="menu-toggle button" type="button" aria-expanded="false" aria-controls="navigation" hidden>Menu</button>
<nav id="navigation" aria-label="Navigasi utama">${links}</nav>
${link(booking,'Reservasi','button header-book')}
</div><div class="shell header-flourish">${flourish}</div></header>
<main id="main">${body}</main>
<footer><div class="shell footer"><div><strong>${brand}</strong><p>Cipanas, Garut, Jawa Barat</p></div><div>${link('/kontak/','Kontak & lokasi','under')} ${link(booking,'Reservasi','under')}</div></div></footer>
<script>${client}</script>
</body></html>`;
}

await mkdir('public', {recursive:true});
for (const [path,title,body] of pages) {
  const directory = 'public' + path;
  await mkdir(directory,{recursive:true});
  await writeFile(directory+'index.html',layout(path,title,body));
}
await writeFile('public/404.html',layout('/404/','Halaman tidak ditemukan',`<section class="shell section"><h1>Halaman tidak ditemukan</h1><p class="lead">Kembali ke beranda untuk melanjutkan penjelajahan.</p>${link('/','Ke beranda')}</section>`));
await (await import('node:fs/promises')).copyFile('styles.css', 'public/styles.css');
