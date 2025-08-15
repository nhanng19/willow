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
    <div className="flex flex-col gap-4 flex-row justify-center items-center w-full lg:w-auto">
      <div className="hover:opacity-75 transition-opacity cursor-pointer">
        <Image
          src={appStoreLinks.ios.image}
          alt={appStoreLinks.ios.alt}
          width={155}
          height={46}
          className="h--auto w-[155px]"
        />
      </div>
      <div className="hover:opacity-75 transition-opacity cursor-pointer">
        <Image
          src={appStoreLinks.android.image}
          alt={appStoreLinks.android.alt}
          width={155}
          height={46}
          className="h-auto w-[155px]"
        />
      </div>
    </div>
  );
};

export default AppStoreButtons;
