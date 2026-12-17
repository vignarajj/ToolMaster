import logoSvg from '@/assets/toolmaster-logo.svg';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 32 }: LogoProps) {
  return (
    <img
      src={logoSvg}
      alt=""
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`}
    />
  );
}

export default Logo;
