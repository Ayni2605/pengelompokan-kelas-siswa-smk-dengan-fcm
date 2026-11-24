import { Calculator, RotateCcw, Info } from 'lucide-react';
import PageHeading from './PageHeading';
import { defaults } from '../lib/fcm';

export default function Parameters({params,setParams,onSave}){
  const update=(key,val)=>setParams(p=>({...p,[key]:val}));
  return(
    <>
      <PageHeading eyebrow="KONFIGURASI MODEL" title="Pengaturan FCM" desc="Atur parameter yang digunakan dalam proses clustering. Nilai awal disesuaikan dengan jurnal."/>
      <div className="settings-grid">
        <div className="panel settings-panel">
          <div className="panel-title"><h3>Parameter algoritma</h3><span className="status-pill">Sesuai jurnal</span></div>
          <div className="field-grid">
            <label>Jumlah klaster (c)<input type="number" min="2" max="2" value={params.clusters} onChange={e=>update('clusters',Number(e.target.value))}/><small>Jurnal menggunakan 2 klaster: industri dan reguler.</small></label>
            <label>Pangkat pembobot (m)<input type="number" min="1.1" max="5" step="0.1" value={params.m} onChange={e=>update('m',Number(e.target.value))}/><small>Bobot derajat keanggotaan dalam perhitungan FCM.</small></label>
            <label>Maksimum iterasi<input type="number" min="1" max="1000" value={params.maxIter} onChange={e=>update('maxIter',Number(e.target.value))}/><small>Batas pengulangan perhitungan algoritma.</small></label>
            <label>Error terkecil (ξ)<input type="number" min="0.000000001" step="any" value={params.epsilon} onChange={e=>update('epsilon',Number(e.target.value))}/><small>Ambang perubahan matriks partisi untuk berhenti.</small></label>
            <label className="full-field">Tahun ajaran<input value={params.year} onChange={e=>update('year',e.target.value)} placeholder="2024/2025"/><small>Identitas periode data siswa yang diproses.</small></label>
          </div>
          <div className="modal-actions">
            <button className="outline-btn" onClick={()=>setParams(defaults)} type="button"><RotateCcw size={15}/> Kembalikan default</button>
            <button className="primary-btn" onClick={onSave} type="button">Simpan parameter</button>
          </div>
        </div>
        <div className="panel formula-panel">
          <div className="formula-icon"><Calculator/></div>
          <h3>Bagaimana parameter bekerja?</h3>
          <p>FCM menghitung derajat keanggotaan setiap siswa pada kedua klaster. Pusat klaster dan matriks partisi diperbarui berulang sampai perubahan cukup kecil atau batas iterasi tercapai.</p>
          <div className="formula-box"><b>Kondisi berhenti</b><div>|Pₜ − Pₜ₋₁| &lt; ξ</div><small>Atau iterasi mencapai batas maksimum.</small></div>
          <div className="info-note compact"><Info size={16}/><span>Jurnal menetapkan c=2, m=2, MaxIter=100, dan ξ=10⁻⁶.</span></div>
        </div>
      </div>
    </>
  );
}
