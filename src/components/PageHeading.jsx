export default function PageHeading({eyebrow,title,desc,action}){
  return(
    <div className="page-heading">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>
      {action}
    </div>
  );
}
