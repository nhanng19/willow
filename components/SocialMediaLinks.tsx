import Image from 'next/image';

interface SocialLink {
  readonly name: string;
  readonly icon: string;
}

interface SocialMediaLinksProps {
  socialLinks: readonly SocialLink[];
}

const SocialMediaLinks = ({ socialLinks }: SocialMediaLinksProps) => {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center w-full lg:w-auto">
      {socialLinks.map((social) => (
        <div
          key={social.name}
          className="w-8 h-8 hover:opacity-75 transition-opacity cursor-pointer"
          aria-label={social.name}
        >
          <Image
            src={social.icon}
            alt={social.name}
            width={32}
            height={32}
            className="w-full h-full object-contain"
          />
        </div>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
