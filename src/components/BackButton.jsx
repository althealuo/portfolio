// src/components/BackButton.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function BackButton({ onClick }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate("/");
    }
  };

  return (
    <button type="button" className="back-button" onClick={handleClick} aria-label="Go back" title="Go back">
      <FontAwesomeIcon icon={faArrowUp} className="back-button-icon" />
    </button>
  );
}

export default BackButton;
