interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'active' | 'cta' | 'outline';
  onClick?: () => void;
  className?: string;
}

const Button = ({ children, variant = 'default', onClick, className = '' }: ButtonProps) => {
  const baseStyles = "font-medium transition-colors ";
  const variants = {
    default: "text-sm text-gray-600 cursor-pointer",
    primary: "text-gray-900 cursor-pointer text-gray-900 border-b-[5px] border-white cursor-pointer text-[16px] leading-[24px] bg-transparent border-0 inline px-[6px] pt-[1px] pb-[23px] leading-6",
    active: "leading-[24px] text-gray-900 cursor-pointer border-b-[5px] border-red-600 !font-bold text-gray-900 cursor-pointer text-[16px] bg-transparent border-0 inline pb-[23px] leading-6 !px-[6px] !pt-[1px]",
    cta: "bg-[#ffbc0d] rounded px-[25px] py-[8px]  inline-flex items-center border-0 leading-6 no-underline cursor-pointer text-black font-medium ",
    outline: "inline-block text-center bg-white border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(0,0,0,0.08)] text-[#292929] text-[16px] leading-6 px-[25px] py-[13px] no-underline cursor-pointer"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
