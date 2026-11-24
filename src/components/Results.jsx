import { Play, Download, CheckCircle2, GraduationCap, BookOpen, Calculator, ChartNoAxesColumn, Info, ShieldCheck, ArrowUpRight } from 'lucide-react';
import PageHeading from './PageHeading';
import { fmt, downloadCSV } from '../lib/fcm';

export default function Results({result, onCalculate, onValidation, readOnly}){
  if(!result) return(
    <>
      <PageHeading eyebrow="OUTPUT SISTEM" title="Hasil Pengelompokan" desc="Hasil derajat keanggotaan dan penentuan kelas siswa."/>
      <div className="panel empty-calc large">
        <div className="empty-icon"><ChartNoAxesColumn/></div>
        <b>Belum ada hasil clustering</b>
        <p>{readOnly ? 'Hasil pengelompokan belum tersedia. Hubungi admin untuk menjalankan proses FCM.' : 'Jalankan algoritma FCM terlebih dahulu untuk melihat hasil pengelompokan siswa.'}</p>
        {!readOnly && <button className="primary-btn" onClick={onCalculate}><Play size={16}/> Jalankan FCM</button>}
      </div>
    </>
  );
  const ins=result.results.filter(s=>s.cluster==='industri');
  const reg=result.results.filter(s=>s.cluster==='reguler');
  return(
    <>
      <PageHeading eyebrow="OUTPUT SISTEM" title="Hasil Pengelompokan" desc="Setiap siswa ditempatkan pada klaster dengan derajat keanggotaan tertinggi." action={<button className="outline-btn" onClick={()=>downloadCSV(result.results)}><Download size={16}/> Ekspor CSV</button>}/>
      <div className="result-banner"><div><div className="eyebrow">HASIL CLUSTERING</div><h2>Pengelompokan berhasil dilakukan</h2><p>Algoritma selesai dalam {result.iteration} iterasi dengan perubahan terakhir {fmt(result.delta,8)}.</p></div><div className="banner-check"><CheckCircle2 size={27}/></div></div>
      <div className="stats-grid result-stats">
        <div className="stat-card"><div className="stat-icon green"><GraduationCap/></div><div className="stat-label">Kelas Industri PLN</div><div className="stat-value">{ins.length}<small> siswa</small></div><div className="progress"><span style={{width:`${ins.length/result.results.length*100}%`}}/></div></div>
        <div className="stat-card"><div className="stat-icon orange"><BookOpen/></div><div className="stat-label">Kelas Reguler</div><div className="stat-value">{reg.length}<small> siswa</small></div><div className="progress orange-progress"><span style={{width:`${reg.length/result.results.length*100}%`}}/></div></div>
        <div className="stat-card"><div className="stat-icon purple"><Calculator/></div><div className="stat-label">Iterasi selesai</div><div className="stat-value">{result.iteration}</div><div className="stat-sub">Dari maksimum {result.history.length?Math.max(...result.history.map(h=>h.iteration)):0} iterasi terpakai</div></div>
      </div>
      <div className="two-col">
        <div className="panel"><div className="panel-title"><h3>Pusat klaster akhir</h3><span className="muted-tag">Centroid</span></div><div className="table-wrap"><table><thead><tr><th>Klaster</th><th>Produktif (X1)</th><th>Sikap (X2)</th></tr></thead><tbody>{result.centers.map((v,i)=><tr key={i}><td><span className={`cluster-dot ${v[0]===Math.max(...result.centers.map(x=>x[0]))?'green-dot':'orange-dot'}`}/>{v[0]===Math.max(...result.centers.map(x=>x[0]))?'Industri PLN':'Reguler'}</td><td>{fmt(v[0],4)}</td><td>{fmt(v[1],4)}</td></tr>)}</tbody></table></div></div>
        <div className="panel"><div className="panel-title"><h3>Uji Validitas</h3><span className="muted-tag">Silhouette Coefficient</span></div><div className="validation-cta"><div className="validation-icon"><ShieldCheck size={28}/></div><p>Lihat perhitungan Silhouette Coefficient per siswa, perbandingan dengan jurnal, dan interpretasi kualitas klaster.</p><button className="primary-btn" onClick={onValidation}><ShieldCheck size={15}/> Buka Uji Validitas <ArrowUpRight size={13}/></button></div></div>
      </div>
      <div className="panel">
        <div className="panel-title"><div><h3>Detail derajat keanggotaan</h3><p>Nilai keanggotaan setiap siswa pada dua klaster.</p></div><span className="muted-tag">{result.results.length} siswa</span></div>
        <div className="table-wrap"><table><thead><tr><th>No.</th><th>Nama siswa</th><th>Produktif</th><th>Sikap</th><th>Keanggotaan industri</th><th>Keanggotaan reguler</th><th>Hasil</th></tr></thead>
        <tbody>{result.results.map((s,i)=><tr key={s.id}><td>{i+1}</td><td><b>{s.name}</b></td><td>{s.productive}</td><td>{s.attitude}</td><td>{fmt(s.membershipIndustrial,6)}</td><td>{fmt(s.membershipRegular,6)}</td><td><span className={s.cluster==='industri'?'badge-green':'badge-orange'}>{s.cluster==='industri'?'Industri PLN':'Reguler'}</span></td></tr>)}</tbody></table></div>
      </div>
      <div className="info-note"><Info size={17}/><span><b>Interpretasi:</b> Cluster dengan pusat nilai produktif lebih tinggi diberi label kelas industri PLN, sedangkan cluster dengan pusat nilai produktif lebih rendah diberi label kelas reguler. Pelabelan ini mengikuti identifikasi pada jurnal.</span></div>
    </>
  );
}
