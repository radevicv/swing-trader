'use client';

import React from 'react';
import {
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar
} from 'recharts';
import { OHLCData } from '@/lib/mockData';
import { Instrument } from '@/types/types';

interface CandlestickChartProps {
  data: OHLCData[];
  instrument: Instrument;
  height?: number;
  isRefreshing?: boolean;
  lastUpdate?: Date | null;
}

// Custom candlestick komponenta - Yahoo Finance stil
const CandlestickBar = (props: any) => {
  const { payload, x, y, width, height } = props;
  
  if (!payload) return null;
  
  const { open, high, low, close } = payload;
  const isGreen = close >= open;
  
  // Yahoo Finance boje - teal za rast, crvena za pad
  const color = isGreen ? '#26a69a' : '#ef5350';
  const fillColor = isGreen ? '#26a69a' : '#ef5350';
  
  // Dobij Y osu informacije iz chart konteksta
  const yAxisDomain = props.yAxisDomain || [0, 100];
  const [yMin, yMax] = yAxisDomain;
  const priceRange = yMax - yMin;
  
  // Kalkuliši pozicije u pikselima
  const highY = y + height - ((high - yMin) / priceRange) * height;
  const lowY = y + height - ((low - yMin) / priceRange) * height;
  const openY = y + height - ((open - yMin) / priceRange) * height;
  const closeY = y + height - ((close - yMin) / priceRange) * height;
  
  // Candlestick body pozicije
  const bodyTop = Math.min(openY, closeY);
  const bodyBottom = Math.max(openY, closeY);
  const bodyHeight = Math.max(bodyBottom - bodyTop, 2); // Minimum 2px visina
  
  // Širina body-ja (70% od dostupne širine)
  const bodyWidth = Math.max(width * 0.7, 3); // Minimum 3px širina
  const bodyX = x + (width - bodyWidth) / 2;
  
  // Centralna linija za wick
  const centerX = x + width / 2;

  return (
    <g>
      {/* Wick (linija od high do low) */}
      <line
        x1={centerX}
        y1={highY}
        x2={centerX}
        y2={lowY}
        stroke={color}
        strokeWidth={1.5}
      />
      
      {/* Candlestick body */}
      <rect
        x={bodyX}
        y={bodyTop}
        width={bodyWidth}
        height={bodyHeight}
        fill={isGreen ? fillColor : 'transparent'}
        stroke={color}
        strokeWidth={1.5}
      />
    </g>
  );
};

// Custom tooltip - Yahoo Finance stil
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const date = new Date(data.timestamp).toLocaleString('sr-RS', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    const isGreen = data.close >= data.open;
    const change = data.close - data.open;
    const changePercent = ((change / data.open) * 100).toFixed(2);
    
    return (
      <div className="bg-gray-900 text-white p-4 rounded-lg shadow-xl border border-gray-700 min-w-[200px]">
        <p className="font-semibold text-sm text-gray-300 mb-3">{date}</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Open:</span>
            <span className="font-medium">${data.open.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">High:</span>
            <span className="font-medium text-green-400">${data.high.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Low:</span>
            <span className="font-medium text-red-400">${data.low.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Close:</span>
            <span className={`font-medium ${isGreen ? 'text-green-400' : 'text-red-400'}`}>
              ${data.close.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-700">
            <span className="text-gray-400">Change:</span>
            <span className={`font-medium ${isGreen ? 'text-green-400' : 'text-red-400'}`}>
              {isGreen ? '+' : ''}${change.toFixed(2)} ({isGreen ? '+' : ''}{changePercent}%)
            </span>
          </div>
          {data.volume && (
            <div className="flex justify-between">
              <span className="text-gray-400">Volume:</span>
              <span className="font-medium text-gray-300">{data.volume.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
};

export default function CandlestickChart({ 
  data, 
  instrument, 
  height = 400,
  isRefreshing = false,
  lastUpdate = null
}: CandlestickChartProps) {
  // Transformiši podatke za Recharts
  const chartData = data.map(item => ({
    ...item,
    time: new Date(item.timestamp).getTime(), // Za X osu
    displayTime: new Date(item.timestamp).toLocaleTimeString('sr-RS', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }));

  // Pronađi min i max cene za Y osu
  const allPrices = data.flatMap(d => [d.open, d.high, d.low, d.close]);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const priceRange = maxPrice - minPrice;
  const yAxisMin = minPrice - priceRange * 0.1; // 10% padding
  const yAxisMax = maxPrice + priceRange * 0.1; // 10% padding

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="text-gray-400 text-lg mb-2">Nema podataka</div>
          <p className="text-gray-500">Nema OHLC podataka za prikaz</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Chart header */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {instrument.name} ({instrument.ibName})
            </h3>
            <p className="text-gray-600 text-sm">
              Candlestick Chart • {data.length} podataka • 
              Poslednja cena: <span className="font-medium">${data[data.length - 1]?.close}</span>
            </p>
          </div>
          
          {/* Live indicator */}
          <div className="flex items-center gap-2">
            {isRefreshing && (
              <div className="flex items-center gap-1 text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium">Ažuriranje...</span>
              </div>
            )}
            
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-green-600">LIVE</span>
            </div>
            
            {lastUpdate && (
              <span className="text-xs text-gray-500">
                {lastUpdate.toLocaleTimeString('sr-RS', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
        <ResponsiveContainer width="100%" height={height}>
          <ComposedChart 
            data={chartData} 
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="1 1" stroke="#374151" />
            
            <XAxis 
              dataKey="displayTime"
              stroke="#9ca3af"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#9ca3af' }}
            />
            
            <YAxis 
              domain={[yAxisMin, yAxisMax]}
              stroke="#9ca3af"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#9ca3af' }}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Candlestick bars */}
            <Bar 
              dataKey="close" 
              fill="transparent"
              isAnimationActive={false}
              shape={(props: any) => (
                <CandlestickBar 
                  {...props} 
                  yAxisDomain={[yAxisMin, yAxisMax]} 
                />
              )}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
