// src/components/SideNav.jsx
// import "../styles/sidenav.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

const defaultItems = [
  { label: "featured", href: "#featured" },
  { label: "Research", href: "#mind" },
  { label: "arts", href: "#arts" },
];

function SideNav({ items = defaultItems, compact = false, arrowHref = "#top", arrowLabel = "Back to top" }) {
  return (
    <nav className={`side-nav${compact ? " side-nav--compact" : ""}`} aria-label="Page sections">
      <ul>
        <li className="arrow-icon">
          <a href={arrowHref} aria-label={arrowLabel}>
            <FontAwesomeIcon icon={faArrowUp} />
          </a>
        </li>
        {items.map(({ label, href }) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export default SideNav;
