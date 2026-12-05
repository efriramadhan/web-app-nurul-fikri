import "./PageHeader.css";

export default function PageHeader({ eyebrow, title, lead }) {
  return (
    <section className="pageHeader">
      <div className="container">
        <p className="pageHeader__eyebrow">{eyebrow}</p>
        <h1 className="pageHeader__title">{title}</h1>
        {lead && <p className="pageHeader__lead">{lead}</p>}
      </div>
    </section>
  );
}
