import Image from "next/image"

export function FroscoLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-frosco.png"
      alt="FROSCO"
      width={180}
      height={100}
      className={className}
      priority
    />
  )
}
