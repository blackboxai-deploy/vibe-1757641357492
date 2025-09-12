'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import ProgressIndicator from './ProgressIndicator';
import VideoPreview from './VideoPreview';
import HistorySidebar from './HistorySidebar';
import type { GeneratedVideo, VideoGenerationRequest, VideoAspectRatio, VideoDuration } from '@/lib/types';

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState<VideoDuration>(5);
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('16:9');
  const [style, setStyle] = useState('cinematic');
  const [systemPrompt, setSystemPrompt] = useState('Generate high-quality, professional videos with smooth motion and excellent visual appeal.');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [videos, setVideos] = useState<GeneratedVideo[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<GeneratedVideo | null>(null);
  const [progress, setProgress] = useState(0);

  // Load videos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ai-video-history');
    if (saved) {
      const parsedVideos = JSON.parse(saved);
      setVideos(parsedVideos);
      if (parsedVideos.length > 0) {
        setSelectedVideo(parsedVideos[0]);
      }
    }
  }, []);

  // Save videos to localStorage whenever videos change
  useEffect(() => {
    if (videos.length > 0) {
      localStorage.setItem('ai-video-history', JSON.stringify(videos));
    }
  }, [videos]);

  const generateVideo = async () => {
    if (!prompt.trim()) {
      setError('Please enter a video prompt');
      return;
    }

    setIsGenerating(true);
    setError('');
    setProgress(0);

    // Simulate progress updates
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 10;
      });
    }, 2000);

    try {
      const requestBody: VideoGenerationRequest = {
        prompt: `${systemPrompt} ${prompt}`,
        duration,
        aspectRatio,
        style
      };

      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (data.success) {
        const newVideo: GeneratedVideo = {
          id: Date.now().toString(),
          prompt,
          videoUrl: data.videoUrl,
          createdAt: new Date().toISOString(),
          duration,
          aspectRatio,
          style,
          status: 'completed'
        };

        setVideos(prev => [newVideo, ...prev].slice(0, 50)); // Keep only last 50 videos
        setSelectedVideo(newVideo);
        setPrompt(''); // Clear prompt after successful generation
        setProgress(100);
      } else {
        setError(data.error || 'Failed to generate video');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error occurred');
    } finally {
      clearInterval(progressInterval);
      setIsGenerating(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  const handleDownload = (videoUrl: string, filename: string) => {
    try {
      const link = document.createElement('a');
      link.href = videoUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Download failed:', err);
      setError('Failed to download video');
    }
  };

  const clearHistory = () => {
    setVideos([]);
    setSelectedVideo(null);
    localStorage.removeItem('ai-video-history');
  };

  return (
    <div className="flex w-full h-full">
      {/* Sidebar */}
      <div className="flex-shrink-0">
        <HistorySidebar
          videos={videos}
          selectedVideo={selectedVideo}
          onSelectVideo={setSelectedVideo}
          onClearHistory={clearHistory}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Generation Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">AI</span>
              </div>
              <span>Generate AI Video</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* System Prompt Configuration */}
            <div className="space-y-2">
              <Label htmlFor="system-prompt">System Prompt (Advanced)</Label>
              <Textarea
                id="system-prompt"
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Configure the AI's behavior and style..."
                className="resize-none h-20"
              />
              <p className="text-xs text-muted-foreground">
                This system prompt guides the AI's video generation behavior and style preferences.
              </p>
            </div>

            {/* Video Prompt */}
            <div className="space-y-2">
              <Label htmlFor="prompt">Video Prompt</Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the video you want to generate... e.g., 'A serene sunset over a mountain lake with gentle waves'"
                className="resize-none h-24"
                disabled={isGenerating}
              />
            </div>

            {/* Video Settings */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Duration</Label>
                <Select
                  value={duration.toString()}
                  onValueChange={(value) => setDuration(parseInt(value) as VideoDuration)}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 seconds</SelectItem>
                    <SelectItem value="10">10 seconds</SelectItem>
                    <SelectItem value="15">15 seconds</SelectItem>
                    <SelectItem value="30">30 seconds</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Aspect Ratio</Label>
                <Select
                  value={aspectRatio}
                  onValueChange={(value) => setAspectRatio(value as VideoAspectRatio)}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                    <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                    <SelectItem value="1:1">1:1 (Square)</SelectItem>
                    <SelectItem value="4:3">4:3 (Classic)</SelectItem>
                    <SelectItem value="21:9">21:9 (Ultrawide)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Style</Label>
                <Select
                  value={style}
                  onValueChange={setStyle}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cinematic">Cinematic</SelectItem>
                    <SelectItem value="realistic">Realistic</SelectItem>
                    <SelectItem value="artistic">Artistic</SelectItem>
                    <SelectItem value="animated">Animated</SelectItem>
                    <SelectItem value="documentary">Documentary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Generate Button */}
            <Button
              onClick={generateVideo}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              size="lg"
            >
              {isGenerating ? 'Generating Video...' : 'Generate Video'}
            </Button>
          </CardContent>
        </Card>

        {/* Progress Indicator */}
        {isGenerating && (
          <ProgressIndicator
            isGenerating={isGenerating}
            progress={progress}
            message="Creating your AI video..."
            estimatedTime={duration * 10} // Estimate based on video duration
          />
        )}

        {/* Video Preview */}
        <VideoPreview
          video={selectedVideo}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
}