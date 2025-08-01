import Image from 'next/image';

export default function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Image
          src="/gifs/loader.gif"
          alt="Loading..."
          width={256}
          height={256}
          className="mx-auto"
          unoptimized
        />
      </div>
    </div>
  );
}
