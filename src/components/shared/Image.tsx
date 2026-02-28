import './Image.css';

interface ImageProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Image = ({
  src,
  alt,
  size = 'medium',
  className = '',
}: ImageProps) => {
  return (
    <div className={`image-container image-container--${size} ${className}`}>
      <img src={src} alt={alt} />
    </div>
  );
};
