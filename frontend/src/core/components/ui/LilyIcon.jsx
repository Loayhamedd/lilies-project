const LilyIcon = ({ className = "", ...props }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      className={`w-5 h-5 ${className}`}
      {...props}
    >
      <path d="M12 2C8 2 4 5 4 9c0 3 2 6 5 8-1 2-3 3-5 3 2 2 5 2 8 0 3 2 6 2 8 0-2 0-4-1-5-3 3-2 5-5 5-8 0-4-4-7-8-7z" 
        fill="currentColor"
      />
      <path d="M12 4c-2.5 0-4.5 2-4.5 4.5 0 2 1.5 4 3.5 5.5-1 2-2.5 3-4 3 2 1 4 1 5-.5 1 1.5 3 1.5 5 .5-1.5 0-3-1-4-3 2-1.5 3.5-3.5 3.5-5.5 0-2.5-2-4.5-4.5-4.5z" 
        fill="white"
      />
    </svg>
  );
};

export default LilyIcon;