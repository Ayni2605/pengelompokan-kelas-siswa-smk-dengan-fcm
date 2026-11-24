import { User, ShieldCheck, Calendar } from 'lucide-react';
import PageHeading from './PageHeading';

export default function AccountProfile({ user }) {
  return (
    <>
      <PageHeading eyebrow="AKUN SAYA" title="Pengaturan Akun" desc="Informasi akun yang sedang digunakan untuk mengakses aplikasi." />
      <div className="two-col">
        <div className="panel">
          <div className="panel-title"><h3>Informasi akun</h3><span className="status-pill">Aktif</span></div>
          <div className="profile-info-grid">
            <div className="profile-info-row">
              <div className="profile-info-icon"><User size={15}/></div>
              <div>
                <div className="profile-info-label">Nama lengkap</div>
                <div className="profile-info-val">{user.name}</div>
              </div>
            </div>
            <div className="profile-info-row">
              <div className="profile-info-icon"><ShieldCheck size={15}/></div>
              <div>
                <div className="profile-info-label">Username</div>
                <div className="profile-info-val">{user.username}</div>
              </div>
            </div>
            <div className="profile-info-row">
              <div className="profile-info-icon"><Calendar size={15}/></div>
              <div>
                <div className="profile-info-label">Level akses</div>
                <div className="profile-info-val"><span className="badge-orange">{user.level}</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="panel-title"><h3>Hak akses</h3><span className="muted-tag">Pemantau</span></div>
          <div className="access-list">
            {[
              ['Dashboard',           'Lihat ringkasan hasil clustering', '✓'],
              ['Data Siswa',          'Lihat daftar data siswa',          '✓'],
              ['Hasil Pengelompokan', 'Lihat & cetak hasil clustering',   '✓'],
              ['Uji Validitas',       'Lihat Silhouette Coefficient',     '✓'],
              ['Pengaturan FCM',      'Ubah parameter algoritma',         '✗'],
              ['Proses Perhitungan',  'Jalankan algoritma FCM',           '✗'],
              ['Pengaturan Akun',     'Kelola akun pengguna',             '✗'],
            ].map(([label, desc, allowed]) => (
              <div className="access-row" key={label}>
                <div><b>{label}</b><small>{desc}</small></div>
                <span className={allowed==='✓'?'badge-green':'badge-red'}>{allowed==='✓'?'Diizinkan':'Dibatasi'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
