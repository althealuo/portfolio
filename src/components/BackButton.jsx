// src/components/BackButton.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

function BackButton({ onClick }) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.history.back(); // fallback to browser back
    }
  };

  return (
    <button type="button" className="back-button" onClick={handleClick} aria-label="Go back" title="Go back">
      <FontAwesomeIcon icon={faArrowUp} className="back-button-icon" />
    </button>
  );
}

export default BackButton;
