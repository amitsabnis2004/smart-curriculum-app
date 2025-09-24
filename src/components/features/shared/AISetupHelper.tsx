import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function AISetupHelper() {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-yellow-800">🚀 Unlock AI-Powered Features</h3>
          <p className="text-yellow-700 mt-1">
            Get personalized learning recommendations and AI-generated learning paths!
          </p>
        </div>
        <Button
          onClick={() => setShowInstructions(!showInstructions)}
          variant="secondary"
          className="ml-4"
        >
          {showInstructions ? 'Hide' : 'Setup AI'}
        </Button>
      </div>

      {showInstructions && (
        <div className="mt-4 pt-4 border-t border-yellow-200">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-yellow-800 mb-3">🤗 Hugging Face (Recommended - Free)</h4>
              <div className="space-y-2 text-sm text-yellow-700">
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">1</span>
                  <a href="https://huggingface.co/join" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-800">
                    Create free Hugging Face account
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">2</span>
                  <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-800">
                    Generate API token (Read permissions)
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">3</span>
                  <span>Add to .env.local file:</span>
                </div>
                <div className="ml-8 bg-yellow-100 p-2 rounded font-mono text-xs">
                  HUGGINGFACE_API_KEY=hf_your_token_here
                </div>
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">4</span>
                  <span>Restart dev server: npm run dev</span>
                </div>
              </div>
              <div className="mt-3 p-3 bg-green-100 rounded text-green-800 text-sm">
                ✅ <strong>1,000 free API calls/month</strong><br />
                ✅ No credit card required<br />
                ✅ Open-source models
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-yellow-800 mb-3">🧠 OpenAI (Alternative - Paid)</h4>
              <div className="space-y-2 text-sm text-yellow-700">
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">1</span>
                  <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-800">
                    Get OpenAI API key
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">2</span>
                  <span>Add to .env.local file:</span>
                </div>
                <div className="ml-8 bg-yellow-100 p-2 rounded font-mono text-xs">
                  OPENAI_API_KEY=sk-your-key-here
                </div>
              </div>
              <div className="mt-3 p-3 bg-blue-100 rounded text-blue-800 text-sm">
                💰 Pay-per-use pricing<br />
                🎯 High-quality responses<br />
                ⚡ Fast and reliable
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h5 className="font-semibold text-blue-800 mb-2">📝 No API Key? No Problem!</h5>
            <p className="text-blue-700 text-sm">
              The app works in <strong>Template Mode</strong> without any API keys. 
              You'll get structured learning paths and recommendations using built-in templates - 
              perfect for demos and testing!
            </p>
          </div>

          <div className="mt-4 text-xs text-yellow-600">
            💡 <strong>Pro Tip:</strong> The app automatically detects which AI service is available and uses the best option.
            Check the AI status indicator on your dashboard to see which service is active.
          </div>
        </div>
      )}
    </Card>
  );
}