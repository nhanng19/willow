import Link from 'next/link';
import Image from 'next/image';

const HeaderLogo = () => {
  return (
    <div className="lg:w-[108px] lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:h-[108px] flex items-center lg:mt-[3px] lg:mb-[4px]">
      <Link href="/" className="block">
        <Image
          src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/icons/arches-logo_108x108.jpg"
          alt="McDonald's Home"
          width={108}
          height={108}
          className="lg:w-[108px] lg:h-[108px] w-[3pc] h-[3pc]]"
        />
      </Link>
    </div>
  );
};
export default HeaderLogo;
