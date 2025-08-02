import Image from 'next/image';

interface AppStoreLink {
  image: string;
  alt: string;
  url?: string;
}

interface AppStoreLinksData {
  ios: AppStoreLink;
  android: AppStoreLink;
}

interface AppStoreButtonsProps {
  appStoreLinks: AppStoreLinksData;
}

const AppStoreButtons = ({ appStoreLinks }: AppStoreButtonsProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="hover:opacity-75 transition-opacity cursor-pointer">
        <Image
          src={appStoreLinks.ios.image}
          alt={appStoreLinks.ios.alt}
          width={154}
          height={46}
          className="h-12 w-auto"
        />
      </div>
      <div className="hover:opacity-75 transition-opacity cursor-pointer">
        <Image
          src={appStoreLinks.android.image}
          alt={appStoreLinks.android.alt}
          width={154}
          height={46}
          className="h-12 w-auto"
        />
      </div>
    </div>
  );
};

export default AppStoreButtons;
