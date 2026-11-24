import { useState } from 'react';
import { GraduationCap, LogIn, Eye, EyeOff } from 'lucide-react';

export default function Login({ accounts, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const submit = e => {
    e.preventDefault();
    const found = accounts.find(a => a.username === username.trim());
    if (!found || found.password !== password) {
      setError('Username atau password salah.');
      return;
    }
    onLogin(found);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark"><GraduationCap size={24}/></div>
          <div>
            <b>Pengelompokkan Kelas Industri PLN</b>
            <small>SMK Muhammadiyah 3 Surakarta</small>
          </div>
        </div>
        <div className="login-heading">
          <h1>Masuk ke sistem</h1>
          <p>Gunakan akun yang telah terdaftar untuk mengakses aplikasi.</p>
        </div>
        <form onSubmit={submit}>
          <label>
            Username
            <input value={username} onChange={e=>{setUsername(e.target.value);setError('');}} placeholder="Masukkan username" autoFocus/>
          </label>
          <label style={{marginTop:14}}>
            Password
            <div className="pass-wrap">
              <input
                type={showPass?'text':'password'}
                value={password}
                onChange={e=>{setPassword(e.target.value);setError('');}}
                placeholder="Masukkan password"
              />
              <button type="button" className="pass-toggle" onClick={()=>setShowPass(v=>!v)}>
                {showPass?<EyeOff size={15}/>:<Eye size={15}/>}
              </button>
            </div>
          </label>
          {error && <div className="form-error" style={{marginTop:10}}>{error}</div>}
          <button className="primary-btn login-submit" type="submit">
            <LogIn size={16}/> Masuk
          </button>
        </form>
      </div>
    </div>
  );
}
