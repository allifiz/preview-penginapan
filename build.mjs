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
const intro = (label, title, desc, image, actions = '') => `<section class="intro"><div class="shell split"><div class="copy"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="lead">${desc}</p>${actions && `<div class="actions">${actions}</div>`}</div>${photo(image,true)}</div></section>`;
const band = (title, description, actions) => `<section class="band"><div class="shell split"><div><h2>${title}</h2><p>${description}</p></div><div class="actions">${actions}</div></div></section>`;
const notes = (items) => `<div class="notes">${items.map(([title,desc]) => `<article><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>`;
const roomCard = ([slug,name,type,image,short]) => `<article class="room" data-type="${type}"><a class="tile" href="/menginap/${slug}/">${photo(image)}<div><p class="eyebrow">${type}</p><h3>${name}</h3><p>${short}</p><span class="under">Lihat detail <span aria-hidden="true">↗</span></span></div></a></article>`;
const feature = (image, label, title, desc, actions) => `<section class="shell feature split">${photo(image)}<div><p class="eyebrow">${label}</p><h2>${title}</h2><p>${desc}</p><div class="actions">${actions}</div></div></section>`;
const pages = [
  ['/', 'Beranda', `<section class="hero">${photo('resort',true)}<div class="shell hero-copy"><p class="eyebrow">Cipanas, Garut</p><h1><span>Kampung Sumber</span><span>Alam Resort</span></h1><p>Air panas alami dan suasana kampung Sunda di kaki Gunung Guntur.</p><div class="actions">${book()}${link('/menginap/','Lihat penginapan','button light')}</div></div></section>
    <section class="shell section"><div class="section-head"><div><p class="eyebrow">Menginap</p><h2>Pilih tempat beristirahat</h2></div>${link('/menginap/','Lihat semua pilihan','under')}</div><div class="grid">${[rooms[0],rooms[1],rooms[3]].map(roomCard).join('')}</div></section>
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
<body>
<a class="skip" href="#main">Lewati ke konten</a>
<div class="preview">Pratinjau desain oleh Sangkara Karya</div>
<header class="site-header"><div class="shell navbar">
<a class="brand" href="/" aria-label="Beranda Kampung Sumber Alam Resort"><img src="${uploads}cropped-favicon-1-192x192.png" alt=""><span>Kampung Sumber Alam<small>RESORT · GARUT</small></span></a>
<button class="menu-toggle button" type="button" aria-expanded="false" aria-controls="navigation" hidden>Menu</button>
<nav id="navigation" aria-label="Navigasi utama">${links}</nav>
${link(booking,'Reservasi','button header-book')}
</div></header>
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
