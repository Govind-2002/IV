import type * as React from "react"

import { cn } from "@/lib/utils"

const Chart = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("relative", className)} {...props}>
      {children}
    </div>
  )
}

const ChartContainer = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("relative", className)} {...props}>
      {children}
    </div>
  )
}

const ChartLegend = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("absolute top-2 right-2", className)} {...props} />
}

const ChartTooltip = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 rounded-md border bg-popover p-2 text-sm shadow-md animate-in fade-in",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const ChartTooltipContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("flex flex-col gap-1", className)} {...props}>
      {children}
    </div>
  )
}

const ChartTooltipItem = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

export { Chart, ChartContainer, ChartLegend, ChartTooltip, ChartTooltipContent, ChartTooltipItem }
