import LilyIcon from './LilyIcon';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  className = '',
  withIcon = false,
  type = 'button',
  ...props 
}) => {
  const baseStyle = "relative rounded-xl transition-all duration-300 font-medium overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] text-white hover:shadow-lg hover:shadow-[#FFB6C1]/30",
    secondary: "bg-white border-2 border-[#FFB6C1] text-[#FFB6C1] hover:bg-[#FFB6C1] hover:text-white",
    outline: "bg-transparent border border-gray-200 text-gray-600 hover:border-[#FFB6C1] hover:text-[#FFB6C1]",
  };

  const sizes = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        {withIcon && variant === 'primary' && (
          <LilyIcon className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
        )}
      </span>
      <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-right"></span>
    </button>
  );
};

export default Button;