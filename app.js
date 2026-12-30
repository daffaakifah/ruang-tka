const DURASI = 70 * 60 * 1000;   // 70 menit
const MINIMAL = 20;              // minimal soal terjawab untuk kirim manual
const KEY = 'ruangtka-simulasi1';
const L = 'ABCD';
const app = document.getElementById('app');

// ---------- penyimpanan di perangkat ----------
let storageOk = true;
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch (e) { storageOk = false; return {}; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { storageOk = false; }
}
let S = Object.assign({ attempt: null, history: [], code: null }, load());
let unlocked = false;

// ---------- penilaian ----------
const isMulti = q => q.type === 'bs' || q.type === 'mt';
function isEmpty(q, a) {
  if (a === undefined || a === null) return true;
  if (q.type === 'pg') return false;
  return isMulti(q) ? a.every(v => v === null) : a.length === 0;
}
// soal pernyataan dihitung terjawab jika SEMUA pernyataan diisi
function isDone(q, a) {
  return !isEmpty(q, a) && (!isMulti(q) || a.every(v => v !== null));
}
function status(q, a) {
  if (isEmpty(q, a)) return 'kosong';
  let ok;
  if (q.type === 'pg') ok = a === q.key;
  else if (q.type === 'pgk') ok = a.length === q.key.length && q.key.every(k => a.includes(k));
  else ok = q.key.every((k, i) => a[i] === k);
  return ok ? 'benar' : 'salah';
}
const answered = () => SOAL.filter(q => isDone(q, S.attempt.answers[q.id])).length;

// ---------- alur ujian ----------
function start() {
  if (!confirm('Mulai simulasi? Timer 70 menit langsung berjalan dan tidak bisa dijeda.')) return;
  S.attempt = { answers: {}, flags: {}, idx: 0, deadline: Date.now() + DURASI };
  unlocked = false;
  save(); go('simulasi');
}
function finish(byTime) {
  if (!S.attempt) return;
  S.history.push({ answers: S.attempt.answers, date: Math.min(Date.now(), S.attempt.deadline), byTime });
  S.attempt = null;
  if (!S.code) S.code = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X');
  save(); go('hasil');
}
function submit() {
  if (Date.now() >= S.attempt.deadline) return finish(true);
  if (answered() < MINIMAL) return;
  const sisa = SOAL.length - answered();
  if (confirm(sisa ? `Masih ada ${sisa} soal yang belum lengkap. Tetap kirim?` : 'Kirim jawaban sekarang?')) finish(false);
}
function pick(i, v) {
  const a = S.attempt; if (!a) return;
  if (Date.now() >= a.deadline) return finish(true);
  const q = SOAL[a.idx];
  if (q.type === 'pg') a.answers[q.id] = i;
  else if (q.type === 'pgk') {
    const cur = a.answers[q.id] || [];
    a.answers[q.id] = cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i];
  } else {
    const cur = a.answers[q.id] || q.key.map(() => null);
    cur[i] = v; a.answers[q.id] = cur;
  }
  save(); render();
}
function jump(i) { S.attempt.idx = i; save(); render(); }
function flag() {
  const a = S.attempt, id = SOAL[a.idx].id;
  a.flags[id] = !a.flags[id]; save(); render();
}

// ---------- tampilan bantu ----------
const table = t => `<div class="scroll"><table><tr>${t.columns.map(c => `<th>${c}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;

function diagram(n, pairs) {
  const y = i => 45 + i * 40;
  const dots = ['1', '2', '3'].map((v, i) => `<text x="30" y="${y(i) + 5}">${v}</text><text x="140" y="${y(i) + 5}">${'abc'[i]}</text>`).join('');
  const lines = pairs.map(([f, t]) => `<line x1="45" y1="${y(f)}" x2="130" y2="${y(t)}" stroke="#2447d5" stroke-width="2" marker-end="url(#p${n})"/>`).join('');
  return `<figure><svg width="170" height="150" role="img" aria-label="Diagram ${n}: ${pairs.map(([f, t]) => `${f + 1} ke ${'abc'[t]}`).join(', ')}"><defs><marker id="p${n}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2447d5"/></marker></defs><ellipse cx="33" cy="85" rx="26" ry="62" fill="none" stroke="#14285a"/><ellipse cx="143" cy="85" rx="26" ry="62" fill="none" stroke="#14285a"/><text x="28" y="15">A</text><text x="138" y="15">B</text>${dots}${lines}</svg><figcaption>Diagram ${n}</figcaption></figure>`;
}

