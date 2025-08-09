import React, { useState } from 'react';
import { Image, Download, Share, Sparkles, Palette } from 'lucide-react';
import { aiService } from '../../services/aiService';

const ImagePage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('realistic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const styles = [
    { id: 'realistic', name: 'Realistic', description: 'Photorealistic images' },
    { id: 'anime', name: 'Anime', description: 'Japanese animation style' },
    { id: 'artistic', name: 'Artistic', description: 'Painterly and creative' },
    { id: 'cinematic', name: 'Cinematic', description: 'Movie-like scenes' },
    { id: 'abstract', name: 'Abstract', description: 'Modern abstract art' },
  ];

  const sampleImages = [
    'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      const imageUrl = await aiService.generateImage(prompt, style);
      setGeneratedImage(imageUrl);
    } catch (error) {
      console.error('Image generation failed:', error);
      setGeneratedImage('https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'dona-generated-image.jpg';
      link.click();
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6 sm:mb-8">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Image className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Image Generation</h2>
            <p className="text-white/60 text-sm sm:text-base">Create stunning visuals with AI</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Describe Your Vision</h3>
              </div>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A majestic wolf standing on a mountain peak under moonlight, cinematic lighting, highly detailed..."
                className="w-full h-32 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              
              <div className="mt-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Palette className="w-4 h-4 text-white/60" />
                  <span className="text-white/80 text-sm">Style Preset</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {styles.map((styleOption) => (
                    <button
                      key={styleOption.id}
                      onClick={() => setStyle(styleOption.id)}
                      className={`p-3 rounded-2xl border transition-all ${
                        style === styleOption.id
                          ? 'bg-purple-500/20 border-purple-400 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <div className="text-sm font-medium">{styleOption.name}</div>
                      <div className="text-xs opacity-70">{styleOption.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full mt-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105"
              >
                {isGenerating ? 'Generating...' : 'Generate Image'}
              </button>
            </div>

            {/* Recent Generations */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Generations</h3>
              <div className="grid grid-cols-3 gap-3">
                {sampleImages.map((img, index) => (
                  <div key={index} className="aspect-square bg-white/10 rounded-2xl overflow-hidden border border-white/10">
                    <img src={img} alt="Generated" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Generated Image</h3>
              
              <div className="aspect-square bg-white/10 rounded-2xl border border-white/10 overflow-hidden relative">
                {isGenerating ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-white/60">Generating your image...</p>
                    </div>
                  </div>
                ) : generatedImage ? (
                  <>
                    <img 
                      src={generatedImage} 
                      alt="Generated" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button
                        onClick={handleDownload}
                        className="p-2 bg-black/50 backdrop-blur-sm rounded-xl text-white hover:bg-black/70 transition-colors"
                      >
                        <Download size={16} />
                      </button>
                      <button className="p-2 bg-black/50 backdrop-blur-sm rounded-xl text-white hover:bg-black/70 transition-colors">
                        <Share size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/40">
                    <div className="text-center">
                      <Image size={48} className="mx-auto mb-4" />
                      <p>Your generated image will appear here</p>
                    </div>
                  </div>
                )}
              </div>

              {generatedImage && (
                <div className="mt-4 p-4 bg-white/10 rounded-2xl">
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

export default ImagePage;