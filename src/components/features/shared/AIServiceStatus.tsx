import { useState, useEffect } from 'react';

export default function AIServiceStatus() {
  const [aiService, setAiService] = useState<'huggingface' | 'openai' | 'template' | 'loading'>('loading');

  useEffect(() => {
    // Check which AI service is available
    fetch('/api/ai-status')
      .then(res => res.json())
      .then(data => setAiService(data.service))
      .catch(() => setAiService('template'));
  }, []);

  const getStatusInfo = () => {
    switch (aiService) {
      case 'huggingface':
        return {
          name: 'Hugging Face AI',
          icon: '🤗',
          description: 'Using Llama-2 model via Hugging Face API',
          color: 'bg-yellow-100 text-yellow-800'
        };
      case 'openai':
        return {
          name: 'OpenAI GPT-4',
          icon: '🧠',
          description: 'Using GPT-4-mini via OpenAI API',
          color: 'bg-green-100 text-green-800'
        };
      case 'template':
        return {
          name: 'Template Mode',
          icon: '📝',
          description: 'Using rule-based templates (no API key required)',
          color: 'bg-blue-100 text-blue-800'
        };
      default:
        return {
          name: 'Loading...',
          icon: '⏳',
          description: 'Checking AI service availability',
          color: 'bg-gray-100 text-gray-800'
        };
    }
  };

  const status = getStatusInfo();

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${status.color}`}>
      <span className="mr-2">{status.icon}</span>
      <span>{status.name}</span>
      <div className="ml-2 group relative">
        <span className="cursor-help">ℹ️</span>
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
          {status.description}
        </div>
      </div>
    </div>
  );
}