'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { GeneratedVideo } from '@/lib/types';

interface HistorySidebarProps {
  videos: GeneratedVideo[];
  selectedVideo: GeneratedVideo | null;
  onSelectVideo: (video: GeneratedVideo) => void;
  onClearHistory: () => void;
}

export default function HistorySidebar({ 
  videos, 
  selectedVideo, 
  onSelectVideo, 
  onClearHistory 
}: HistorySidebarProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const truncatePrompt = (prompt: string, maxLength: number = 50) => {
    return prompt.length > maxLength ? `${prompt.slice(0, maxLength)}...` : prompt;
  };

  return (
    <Card className="w-80 h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Generation History</CardTitle>
          {videos.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearHistory}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Clear
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {videos.length} video{videos.length !== 1 ? 's' : ''} generated
        </p>
      </CardHeader>
      <CardContent className="p-0">
        {videos.length === 0 ? (
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-purple-500 text-xl">📹</span>
            </div>
            <p className="text-sm text-muted-foreground">
              No videos generated yet. Create your first video to see it here!
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="p-3 space-y-3">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted/50 ${
                    selectedVideo?.id === video.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border'
                  }`}
                  onClick={() => onSelectVideo(video)}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {truncatePrompt(video.prompt)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(video.createdAt).toLocaleDateString()} at{' '}
                          {new Date(video.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(video.status)}`}>
                        {video.status}
                      </span>
                    </div>
                    
                    {video.videoUrl && (
                      <div className="w-full h-16 bg-black rounded overflow-hidden">
                        <video
                          src={video.videoUrl}
                          className="w-full h-full object-cover"
                          muted
                        />
                      </div>
                    )}
                    
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{video.aspectRatio || '16:9'}</span>
                      <span>{video.duration || 5}s</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}