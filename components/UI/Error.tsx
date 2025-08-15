import Link from 'next/link';
import Button from '@/components/UI/Button';

interface ErrorProps {
  title?: string;
  message?: string;
  homeButtonText?: string;
}

export default function Error({ 
  title = "Something went wrong",
  message = "We couldn't find what you're looking for.",
  homeButtonText = "Return to Menu"
}: ErrorProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {title}
        </h1>
        <p className="text-gray-600 mb-6">
          {message}
        </p>
          <Link href="/">
            <Button variant="primary">
              {homeButtonText}
            </Button>
          </Link>
      </div>
    </div>
  );
}