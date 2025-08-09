import React from 'react';
import { Shield, User, Code, Heart } from 'lucide-react';

const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Terms & Privacy</h2>
            <p className="text-white/60">Legal information and developer details</p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Developer Info */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-purple-400" />
              <h3 className="text-2xl font-bold text-white">About the Developer</h3>
            </div>
            
            <div className="space-y-4 text-white/80">
              <div className="flex items-start space-x-3">
                <Heart className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Created by MHD BADSHA</p>
                  <p className="text-white/70">IT Professional & AI Enthusiast</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Code className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Education & Expertise</p>
                  <ul className="text-white/70 space-y-1 mt-1">
                    <li>• Currently studying +2 at Technical Higher Secondary School, Aluva</li>
                    <li>• Software Engineering Student</li>
                    <li>• Ethical Hacker & Security Researcher</li>
                    <li>• Junior Developer working on GitHub projects</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <p className="text-white/80 text-center italic">
                  "Passionate about creating innovative AI solutions that make technology accessible to everyone."
                </p>
              </div>
            </div>
          </div>

          {/* Terms of Service */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Terms of Service</h3>
            
            <div className="space-y-4 text-white/80">
              <div>
                <h4 className="font-semibold text-white mb-2">1. Acceptance of Terms</h4>
                <p>By accessing and using DONA AI Platform, you accept and agree to be bound by the terms and provision of this agreement.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">2. Use License</h4>
                <p>DONA AI Platform is provided free of charge for personal and educational use. Commercial use requires explicit permission from the developer.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">3. Disclaimer</h4>
                <p>The AI models are currently in development. Generated content should be reviewed and verified before use in production environments.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">4. Limitations</h4>
                <p>The service is provided "as is" without warranties. The developer shall not be liable for any damages arising from the use of this platform.</p>
              </div>
            </div>
          </div>

          {/* Privacy Policy */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Privacy Policy</h3>
            
            <div className="space-y-4 text-white/80">
              <div>
                <h4 className="font-semibold text-white mb-2">Data Collection</h4>
                <p>DONA AI Platform operates with minimal data collection. We do not store personal conversations or generated content permanently.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">Temporary Sessions</h4>
                <p>All chat conversations and generated content are temporary and are not saved between sessions. Each visit starts fresh.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">Third-Party APIs</h4>
                <p>The platform may use third-party AI services (Google Gemini, OpenAI, etc.) which have their own privacy policies.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">Contact</h4>
                <p>For privacy concerns or questions, please contact the developer through GitHub or official channels.</p>
              </div>
            </div>
          </div>

          {/* Development Status */}
          <div className="bg-yellow-500/10 border border-yellow-400/30 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-yellow-300 font-semibold">Development Status</span>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            </div>
            <p className="text-yellow-200/80">
              DONA AI Platform is actively being developed. Features and capabilities are continuously being improved. 
              Please be patient as we work to deliver the best AI experience possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;