import Image from "next/image";

type LogoProps = {
  className?: string;
  /** Altura en px — el ancho se calcula con el aspect ratio del logo (477/627) */
  size?: number;
  priority?: boolean;
};

const ASPECT = 477 / 627;

export function Logo({ className = "", size = 56, priority = false }: LogoProps) {
  const width = Math.round(size * ASPECT);
  return (
    <Image
      src="/logo.png"
      alt="Divas Spa"
      width={width}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
