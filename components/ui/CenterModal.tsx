"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface CenterModalProps {
  trigger: React.ReactNode;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export default function CenterModal({
  trigger,
  title,
  description,
  children,
  className,
}: CenterModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      
      <DialogContent className={`sm:max-w-[525px] rounded-3xl p-0 overflow-hidden ${className}`}>
        <div className="flex flex-col">
          {/* Header */}
          {(title || description) && (
            <DialogHeader className="p-8 border-b border-slate-100 text-left">
              {title && <DialogTitle className="text-2xl font-bold text-slate-900">{title}</DialogTitle>}
              {description && <DialogDescription className="text-slate-500 mt-1.5">{description}</DialogDescription>}
            </DialogHeader>
          )}

          {/* Content Area */}
          <div className="p-8 max-h-[80vh] overflow-y-auto">
            {children}
          </div>

          {/* Professional Footer Bar */}
          <div className="px-8 py-4 bg-slate-50 border-t border-slate-100">
             <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">
               Digital Lunch Secure Terminal
             </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
