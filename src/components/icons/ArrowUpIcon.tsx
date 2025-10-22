interface ArrowUpIconProps {
  className?: string;
}

export default function ArrowUpIcon({ className }: ArrowUpIconProps) {
  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2" fill="none"/>
      <path 
        d="M12 16V8M12 8L8 12M12 8L16 12" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
}

