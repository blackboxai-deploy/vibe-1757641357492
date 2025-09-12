'use client';

import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';

interface ProgressIndicatorProps {
  isGenerating: boolean;
  progress?: number;
  message?: string;
  estimatedTime?: number;
}

export default function ProgressIndicator({ 
  isGenerating, 
  progress = 0, 
  message = 'Generating your video...', 
  estimatedTime 
}: ProgressIndicatorProps) {
  if (!isGenerating) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <h3 className="text-lg font-semibold">AI Video Generation</h3>
          </div>
          
          <Progress value={progress} className="w-full" />
          
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">{message}</p>
            {progress > 0 && (
              <p className="text-xs text-muted-foreground">
                {progress.toFixed(1)}% complete
              </p>
            )}
            {estimatedTime && (
              <p className="text-xs text-muted-foreground">
                Estimated time: {formatTime(estimatedTime)}
              </p>
            )}
          </div>
          
          <div className="flex justify-center space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}