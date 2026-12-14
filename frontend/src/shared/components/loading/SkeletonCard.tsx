import * as React from "react";
import { cn } from "@/shared/utils/cn";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/Card";

export type SkeletonCardProps = React.HTMLAttributes<HTMLDivElement>;

const SkeletonCard = React.forwardRef<HTMLDivElement, SkeletonCardProps>(
  ({ className, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("overflow-hidden", className)} aria-hidden="true" {...props}>
        <CardHeader className="gap-2">
          <div className="h-5 w-1/3 skeleton rounded-md" />
          <div className="h-4 w-1/2 skeleton rounded-md" />
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="h-4 w-full skeleton rounded-md" />
          <div className="h-4 w-[90%] skeleton rounded-md" />
          <div className="h-4 w-[80%] skeleton rounded-md" />
        </CardContent>
      </Card>
    );
  }
);
SkeletonCard.displayName = "SkeletonCard";

export { SkeletonCard };
