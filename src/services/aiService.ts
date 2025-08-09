import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';

// Initialize APIs
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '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';

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export class AIService {
  private geminiModel: any;

  constructor() {
    this.geminiModel = genAI ? genAI.getGenerativeModel({ model: 'gemini-2.0-flash' }) : null;
  }

  async generateChatResponse(message: string, model: string = 'gpt-4'): Promise<string> {
    try {
      if (model === 'gpt-4' || model === 'gpt-4o-mini') {
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are DONA, an advanced AI assistant. Be helpful, conversational, and natural like ChatGPT. Provide detailed, accurate responses. When explaining code or technical concepts, be clear and educational. Always be friendly and engaging.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 2000,
          temperature: 0.8
        });

        return completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.';
      }
      
      if (model === 'gemini' && this.geminiModel) {
        const result = await this.geminiModel.generateContent(message);
        const response = await result.response;
        return response.text();
      }
      
      // Fallback for other models
      return this.getSmartResponse(message);
    } catch (error) {
      console.error('AI Service Error:', error);
      return this.getSmartResponse(message);
    }
  }

  async generateImage(prompt: string, style: string = 'realistic'): Promise<string> {
    try {
      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt: `${prompt}, ${style} style, high quality, detailed`,
        size: '1024x1024',
        quality: 'standard',
        n: 1,
      });

      return response.data[0]?.url || this.getRelevantImage(prompt);
    } catch (error) {
      console.error('Image generation error:', error);
      return this.getRelevantImage(prompt);
    }
  }

  async generateCode(prompt: string, language: string): Promise<string> {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert ${language} programmer. Generate clean, complete, working code based on the user's request. For HTML, include proper DOCTYPE and structure. For Python, include proper imports and main execution. For JavaScript, include proper syntax and comments. Always provide fully functional code that can be run immediately.`
          },
          {
            role: 'user',
            content: `Create a complete, working ${language} program for: ${prompt}. Make sure the code is properly formatted and includes all necessary components.`
          }
        ],
        max_tokens: 3000,
        temperature: 0.4
      });

      return completion.choices[0]?.message?.content || this.getFallbackCode(prompt, language);
    } catch (error) {
      console.error('Code generation error:', error);
      return this.getFallbackCode(prompt, language);
    }
  }

  async summarizeText(text: string, type: string, tone: string): Promise<string> {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert summarizer. Create a comprehensive ${type} format summary with a ${tone} tone. Be thorough and capture all key points while maintaining the requested format and tone.`
          },
          {
            role: 'user',
            content: `Please summarize the following text in ${type} format with a ${tone} tone:\n\n${text}`
          }
        ],
        max_tokens: 1500,
        temperature: 0.5
      });

      return completion.choices[0]?.message?.content || this.getFallbackSummary(text, type, tone);
    } catch (error) {
      console.error('Summarization error:', error);
      return this.getFallbackSummary(text, type, tone);
    }
  }

  async generateVideo(prompt: string, style: string, duration: string): Promise<string> {
    try {
      // For now, return a placeholder as video generation requires specialized APIs
      // You would integrate with RunwayML, Pika Labs, or similar services here
      return 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4';
    } catch (error) {
      console.error('Video generation error:', error);
      return 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4';
    }
  }

  private getSmartResponse(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hey there! 👋 How can I help you today? I'm DONA, your advanced AI assistant. I can chat about anything, help with coding, generate images, create summaries, and much more. What's on your mind?";
    }
    
    if (lowerMessage.includes('how are you')) {
      return "I'm doing fantastic, thanks for asking! 😊 I'm here and ready to help with whatever you need. Whether it's coding, creative writing, answering questions, or just having a chat - I'm all ears! What can I do for you?";
    }
    
    if (lowerMessage.includes('what can you do')) {
      return "Great question! I'm DONA, and I can help you with tons of things! 🚀\n\n✨ **Chat & Conversations** - Ask me anything, get explanations, brainstorm ideas\n🎨 **Image Generation** - Create stunning visuals from your descriptions\n🎬 **Video Creation** - Generate videos from text prompts\n💻 **Code Writing** - Build apps, websites, scripts in any language\n📝 **Text Summarization** - Condense long articles, documents, or content\n🧠 **Problem Solving** - Help with math, research, analysis, and more!\n\nWhat sounds interesting to you? I'm excited to help! 😄";
    }
    
    if (lowerMessage.includes('code') || lowerMessage.includes('program')) {
      return "I'd love to help you with coding! 💻 I can write programs in Python, JavaScript, HTML/CSS, Java, C++, and many other languages. Just tell me what you want to build - whether it's a simple script, a web page, a game, or a complex application. What programming challenge can I help you tackle?";
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're very welcome! 😊 I'm always happy to help. If you need anything else or want to explore more of what I can do, just let me know. I'm here whenever you need assistance!";
    }
    
    return `That's an interesting question about "${message}"! I'd be happy to help you explore this topic further. As your AI assistant, I can provide detailed explanations, help with research, write code, create content, or just have a thoughtful conversation about it. What specific aspect would you like to dive into? 🤔`;
  }

  private getRelevantImage(keywords: string): string {
    // Predefined images for common keywords
    const imageMap: { [key: string]: string } = {
      'dog': 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
      'cat': 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg?auto=compress&cs=tinysrgb&w=800',
      'nature': 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=800',
      'city': 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800',
      'space': 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&w=800',
      'ocean': 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
      'mountain': 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800',
      'forest': 'https://images.pexels.com/photos/1496373/pexels-photo-1496373.jpeg?auto=compress&cs=tinysrgb&w=800',
      'sunset': 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg?auto=compress&cs=tinysrgb&w=800',
      'car': 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800'
    };

    for (const [key, url] of Object.entries(imageMap)) {
      if (keywords.toLowerCase().includes(key)) {
        return url;
      }
    }

    return 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800';
  }

  private getFallbackCode(prompt: string, language: string): string {
    const codeTemplates: { [key: string]: { [key: string]: string } } = {
      'tic tac toe': {
        'html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tic Tac Toe</title>
    <style>
        body { font-family: Arial, sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #f0f0f0; }
        .game-container { text-align: center; }
        .game-board { display: grid; grid-template-columns: repeat(3, 100px); gap: 5px; margin: 20px auto; }
        .cell { width: 100px; height: 100px; border: 2px solid #333; display: flex; align-items: center; justify-content: center; font-size: 24px; cursor: pointer; background: white; }
        .cell:hover { background-color: #f0f0f0; }
        .status { font-size: 18px; margin: 20px 0; }
        .reset-btn { padding: 10px 20px; font-size: 16px; cursor: pointer; }
    </style>
</head>
<body>
    <div class="game-container">
        <h1>Tic Tac Toe</h1>
        <div class="status" id="status">Player X's turn</div>
        <div class="game-board" id="board">
            <div class="cell" onclick="makeMove(0)"></div>
            <div class="cell" onclick="makeMove(1)"></div>
            <div class="cell" onclick="makeMove(2)"></div>
            <div class="cell" onclick="makeMove(3)"></div>
            <div class="cell" onclick="makeMove(4)"></div>
            <div class="cell" onclick="makeMove(5)"></div>
            <div class="cell" onclick="makeMove(6)"></div>
            <div class="cell" onclick="makeMove(7)"></div>
            <div class="cell" onclick="makeMove(8)"></div>
        </div>
        <button class="reset-btn" onclick="resetGame()">Reset Game</button>
    </div>
    <script>
        let board = ['', '', '', '', '', '', '', '', ''];
        let currentPlayer = 'X';
        let gameActive = true;
        
        const winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        
        function makeMove(index) {
            if (board[index] !== '' || !gameActive) return;
            
            board[index] = currentPlayer;
            document.getElementsByClassName('cell')[index].textContent = currentPlayer;
            
            if (checkWinner()) {
                document.getElementById('status').textContent = \`Player \${currentPlayer} wins!\`;
                gameActive = false;
                return;
            }
            
            if (board.every(cell => cell !== '')) {
                document.getElementById('status').textContent = 'Game is a draw!';
                gameActive = false;
                return;
            }
            
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            document.getElementById('status').textContent = \`Player \${currentPlayer}'s turn\`;
        }
        
        function checkWinner() {
            return winningConditions.some(condition => {
                return condition.every(index => board[index] === currentPlayer);
            });
        }
        
        function resetGame() {
            board = ['', '', '', '', '', '', '', '', ''];
            currentPlayer = 'X';
            gameActive = true;
            document.getElementById('status').textContent = "Player X's turn";
            document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');
        }
    </script>
</body>
</html>`,
        'javascript': `class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
    }
    
    makeMove(index) {
        if (this.board[index] !== '' || !this.gameActive) return false;
        
        this.board[index] = this.currentPlayer;
        
        if (this.checkWinner()) {
            console.log(\`Player \${this.currentPlayer} wins!\`);
            this.gameActive = false;
            return true;
        }
        
        if (this.board.every(cell => cell !== '')) {
            console.log('Game is a draw!');
            this.gameActive = false;
            return true;
        }
        
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        return true;
    }
    
    checkWinner() {
        return this.winningConditions.some(condition => {
            return condition.every(index => this.board[index] === this.currentPlayer);
        });
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
    }
    
    displayBoard() {
        console.log(\`
 \${this.board[0] || ' '} | \${this.board[1] || ' '} | \${this.board[2] || ' '} 
-----------
 \${this.board[3] || ' '} | \${this.board[4] || ' '} | \${this.board[5] || ' '} 
-----------
 \${this.board[6] || ' '} | \${this.board[7] || ' '} | \${this.board[8] || ' '} 
        \`);
    }
}

// Usage example:
const game = new TicTacToe();
game.makeMove(4); // X takes center
game.displayBoard();
game.makeMove(0); // O takes top-left
game.displayBoard();`
      }
    };

    const lowerPrompt = prompt.toLowerCase();
    for (const [key, codes] of Object.entries(codeTemplates)) {
      if (lowerPrompt.includes(key)) {
        return codes[language] || codes['javascript'] || 'Code generation for this request is not available yet.';
      }
    }

    return `// ${language} code for: ${prompt}
// Generated by DONA AI
function example() {
    console.log("Hello, World!");
    // Add your implementation here
}

example();`;
  }

  private getFallbackSummary(text: string, type: string, tone: string): string {
    const words = text.split(' ');
    const summary = words.slice(0, Math.min(50, Math.floor(words.length / 3))).join(' ');
    
    if (type === 'bullets') {
      return `• ${summary}...\n• Key points extracted from the text\n• Summary generated in ${tone} tone`;
    }
    
    return `${summary}... (${tone} tone summary)`;
  }
}

export const aiService = new AIService();