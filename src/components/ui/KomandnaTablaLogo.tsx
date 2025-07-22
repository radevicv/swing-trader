import React from "react";

interface KomandnaTablaLogoProps {
  className?: string;
}

export const KomandnaTablaLogo: React.FC<KomandnaTablaLogoProps> = ({ className = "" }) => {
  return (
    <svg 
      className={className}
      xmlns="http://www.w3.org/2000/svg" 
      width="20" 
      height="20" 
      viewBox="0 0 20 20" 
      fill="none"
    >
      <rect x="4" y="11" width="13" height="7" fill="#677680"/>
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M12.6582 1.12013L18.0771 5.12276C19.1215 5.87857 19.7429 7.08704 19.75 8.37618V15.622C19.6829 17.9454 17.753 19.779 15.4292 19.7272H4.58105C2.2533 19.7847 0.31711 17.9495 0.25 15.622V8.37618C0.257143 7.08704 0.878536 5.87857 1.92289 5.12276L7.34184 1.12013C8.92406 -0.0400435 11.0759 -0.0400435 12.6582 1.12013ZM5.38158 15.3859H14.6184C15.0435 15.3859 15.3882 15.0413 15.3882 14.6162C15.3882 14.1911 15.0435 13.8464 14.6184 13.8464H5.38158C4.95647 13.8464 4.61184 14.1911 4.61184 14.6162C4.61184 15.0413 4.95647 15.3859 5.38158 15.3859Z" 
        fill="#CFCFCF"
      />
    </svg>
  );
}; 