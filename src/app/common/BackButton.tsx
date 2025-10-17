import React from 'react';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  label?: string;
  to?: string;
  className?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ label = "Back", to, className = "" }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    to ? navigate(to) : navigate(-1);
  };

  return (
    <button
      type="button"
      className={`btn btn-outline-secondary d-inline-flex align-items-center gap-2 ${className}`}
      onClick={handleBack}
      style={{
        background: 'linear-gradient(135deg, #b7f67b 0%, #dec34c 100%)',
        border: 'none',
        color: 'white',
        fontWeight: '600',
        padding: '10px',
      }}
    >
      {/* <FaArrowLeft /> */}
      {label}
    </button>
  );
};

export default BackButton;
