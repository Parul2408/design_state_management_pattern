import type { ReactNode } from 'react';
import './IconButton.css';

interface IconButtonProps {
  icon?: ReactNode;
  text?: string;
  onClick: () => void;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'primary' | 'outlined' | 'link';
  size?: 'small' | 'medium' | 'large';
}

export const IconButton = ({
  icon,
  text,
  onClick,
  ariaLabel,
  className = '',
  disabled = false,
  variant = 'default',
  size = 'medium',
}: IconButtonProps) => {
  const hasText = Boolean(text);
  const hasIcon = Boolean(icon);

  return (
    <button
      className={`icon-button icon-button--${variant} icon-button--${size} ${hasText ? 'icon-button--with-text' : ''} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {hasIcon && <span className="icon-button__icon">{icon}</span>}
      {hasText && <span className="icon-button__text">{text}</span>}
    </button>
  );
};