function stem(q) {
  let h = '';
  if (q.passage) {
    const p = BACAAN[q.passage];
    h += `<div class="passage"><h3>${p.title}</h3><p>${p.content}</p>${table(p.table)}${p.note ? `<p>${p.note}</p>` : ''}</div>`;
  }
  h += `<p>${q.text}</p>`;
  if (q.table) h += table(q.table);
  if (q.diagram) h += `<div class="diagrams">${diagram(1, [[0,0],[1,1],[2,2]])}${diagram(2, [[0,0],[0,1],[1,2],[2,0]])}${diagram(3, [[0,0],[1,1]])}</div>`;
  return h;
}
const labels = q => q.type === 'mt' ? ['Mungkin', 'Tidak mungkin'] : ['Benar', 'Salah'];

function inputs(q, a) {
  if (isMulti(q)) return `<p><small>Tentukan jawaban untuk setiap pernyataan.</small></p>` + q.statements.map((s, i) =>
    `<div class="st"><p>${i + 1}. ${s}</p>${[true, false].map((v, j) => `<button class="${a && a[i] === v ? 'sel' : ''}" aria-pressed="${!!a && a[i] === v}" onclick="pick(${i},${v})">${labels(q)[j]}</button>`).join('')}</div>`).join('');
  const multi = q.type === 'pgk';
  return `<p><small>${multi ? 'Pilih semua jawaban yang benar (bisa lebih dari satu).' : 'Pilih satu jawaban.'}</small></p>` + q.options.map((o, i) => {
    const sel = multi ? !!a && a.includes(i) : a === i;
    return `<button class="opt ${multi ? 'sq' : ''} ${sel ? 'sel' : ''}" aria-pressed="${sel}" onclick="pick(${i})"><b>${L[i]}</b><span>${o}</span></button>`;
  }).join('');
}
function answerText(q, a) {
  if (isEmpty(q, a)) return 'Tidak dijawab';
  if (q.type === 'pg') return `${L[a]}. ${q.options[a]}`;
  if (q.type === 'pgk') return [...a].sort().map(i => `${L[i]}. ${q.options[i]}`).join('; ');
  return a.map((v, i) => `${i + 1}) ${v === null ? 'kosong' : labels(q)[v ? 0 : 1]}`).join(', ');
}

// ---------- nama pengguna ----------
const aman = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tanyaNama = () => `<div class="card"><h2>Siapa namamu?</h2>
  <input id="nama" maxlength="30" aria-label="Nama" autocomplete="given-name" style="font-family:inherit;text-transform:none" onkeydown="if(event.key==='Enter')simpanNama()">
  <button onclick="simpanNama()">Masuk</button><p id="err" class="no" role="alert"></p></div>`;
function simpanNama() {
  const nama = document.getElementById('nama').value.trim();
  if (!nama) { document.getElementById('err').textContent = 'Isi namamu dulu.'; return; }
  S.name = nama; save(); render();
}
function gantiNama() { S.name = ''; save(); render(); }

