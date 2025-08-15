import Image from 'next/image';

interface FooterMetadata {
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  copyright: string;
}

interface FooterCopyrightProps {
  metadata: FooterMetadata;
}

const FooterCopyright = ({ metadata }: FooterCopyrightProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-gray-200">
      <div className="flex items-center space-x-4 mb-4 md:mb-0">
        <Image
          src={metadata.logo.src}
          alt={metadata.logo.alt}
          width={metadata.logo.width}
          height={metadata.logo.height}
          className="w-12 h-12"
        />
        <p className="text-sm text-gray-600">
          {metadata.copyright}
        </p>
      </div>
    </div>
  );
};

export default FooterCopyright;
