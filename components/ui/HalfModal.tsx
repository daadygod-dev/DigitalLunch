"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface HalfModalProps {
  trigger: React.ReactNode;      // The button or element that opens it
  title?: string;                // Heading text
  description?: string;          // Sub-heading text
  children: React.ReactNode;     // The actual content inside
  side?: "right" | "left" | "top" | "bottom";
}

export default function HalfModal({
  trigger,
  title,
  description,
  children,
  side = "right",
}: HalfModalProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger}
      </SheetTrigger>
      
      {/* 
        The "w-[50%]" makes it exactly half screen on desktop. 
        "w-full" ensures it looks good on mobile.
      */}
      <SheetContent 
        side={side} 
        className="w-full sm:w-[50%] sm:max-w-none border-l border-slate-200 bg-white p-0"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          {(title || description) && (
            <SheetHeader className="p-6 border-b border-slate-100">
              {title && <SheetTitle className="text-2xl font-bold text-slate-900">{title}</SheetTitle>}
              {description && <SheetDescription className="text-slate-500">{description}</SheetDescription>}
            </SheetHeader>
          )}

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>

          {/* Optional Footer */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <p className="text-xs text-slate-400 text-center uppercase tracking-widest">
              Digital Lunch System
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
