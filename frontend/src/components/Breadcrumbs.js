import { NavLink } from "react-router-dom";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={`breadcrumb-item${isLast ? " active" : ""}`}>
              {isLast ? item.label : <NavLink to={item.to}>{item.label}</NavLink>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
