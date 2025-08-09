import React, { useState } from 'react';
import { Video, Play, Download, Clock, Film } from 'lucide-react';

const VideoPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5');
  const [style, setStyle] = useState('cinematic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);

  const styles = [
    { id: 'cinematic', name: 'Cinematic', description: 'Movie-like quality' },
    { id: 'dreamy', name: 'Dreamy', description: 'Ethereal and surreal' },
    { id: 'vintage', name: 'Vintage', description: 'Retro aesthetic' },
    { id: 'futuristic', name: 'Futuristic', description: 'Sci-fi inspired' },
  ];

  const sampleVideos = [
    'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      const videoUrl = await aiService.generateVideo(prompt, style, duration);
      setGeneratedVideo(videoUrl);
    } catch (error) {
      console.error('Video generation failed:', error);
      setGeneratedVideo('https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
            <Video className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Video Generation</h2>
            <p className="text-white/60">Create dynamic videos - Currently in development</p>
          </div>
        </div>

        {/* Development Notice */}
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-2xl">
          <div className="flex items-center space-x-2 text-yellow-300 text-sm">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="font-medium">Development Preview:</span>
            <span className="text-yellow-200/80">Video generation is simulated. Advanced AI models in progress!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Film className="w-5 h-5 text-red-400" />
                <h3 className="text-lg font-semibold text-white">Video Description</h3>
              </div>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A floating clock in space, stars twinkling in the background, slow motion, black and white, cinematic..."
                className="w-full h-32 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-4 h-4 text-white/60" />
                    <span className="text-white/80 text-sm">Duration</span>
                  </div>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-2xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    <option value="5">5 seconds</option>
                    <option value="10">10 seconds</option>
                    <option value="15">15 seconds</option>
                  </select>
                </div>
                
                <div>
                  <span className="text-white/80 text-sm block mb-2">Style</span>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-2xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    {styles.map((styleOption) => (
                      <option key={styleOption.id} value={styleOption.id}>
                        {styleOption.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full mt-6 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105"
              >
                {isGenerating ? 'Generating Video...' : 'Generate Video'}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Generated Video</h3>
              
              <div className="aspect-video bg-white/10 rounded-2xl border border-white/10 overflow-hidden relative">
                {isGenerating ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-red-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-white/60">Creating your video...</p>
                      <p className="text-white/40 text-sm mt-2">This may take a few moments</p>
                    </div>
                  </div>
                ) : generatedVideo ? (
                  <>
                    <video 
                      src={generatedVideo} 
                      controls 
                      className="w-full h-full"
                      poster="https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800"
                    />
                    <div className="absolute top-4 right-4">
                      <button className="p-2 bg-black/50 backdrop-blur-sm rounded-xl text-white hover:bg-black/70 transition-colors">
                        <Download size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/40">
                    <div className="text-center">
                      <Play size={48} className="mx-auto mb-4" />
                      <p>Your generated video will appear here</p>
                    </div>
                  </div>
                )}
              </div>

              {generatedVideo && (
                <div className="mt-4 p-4 bg-white/10 rounded-2xl">
                  <p className="text-white/80 text-sm mb-2">
                    <strong>Duration:</strong> {duration} seconds
                  </p>
                  <p className="text-white/80 text-sm mb-2">
                    <strong>Style:</strong> {styles.find(s => s.id === style)?.name}
                  </p>
                  <p className="text-white/80 text-sm">
                    <strong>Prompt:</strong> {prompt}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;