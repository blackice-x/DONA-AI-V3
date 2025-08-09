import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Download, RefreshCw } from 'lucide-react';
import { aiService } from '../../services/aiService';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m DONA, your AI assistant. I\'m currently in development, but I can help you with basic conversations. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const aiModels = [
    { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', status: 'active' },
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'OpenAI', status: 'active' },
    { id: 'gemini', name: 'Gemini 2.0 Flash', provider: 'Google', status: 'active' },
    { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', status: 'active' },
    { id: 'llama-2', name: 'LLaMA 2', provider: 'Meta', status: 'active' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage: string) => {
    setIsTyping(true);
    
    try {
      const response = await aiService.generateChatResponse(userMessage, selectedModel);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        type: 'bot',
        content: response,
        timestamp: new Date(),
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    generateAIResponse(input);
    setInput('');
  };

  const exportChat = () => {
    const chatContent = messages
      .map(msg => `${msg.type.toUpperCase()}: ${msg.content}`)
      .join('\n\n');
    
    const blob = new Blob([chatContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'badhuzzz-chat.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearChat = () => {
    setMessages([{
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m DONA, your AI assistant. I\'m currently in development, but I can help you with basic conversations. How can I assist you today?',
      timestamp: new Date(),
    }]);
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        {/* Chat Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Chat AI</h2>
              <p className="text-white/60 text-sm">Advanced AI Assistant</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="flex-1 sm:flex-none px-3 py-2 bg-white/10 border border-white/20 rounded-2xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {aiModels.map((model) => (
                <option key={model.id} value={model.id} className="bg-gray-900">
                  {model.name} ({model.provider})
                </option>
              ))}
            </select>
            <button
              onClick={exportChat}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-colors"
            >
              <Download size={18} />
            </button>
            <button
              onClick={clearChat}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-colors"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-4 sm:p-6 overflow-y-auto mb-4 sm:mb-6 min-h-[400px] sm:min-h-[500px]">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'user' 
                    ? 'bg-white text-black' 
                    : 'bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 text-white relative'
                }`}>
                  {message.type === 'user' ? (
                    <User size={16} />
                  ) : (
                    <div className="relative">
                      <Bot size={16} className="animate-pulse" />
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                    </div>
                  )}
                </div>
                <div className={`max-w-[80%] ${
                  message.type === 'user' ? 'text-right' : ''
                }`}>
                  <div className={`p-4 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-white text-black ml-auto'
                      : 'bg-white/10 text-white border border-white/10'
                  }`}>
                    <div className="leading-relaxed whitespace-pre-wrap">{message.content}</div>
                  </div>
                  <p className="text-white/40 text-xs mt-1 px-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-full flex items-center justify-center relative">
                  <Bot size={16} className="text-white animate-pulse" />
                  <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <Send size={18} className="sm:w-5 sm:h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;