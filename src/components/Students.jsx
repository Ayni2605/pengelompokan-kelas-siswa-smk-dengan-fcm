import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, RotateCcw, Info, X } from 'lucide-react';
import PageHeading from './PageHeading';

export function StudentModal({mode,student,onClose,onSave}){
  const [name,setName]=useState(student?.name||'');
  const [productive,setProductive]=useState(student?.productive??'');
  const [attitude,setAttitude]=useState(student?.attitude??'');
  const [error,setError]=useState('');
  const submit=e=>{
    e.preventDefault();
    if(!name.trim()||productive===''||attitude===''){setError('Semua kolom wajib diisi.');return;}
    if(Number(productive)<0||Number(productive)>100||Number(attitude)<0||Number(attitude)>100){setError('Nilai harus berada pada rentang 0–100.');return;}
    onSave({id:student?.id,name:name.trim(),productive:Number(productive),attitude:Number(attitude)});
  };
  return(
    <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
      <form className="modal" onSubmit={submit}>
        <div className="modal-head"><div><span className="eyebrow">DATA SISWA</span><h2>{mode==='edit'?'Edit data siswa':'Tambah siswa'}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X/></button></div>
        <label>Nama siswa<input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Siswa 27"/></label>
        <div className="form-grid">
          <label>Nilai produktif (X1)<input type="number" min="0" max="100" value={productive} onChange={e=>setProductive(e.target.value)} placeholder="0–100"/></label>
          <label>Nilai sikap (X2)<input type="number" min="0" max="100" value={attitude} onChange={e=>setAttitude(e.target.value)} placeholder="0–100"/></label>
        </div>
        {error&&<div className="form-error">{error}</div>}
        <div className="modal-actions"><button type="button" className="outline-btn" onClick={onClose}>Batal</button><button className="primary-btn" type="submit">Simpan data</button></div>
      </form>
    </div>
  );
}

export default function Students({students,allCount,query,setQuery,onAdd,onEdit,onDelete,resetData,readOnly}){
  return(
    <>
      <PageHeading
        eyebrow="MANAJEMEN DATA"
        title="Data Siswa"
        desc="Kelola data nilai produktif dan nilai sikap kepribadian siswa."
        action={!readOnly&&<button className="primary-btn" onClick={onAdd}><Plus size={16}/> Tambah siswa</button>}
      />
      <div className="panel">
        <div className="table-toolbar">
          <div><h3>Daftar siswa</h3><p>Dataset awal mengikuti 26 data pada jurnal.</p></div>
          <div className="toolbar-actions">
            <div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama siswa..."/></div>
            {!readOnly&&<button className="outline-btn" onClick={resetData}><RotateCcw size={15}/> Reset data jurnal</button>}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>No.</th><th>Nama siswa</th><th>Nilai produktif <small>X1</small></th><th>Nilai sikap <small>X2</small></th>{!readOnly&&<th>Aksi</th>}</tr></thead>
            <tbody>{students.map((s,i)=>(
              <tr key={s.id}>
                <td className="muted">{i+1}</td>
                <td><div className="student-cell"><div className="student-avatar">{s.name.replace('Siswa ','S')}</div><b>{s.name}</b></div></td>
                <td>{s.productive}</td>
                <td>{s.attitude}</td>
                {!readOnly&&<td><div className="row-actions"><button title="Edit" onClick={()=>onEdit(s)}><Pencil size={15}/></button><button title="Hapus" className="danger-icon" onClick={()=>onDelete(s.id)}><Trash2 size={15}/></button></div></td>}
              </tr>
            ))}</tbody>
          </table>
          {students.length===0&&<div className="empty-state">Data siswa tidak ditemukan.</div>}
        </div>
        <div className="table-bottom"><span>Menampilkan <b>{students.length}</b> dari <b>{allCount}</b> siswa</span><span>2 atribut penilaian</span></div>
      </div>
      <div className="info-note"><Info size={17}/><span><b>Catatan dataset:</b> X1 merupakan rata-rata nilai produktif semester 1, sedangkan X2 merupakan nilai sikap dan kepribadian.{!readOnly&&' Perubahan data akan menghapus hasil perhitungan sebelumnya.'}</span></div>
    </>
  );
}
