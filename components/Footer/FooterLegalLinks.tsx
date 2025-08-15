interface LegalLink {
  readonly title: string;
  readonly url?: string;
}

interface FooterLegalLinksProps {
  legalLinks: readonly LegalLink[];
}

const FooterLegalLinks = ({ legalLinks }: FooterLegalLinksProps) => {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {legalLinks.map((link, index) => (
        <span key={index}>
          <span className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
            {link.title}
          </span>
        </span>
      ))}
      <button
        type="button"
        className="text-gray-600 hover:text-gray-900 transition-colors"
      >
        Cookie Settings
      </button>
    </div>
  );
};

export default FooterLegalLinks;
