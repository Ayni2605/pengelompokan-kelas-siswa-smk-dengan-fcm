import { Users, GraduationCap, BookOpen, ChartNoAxesColumn, Play, Sparkles, ChevronRight, ArrowUpRight } from 'lucide-react';
import PageHeading from './PageHeading';

export default function Dashboard({students,result,industrial,regular,go,calculate,params}){
  const stats=[
    {label:'Total Siswa',value:students.length,sub:'Data siswa terdaftar',icon:Users,tone:'blue'},
    {label:'Kelas Industri PLN',value:result?industrial:'—',sub:result?'Hasil clustering terakhir':'Belum dihitung',icon:GraduationCap,tone:'green'},
    {label:'Kelas Reguler',value:result?regular:'—',sub:result?'Hasil clustering terakhir':'Belum dihitung',icon:BookOpen,tone:'orange'},
    {label:'Jumlah Klaster',value:params.clusters,sub:'Parameter Fuzzy C-Means',icon:ChartNoAxesColumn,tone:'purple'},
  ];
  return(
    <>
      <PageHeading eyebrow="OVERVIEW" title="Dashboard" desc="Ringkasan sistem pengelompokan kelas siswa menggunakan Fuzzy C-Means." action={<button className="primary-btn" onClick={calculate}><Play size={16}/> Jalankan FCM</button>}/>
      <div className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}><div className={`stat-icon ${s.tone}`}><s.icon size={19}/></div><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-sub">{s.sub}</div></div>)}</div>
      <div className="dashboard-grid">
        <div className="panel welcome-panel">
          <div className="panel-top"><div><span className="eyebrow">MULAI ANALISIS</span><h2>Kelompokkan siswa secara lebih terstruktur</h2><p>Gunakan nilai produktif dan nilai sikap kepribadian untuk mengelompokkan siswa ke dalam dua kelas.</p></div><div className="welcome-art"><Sparkles size={35}/></div></div>
          <div className="welcome-meta"><span><b>{students.length}</b> data siswa</span><span><b>2</b> atribut penilaian</span><span><b>2</b> klaster target</span></div>
          <button className="primary-btn" onClick={()=>go('calculation')}>Buka proses perhitungan <ChevronRight size={16}/></button>
        </div>
        <div className="panel params-summary">
          <div className="panel-title"><h3>Parameter FCM</h3><button className="text-btn" onClick={()=>go('parameters')}>Ubah <ArrowUpRight size={14}/></button></div>
          <div className="param-list"><div><span>Jumlah klaster</span><b>{params.clusters}</b></div><div><span>Pangkat pembobot (m)</span><b>{params.m}</b></div><div><span>Maksimum iterasi</span><b>{params.maxIter}</b></div><div><span>Error terkecil (ξ)</span><b>{params.epsilon}</b></div></div>
        </div>
      </div>
      <div className="panel bottom-panel">
        <div className="panel-title"><h3>Gambaran sistem</h3><span className="muted-tag">Alur utama</span></div>
        <div className="steps-row">{[['01','Input data','Nilai produktif & sikap'],['02','Proses FCM','Iterasi dan pusat klaster'],['03','Hasil','Industri PLN / Reguler']].map((x,i)=><div className="step-item" key={x[0]}><div className="step-number">{x[0]}</div><div><b>{x[1]}</b><small>{x[2]}</small></div>{i<2&&<ChevronRight className="step-arrow" size={17}/>}</div>)}</div>
      </div>
    </>
  );
}
