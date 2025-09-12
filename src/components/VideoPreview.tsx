'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { GeneratedVideo } from '@/lib/types';

interface VideoPreviewProps {
  video: GeneratedVideo | null;
  onDownload?: (videoUrl: string, filename: string) => void;
}

export default function VideoPreview({ video, onDownload }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!video) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center space-y-4">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-2xl flex items-center justify-center mx-auto">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">▶</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">No Video Generated</h3>
              <p className="text-muted-foreground text-sm">
                Enter a prompt and generate your first AI video to see it here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleDownload = () => {
    if (video.videoUrl && onDownload) {
      const filename = `ai-video-${video.id}.mp4`;
      onDownload(video.videoUrl, filename);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Generated Video</span>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="text-xs"
            >
              Download
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            src={video.videoUrl}
            className="w-full h-auto"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            controls
          />
          
          {!isPlaying && (
            <div 
              className="absolute inset-0 bg-black/20 flex items-center justify-center cursor-pointer"
              onClick={handlePlayPause}
            >
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                <span className="text-black text-2xl ml-1">▶</span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm font-medium">Prompt:</p>
            <p className="text-sm text-muted-foreground bg-muted p-2 rounded">
              {video.prompt}
            </p>
          </div>
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Aspect Ratio: {video.aspectRatio || '16:9'}</span>
            <span>Generated: {new Date(video.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}