import Image from 'next/image';

export function SellosCertificacion({sizes = '(max-width: 700px) clamp(66px, calc(22vw), 87px), (max-width: 1024px) 101px, 138px'}: {sizes?: string} = {}) {
  return <Image
    className="sellos-certificacion"
    src="/brand/certificaciones-icontec-iqnet.png"
    width={591}
    height={288}
    sizes={sizes}
    alt="Sellos ICONTEC ISO 9001 e ISO 13485 e IQNET"
  />;
}
