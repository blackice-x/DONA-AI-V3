import React, { useState } from 'react';
import { FileText, Upload, Link, Download, Copy } from 'lucide-react';
import { aiService } from '../../services/aiService';

const SummarizePage: React.FC = () => {
  const [input, setInput] = useState('');
  const [inputType, setInputType] = useState('text');
  const [summaryType, setSummaryType] = useState('bullets');
  const [tone, setTone] = useState('formal');
  const [length, setLength] = useState('medium');
  const [summary, setSummary] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const inputTypes = [
    { id: 'text', name: 'Text', icon: FileText },
    { id: 'url', name: 'URL', icon: Link },
    { id: 'file', name: 'File', icon: Upload },
  ];

  const summaryTypes = [
    { id: 'bullets', name: 'Bullet Points' },
    { id: 'paragraph', name: 'Paragraph' },
    { id: 'chapters', name: 'Chapter-wise' },
    { id: 'tldr', name: 'TL;DR' },
  ];

  const tones = [
    { id: 'formal', name: 'Formal' },
    { id: 'friendly', name: 'Friendly' },
    { id: 'academic', name: 'Academic' },
    { id: 'casual', name: 'Casual' },
  ];

  const lengths = [
    { id: 'short', name: 'Short' },
    { id: 'medium', name: 'Medium' },
    { id: 'long', name: 'Detailed' },
  ];

  const sampleSummary = `• **Main Concept**: The article discusses the evolution of artificial intelligence and its impact on modern society
• **Key Benefits**: AI enhances productivity, automates repetitive tasks, and enables data-driven decision making
• **Challenges**: Concerns include job displacement, privacy issues, and the need for ethical AI development
• **Future Outlook**: AI is expected to become more integrated into daily life while requiring careful regulation
• **Recommendations**: Organizations should invest in AI literacy and develop responsible AI practices

**Key Takeaway**: Artificial intelligence presents both significant opportunities and challenges that require thoughtful implementation and ongoing ethical consideration.`;

  const handleSummarize = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    
    try {
      const summaryResult = await aiService.summarizeText(input, summaryType, tone);
      setSummary(summaryResult);
    } catch (error) {
      console.error('Summarization failed:', error);
      setSummary(sampleSummary);
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(summary);
  };

  const downloadSummary = () => {
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dona-summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Smart Summarizer</h2>
            <p className="text-white/60">Extract key insights - Currently in development</p>
          </div>
        </div>

        {/* Development Notice */}
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-2xl">
          <div className="flex items-center space-x-2 text-yellow-300 text-sm">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="font-medium">Development Preview:</span>
            <span className="text-yellow-200/80">Summarization shows sample results. Advanced NLP models in development!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Input Content</h3>
              
              <div className="grid grid-cols-3 gap-2 mb-4">
                {inputTypes.map(({ id, name, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setInputType(id)}
                    className={`p-3 rounded-2xl border transition-all ${
                      inputType === id
                        ? 'bg-yellow-500/20 border-yellow-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <Icon size={16} className="mx-auto mb-1" />
                    <div className="text-xs">{name}</div>
                  </button>
                ))}
              </div>

              {inputType === 'text' && (
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste your text content here..."
                  className="w-full h-40 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              )}

              {inputType === 'url' && (
                <input
                  type="url"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter URL to summarize..."
                  className="w-full bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              )}

              {inputType === 'file' && (
                <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center">
                  <Upload className="w-8 h-8 text-white/40 mx-auto mb-2" />
                  <p className="text-white/60">Drop PDF or text file here</p>
                  <p className="text-white/40 text-sm">or click to browse</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="text-white/80 text-sm block mb-2">Summary Type</label>
                  <select
                    value={summaryType}
                    onChange={(e) => setSummaryType(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-2xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    {summaryTypes.map((type) => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="text-white/80 text-sm block mb-2">Length</label>
                  <select
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-2xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    {lengths.map((len) => (
                      <option key={len.id} value={len.id}>{len.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-white/80 text-sm block mb-2">Tone</label>
                <div className="grid grid-cols-2 gap-2">
                  {tones.map((toneOption) => (
                    <button
                      key={toneOption.id}
                      onClick={() => setTone(toneOption.id)}
                      className={`p-2 rounded-xl border transition-all ${
                        tone === toneOption.id
                          ? 'bg-yellow-500/20 border-yellow-400 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {toneOption.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSummarize}
                disabled={!input.trim() || isProcessing}
                className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105"
              >
                {isProcessing ? 'Processing...' : 'Generate Summary'}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Summary</h3>
                {summary && (
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={downloadSummary}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                )}
              </div>
              
              <div className="bg-white/10 rounded-2xl p-6 min-h-[400px]">
                {isProcessing ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-white/60">Analyzing content...</p>
                    </div>
                  </div>
                ) : summary ? (
                  <div className="text-white leading-relaxed whitespace-pre-line">
                    {summary}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-white/40">
                    <div className="text-center">
                      <FileText size={48} className="mx-auto mb-4" />
                      <p>Your summary will appear here</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummarizePage;