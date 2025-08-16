"use client";

import * as React from "react";
import {
  Legend,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
} from "recharts";

import { cn } from "@/lib/utils";

// Type definitions
export interface ChartConfig {
  [key: string]: {
    label: string;
    color?: string;
  };
}

// Create a context for the chart configuration
const ChartConfigContext = React.createContext<ChartConfig | undefined>(undefined);

// Simple container component that uses context
export function ChartContainer({
  config,
  className,
  children
}: {
  config: ChartConfig;
  className?: string;
  children: React.ReactElement; // Explicitly requiring ReactElement rather than ReactNode
}) {
  return (
    <ChartConfigContext.Provider value={config}>
      <div className={cn("w-full h-full", className)}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartConfigContext.Provider>
  );
}

// Hook to use chart config
export function useChartConfig() {
  const context = React.useContext(ChartConfigContext);
  if (context === undefined) {
    throw new Error("useChartConfig must be used within a ChartContainer");
  }
  return context;
}

// Simple tooltip content component
export function ChartTooltipContent({
  active,
  payload,
  label,
  hideLabel,
  nameKey,
  className,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
  hideLabel?: boolean;
  nameKey?: string;
  className?: string;
}) {
  // Get config from context instead of props
  const chartConfig = useChartConfig();
  
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className={cn("bg-background border rounded-md shadow-md p-2.5 text-sm", className)}>
      {!hideLabel && label && (
        <p className="mb-1 font-medium">{label}</p>
      )}
      <div className="flex flex-col gap-1">
        {payload.map((entry, index) => {
          const entryName = nameKey && entry.payload[nameKey] !== undefined
            ? String(entry.payload[nameKey])
            : entry.name;
          
          const configKey = Object.keys(chartConfig).find(key => key === entryName) || entryName;
          
          return (
            <div key={`item-${index}`} className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: chartConfig[configKey]?.color || entry.payload.fill,
                }}
              />
              <span className="text-muted-foreground">
                {chartConfig[configKey]?.label || entryName}:
              </span>
              <span className="font-medium">{entry.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Simple tooltip wrapper
export function ChartTooltip(props: TooltipProps<any, any>) {
  return <Tooltip {...props} />;
}

// Direct re-export
export { Legend as ChartLegend } from 'recharts';