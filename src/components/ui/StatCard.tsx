interface StatCardProps {
  tekst1: string;
  tekst2: string;
  novac: string;
  bojaTeksta: string;
  bojaPozadine: string;
  font?: string;
}

export function StatCard({ 
  tekst1, 
  tekst2, 
  novac, 
  bojaTeksta, 
  bojaPozadine, 
  font = "font-inter" 
}: StatCardProps) {
  return (
    <div 
      className={`w-full h-[calc(15vh-2rem)] lg:h-[9.8125rem] min-h-[120px] lg:min-h-auto rounded-lg shadow-md p-4 lg:p-6 pb-6 lg:pb-8 border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden`}
      style={{ backgroundColor: bojaPozadine }}
    >
      <h2 
        className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2"
        style={{ color: bojaTeksta }}
      >
        {tekst1}
      </h2>
      <p 
        className="opacity-90 text-sm sm:text-base lg:text-lg"
        style={{ color: bojaTeksta }}
      >
        {tekst2}
      </p>
      <div 
        className={`mt-2 font-semibold ${font} leading-none text-[clamp(0.75rem,2vw,1.5rem)] lg:text-[clamp(1.25rem,2.5vw,2rem)] mb-2`}
        style={{ color: bojaTeksta }}
      >
        {novac}
      </div>
    </div>
  );
} 