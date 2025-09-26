interface ChartsLogoProps {
  className?: string;
}

export function ChartsLogo({ className = "w-6 h-6" }: ChartsLogoProps) {
  return (
    <svg 
      className={className} 
      fill="currentColor" 
      viewBox="0 0 24 24"
    >
      <path d="M3 13h2v8H3v-8zm4-6h2v14H7V7zm4-4h2v18h-2V3zm4 8h2v10h-2V11zm4-6h2v16h-2V5z"/>
    </svg>
  );
}
