import { useState } from 'react';
import { Plus, Trash2, Info, Eye, EyeOff, Pencil, X } from 'lucide-react';
import PageHeading from './PageHeading';

function EditModal({ account, onClose, onSave }) {
  const [name, setName] = useState(account.name);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const submit = e => {
    e.preventDefault();
    if (!name.trim()) { setError('Nama tidak boleh kosong.'); return; }
    if (password && password.length < 4) { setError('Password minimal 4 karakter.'); return; }
    onSave({ ...account, name: name.trim(), password: password || account.password });
  };

  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div><span className="eyebrow">EDIT AKUN</span><h2>Edit data akun</h2></div>
          <button type="button" className="icon-btn" onClick={onClose}><X/></button>
        </div>
        <label style={{marginBottom:14}}>
          Nama lengkap
          <input value={name} onChange={e => { setName(e.target.value); setError(''); }} placeholder="Nama lengkap"/>
        </label>
        <label>
          Password baru <span style={{fontWeight:400,color:'#9aa4b3'}}>(kosongkan jika tidak diubah)</span>
          <div className="pass-wrap">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="Min. 4 karakter"
            />
            <button type="button" className="pass-toggle" onClick={() => setShowPass(v => !v)}>
              {showPass ? <EyeOff size={14}/> : <Eye size={14}/>}
            </button>
          </div>
        </label>
        {error && <div className="form-error" style={{marginTop:10}}>{error}</div>}
        <div className="modal-actions">
          <button type="button" className="outline-btn" onClick={onClose}>Batal</button>
          <button className="primary-btn" type="submit">Simpan perubahan</button>
        </div>
      </form>
    </div>
  );
}

export default function Accounts({ accounts, setAccounts, toast, onPreviewPemantau }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [level, setLevel] = useState('Pemantau');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [editTarget, setEditTarget] = useState(null);

  const add = () => {
    if (!name.trim() || !username.trim() || !password.trim()) { setError('Nama, username, dan password wajib diisi.'); return; }
    if (accounts.find(a => a.username === username.trim())) { setError('Username sudah digunakan.'); return; }
    if (password.length < 4) { setError('Password minimal 4 karakter.'); return; }
    setAccounts(a => [...a, { name: name.trim(), username: username.trim(), password, level }]);
    setName(''); setUsername(''); setPassword(''); setLevel('Pemantau'); setError('');
    toast('Akun berhasil ditambahkan.');
  };

  const remove = uname => {
    if (uname === 'admin') { toast('Akun admin tidak dapat dihapus.'); return; }
    if (confirm('Hapus akun ini?')) { setAccounts(x => x.filter(a => a.username !== uname)); toast('Akun dihapus.'); }
  };

  const saveEdit = updated => {
    setAccounts(prev => prev.map(a => a.username === updated.username ? updated : a));
    setEditTarget(null);
    toast('Data akun berhasil diperbarui.');
  };

  return (
    <>
      <PageHeading eyebrow="PENGELOLAAN SISTEM" title="Pengaturan Akun" desc="Kelola akun pengguna yang dapat mengakses aplikasi."/>

      <div className="panel">
        <div className="panel-title"><div><h3>Tambah akun baru</h3><p>Buat akun untuk Admin atau Pemantau.</p></div></div>
        <div className="add-account-form">
          <label>Nama lengkap<input value={name} onChange={e=>{setName(e.target.value);setError('');}} placeholder="Contoh: Budi Santoso"/></label>
          <label>Username<input value={username} onChange={e=>{setUsername(e.target.value);setError('');}} placeholder="Contoh: budi"/></label>
          <label>
            Password
            <div className="pass-wrap">
              <input type={showPass?'text':'password'} value={password} onChange={e=>{setPassword(e.target.value);setError('');}} placeholder="Min. 4 karakter"/>
              <button type="button" className="pass-toggle" onClick={()=>setShowPass(v=>!v)}>{showPass?<EyeOff size={14}/>:<Eye size={14}/>}</button>
            </div>
          </label>
          <label>Level akses<select value={level} onChange={e=>setLevel(e.target.value)} className="level-select"><option value="Pemantau">Pemantau</option><option value="Admin">Admin</option></select></label>
        </div>
        {error && <div className="form-error" style={{marginBottom:10}}>{error}</div>}
        <button className="primary-btn" onClick={add}><Plus size={15}/> Tambah akun</button>
      </div>

      <div className="panel">
        <div className="panel-title">
          <div><h3>Daftar akun</h3><p>Semua akun yang terdaftar di sistem.</p></div>
          <span className="muted-tag">{accounts.length} akun</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>No.</th><th>Nama</th><th>Username</th><th>Level</th><th>Aksi</th></tr></thead>
            <tbody>
              {accounts.map((a, i) => (
                <tr key={a.username}>
                  <td>{i+1}</td>
                  <td><b>{a.name}</b></td>
                  <td>{a.username}</td>
                  <td><span className={a.level==='Admin'?'badge-green':'badge-orange'}>{a.level}</span></td>
                  <td>
                    <div className="row-actions">
                      {/* Edit */}
                      <button title="Edit akun" onClick={() => setEditTarget(a)}><Pencil size={14}/></button>
                      {/* Preview sebagai Pemantau */}
                      {a.level === 'Pemantau' && (
                        <button title="Lihat tampilan Pemantau" className="preview-btn" onClick={() => onPreviewPemantau(a)}>
                          <Eye size={14}/>
                        </button>
                      )}
                      {/* Hapus */}
                      <button
                        title="Hapus akun"
                        className="danger-icon"
                        disabled={a.username==='admin'}
                        style={a.username==='admin'?{opacity:.35,cursor:'not-allowed'}:{}}
                        onClick={() => remove(a.username)}
                      ><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="info-note">
        <Info size={17}/>
        <span>Akun <b>admin</b> tidak dapat dihapus. Klik ikon <b>mata</b> untuk melihat tampilan dashboard Pemantau. Pengaturan akun bersifat simulasi di sisi browser.</span>
      </div>

      {editTarget && <EditModal account={editTarget} onClose={() => setEditTarget(null)} onSave={saveEdit}/>}
    </>
  );
}
