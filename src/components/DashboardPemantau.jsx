import { Users, GraduationCap, BookOpen, ShieldCheck, ChevronRight, Download } from 'lucide-react';
import PageHeading from './PageHeading';
import { fmt, downloadCSV, calcSilhouette } from '../lib/fcm';

export default function DashboardPemantau({ students, result, go }) {
  const ins = result?.results.filter(s => s.cluster === 'industri') ?? [];
  const reg = result?.results.filter(s => s.cluster === 'reguler') ?? [];
  const sc = result ? calcSilhouette(result.results) : null;

  const stats = [
    { label: 'Total Siswa', value: students.length, sub: 'Data terdaftar', icon: Users, tone: 'blue' },
    { label: 'Kelas Industri PLN', value: result ? ins.length : '—', sub: result ? 'Hasil clustering' : 'Belum ada hasil', icon: GraduationCap, tone: 'green' },
    { label: 'Kelas Reguler', value: result ? reg.length : '—', sub: result ? 'Hasil clustering' : 'Belum ada hasil', icon: BookOpen, tone: 'orange' },
    { label: 'Silhouette Coefficient', value: sc ? fmt(sc.global, 3) : '—', sub: sc ? 'Strong Structure' : 'Belum ada hasil', icon: ShieldCheck, tone: 'purple' },
  ];

  return (
    <>
      <PageHeading
        eyebrow="OVERVIEW"
        title="Dashboard"
        desc="Ringkasan hasil pengelompokan kelas siswa."
        action={result && <button className="outline-btn" onClick={() => downloadCSV(result.results)}><Download size={15}/> Ekspor CSV</button>}
      />

      <div className="stats-grid">
        {stats.map(s => (
          <div className="stat-card" key={s.label}>
            <div className={`stat-icon ${s.tone}`}><s.icon size={19}/></div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {result ? (
        <>
          {/* Ringkasan klaster */}
          <div className="two-col">
            <div className="panel">
              <div className="panel-title"><h3>Pusat klaster akhir</h3><span className="muted-tag">Centroid</span></div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Klaster</th><th>Produktif (X1)</th><th>Sikap (X2)</th></tr></thead>
                  <tbody>{result.centers.map((v, i) => (
                    <tr key={i}>
                      <td><span className={`cluster-dot ${v[0] === Math.max(...result.centers.map(x => x[0])) ? 'green-dot' : 'orange-dot'}`}/>{v[0] === Math.max(...result.centers.map(x => x[0])) ? 'Industri PLN' : 'Reguler'}</td>
                      <td>{fmt(v[0], 4)}</td>
                      <td>{fmt(v[1], 4)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
            <div className="panel">
              <div className="panel-title"><h3>Ringkasan iterasi</h3><span className="muted-tag">FCM</span></div>
              <div className="param-list">
                <div><span>Iterasi selesai</span><b>{result.iteration}</b></div>
                <div><span>Fungsi objektif akhir</span><b>{fmt(result.objective, 6)}</b></div>
                <div><span>Perubahan terakhir (ΔU)</span><b>{fmt(result.delta, 8)}</b></div>
                {sc && <div><span>Silhouette Coefficient</span><b style={{color:'#249568'}}>{fmt(sc.global, 4)}</b></div>}
              </div>
            </div>
          </div>

          {/* Tabel hasil ringkas */}
          <div className="panel">
            <div className="panel-title">
              <div><h3>Hasil pengelompokan siswa</h3><p>Ringkasan kelas setiap siswa berdasarkan derajat keanggotaan tertinggi.</p></div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <span className="muted-tag">{result.results.length} siswa</span>
                <button className="outline-btn" onClick={() => go('results')}><ChevronRight size={14}/> Detail</button>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>No.</th><th>Nama siswa</th><th>Produktif</th><th>Sikap</th><th>Kelas</th></tr></thead>
                <tbody>{result.results.map((s, i) => (
                  <tr key={s.id}>
                    <td>{i + 1}</td>
                    <td><b>{s.name}</b></td>
                    <td>{s.productive}</td>
                    <td>{s.attitude}</td>
                    <td><span className={s.cluster === 'industri' ? 'badge-green' : 'badge-orange'}>{s.cluster === 'industri' ? 'Industri PLN' : 'Reguler'}</span></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="panel empty-calc large">
          <div className="empty-icon"><GraduationCap/></div>
          <b>Belum ada hasil clustering</b>
          <p>Hasil pengelompokan belum tersedia. Hubungi admin untuk menjalankan proses FCM.</p>
        </div>
      )}
    </>
  );
}
