// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "PAR 209",
  "rows": [
    [
      "01",
      "Ukuran data",
      "Data",
      "Ukuran",
      "Simpulan",
      "Apakah pilihan ukuran mengubah destinasi yang terlihat unggul?"
    ],
    [
      "02",
      "Perilaku",
      "Motivasi",
      "Kepuasan",
      "Loyalitas",
      "Mengapa puas berkunjung belum tentu berarti ingin kembali?"
    ],
    [
      "03",
      "Data primer",
      "Pertanyaan",
      "Metode",
      "Bukti",
      "Informasi apa yang lebih mudah diperoleh dari observasi daripada survei?"
    ],
    [
      "04",
      "Sampel dan etika",
      "Populasi",
      "Sampel",
      "Bias",
      "Siapa yang kurang terwakili jika hanya satu kanal survei yang dipakai?"
    ],
    [
      "05",
      "Pembersihan data",
      "Data mentah",
      "Validasi",
      "Data bersih",
      "Bagaimana catatan ganda memengaruhi hasil analisis?"
    ],
    [
      "06",
      "Tabulasi silang",
      "Kelompok",
      "Penyebut",
      "Persentase",
      "Persentase mana yang tepat saat ukuran dua kelompok berbeda?"
    ],
    [
      "07",
      "Visualisasi data",
      "Nilai",
      "Skala sumbu",
      "Persepsi",
      "Apakah selisih terlihat besar karena data atau karena skala grafik?"
    ],
    [
      "09",
      "Segmentasi",
      "Karakteristik",
      "Segmen",
      "Layanan",
      "Apa konsekuensi memilih satu kelompok sebagai sasaran utama?"
    ],
    [
      "10",
      "Keputusan wisatawan",
      "Minat",
      "Pilihan",
      "Pengalaman",
      "Pada tahap mana calon wisatawan paling sering mengubah keputusan?"
    ],
    [
      "11",
      "Sentimen",
      "Ulasan",
      "Tema",
      "Sentimen",
      "Tema apa yang luput jika hanya melihat penilaian rata-rata?"
    ],
    [
      "12",
      "Musim kunjungan",
      "Periode",
      "Pola musiman",
      "Anomali",
      "Apakah kenaikan kunjungan tetap terlihat jika dibandingkan dengan musim yang sama?"
    ],
    [
      "13",
      "Mobilitas",
      "Arus",
      "Lama singgah",
      "Kepadatan",
      "Apakah lokasi paling ramai juga memiliki waktu singgah terlama?"
    ],
    [
      "14",
      "Triangulasi",
      "Sumber A",
      "Sumber B",
      "Kepastian",
      "Apa yang perlu diperiksa jika dua sumber memberi hasil berbeda?"
    ],
    [
      "15",
      "Rekomendasi",
      "Temuan",
      "Batas data",
      "Tindakan",
      "Bagaimana memberi rekomendasi tanpa mengungkap identitas pengunjung?"
    ]
  ],
  "target": "#lab > #title",
  "fallback": "01",
  "moodle": null
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const [course,about,goals,simSelector,extra] = ["Analisis Data dan Perilaku Wisatawan", "Pelajari cara mengolah data kunjungan, mengenali pola perjalanan, dan menimbang bukti sebelum memberi rekomendasi.", ["Pilih ukuran yang tepat untuk merangkum data kunjungan.", "Hubungkan pola perilaku dengan kebutuhan wisatawan.", "Tentukan cara mengumpulkan data sesuai pertanyaan penelitian.", "Kenali bias sampel dan risiko bagi responden.", "Identifikasi data bermasalah sebelum menghitung indikator.", "Bandingkan proporsi dua kelompok dengan penyebut yang tepat.", "Pilih grafik yang memperlihatkan perbedaan secara akurat.", "Bedakan segmen wisatawan berdasarkan pola yang terukur.", "Nilai faktor yang memengaruhi keputusan perjalanan.", "Periksa apakah label sentimen sesuai dengan konteks ulasan.", "Bedakan pola musiman dari lonjakan kunjungan sesaat.", "Baca pola pergerakan wisatawan beserta batas datanya.", "Bandingkan temuan dari beberapa sumber bukti.", "Susun rekomendasi yang sebanding dengan kekuatan bukti."], "#lab .case + section", false];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Statistik perjalanan nusantara",
    "file chart money",
    "A mencatat 80 perjalanan dan B mencatat 50.",
    "Belanja rata-rata A Rp60.000.",
    "Belanja rata-rata B Rp90.000.",
    "Mana yang lebih tinggi untuk belanja per perjalanan?",
    [
      "B dengan 50 perjalanan",
      "A dengan 80 perjalanan",
      "B dengan Rp90.000",
      "A dengan Rp60.000"
    ],
    2,
    "Pilih ukuran dalam rupiah per perjalanan. Jumlah perjalanan menjawab pertanyaan tentang volume."
  ],
  "02": [
    "Kunjungan Borobudur",
    "pin talk route",
    "Wisatawan ingin belajar sejarah.",
    "Ia puas dengan penjelasan pemandu.",
    "Berikutnya ia ingin mengunjungi tempat lain.",
    "Apa yang dapat disimpulkan?",
    [
      "Pilihan baru berarti wisatawan kecewa",
      "Kepuasan menjamin kunjungan ulang",
      "Kepuasan tinggi dapat disertai niat kembali rendah",
      "Motivasi sejarah membuktikan loyalitas"
    ],
    2,
    "Pengalaman yang dinilai baik dan rencana perilaku berikutnya mengukur hal berbeda."
  ],
  "03": [
    "Survei pengunjung Skotlandia",
    "lens clock talk",
    "Tim ingin mengukur waktu antre.",
    "Jam kedatangan dan masuk dapat diamati.",
    "Alasan memilih lokasi belum diketahui.",
    "Informasi mana yang memerlukan pertanyaan kepada pengunjung?",
    [
      "Jam melewati pintu",
      "Jam datang",
      "Panjang antrean",
      "Alasan memilih lokasi"
    ],
    3,
    "Pengamatan mencatat tindakan yang terlihat. Motivasi memerlukan keterangan dari pengunjung."
  ],
  "04": [
    "Sampel pengunjung Selandia Baru",
    "people phone lens",
    "Populasi mencakup semua pengunjung.",
    "Undangan hanya muncul dalam aplikasi.",
    "Sebagian pengunjung memesan melalui loket.",
    "Siapa yang berisiko tidak terwakili?",
    [
      "Semua pengguna aktif aplikasi",
      "Pengguna yang telah mengisi survei",
      "Petugas pengolah data",
      "Pengunjung yang tidak menggunakan aplikasi"
    ],
    3,
    "Kerangka sampel terbatas pada orang yang dapat menjangkau undangan di aplikasi."
  ],
  "05": [
    "Pemeriksaan data perjalanan",
    "file lens check",
    "Tabel memuat 100 baris.",
    "Lima baris terkonfirmasi sebagai salinan tambahan.",
    "Unit analisis adalah perjalanan unik.",
    "Berapa perjalanan tersisa setelah pembersihan?",
    [
      "100",
      "95",
      "90",
      "105"
    ],
    1,
    "Buang lima salinan tambahan dan pertahankan satu catatan asli untuk setiap perjalanan."
  ],
  "06": [
    "Tabulasi wisata Yogyakarta",
    "people chart lens",
    "Kelompok A berisi 20 orang dan B berisi 80.",
    "Sepuluh orang di A berkunjung ulang.",
    "Dua puluh orang di B berkunjung ulang.",
    "Kelompok mana memiliki proporsi kunjungan ulang lebih tinggi?",
    [
      "A sebesar 50%",
      "A sebesar 10%",
      "B sebesar 20%",
      "B sebesar 25%"
    ],
    0,
    "Sepuluh dibagi 20 menghasilkan 50%. Dua puluh dibagi 80 menghasilkan 25%."
  ],
  "07": [
    "Grafik kunjungan bulanan",
    "chart lens chart",
    "Dua bulan mencatat 98 dan 100 kunjungan.",
    "Grafik pertama memakai dasar nol.",
    "Grafik kedua memulai batang pada 97.",
    "Apa yang tetap sama pada kedua grafik?",
    [
      "Perbandingan panjang batang",
      "Tinggi dasar sumbu",
      "Selisih dua kunjungan",
      "Kesan besarnya perubahan"
    ],
    2,
    "Skala mengubah tampilan panjang batang. Nilai asal dan selisih aritmetiknya tetap."
  ],
  "09": [
    "Profil pasar VisitBritain",
    "people map route",
    "Segmen pertama membutuhkan rute hemat waktu.",
    "Segmen kedua mengutamakan pendalaman budaya.",
    "Tim memprioritaskan segmen pertama.",
    "Apa yang perlu dipantau setelah rute dipersingkat?",
    [
      "Kesesuaian durasi dan hilangnya waktu interpretasi",
      "Jumlah rapat pengelola",
      "Jumlah warna logo",
      "Nama berkas promosi"
    ],
    0,
    "Rute singkat bisa lebih sesuai bagi satu kelompok sambil mengurangi pengalaman bagi kelompok lain."
  ],
  "10": [
    "Keputusan kunjungan Borobudur",
    "people phone ticket",
    "Seratus orang membuka informasi.",
    "Enam puluh memilih tanggal.",
    "Lima puluh menyelesaikan pemesanan.",
    "Di tahap mana jumlah orang berkurang paling banyak?",
    [
      "Setiap tahap sama besar",
      "Sesudah kunjungan berakhir",
      "Dari membuka informasi ke memilih tanggal",
      "Dari memilih tanggal ke membayar"
    ],
    2,
    "Tahap pertama kehilangan 40 orang dan tahap kedua 10 orang. Penyebabnya masih perlu ditelusuri."
  ],
  "11": [
    "Ulasan Rinjani dan Bromo",
    "talk pin chart",
    "Ulasan memberi nilai empat dari lima.",
    "Pemandangan dinilai sangat baik.",
    "Antrean disebut terlalu lama.",
    "Apa yang hilang bila hanya menyimpan skor?",
    [
      "Jumlah bintang yang diberikan",
      "Batas maksimum skala",
      "Perbedaan penilaian menurut tema",
      "Nilai empat"
    ],
    2,
    "Satu skor menggabungkan pengalaman positif dan negatif yang memerlukan tindak lanjut berbeda."
  ],
  "12": [
    "Musim kunjungan Bali",
    "clock chart lens",
    "November mencatat 100 kunjungan.",
    "Desember mencatat 120 kunjungan.",
    "Desember tahun sebelumnya mencatat 125.",
    "Apa hasil perbandingan Desember antartahun?",
    [
      "Naik 20%",
      "Turun 4%",
      "Turun 5%",
      "Naik 4%"
    ],
    1,
    "Selisih minus lima dibagi 125 menghasilkan minus 4%. Kenaikan 20% memakai November sebagai dasar."
  ],
  "13": [
    "Mobilitas Yogyakarta",
    "route clock pin",
    "A dilalui 100 orang selama rata-rata 5 menit.",
    "B dilalui 40 orang selama rata-rata 20 menit.",
    "Tim menjumlahkan waktu kehadiran.",
    "Lokasi mana mencatat lebih banyak menit-orang?",
    [
      "B dengan 800",
      "A dengan 500",
      "A dengan 100",
      "B dengan 40"
    ],
    0,
    "Kalikan arus dengan rata-rata durasi. Total 800 menit-orang di B melampaui 500 di A."
  ],
  "14": [
    "Survei wisata Barcelona",
    "file file lens",
    "Survei pertama dilakukan pada akhir pekan.",
    "Survei kedua hanya pada hari kerja.",
    "Kedua hasil penilaian berbeda.",
    "Apa yang diperiksa sebelum menggabungkan hasil?",
    [
      "Periode, populasi dan kesamaan pertanyaan",
      "Warna sampul laporan",
      "Banyak halaman laporan",
      "Urutan berkas masuk"
    ],
    0,
    "Perbedaan cakupan dapat menghasilkan penilaian berbeda meski kedua sumber diolah dengan benar."
  ],
  "15": [
    "Rekomendasi wisata Amsterdam",
    "map lock check",
    "Tim memetakan kunjungan per zona.",
    "Satu zona hanya memiliki satu responden.",
    "Peta akan dibagikan ke publik.",
    "Bagaimana mengurangi risiko identifikasi?",
    [
      "Gabungkan zona kecil dan tinjau ulang rincian",
      "Cantumkan riwayat individu tanpa nama",
      "Tambahkan jam kedatangan persis",
      "Tampilkan koordinat setiap responden"
    ],
    0,
    "Kombinasi lokasi dan waktu dapat mengungkap identitas. Pengelompokan mengurangi rincian yang dapat ditelusuri."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html#p09':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();
