import React, { useState } from 'react';
import { Code, Download, Copy, Play, Bug } from 'lucide-react';
import { aiService } from '../../services/aiService';

const CodePage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [mode, setMode] = useState('generate');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const languages = [
    { id: 'javascript', name: 'JavaScript' },
    { id: 'python', name: 'Python' },
    { id: 'html', name: 'HTML/CSS' },
    { id: 'react', name: 'React' },
    { id: 'typescript', name: 'TypeScript' },
    { id: 'java', name: 'Java' },
    { id: 'cpp', name: 'C++' },
    { id: 'sql', name: 'SQL' },
  ];

  const modes = [
    { id: 'generate', name: 'Generate Code', icon: Code },
    { id: 'debug', name: 'Debug Code', icon: Bug },
    { id: 'explain', name: 'Explain Code', icon: Play },
  ];

  const sampleCodes = {
    javascript: `// Todo List Application
const todoList = [];

function addTodo(text) {
  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: new Date()
  };
  todoList.push(todo);
  renderTodos();
}

function toggleTodo(id) {
  const todo = todoList.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    renderTodos();
  }
}

function renderTodos() {
  const container = document.getElementById('todo-container');
  container.innerHTML = todoList
    .map(todo => \`
      <div class="todo-item \${todo.completed ? 'completed' : ''}">
        <input type="checkbox" \${todo.completed ? 'checked' : ''} 
               onchange="toggleTodo(\${todo.id})">
        <span>\${todo.text}</span>
      </div>
    \`).join('');
}`,
    python: `# Data Analysis Helper
import pandas as pd
import numpy as np
from datetime import datetime

class DataProcessor:
    def __init__(self, data_source):
        self.data = pd.read_csv(data_source) if isinstance(data_source, str) else data_source
        self.processed_data = None
    
    def clean_data(self):
        """Remove null values and duplicates"""
        self.data = self.data.dropna()
        self.data = self.data.drop_duplicates()
        return self
    
    def analyze_trends(self, column_name):
        """Analyze trends in specified column"""
        if column_name not in self.data.columns:
            raise ValueError(f"Column {column_name} not found")
        
        trends = {
            'mean': self.data[column_name].mean(),
            'median': self.data[column_name].median(),
            'std': self.data[column_name].std(),
            'min': self.data[column_name].min(),
            'max': self.data[column_name].max()
        }
        return trends`,
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      const code = await aiService.generateCode(prompt, language);
      setGeneratedCode(code);
    } catch (error) {
      console.error('Code generation failed:', error);
      const fallbackCode = sampleCodes[language as keyof typeof sampleCodes] || sampleCodes.javascript;
      setGeneratedCode(fallbackCode);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
  };

  const downloadCode = () => {
    const extension = language === 'python' ? 'py' : language === 'html' ? 'html' : 'js';
    const blob = new Blob([generatedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dona-code.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
            <Code className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Code Assistant</h2>
            <p className="text-white/60">Write, debug, and explain code - Currently in development</p>
          </div>
        </div>

        {/* Development Notice */}
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-2xl">
          <div className="flex items-center space-x-2 text-yellow-300 text-sm">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="font-medium">Development Preview:</span>
            <span className="text-yellow-200/80">Code generation shows sample outputs. Real AI coding assistant coming soon!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Code Request</h3>
              
              <div className="grid grid-cols-3 gap-2 mb-4">
                {modes.map(({ id, name, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setMode(id)}
                    className={`p-3 rounded-2xl border transition-all ${
                      mode === id
                        ? 'bg-green-500/20 border-green-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <Icon size={16} className="mx-auto mb-1" />
                    <div className="text-xs">{name}</div>
                  </button>
                ))}
              </div>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-2xl p-3 text-white mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                {languages.map((lang) => (
                  <option key={lang.id} value={lang.id}>{lang.name}</option>
                ))}
              </select>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={
                  mode === 'generate' ? "Create a tic tac toe game in HTML/CSS/JS..." :
                  mode === 'debug' ? "Fix this broken code: [paste your code here]" :
                  "Explain this code: [paste your code here]"
                }
                className="w-full h-32 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              />

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full mt-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105"
              >
                {isGenerating ? 'Processing...' : `${modes.find(m => m.id === mode)?.name}`}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Generated Code</h3>
                {generatedCode && (
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={downloadCode}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                )}
              </div>
              
              <div className="bg-gray-900 rounded-2xl p-4 min-h-[400px] font-mono text-sm overflow-x-auto">
                {isGenerating ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-white/60">Generating code...</p>
                    </div>
                  </div>
                ) : generatedCode ? (
                  <pre className="text-green-300 leading-relaxed whitespace-pre-wrap">
                    <code>{generatedCode}</code>
                  </pre>
                ) : (
                  <div className="flex items-center justify-center h-full text-white/40">
                    <div className="text-center">
                      <Code size={48} className="mx-auto mb-4" />
                      <p>Your generated code will appear here</p>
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

export default CodePage;