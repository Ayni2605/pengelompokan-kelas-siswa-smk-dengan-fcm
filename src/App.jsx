import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Menu } from 'lucide-react';

import { initialStudents, defaults, runFCM } from './lib/fcm';
import Login from './components/Login';
import Sidebar, { navAdmin, navPemantau } from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DashboardPemantau from './components/DashboardPemantau';
import Students, { StudentModal } from './components/Students';
import Parameters from './components/Parameters';
import Calculation from './components/Calculation';
import Results from './components/Results';
import Validation from './components/Validation';
import Accounts from './components/Accounts';
import AccountProfile from './components/AccountProfile';

const defaultAccounts = [{name:'Administrator', username:'admin', password:'admin123', level:'Admin'}];

const allNavLabels = [
  ...navAdmin,
  {id:'account-profile',    label:'Pengaturan Akun'},
  {id:'dashboard-pemantau', label:'Dashboard'},
].reduce((m,n)=>{m[n.id]=n.label;return m;},{});

export default function App(){
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [previewUser, setPreviewUser] = useState(null); // admin preview as pemantau
  const [page, setPage] = useState('dashboard');
  const [students, setStudents] = useState(()=>{try{return JSON.parse(localStorage.getItem('fcm-students'))||initialStudents}catch{return initialStudents}});
  const [params, setParams] = useState(()=>{try{return{...defaults,...JSON.parse(localStorage.getItem('fcm-params'))}}catch{return defaults}});
  const [result, setResult] = useState(null);
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [accounts, setAccounts] = useState(()=>{
    try{const s=JSON.parse(localStorage.getItem('fcm-accounts'));return s?.length?s:defaultAccounts;}catch{return defaultAccounts;}
  });

  useEffect(()=>localStorage.setItem('fcm-students',JSON.stringify(students)),[students]);
  useEffect(()=>localStorage.setItem('fcm-params',JSON.stringify(params)),[params]);
  useEffect(()=>localStorage.setItem('fcm-accounts',JSON.stringify(accounts)),[accounts]);
  useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(''),2800);return()=>clearTimeout(t);}},[toast]);

  const filtered = useMemo(()=>students.filter(s=>s.name.toLowerCase().includes(query.toLowerCase())||String(s.id).includes(query)),[students,query]);
  const industrial = result?.results.filter(s=>s.cluster==='industri').length ?? 0;
  const regular    = result?.results.filter(s=>s.cluster==='reguler').length ?? 0;

  // Effective user: previewUser overrides currentUser for UI rendering
  const effectiveUser = previewUser ?? currentUser;
  const isPemantau = effectiveUser?.level === 'Pemantau';
  const isPreview = previewUser !== null;

  const go = (id)=>{setPage(id);setMobileOpen(false);};

  const handleLogin = (user)=>{
    setCurrentUser(user); setLoggedIn(true);
    setPage(user.level==='Pemantau' ? 'dashboard-pemantau' : 'dashboard');
    setToast(`Selamat datang, ${user.name}!`);
  };

  const handleLogout = ()=>{
    if(confirm('Yakin ingin keluar dari sistem?')){
      setLoggedIn(false); setCurrentUser(null); setPreviewUser(null);
      setPage('dashboard'); setMobileOpen(false);
    }
  };

  const handlePreviewPemantau = (user)=>{
    setPreviewUser(user);
    setPage('dashboard-pemantau');
    setMobileOpen(false);
    setToast(`Pratinjau tampilan: ${user.name}`);
  };

  const handleExitPreview = ()=>{
    setPreviewUser(null);
    setPage('accounts');
    setToast('Keluar dari mode pratinjau.');
  };

  const calculate = ()=>{
    try{
      if(students.length===0) throw new Error('Tambahkan data siswa terlebih dahulu.');
      const r = runFCM(students,params);
      setResult(r); setPage('results'); setToast('Perhitungan FCM berhasil dijalankan.');
    }catch(e){setToast(e.message);}
  };

  const resetData = ()=>{
    if(confirm('Kembalikan data ke 26 siswa sesuai jurnal?')){
      setStudents(initialStudents); setResult(null); setToast('Data jurnal berhasil dipulihkan.');
    }
  };

  const saveStudent = (data)=>{
    if(modal?.mode==='edit') setStudents(prev=>prev.map(s=>s.id===data.id?data:s));
    else setStudents(prev=>[...prev,{...data,id:Math.max(0,...prev.map(s=>s.id))+1}]);
    setModal(null); setResult(null); setToast('Data siswa berhasil disimpan.');
  };

  const deleteStudent = (id)=>{
    if(confirm('Hapus data siswa ini?')){
      setStudents(prev=>prev.filter(s=>s.id!==id)); setResult(null); setToast('Data siswa dihapus.');
    }
  };

  if(!loggedIn) return(
    <>
      <Login accounts={accounts} onLogin={handleLogin}/>
      {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </>
  );

  return(
    <div className="app-shell">
      <Sidebar
        page={page} go={go} mobileOpen={mobileOpen} onClose={()=>setMobileOpen(false)}
        user={effectiveUser} onLogout={handleLogout}
        isPreview={isPreview} onExitPreview={handleExitPreview}
      />
      <main className="main-area">
        <header className="topbar">
          <button className="menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button>
          <div className="breadcrumb">Aplikasi <span>/</span> <b>{allNavLabels[page] ?? page}</b></div>
          <div className="top-actions">
            <span className="year-chip"><span className="live-dot"/> Tahun Ajaran {params.year}</span>
            <div className="avatar small">{effectiveUser?.name?.[0]?.toUpperCase() ?? 'A'}</div>
          </div>
        </header>
        <div className="content">
          {/* Admin-only */}
          {!isPemantau && page==='dashboard'   && <Dashboard students={students} result={result} industrial={industrial} regular={regular} go={go} calculate={calculate} params={params}/>}
          {!isPemantau && page==='parameters'  && <Parameters params={params} setParams={setParams} onSave={()=>setToast('Parameter berhasil disimpan.')}/>}
          {!isPemantau && page==='calculation' && <Calculation result={result} students={students} params={params} calculate={calculate}/>}
          {!isPemantau && page==='accounts'    && <Accounts accounts={accounts} setAccounts={setAccounts} toast={setToast} onPreviewPemantau={handlePreviewPemantau}/>}
          {/* Shared */}
          {page==='students'    && <Students students={filtered} allCount={students.length} query={query} setQuery={setQuery} onAdd={!isPemantau?()=>setModal({mode:'add'}):null} onEdit={!isPemantau?s=>setModal({mode:'edit',student:s}):null} onDelete={!isPemantau?deleteStudent:null} resetData={!isPemantau?resetData:null} readOnly={isPemantau}/>}
          {page==='results'     && <Results result={result} onCalculate={!isPemantau?calculate:null} onValidation={()=>go('validation')} readOnly={isPemantau}/>}
          {page==='validation'  && <Validation result={result} onCalculate={!isPemantau?calculate:null}/>}
          {/* Pemantau / Preview */}
          {isPemantau && page==='dashboard-pemantau' && <DashboardPemantau students={students} result={result} go={go}/>}
          {isPemantau && page==='account-profile'    && <AccountProfile user={effectiveUser}/>}
        </div>
        <footer className="footer">FCM Classify <span>•</span> Prototype pembelajaran berdasarkan jurnal TIKomSiN (2024)</footer>
      </main>
      {modal&&<StudentModal mode={modal.mode} student={modal.student} onClose={()=>setModal(null)} onSave={saveStudent}/>}
      {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </div>
  );
}
