# How to Get Your Hugging Face API Key

## Step-by-Step Guide

### 1. Create a Hugging Face Account
1. Go to [huggingface.co](https://huggingface.co/)
2. Click "Sign Up" in the top right corner
3. Create your account with email and password
4. Verify your email address

### 2. Generate Your API Token
1. Once logged in, click on your profile picture in the top right
2. Select "Settings" from the dropdown menu
3. In the left sidebar, click on "Access Tokens"
4. Click the "New token" button
5. Give your token a name (e.g., "Smart Curriculum App")
6. Select "Read" permissions (this is sufficient for our use case)
7. Click "Generate a token"
8. **Important**: Copy the token immediately and store it safely - you won't be able to see it again!

### 3. Add the Token to Your App
1. Open your `.env.local` file in the project root
2. Replace `hf_your_token_here` with your actual token:
   ```
   HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. Save the file
4. Restart your development server: `npm run dev`

### 4. Verify It's Working
1. Go to your student dashboard at `http://localhost:3000/student/dashboard`
2. Look for the AI service status indicator - it should show "🤗 Hugging Face AI"
3. Try generating recommendations or creating a learning path

## What You Get With Hugging Face

### ✅ Free Tier Benefits
- **1,000 API calls per month** for free
- Access to powerful language models like Llama-2
- No credit card required to start
- Great for development and testing

### 🚀 Available Models
- **Llama-2-7b-chat-hf**: Great for conversational AI and content generation
- **CodeLlama**: Specialized for programming-related tasks
- **Mistral-7B**: Fast and efficient general-purpose model
- Many more open-source models available

### 🛡️ Privacy & Security
- Open-source models
- Your data isn't used for training
- EU-based infrastructure available
- GDPR compliant

## Troubleshooting

### Common Issues

#### ❌ "Invalid API Key" Error
- **Solution**: Double-check your token in `.env.local`
- Make sure there are no extra spaces
- Ensure the token starts with `hf_`

#### ❌ "Rate Limit Exceeded"
- **Solution**: You've used your free monthly quota
- Wait for next month or upgrade to Pro plan
- The app will automatically fall back to template mode

#### ❌ "Model Loading" Errors
- **Solution**: Some models may be cold-starting
- Wait a few seconds and try again
- The app has fallback logic built-in

#### ❌ AI Features Not Working
- Check the AI status indicator on your dashboard
- Verify your `.env.local` file has the correct token
- Restart the development server after adding the token

### Need Help?
- Check [Hugging Face Documentation](https://huggingface.co/docs/api-inference/index)
- Visit the [Hugging Face Community Forums](https://discuss.huggingface.co/)
- The app works in template mode without any API key if needed

## Cost Comparison

| Provider | Free Tier | Paid Plans | Best For |
|----------|-----------|------------|----------|
| **Hugging Face** | 1,000 calls/month | $9/month for Pro | Development, Open Source |
| **OpenAI** | $5 credit (expires) | Pay-per-use | Production, High Quality |
| **Template Mode** | Unlimited | Free | Demo, Offline Use |

## Next Steps

Once you have your Hugging Face API key working:

1. **Test the Features**: Try generating learning paths and recommendations
2. **Customize Prompts**: Modify the AI prompts in `src/lib/huggingface-ai-service.ts`
3. **Add More Models**: Experiment with different Hugging Face models
4. **Monitor Usage**: Keep track of your API usage in your Hugging Face dashboard

Your smart curriculum app is now powered by AI! 🎉