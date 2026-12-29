(() => {
  'use strict';
  const projects = window.PORTFOLIO_DATA;
  const $ = id => document.getElementById(id);
  const config = window.PORTFOLIO_CONFIG || {};
  $('availability').textContent='Domisili '+(config.location||'Bogor')+' · '+(config.availability||'2–4 jam per hari');
  if(config.name) {
    document.querySelector('.brand > span:last-child').textContent=config.name;
    document.querySelector('.footer > span:first-child').textContent=config.name;
  }
  if(config.email) {
    $('email-contact').href='mailto:'+encodeURIComponent(config.email)+'?subject='+encodeURIComponent('Kerja sama Data Entry');
    $('email-contact').hidden=false;
    $('copy-intro').hidden=true;
  }
  const rupiah = n => n == null ? '—' : new Intl.NumberFormat('id-ID', { style:'currency', currency:'IDR', maximumFractionDigits:0 }).format(n);
  const specs = {
    entry: {
      description:'Membersihkan data produk, menghapus ID berulang, dan menandai jumlah yang belum lengkap.',
      detail:'Data mentah dinormalisasi dan diperiksa berdasarkan ID. Baris dengan jumlah kosong ditandai untuk konfirmasi.',
      columns:[['id','ID'],['produk','Produk'],['kategori','Kategori'],['jumlah','Jumlah'],['harga','Harga','money'],['total','Total','money'],['status','Status']]
    },
    reconcile: {
      description:'Mencocokkan tagihan dan pembayaran untuk menemukan selisih dan transaksi tanpa pasangan.',
      detail:'Selisih dihitung dari tagihan dikurangi pembayaran. Pembayaran tanpa tagihan dicatat sebagai pengecualian.',
      columns:[['id','ID transaksi'],['tagihan','Tagihan','money'],['bayar','Pembayaran','money'],['selisih','Selisih','money'],['status','Status']]
    },
    customer: {
      description:'Menormalkan nama, kota, dan email serta mengidentifikasi data pelanggan yang perlu ditinjau.',
      detail:'Email diperiksa untuk nilai kosong, tanda @, dan duplikasi setelah normalisasi. Pemeriksaan mengikuti aturan sederhana latihan.',
      columns:[['id','ID'],['nama','Nama'],['email','Email'],['kota','Kota'],['status','Status']]
    }
  };
  const art = [
    '<svg viewBox="0 0 360 140" role="img" aria-label="Ilustrasi tabel data"><rect width="360" height="140" fill="#dcece1"/><g stroke="#bdd4c4" stroke-width="1"><path d="M0 25h360M0 50h360M0 75h360M0 100h360M0 125h360M35 0v140M70 0v140M105 0v140M140 0v140M175 0v140M210 0v140M245 0v140M280 0v140M315 0v140"/></g><g transform="translate(83 24) rotate(-4 94 46)"><rect x="3" y="5" width="190" height="91" rx="8" fill="#9bb7a5" opacity=".5"/><rect width="190" height="91" rx="8" fill="#fff" stroke="#8cac98"/><path d="M8 0h174q8 0 8 8v14H0V8q0-8 8-8" fill="#28755e"/><path d="M13 34h165M13 49h165M13 64h165M13 79h165M49 22v69M124 22v69" stroke="#d5e2d8"/><g fill="#a5c5b0"><rect x="13" y="28" width="24" height="5" rx="2"/><rect x="60" y="28" width="48" height="5" rx="2"/><rect x="137" y="28" width="36" height="5" rx="2"/><rect x="13" y="43" width="24" height="5" rx="2"/><rect x="60" y="43" width="48" height="5" rx="2"/><rect x="13" y="58" width="24" height="5" rx="2"/><rect x="60" y="58" width="41" height="5" rx="2"/><rect x="13" y="73" width="24" height="5" rx="2"/><rect x="60" y="73" width="48" height="5" rx="2"/></g></g><circle cx="273" cy="99" r="19" fill="#176958" stroke="#dcece1" stroke-width="4"/><path d="m264 99 6 6 12-13" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 360 140" role="img" aria-label="Ilustrasi pencocokan transaksi"><rect width="360" height="140" fill="#dce8ec"/><g stroke="#bdd0d7" stroke-width="1"><path d="M0 24h360M0 48h360M0 72h360M0 96h360M0 120h360M30 0v140M60 0v140M90 0v140M120 0v140M150 0v140M180 0v140M210 0v140M240 0v140M270 0v140M300 0v140M330 0v140"/></g><g fill="#fff" stroke="#93afb9"><rect x="51" y="29" width="88" height="82" rx="8"/><rect x="221" y="29" width="88" height="82" rx="8"/></g><g fill="#467888"><rect x="61" y="39" width="53" height="7" rx="3"/><rect x="231" y="39" width="53" height="7" rx="3"/></g><g stroke="#b9cdd3" stroke-width="5" stroke-linecap="round"><path d="M63 58h63M63 72h48M63 86h63M63 99h43M233 58h63M233 72h48M233 86h63M233 99h43"/></g><path d="M140 70h79m-9-8 9 8-9 8" stroke="#467888" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="179" cy="70" r="18" fill="#467888"/><path d="m171 70 6 6 11-12" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 360 140" role="img" aria-label="Ilustrasi validasi pelanggan"><rect width="360" height="140" fill="#eee5d5"/><g stroke="#dfd1b8"><path d="M0 25h360M0 50h360M0 75h360M0 100h360M0 125h360M30 0v140M60 0v140M90 0v140M120 0v140M150 0v140M180 0v140M210 0v140M240 0v140M270 0v140M300 0v140M330 0v140"/></g><g transform="translate(89 23) rotate(3 90 45)"><rect x="3" y="5" width="180" height="94" rx="9" fill="#c6b598" opacity=".55"/><rect width="180" height="94" rx="9" fill="#fff" stroke="#c4ae88"/><circle cx="36" cy="38" r="20" fill="#eedfc3"/><circle cx="36" cy="32" r="7" fill="#a67c3e"/><path d="M22 50q14-21 28 0" fill="#a67c3e"/><g stroke="#cbb996" stroke-linecap="round" stroke-width="6"><path d="M68 25h73M68 39h92M68 53h57M16 75h144"/></g></g><circle cx="266" cy="100" r="19" fill="#a67c3e" stroke="#eee5d5" stroke-width="4"/><path d="m257 100 6 6 12-13" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];
  function count(rows, status) { return rows.filter(r => r.status === status).length; }
  function metrics(p) {
    if (p.id === 'entry') return [['Baris unik',p.rows.length],['Valid',count(p.rows,'Valid')],['Perlu konfirmasi',count(p.rows,'Perlu konfirmasi')],['Total valid',rupiah(p.rows.reduce((s,r)=>s+(r.total??0),0))]];
    if (p.id === 'reconcile') return [['Lunas',count(p.rows,'Lunas')],['Selisih',count(p.rows,'Selisih')],['Belum bayar',count(p.rows,'Belum bayar')],['Tanpa tagihan',p.exceptions.length]];
    return [['Valid',count(p.rows,'Valid')],['Duplikat',count(p.rows,'Duplikat')],['Perlu konfirmasi',count(p.rows,'Perlu konfirmasi')],['Total baris',p.rows.length]];
  }
  projects.forEach((p,i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = '<div class="card-art">'+art[i]+'</div><div class="card-content"><div class="card-meta"><span>'+p.category+'</span><span>Proyek '+p.number+'</span></div><h3>'+p.title+'</h3><p>'+specs[p.id].description+'</p><button class="card-action" type="button">Lihat hasil <span class="arrow-circle" aria-hidden="true">↗</span></button></div>';
    card.querySelector('button').addEventListener('click', () => openProject(p));
    $('project-grid').append(card);
  });
  const dialog = $('project-dialog');
  let current = null, sortKey = '', direction = 1, trigger = null;
  function allRows() {
    if (!current) return [];
    return current.id === 'reconcile'
      ? [...current.rows,...current.exceptions.map(r=>({...r,tagihan:null,selisih:null,status:'Tanpa tagihan'}))]
      : current.rows;
  }
  function openProject(p) {
    current = p; sortKey = ''; direction = 1; trigger = document.activeElement;
    $('dialog-category').textContent = 'Proyek '+p.number+' · '+p.category;
    $('dialog-title').textContent = p.title;
    $('dialog-description').textContent = specs[p.id].detail;
    $('search').value = '';
    $('status-filter').replaceChildren(new Option('Semua status',''));
    [...new Set(allRows().map(r=>r.status))].forEach(s=>$('status-filter').add(new Option(s,s)));
    $('metrics').replaceChildren();
    metrics(p).forEach(([label,value])=>{
      const box=document.createElement('div'); box.className='metric';
      const strong=document.createElement('strong'), small=document.createElement('small');
      strong.textContent=value; small.textContent=label; box.append(strong,small); $('metrics').append(box);
    });
    $('download').href='workbooks/'+p.file;
    $('download').download=p.file;
    renderTable(); dialog.showModal();
  }
  function renderTable() {
    if (!current) return;
    const columns=specs[current.id].columns;
    const term=$('search').value.trim().toLowerCase(), status=$('status-filter').value;
    let rows=allRows().filter(r=>(!status||r.status===status)&&(!term||Object.values(r).some(v=>String(v??'').toLowerCase().includes(term))));
    if(sortKey) rows.sort((a,b)=>{
      const x=a[sortKey],y=b[sortKey];
      if(x==null)return y==null?0:1;
      if(y==null)return -1;
      return direction*(typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'id'));
    });
    const head=document.createElement('tr');
    columns.forEach(([key,label])=>{
      const th=document.createElement('th'),b=document.createElement('button');
      th.scope='col'; if(sortKey===key)th.setAttribute('aria-sort',direction===1?'ascending':'descending');
      b.textContent=label+(sortKey===key?(direction===1?' ↑':' ↓'):'');
      b.addEventListener('click',()=>{direction=sortKey===key?-direction:1;sortKey=key;renderTable();});
      th.append(b);head.append(th);
    });
    $('table-head').replaceChildren(head);
    const body=$('table-body');body.replaceChildren();
    rows.forEach(r=>{
      const tr=document.createElement('tr');
      columns.forEach(([key,,type])=>{
        const td=document.createElement('td'),v=r[key];
        if(key==='status'){
          const tag=document.createElement('span');tag.className='status'+(['Valid','Lunas'].includes(v)?'':' warn');tag.textContent=v;td.append(tag);
        } else td.textContent=type==='money'?rupiah(v):v==null||v===''?'—':v;
        tr.append(td);
      });
      body.append(tr);
    });
    if(!rows.length){
      const tr=document.createElement('tr'),td=document.createElement('td');
      td.colSpan=columns.length;td.textContent='Tidak ada data yang sesuai.';tr.append(td);body.append(tr);
    }
    $('row-count').textContent='Menampilkan '+rows.length+' dari '+allRows().length+' baris';
  }
  $('search').addEventListener('input',renderTable);
  $('status-filter').addEventListener('change',renderTable);
  $('close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{current=null;if(trigger)trigger.focus();});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  $('copy-intro').addEventListener('click',async()=>{
    const message=(config.name||'Portofolio Data')+' · Data Entry WFH. Domisili '+(config.location||'Bogor')+', tersedia '+(config.availability||'2–4 jam per hari')+'. Layanan meliputi pembersihan data, rekonsiliasi transaksi, dan validasi spreadsheet.';
    try {
      if(!navigator.clipboard)throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message);
      $('copy-message').textContent='Profil singkat berhasil disalin.';
    } catch {
      const area=document.createElement('textarea');area.value=message;area.style.width='100%';area.rows=4;
      $('copy-message').replaceChildren(document.createTextNode('Salin pesan berikut secara manual.'),area);
      area.focus();area.select();
    }
  });
})();
