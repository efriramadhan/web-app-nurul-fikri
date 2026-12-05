import { Link } from "react-router-dom";
import "./PageHeader.css";

export default function PageHeader({ breadcrumb, eyebrow, title, lead }) {
  return (
    <section className="pageHeader">
      <div className="container">
        {breadcrumb && (
          <nav className="crumb" aria-label="Breadcrumb">
            {breadcrumb.map((c, i) => (
              <span key={c.label}>
                {i > 0 && <span className="crumb__sep">/</span>}
                {c.to ? (
                  <Link to={c.to}>{c.label}</Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && <p className="pageHeader__eyebrow">{eyebrow}</p>}
        <h1 className="pageHeader__title">{title}</h1>
        {lead && <p className="pageHeader__lead">{lead}</p>}
      </div>
    </section>
  );
}
