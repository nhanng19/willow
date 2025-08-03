import Link from 'next/link';
import Image from 'next/image';

const HeaderLogo = () => {
  return (
    <div className="w-[108px] col-start-1 row-start-1 row-span-2 h-[108px] flex items-center mt-[3px] mb-[4px]">
      <Link href="/" className="block">
        <Image
          src="/images/logos/arches-logo_108x108.jpg"
          alt="McDonald's Home"
          width={108}
          height={108}
        />
      </Link>
    </div>
  );
};

export default HeaderLogo;
