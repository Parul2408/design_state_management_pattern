import './ToggleButton.css';

interface ToggleButtonProps {
  isActive: boolean;
  onToggle: () => void;
  activeContent: React.ReactNode;
  inactiveContent: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

export const ToggleButton = ({
  isActive,
  onToggle,
  activeContent,
  inactiveContent,
  className = '',
  ariaLabel = 'Toggle'
}: ToggleButtonProps) => {
  return (
    <button
      className={`toggle-button ${className}`}
      onClick={onToggle}
      aria-label={ariaLabel}
    >
      {isActive ? activeContent : inactiveContent}
    </button>
  );
};
