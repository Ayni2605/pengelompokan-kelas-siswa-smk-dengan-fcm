import {
  Users, ChartNoAxesColumn, Settings, GraduationCap, ChevronRight,
  X, CircleHelp, ArrowUpRight, ShieldCheck, LogOut,
  LayoutDashboard, SlidersHorizontal, Calculator
} from 'lucide-react';

const navAdmin = [
  {id:'dashboard',        label:'Dashboard',           icon:LayoutDashboard},
  {id:'students',         label:'Data Siswa',           icon:Users},
  {id:'parameters',       label:'Pengaturan FCM',       icon:SlidersHorizontal},
  {id:'calculation',      label:'Proses Perhitungan',   icon:Calculator},
  {id:'results',          label:'Hasil Pengelompokan',  icon:ChartNoAxesColumn},
  {id:'validation',       label:'Uji Validitas',        icon:ShieldCheck},
  {id:'accounts',         label:'Pengaturan Akun',      icon:Settings},
];

const navPemantau = [
  {id:'dashboard-pemantau', label:'Dashboard',           icon:LayoutDashboard},
  {id:'students',           label:'Data Siswa',           icon:Users},
  {id:'results',            label:'Hasil Pengelompokan',  icon:ChartNoAxesColumn},
  {id:'validation',         label:'Uji Validitas',        icon:ShieldCheck},
  {id:'account-profile',    label:'Pengaturan Akun',      icon:Settings},
];

export const nav = navAdmin;
export { navAdmin, navPemantau };

export default function Sidebar({page, go, mobileOpen, onClose, user, onLogout, isPreview, onExitPreview}){
  const isPemantau = user?.level === 'Pemantau';
  const items = isPemantau ? navPemantau : navAdmin;
  const initial = user?.name?.[0]?.toUpperCase() ?? 'A';

  return(
    <>
      <aside className={`sidebar ${mobileOpen?'open':''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22}/></div>
          <div><b>Pengelompokkan Kelas Industri PLN</b><small>SMK Muhammadiyah 3 Surakarta</small></div>
          <button className="mobile-close" onClick={onClose}><X size={18}/></button>
        </div>
        {isPreview && (
          <div className="preview-banner">
            <span>Mode pratinjau Pemantau</span>
            <button onClick={onExitPreview}>Keluar</button>
          </div>
        )}
        <div className="nav-label">MENU UTAMA</div>
        <nav>
          {items.map(item=>(
            <button key={item.id} className={`nav-item ${page===item.id?'active':''}`} onClick={()=>go(item.id)}>
              <item.icon size={18}/><span>{item.label}</span>
              {page===item.id&&<ChevronRight size={15} className="nav-chevron"/>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {!isPemantau && !isPreview && (
            <div className="help-card">
              <div className="help-icon"><CircleHelp size={17}/></div>
              <b>Butuh bantuan?</b>
              <p>Pelajari cara kerja algoritma Fuzzy C-Means.</p>
              <button onClick={()=>go('calculation')}>Lihat proses <ArrowUpRight size={13}/></button>
            </div>
          )}
          <div className="profile">
            <div className="avatar">{initial}</div>
            <div>
              <b>{user?.name ?? 'Administrator'}</b>
              <small>{isPreview ? 'Pratinjau Pemantau' : (user?.level ?? 'Admin')}</small>
            </div>
            {!isPreview && <button className="logout-btn" title="Keluar" onClick={onLogout}><LogOut size={15}/></button>}
          </div>
        </div>
      </aside>
      {mobileOpen&&<div className="scrim" onClick={onClose}/>}
    </>
  );
}
