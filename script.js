const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const mainNav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');

function showPage(pageId){
  pages.forEach(page => page.classList.toggle('active', page.id === pageId));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.page === pageId));
  mainNav.classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});
  history.replaceState(null, '', '#' + pageId);
}
document.querySelectorAll('[data-page]').forEach(el => el.addEventListener('click', () => showPage(el.dataset.page)));
document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => showPage(el.dataset.go)));
menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
const initial = location.hash.replace('#','');
if (pages.some(p => p.id === initial)) showPage(initial);

// Revolusi Fisik sub-navigation
document.querySelectorAll('.topic-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.topic-tab').forEach(t => t.classList.toggle('active', t === tab));
  document.querySelectorAll('.topic-panel').forEach(panel => panel.classList.toggle('active', panel.id === 'topic-' + tab.dataset.topic));
}));

// Diplomacy chapter data: edit the text here or directly in this array.
const chapters = [
  {title:'Perjanjian <em>Linggarjati</em>',date:'10 NOVEMBER 1946 • DITANDATANGANI 25 MARET 1947',images: ['./linggarjati-1.jpg'],intro:'Perundingan Linggarjati menjadi salah satu upaya awal Republik Indonesia dan Belanda untuk menyelesaikan konflik setelah Proklamasi Kemerdekaan melalui jalur diplomasi.',facts:[['WAKIL INDONESIA','Sutan Sjahrir, Mohammad Roem, Susanto Tirtoprojo, dan A.K. Gani'],['WAKIL BELANDA','Wim Schermerhorn dan delegasi Belanda'],['MEDIATOR','Lord Killearn dari Inggris'],['TEMPAT','Linggarjati, Kabupaten Kuningan, Jawa Barat']],sections:[['POKOK KESEPAKATAN','Belanda mengakui secara de facto wilayah Republik Indonesia atas Jawa, Madura, dan Sumatra. Kedua pihak sepakat membentuk Republik Indonesia Serikat (RIS) dan membangun Uni Indonesia-Belanda.'],['DAMPAK','Perjanjian ini membuka ruang diplomasi, tetapi perbedaan penafsiran dan pelanggaran kesepakatan membuat hubungan kedua pihak kembali memburuk.']]},
 {title:'Komisi Tiga <em>Negara (KTN)</em>',date:'DIBENTUK AGUSTUS 1947',images: ['./ktn-1.jpg'],intro:'Komisi Tiga Negara dibentuk oleh Dewan Keamanan PBB untuk membantu menyelesaikan konflik Indonesia-Belanda setelah Agresi Militer Belanda I.',facts:[['ANGGOTA AUSTRALIA','Richard C. Kirby, dipilih Indonesia'],['ANGGOTA BELGIA','Paul van Zeeland, dipilih Belanda'],['ANGGOTA AMERIKA SERIKAT','Frank Porter Graham, pihak netral pilihan bersama'],['TUGAS','Membantu mencari penyelesaian damai dan memfasilitasi perundingan']],sections:[['PERAN KTN','KTN menjadi penengah dalam proses perundingan yang kemudian berlangsung di atas kapal USS Renville.'],['MAKNA','Keterlibatan KTN menunjukkan bahwa persoalan Indonesia-Belanda telah menjadi perhatian masyarakat internasional.']]},
 {title:'Perjanjian <em>Renville</em>',date:'MULAI 8 DESEMBER 1947 • DITANDATANGANI 17 JANUARI 1948',images: ['./renville-1.jpg'],intro:'Perundingan Renville dilaksanakan untuk menghentikan konflik bersenjata setelah Agresi Militer Belanda I. Perundingan berlangsung di atas kapal perang USS Renville milik Amerika Serikat.',facts:[['WAKIL INDONESIA','Amir Sjarifuddin dan delegasi Republik Indonesia'],['WAKIL BELANDA','Abdulkadir Widjojoatmodjo dan delegasi Belanda'],['MEDIATOR','Komisi Tiga Negara'],['TEMPAT','Kapal USS Renville, Pelabuhan Tanjung Priok, Jakarta']],sections:[['POKOK KESEPAKATAN','Gencatan senjata dan pengakuan garis demarkasi yang dikenal sebagai Garis Van Mook. Wilayah Republik menjadi semakin terbatas.'],['DAMPAK','Pasukan Republik harus meninggalkan sejumlah wilayah yang dikuasai Belanda. Divisi Siliwangi melakukan hijrah dari Jawa Barat menuju Jawa Tengah dan Yogyakarta.']]},
 {title:'Perjanjian <em>Roem-Royen</em>',date:'MULAI 14 APRIL 1949 • PERNYATAAN DISEPAKATI 7 MEI 1949',images: ['./roem-royen-1.jpg'],intro:'Perundingan Roem-Royen berlangsung ketika tekanan internasional terhadap Belanda semakin kuat setelah Agresi Militer Belanda II dan penahanan pemimpin Republik.',facts:[['WAKIL INDONESIA','Mohammad Roem'],['WAKIL BELANDA','Herman van Roijen (Royen)'],['PENENGAH','Merle Cochran dari UNCI'],['TEMPAT','Hotel Des Indes, Jakarta']],sections:[['POKOK PERNYATAAN','Pihak Indonesia bersedia menghentikan perang gerilya dan ikut dalam Konferensi Meja Bundar. Pihak Belanda menyetujui pemulihan pemerintahan Republik di Yogyakarta serta pembebasan para pemimpin Republik.'],['DAMPAK','Kesepakatan ini membuka jalan bagi kembalinya pemerintahan Republik ke Yogyakarta dan penyelenggaraan Konferensi Meja Bundar.']]},
 {title:'Konferensi <em>Inter Indonesia</em>',date:'19–22 JULI 1949 • DILANJUTKAN 31 JULI–3 AGUSTUS 1949',images: ['./inter-indonesia-1.jpg'],intro:'Konferensi Inter Indonesia merupakan pertemuan antara Republik Indonesia dan Bijeenkomst voor Federaal Overleg (BFO) untuk menyatukan sikap sebelum menghadapi Belanda dalam Konferensi Meja Bundar.',facts:[['PIHAK REPUBLIK','Dipimpin oleh Mohammad Hatta pada pertemuan di Yogyakarta'],['PIHAK BFO','Tokoh-tokoh negara bagian, termasuk Sultan Hamid II'],['LOKASI','Yogyakarta dan Jakarta'],['TUJUAN','Membangun kesepahaman mengenai bentuk negara dan persiapan menghadapi KMB']],sections:[['HASIL PENTING','Tercapai kesepakatan mengenai prinsip dan perangkat negara federal, kerja sama, serta pembentukan Angkatan Perang Republik Indonesia Serikat.'],['MAKNA','Konferensi memperkuat persatuan antara Republik dan negara-negara bagian sehingga posisi Indonesia lebih solid dalam perundingan dengan Belanda.']]},
 {title:'Konferensi Meja <em>Bundar (KMB)</em>',date:'23 AGUSTUS–2 NOVEMBER 1949',images: ['./kmb-1.jpg'],intro:'Konferensi Meja Bundar merupakan perundingan besar antara Indonesia, Belanda, dan BFO yang membahas penyelesaian konflik serta penyerahan kedaulatan kepada Republik Indonesia Serikat.',facts:[['WAKIL INDONESIA','Mohammad Hatta'],['WAKIL BELANDA','J.H. van Maarseveen'],['WAKIL BFO','Sultan Hamid II'],['TEMPAT','Den Haag, Belanda']],sections:[['HASIL UTAMA','Belanda sepakat menyerahkan kedaulatan kepada Republik Indonesia Serikat. Disepakati pula sejumlah persoalan terkait Uni Indonesia-Belanda dan penyelesaian masalah lainnya.'],['MAKNA','KMB menjadi langkah penentu menuju pengakuan dan penyerahan kedaulatan pada 27 Desember 1949.']]},
 {title:'Penyerahan <em>Kedaulatan</em>',date:'27 DESEMBER 1949',images: ['./kedaulatan-1.jpg'],intro:'Penyerahan kedaulatan menandai berakhirnya konflik Indonesia-Belanda dalam bentuk pengakuan kedaulatan kepada Republik Indonesia Serikat, sebagai hasil rangkaian perjuangan fisik dan diplomasi.',facts:[['DI BELANDA','Ratu Juliana menyerahkan kedaulatan kepada Mohammad Hatta'],['DI JAKARTA','Penyerahan dilakukan kepada Sri Sultan Hamengkubuwono IX oleh A.H.J. Lovink'],['BENTUK NEGARA','Republik Indonesia Serikat (RIS)'],['TANGGAL','27 Desember 1949']],sections:[['ARTI PENTING','Indonesia memperoleh pengakuan kedaulatan dari Belanda. Meskipun bentuk negara saat itu adalah RIS, perjuangan untuk mewujudkan negara kesatuan masih berlanjut.'],['PENUTUP PERIODE','Pada 17 Agustus 1950, Indonesia kembali menjadi Negara Kesatuan Republik Indonesia (NKRI).']] }
];
const diplomacyMenu = document.getElementById('diplomacyMenu');
const diplomacyDetail = document.getElementById('diplomacyDetail');
function fixImagePath(src) {
  return new URL(src, document.baseURI).href;
}
let activeChapter = 0;
function renderChapter(index){
  activeChapter = (index + chapters.length) % chapters.length;
  const c = chapters[activeChapter];
  diplomacyMenu.innerHTML = chapters.map((item,i)=>`<button class="${i===activeChapter?'active':''}" data-chapter="${i}"><span>0${i+1}</span>${item.title.replace(/<[^>]*>/g,'')}</button>`).join('');
  diplomacyMenu.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>renderChapter(Number(btn.dataset.chapter))));
  diplomacyDetail.innerHTML = `<span class="chapter-number">CHAPTER 0${activeChapter+1} / 07</span><h2>${c.title}</h2><div class="chapter-date">${c.date}</div><p class="chapter-intro">${c.intro}</p><div class="chapter-facts">${c.facts.map(f=>`<div class="fact"><span>${f[0]}</span><b>${f[1]}</b></div>`).join('')}</div>${c.sections.map(s=>`<div class="chapter-section"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}${c.images?.length ? `
<div class="chapter-gallery">
  <h3>DOKUMENTASI</h3>
  <div class="gallery-grid">
    ${c.images.map(src => `
      <img
  src="${fixImagePath(src)}"
  alt="Dokumentasi perundingan"
  onerror="console.error('Gambar gagal dimuat:', this.src)"
>
    `).join('')}
  </div>
</div>
` : ''}<div class="chapter-nav"><button id="prevChapter">← SEBELUMNYA</button><button id="nextChapter">SELANJUTNYA →</button></div>`;
  document.getElementById('prevChapter').addEventListener('click',()=>renderChapter(activeChapter-1));
  document.getElementById('nextChapter').addEventListener('click',()=>renderChapter(activeChapter+1));
}
renderChapter(0);

// Music control: browser requires a user click before audio can play.
const music = document.getElementById('backgroundMusic');
const soundToggle = document.getElementById('soundToggle');
const soundText = document.getElementById('soundText');
soundToggle.addEventListener('click', async()=>{
  if(music.paused){
    try{await music.play();soundText.textContent='MUSIC ON';soundToggle.setAttribute('aria-label','Jeda musik');}
    catch(e){soundText.textContent='ADD MP3';}
  }else{music.pause();soundText.textContent='MUSIC OFF';soundToggle.setAttribute('aria-label','Putar musik');}
});

// Show video placeholder until a real video file is available.
const museumVideo = document.getElementById('museumVideo');
const videoPlaceholder = document.getElementById('videoPlaceholder');
museumVideo.addEventListener('loadeddata',()=>videoPlaceholder.style.display='none');
museumVideo.addEventListener('error',()=>videoPlaceholder.style.display='flex');
if(museumVideo.readyState>=2) videoPlaceholder.style.display='none';
