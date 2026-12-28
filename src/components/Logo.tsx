import Image from "next/image";

/** The dark theme turns the black letters white and keeps the coloured mark. */
export default function Logo({ onColour = false, className = "" }: { onColour?: boolean; className?: string }) {
  if (onColour) return <Image src="/logo-light.png" alt="Nevara Solutions" width={132} height={50} className={`brightness-0 invert ${className}`} />;
  return (
    <>
      <Image src="/logo-light.png" alt="Nevara Solutions" width={112} height={42} priority className={`dark:hidden ${className}`} />
      <Image src="/logo-dark.png" alt="Nevara Solutions" width={102} height={38} priority className={`hidden dark:block ${className}`} />
    </>
  );
}