// ---------- halaman ----------
const pages = {
  beranda() {
    return `<h1>Hai, ${aman(S.name || 'teman')}!</h1>
    <p><button class="alt" onclick="gantiNama()">Ganti nama</button></p>
    <h2>Simulasi TKA Matematika SMP</h2>
    <p>30 soal, 70 menit. Setelah selesai, lihat nilai dan peta pemahamanmu.</p>
    <p><a class="btn" href="#simulasi">${S.attempt ? 'Lanjutkan simulasi' : 'Buka Simulasi 1'}</a></p>
    <div class="card"><h2>Aturan</h2><ul>
    <li>Pilihan ganda: pilih satu. Pilihan ganda kompleks: pilih semua yang benar.</li>
    <li>Benar/salah dan mungkin/tidak mungkin: isi setiap pernyataan.</li>
    <li>Satu nomor bernilai benar hanya jika seluruh jawabannya tepat.</li>
    <li>Jawaban bisa dikirim setelah minimal ${MINIMAL} soal terjawab lengkap. Jika waktu habis, jawaban terkirim dan dinilai otomatis.</li>
    <li>Progres tersimpan di perangkat dan browser ini, tanpa login.</li></ul></div>
    ${storageOk ? '' : '<p class="no">Browser ini memblokir penyimpanan, progres akan hilang saat halaman ditutup.</p>'}`;
  },
  simulasi() {
    const a = S.attempt;
    if (!a) return `<div class="card"><h2>Simulasi 1, level pemula</h2><p>Siapkan kertas coretan. Waktu 70 menit mulai dihitung saat tombol ditekan.</p><button onclick="start()">Mulai simulasi</button></div>`;
    const q = SOAL[a.idx], n = answered();
    return `<div class="exam">
    <section class="card">
      <div class="row"><h2>Soal ${a.idx + 1} dari ${SOAL.length}</h2><small>${q.cat}</small></div>
      ${stem(q)}${inputs(q, a.answers[q.id])}
      <div class="row" style="margin-top:18px">
        <button class="alt" onclick="jump(${a.idx - 1})" ${a.idx === 0 ? 'disabled' : ''}>Sebelumnya</button>
        <button class="alt" onclick="flag()">${a.flags[q.id] ? 'Hapus tanda ragu' : 'Tandai ragu'}</button>
        <button onclick="jump(${a.idx + 1})" ${a.idx === SOAL.length - 1 ? 'disabled' : ''}>Berikutnya</button>
      </div>
    </section>
    <aside class="side">
      <div class="card clock"><div class="timer" id="timer" role="timer"></div></div>
      <div class="card panel"><div>${n} soal terjawab</div>
      <div class="nums">${SOAL.map((s, i) => `<button class="${isDone(s, a.answers[s.id]) ? 'done' : ''} ${a.flags[s.id] ? 'flag' : ''} ${i === a.idx ? 'now' : ''}" onclick="jump(${i})">${i + 1}</button>`).join('')}</div>
      <p><small>Biru: terjawab. Kuning: ragu-ragu.</small></p>
      <button style="width:100%" onclick="submit()" ${n < MINIMAL ? 'disabled' : ''}>${n < MINIMAL ? `Jawab ${MINIMAL - n} soal lagi` : 'Kirim jawaban'}</button></div>
    </aside></div>`;
  },
  hasil() {
    const h = S.history[S.history.length - 1];
    if (!h) return `<div class="card"><h2>Belum ada hasil</h2><p>Selesaikan simulasi terlebih dahulu.</p><a class="btn" href="#simulasi">Buka simulasi</a></div>`;
    const res = SOAL.map(q => ({ q, s: status(q, h.answers[q.id]) }));
    const count = s => res.filter(r => r.s === s).length;
    const cats = [...new Set(SOAL.map(q => q.cat))].map(c => {
      const list = res.filter(r => r.q.cat === c);
      const b = list.filter(r => r.s === 'benar').length;
      return { c, b, t: list.length, p: Math.round(b / list.length * 100) };
    });
    const level = p => p >= 80 ? 'Sudah dikuasai' : p >= 60 ? 'Cukup, perlu latihan' : 'Perlu dipelajari lagi';
    return `<h1>Hasil simulasi ${aman(S.name || '')}</h1><p>${new Date(h.date).toLocaleString('id-ID')}${h.byTime ? ', terkirim otomatis karena waktu habis' : ''}</p>
    <div class="stats">
      <div class="card"><div class="big">${Math.round(count('benar') / SOAL.length * 100)}</div>Nilai</div>
      <div class="card ok"><div class="big">${count('benar')}</div>Benar</div>
      <div class="card no"><div class="big">${count('salah')}</div>Salah</div>
      <div class="card empty"><div class="big">${count('kosong')}</div>Kosong</div>
    </div>
    <div class="card"><h2>Peta pemahaman per materi</h2>${cats.map(x => `<p><b>${x.c}</b>: ${x.b}/${x.t} (${x.p}%). ${level(x.p)}</p><div class="bar"><i style="width:${x.p}%"></i></div>`).join('')}</div>
    <div class="card"><h2>Peta per soal</h2><p><small>Hijau benar, merah salah, abu-abu kosong.</small></p>
    <div class="map">${res.map(r => `<div class="cell ${r.s}"><b>${r.q.id}. ${r.s}</b><br>${r.q.topic}</div>`).join('')}</div></div>
    <div class="card"><h2>Kode pembahasan</h2><p>Catat kode ini untuk membuka halaman pembahasan.</p><p class="code">${S.code}</p><p><a class="btn" href="#pembahasan">Buka pembahasan</a> <a class="btn alt" href="#simulasi">Ulangi simulasi</a></p></div>
    ${S.history.length > 1 ? `<div class="card"><h2>Riwayat nilai</h2>${S.history.map((x, i) => `<div>Percobaan ${i + 1}: <b>${Math.round(SOAL.filter(q => status(q, x.answers[q.id]) === 'benar').length / SOAL.length * 100)}</b></div>`).join('')}</div>` : ''}`;
  },
  pembahasan() {
    const h = S.history[S.history.length - 1];
    if (!h || S.attempt) return `<div class="card"><h2>Pembahasan terkunci</h2><p>${S.attempt ? 'Selesaikan simulasi yang sedang berjalan.' : 'Kerjakan simulasi sampai selesai terlebih dahulu.'}</p><a class="btn" href="#simulasi">Ke simulasi</a></div>`;
    if (!unlocked) return `<div class="card"><h2>Masukkan kode pembahasan</h2><p>Kode ada di bagian bawah halaman Hasil.</p><input id="kode" maxlength="6" aria-label="Kode pembahasan" autocomplete="off"> <button onclick="unlock()">Buka</button><p id="err" class="no" role="alert"></p></div>`;
    return `<h1>Pembahasan</h1>` + SOAL.map(q => {
      const s = status(q, h.answers[q.id]);
      return `<article class="card"><h3>Soal ${q.id}: ${q.topic}</h3>${stem(q)}
      ${q.options ? `<ol type="A">${q.options.map(o => `<li>${o}</li>`).join('')}</ol>` : `<ol>${q.statements.map(x => `<li>${x}</li>`).join('')}</ol>`}
      <p class="${s === 'benar' ? 'ok' : s === 'salah' ? 'no' : 'empty'}"><b>Jawabanmu (${s}):</b> ${answerText(q, h.answers[q.id])}</p>
      <p><b>Kunci:</b> ${answerText(q, q.key)}</p><p><b>Pembahasan:</b> ${q.explain}</p></article>`;
    }).join('');
  },
  materi() {
    const m = {
      'Bilangan': ['aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'Harga setelah diskon = (100% − diskon) × harga label', 'Cashback = persen × belanja, tidak melebihi batas maksimal'],
      'Aljabar': ['Fungsi: setiap anggota domain punya tepat satu pasangan', 'Fungsi linear f(x) = ax + b, dengan a = perubahan y ÷ perubahan x', 'Tanda pertidaksamaan dibalik jika dikali atau dibagi bilangan negatif'],
      'Geometri dan Pengukuran': ['Pythagoras: c² = a² + b²', 'Sudut berpelurus berjumlah 180°', 'Volume balok = p × l × t, dan 1 dm³ = 1 liter'],
      'Data dan Peluang': ['Mean = jumlah data ÷ banyak data', 'Modus = data yang paling sering muncul', 'Peluang = kejadian yang diinginkan ÷ semua kemungkinan', '|A ∪ B| = |A| + |B| − |A ∩ B|']
    };
    return `<h1>Rangkuman materi</h1>` + Object.entries(m).map(([k, v]) => `<div class="card"><h2>${k}</h2><ul>${v.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  }
};

function unlock() {
  if (document.getElementById('kode').value.trim().toUpperCase() === S.code) { unlocked = true; render(); }
  else document.getElementById('err').textContent = 'Kode salah. Cek lagi di halaman Hasil.';
}
const page = () => pages[location.hash.slice(1)] ? location.hash.slice(1) : 'beranda';
function render() {
  app.innerHTML = !S.name && !S.attempt ? tanyaNama() : pages[page()](); // ujian berjalan tidak diganggu
  document.querySelectorAll('nav a').forEach(x => x.classList.toggle('on', x.hash === '#' + page()));
  tick();
}
function go(p) {
  if (page() === p) render(); else location.hash = p;
  window.scrollTo(0, 0);
}
function tick() {
  if (!S.attempt) return;
  const ms = S.attempt.deadline - Date.now();
  if (ms <= 0) return finish(true);   // otomatis terkirim, juga jika halaman sempat ditutup
  const el = document.getElementById('timer');
  if (el) {
    const d = Math.ceil(ms / 1000);
    el.textContent = `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`;
    el.classList.toggle('low', d <= 300);
  }
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
window.addEventListener('storage', () => location.reload()); // sinkron antar-tab
setInterval(tick, 500);
render();
