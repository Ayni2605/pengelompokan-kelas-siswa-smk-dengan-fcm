import { Play, Calculator, CheckCircle2 } from 'lucide-react';
import PageHeading from './PageHeading';
import { fmt } from '../lib/fcm';

export default function Calculation({result,students,params,calculate}){
  return(
    <>
      <PageHeading eyebrow="PROSES ALGORITMA" title="Proses Perhitungan FCM" desc="Jalankan tahapan Fuzzy C-Means dan amati proses iterasi yang terbentuk." action={<button className="primary-btn" onClick={calculate}><Play size={16}/> Jalankan perhitungan</button>}/>
      <div className="panel algorithm-panel">
        <div className="panel-title"><div><h3>Alur algoritma Fuzzy C-Means</h3><p>Urutan proses berdasarkan flowchart pada jurnal.</p></div><span className="muted-tag">FCM • Iteratif</span></div>
        <div className="algorithm-flow">{[['01','Input data','Matriks data X dari nilai produktif dan sikap'],['02','Tentukan parameter','c, m, MaxIter, ξ, P₀, dan iterasi awal'],['03','Matriks partisi awal','Bangkitkan derajat keanggotaan awal secara acak'],['04','Hitung pusat klaster','Hitung titik pusat setiap klaster'],['05','Hitung fungsi objektif','Ukur nilai objektif pada iterasi berjalan'],['06','Perbarui matriks partisi','Hitung derajat keanggotaan yang baru'],['07','Cek kondisi berhenti','Jika belum terpenuhi, ulangi perhitungan']].map((x,i)=><div className="algorithm-step" key={x[0]}><div className="algorithm-no">{x[0]}</div><div><b>{x[1]}</b><small>{x[2]}</small></div>{i<6&&<div className="flow-down">↓</div>}</div>)}</div>
      </div>
      <div className="two-col">
        <div className="panel"><h3>Parameter yang digunakan</h3><div className="param-list"><div><span>Jumlah data</span><b>{students.length} siswa</b></div><div><span>Jumlah klaster</span><b>{params.clusters}</b></div><div><span>Pangkat pembobot</span><b>{params.m}</b></div><div><span>Maksimum iterasi</span><b>{params.maxIter}</b></div><div><span>Error terkecil</span><b>{params.epsilon}</b></div></div></div>
        <div className="panel"><h3>Status perhitungan</h3>
          {result
            ?<><div className="success-status"><CheckCircle2 size={20}/> Perhitungan selesai</div><div className="result-mini"><div><span>Iterasi tercapai</span><b>{result.iteration}</b></div><div><span>Fungsi objektif akhir</span><b>{fmt(result.objective,6)}</b></div><div><span>Perubahan terakhir</span><b>{fmt(result.delta,8)}</b></div></div></>
            :<div className="empty-calc"><div className="empty-icon"><Calculator/></div><b>Belum ada perhitungan</b><p>Klik tombol Jalankan perhitungan untuk memulai proses FCM menggunakan data siswa saat ini.</p></div>}
        </div>
      </div>
      {result&&
        <div className="panel iteration-panel">
          <div className="panel-title"><div><h3>Riwayat iterasi</h3><p>Ringkasan perubahan nilai fungsi objektif dan matriks partisi.</p></div><span className="status-pill">{result.history.length} iterasi</span></div>
          <div className="table-wrap"><table><thead><tr><th>Iterasi</th><th>Fungsi objektif (P)</th><th>Perubahan (ΔU)</th><th>Status</th></tr></thead>
          <tbody>{result.history.map((h,i)=><tr key={h.iteration}><td>{h.iteration}</td><td>{fmt(h.objective,6)}</td><td>{fmt(h.delta,8)}</td><td>{i===result.history.length-1?<span className="badge-green">Terakhir</span>:<span className="muted">Lanjut</span>}</td></tr>)}</tbody></table></div>
        </div>}
    </>
  );
}
