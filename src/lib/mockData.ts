import { Instrument } from '@/types/types';

// Mock instrumenti za testiranje
export const mockInstruments: Instrument[] = [
  {
    id: 1,
    name: "Apple Inc.",
    shortName: "AAPL",
    conid: 265598,
    ibName: "#APPL",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  },
  {
    id: 2,
    name: "Microsoft Corporation",
    shortName: "MSFT",
    conid: 272093,
    ibName: "#MSFT",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  },
  {
    id: 3,
    name: "Google (Alphabet Inc.)",
    shortName: "GOOGL",
    conid: 151248,
    ibName: "#GOOGL",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  },
  {
    id: 4,
    name: "Tesla Inc.",
    shortName: "TSLA",
    conid: 76792991,
    ibName: "#TSLA",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  },
  {
    id: 5,
    name: "Amazon.com Inc.",
    shortName: "AMZN",
    conid: 3691937,
    ibName: "#AMZN",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  },
  {
    id: 6,
    name: "Meta Platforms Inc.",
    shortName: "META",
    conid: 107113386,
    ibName: "#META",
    exchangeName: "NASDAQ",
    offsetMinutes: -300,
    archived: false
  }
];

export interface OHLCData {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

// Funkcija za generisanje realističnih OHLC podataka
export function generateMockOHLCData(
  instrument: Instrument, 
  minutesBack: number = 60
): OHLCData[] {
  const data: OHLCData[] = [];
  const now = new Date();
  
  // Početna cena zavisi od instrumenta
  let basePrice: number;
  switch (instrument.ibName) {
    case '#APPL':
      basePrice = 150.00;
      break;
    case '#MSFT':
      basePrice = 300.00;
      break;
    case '#GOOGL':
      basePrice = 2800.00;
      break;
    case '#TSLA':
      basePrice = 200.00;
      break;
    case '#AMZN':
      basePrice = 3200.00;
      break;
    default:
      basePrice = 100.00;
  }
  
  let currentPrice = basePrice;
  
  // Generiši podatke za svaki minut unazad
  for (let i = minutesBack; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 1000);
    
    // Simuliši realistično kretanje cene
    const volatility = 0.02; // 2% volatilnost
    const trend = (Math.random() - 0.5) * 0.001; // Slaba trend komponenta
    
    // Generiši open, high, low, close
    const open = currentPrice;
    
    // Random walk sa trendom
    const change = (Math.random() - 0.5) * volatility + trend;
    const close = open * (1 + change);
    
    // High i low su oko open/close sa dodatnom volatilnošću
    const highVolatility = Math.random() * 0.01;
    const lowVolatility = Math.random() * 0.01;
    
    const high = Math.max(open, close) * (1 + highVolatility);
    const low = Math.min(open, close) * (1 - lowVolatility);
    
    // Volume simulacija
    const volume = Math.floor(Math.random() * 1000000) + 100000;
    
    data.push({
      timestamp: timestamp.toISOString(),
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume
    });
    
    currentPrice = close;
  }
  
  return data;
}

// Funkcija za dodavanje novog podatka (za real-time simulaciju)
export function addNewOHLCData(
  existingData: OHLCData[], 
  instrument: Instrument,
  maxDataPoints: number = 100
): OHLCData[] {
  const lastData = existingData[existingData.length - 1];
  const newTimestamp = new Date(Date.now());
  
  // Koristi poslednju close cenu kao osnovu
  let currentPrice = lastData.close;
  
  // Simuliši kretanje
  const volatility = 0.01; // 1% volatilnost za kratkoročne promene
  const change = (Math.random() - 0.5) * volatility;
  const close = currentPrice * (1 + change);
  
  const open = lastData.close; // Open je poslednja close
  const high = Math.max(open, close) * (1 + Math.random() * 0.005);
  const low = Math.min(open, close) * (1 - Math.random() * 0.005);
  
  const newData: OHLCData = {
    timestamp: newTimestamp.toISOString(),
    open: Number(open.toFixed(2)),
    high: Number(high.toFixed(2)),
    low: Number(low.toFixed(2)),
    close: Number(close.toFixed(2)),
    volume: Math.floor(Math.random() * 500000) + 50000
  };
  
  // Sliding window pristup - dodaj novi podatak i zadrži samo poslednjih N podataka
  const updatedData = [...existingData, newData];
  
  // Ako imamo više od maxDataPoints, ukloni najstarije
  if (updatedData.length > maxDataPoints) {
    return updatedData.slice(-maxDataPoints);
  }
  
  return updatedData;
}

// Mock podaci za sve instrumente
export function generateMockDataForAllInstruments(
  instruments: Instrument[]
): Record<number, OHLCData[]> {
  const mockData: Record<number, OHLCData[]> = {};
  
  instruments.forEach(instrument => {
    mockData[instrument.id] = generateMockOHLCData(instrument, 60);
  });
  
  return mockData;
}