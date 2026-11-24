export const initialStudents = [
  [74,80],[73,80],[77,90],[77,80],[75,90],[77,80],[72,70],[72,80],[73,70],[74,80],
  [73,70],[77,80],[78,80],[73,70],[78,80],[80,80],[76,80],[74,80],[74,80],[75,80],
  [75,80],[76,80],[77,80],[83,80],[73,70],[75,80]
].map(([productive,attitude],i)=>({id:i+1,name:`Siswa ${i+1}`,productive,attitude}));

export const defaults = {clusters:2,m:2,maxIter:100,epsilon:0.000001,year:'2024/2025'};

export const nav = [
  {id:'dashboard',label:'Dashboard',icon:'LayoutDashboard'},
  {id:'students',label:'Data Siswa',icon:'Users'},
  {id:'parameters',label:'Pengaturan FCM',icon:'SlidersHorizontal'},
  {id:'calculation',label:'Proses Perhitungan',icon:'Calculator'},
  {id:'results',label:'Hasil Pengelompokan',icon:'ChartNoAxesColumn'},
  {id:'accounts',label:'Pengaturan Akun',icon:'Settings'},
];

function seededRandom(seed){
  let x=seed>>>0;
  return()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296;};
}

export function runFCM(students,params){
  const X=students.map(s=>[Number(s.productive),Number(s.attitude)]);
  const n=X.length,c=Number(params.clusters),m=Number(params.m);
  if(n<c) throw new Error('Jumlah data siswa harus lebih banyak atau sama dengan jumlah klaster.');
  if(c!==2) throw new Error('Prototype ini mengikuti jurnal dengan jumlah klaster 2.');
  if(X.some(r=>r.some(v=>!Number.isFinite(v)))) throw new Error('Pastikan seluruh nilai siswa berupa angka.');
  const rand=seededRandom(2024);
  let U=Array.from({length:n},()=>{const a=rand()+0.05,b=rand()+0.05,s=a+b;return[a/s,b/s];});
  const history=[];
  let V=[],objective=0,delta=Infinity,iteration=0;
  const safePow=2/(m-1);
  for(let t=1;t<=Number(params.maxIter);t++){
    V=Array.from({length:c},(_,i)=>{
      let den=0;const num=[0,0];
      for(let k=0;k<n;k++){const w=Math.pow(U[k][i],m);den+=w;num[0]+=w*X[k][0];num[1]+=w*X[k][1];}
      return[num[0]/den,num[1]/den];
    });
    const D=X.map(row=>V.map(center=>Math.max(1e-12,Math.sqrt((row[0]-center[0])**2+(row[1]-center[1])**2))));
    const nextU=D.map(ds=>{
      if(ds.some(d=>d<=1e-11)){const exact=ds.map(d=>d<=1e-11?1:0),sum=exact.reduce((a,b)=>a+b,0);return exact.map(v=>v/sum);}
      const inv=ds.map(d=>1/Math.pow(d,safePow)),sum=inv.reduce((a,b)=>a+b,0);
      return inv.map(v=>v/sum);
    });
    objective=0;
    for(let k=0;k<n;k++) for(let i=0;i<c;i++) objective+=Math.pow(nextU[k][i],m)*Math.pow(D[k][i],2);
    delta=Math.sqrt(nextU.reduce((sum,row,k)=>sum+row.reduce((s,v,i)=>s+(v-U[k][i])**2,0),0));
    iteration=t;
    history.push({iteration,objective,delta,centers:V.map(v=>[...v]),memberships:nextU.map(r=>[...r])});
    U=nextU;
    if(delta<Number(params.epsilon)) break;
  }
  const industrialIndex=V[0][0]>=V[1][0]?0:1;
  const regularIndex=1-industrialIndex;
  const results=students.map((s,k)=>({
    ...s,membershipIndustrial:U[k][industrialIndex],membershipRegular:U[k][regularIndex],
    cluster:U[k][industrialIndex]>=U[k][regularIndex]?'industri':'reguler'
  }));
  return{centers:V,history,results,iteration,objective,delta};
}

// Silhouette Coefficient: s(i) = (b(i)-a(i)) / max(a(i),b(i))
export function calcSilhouette(results){
  const clusters=['industri','reguler'];
  const groups={};
  clusters.forEach(c=>{groups[c]=results.filter(s=>s.cluster===c);});

  const dist=(a,b)=>Math.sqrt((a.productive-b.productive)**2+(a.attitude-b.attitude)**2);

  const scored=results.map(s=>{
    const own=groups[s.cluster].filter(o=>o.id!==s.id);
    const a=own.length>0 ? own.reduce((sum,o)=>sum+dist(s,o),0)/own.length : 0;
    const otherCluster=clusters.find(c=>c!==s.cluster);
    const other=groups[otherCluster];
    const b=other.length>0 ? other.reduce((sum,o)=>sum+dist(s,o),0)/other.length : 0;
    const sc=own.length===0 ? 0 : (b-a)/Math.max(a,b);
    return{...s,a,b,sc};
  });

  const global=scored.reduce((sum,s)=>sum+s.sc,0)/scored.length;
  return{scored,global};
}

export function fmt(v,d=3){return Number(v).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});}

export function downloadCSV(rows,filename='hasil-clustering-fcm.csv'){
  const header=['No','Nama Siswa','Nilai Produktif (X1)','Nilai Sikap (X2)','Keanggotaan Industri','Keanggotaan Reguler','Hasil Klaster'];
  const body=rows.map((r,i)=>[i+1,r.name,r.productive,r.attitude,fmt(r.membershipIndustrial,6),fmt(r.membershipRegular,6),r.cluster==='industri'?'Kelas Industri PLN':'Kelas Reguler']);
  const csv=[header,...body].map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(';')).join('\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();URL.revokeObjectURL(a.href);
}
