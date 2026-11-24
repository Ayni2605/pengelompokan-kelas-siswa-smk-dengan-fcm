import { Play, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeading from './PageHeading';
import { fmt, calcSilhouette } from '../lib/fcm';

function ScoreBar({ value }) {
  const pct = ((value + 1) / 2) * 100;
  const color = value >= 0.7 ? '#36ad7d' : value >= 0.5 ? '#e5a04d' : '#d16d70';
  return (
    <div className="sc-bar-wrap">
      <div className="sc-bar-track">
        <span style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="sc-bar-val" style={{ color }}>{fmt(value, 4)}</span>
    </div>
  );
}

function scLabel(v) {
  if (v >= 0.7) return { text: 'Strong Structure', cls: 'badge-green' };
  if (v >= 0.5) return { text: 'Reasonable Structure', cls: 'badge-orange' };
  if (v >= 0.25) return { text: 'Weak Structure', cls: 'badge-red' };
  return { text: 'No Structure', cls: 'badge-red' };
}

export default function Validation({ result, onCalculate }) {
  if (!result) return (
    <>
      <PageHeading eyebrow="UJI VALIDITAS" title="Uji Validitas (Silhouette Coefficient)" desc="Evaluasi kualitas hasil pengelompokan menggunakan Silhouette Coefficient." />
      <div className="panel empty-calc large">
        <div className="empty-icon"><AlertCircle /></div>
        <b>Belum ada hasil clustering</b>
        <p>Jalankan algoritma FCM terlebih dahulu untuk menghitung nilai Silhouette Coefficient.</p>
        <button className="primary-btn" onClick={onCalculate}><Play size={16} /> Jalankan FCM</button>
      </div>
    </>
  );

  const { scored, global } = calcSilhouette(result.results);
  const label = scLabel(global);

  return (
    <>
      <PageHeading eyebrow="UJI VALIDITAS" title="Uji Validitas (Silhouette Coefficient)" desc="Evaluasi kualitas hasil pengelompokan berdasarkan nilai Silhouette Coefficient setiap siswa." />

      {/* Global score banner */}
      <div className="sc-banner">
        <div>
          <div className="eyebrow">NILAI GLOBAL</div>
          <h2>Silhouette Coefficient</h2>
          <p>Rata-rata nilai s(i) seluruh siswa dari hasil clustering FCM.</p>
        </div>
        <div className="sc-global-box">
          <div className="sc-global-num">{fmt(global, 4)}</div>
          <span className={label.cls}>{label.text}</span>
        </div>
      </div>

      {/* Interpretasi tabel */}
      <div className="two-col">
        <div className="panel">
          <div className="panel-title"><h3>Interpretasi nilai SC</h3><span className="muted-tag">Referensi</span></div>
          <table><thead><tr><th>Rentang nilai</th><th>Interpretasi</th></tr></thead>
            <tbody>
              {[['0,71 – 1,00','Strong Structure'],['0,51 – 0,70','Reasonable Structure'],['0,26 – 0,50','Weak Structure'],['≤ 0,25','No Structure']].map(([r,i])=>(
                <tr key={r}><td>{r}</td><td>{i}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel">
          <div className="panel-title"><h3>Rumus Silhouette Coefficient</h3><span className="muted-tag">Formula</span></div>
          <div className="formula-box" style={{ marginTop: 8 }}>
            <b>Untuk setiap data i:</b>
            <div style={{ fontSize: 13 }}>s(i) = (b(i) − a(i)) / max(a(i), b(i))</div>
            <small style={{ marginTop: 6, display: 'block' }}>a(i) = rata-rata jarak ke sesama klaster</small>
            <small>b(i) = rata-rata jarak ke klaster terdekat lainnya</small>
          </div>
          <div className="formula-box">
            <b>Nilai global SC:</b>
            <div style={{ fontSize: 13 }}>SC = (1/n) Σ s(i)</div>
            <small>n = jumlah total data siswa</small>
          </div>
        </div>
      </div>

      {/* Perbandingan dengan jurnal */}
      <div className="panel">
        <div className="panel-title">
          <div><h3>Perbandingan dengan jurnal</h3><p>Nilai prototype vs nilai yang dilaporkan jurnal TIKomSiN (2024).</p></div>
        </div>
        <div className="sc-compare-grid">
          <div className="sc-compare-card prototype">
            <div className="sc-compare-label">Prototype (dihitung)</div>
            <div className="sc-compare-num">{fmt(global, 4)}</div>
            <span className={label.cls}>{label.text}</span>
          </div>
          <div className="sc-compare-sep">vs</div>
          <div className="sc-compare-card jurnal">
            <div className="sc-compare-label">Jurnal TIKomSiN</div>
            <div className="sc-compare-num">0,8100</div>
            <span className="badge-green">Strong Structure</span>
          </div>
        </div>
        <div className="info-note" style={{ marginTop: 14 }}>
          <Info size={17} />
          <span>Perbedaan nilai dapat terjadi karena inisialisasi matriks partisi awal yang berbeda. Prototype menggunakan seed deterministik untuk konsistensi, namun angka keanggotaan rinci dapat berbeda dari tabel jurnal.</span>
        </div>
      </div>

      {/* Tabel per siswa */}
      <div className="panel">
        <div className="panel-title">
          <div><h3>Nilai Silhouette per siswa</h3><p>Nilai a(i), b(i), dan s(i) untuk setiap data siswa.</p></div>
          <span className="muted-tag">{scored.length} siswa</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Nama siswa</th>
                <th>Klaster</th>
                <th>a(i) — intra</th>
                <th>b(i) — inter</th>
                <th>s(i)</th>
                <th>Visualisasi</th>
              </tr>
            </thead>
            <tbody>
              {scored.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td><b>{s.name}</b></td>
                  <td><span className={s.cluster === 'industri' ? 'badge-green' : 'badge-orange'}>{s.cluster === 'industri' ? 'Industri PLN' : 'Reguler'}</span></td>
                  <td>{fmt(s.a, 4)}</td>
                  <td>{fmt(s.b, 4)}</td>
                  <td><b style={{ color: s.sc >= 0.7 ? '#249568' : s.sc >= 0.5 ? '#b07a2a' : '#c45c5c' }}>{fmt(s.sc, 4)}</b></td>
                  <td style={{ minWidth: 140 }}><ScoreBar value={s.sc} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-bottom">
          <span>Rata-rata global: <b>{fmt(global, 4)}</b></span>
          <span><CheckCircle2 size={11} style={{ marginRight: 4 }} />{label.text}</span>
        </div>
      </div>
    </>
  );
}
