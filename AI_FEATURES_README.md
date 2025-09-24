# Smart Curriculum App - AI-Powered Skills Learning Paths

This is a Next.js application that provides AI-powered learning path recommendations and skills management for students.

## New Features Added

### 🤖 AI-Powered Learning Path Generation
- Generate personalized learning paths based on current skills and goals
- AI analyzes skill gaps and creates structured learning experiences
- Customizable difficulty levels and learning styles
- Real-time progress tracking

### 🎯 Skills Management System
- Track current skills with proficiency levels
- Add new skills manually or through activity completion
- Skills categorization and search functionality
- Visual progress indicators

### 💡 Intelligent Recommendations
- AI-generated recommendations based on current skills and learning history
- Confidence scores and reasoning for each recommendation
- Accept/reject system for personalized learning
- Automatic refresh based on progress

### 📚 Activity Completion & Skill Awards
- Complete learning activities within paths
- Automatic skill acquisition upon activity completion
- Score tracking for assessments and quizzes
- Progress updates across all learning paths

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI API Configuration
OPENAI_API_KEY=your-openai-api-key-here

# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-here
NEXTAUTH_URL=http://localhost:3000

# Database Configuration (if needed)
DATABASE_URL=your-database-url-here
```

### 3. Get AI API Key (Choose One)

#### Option A: Hugging Face (Recommended - Free Tier Available)
📖 **[See detailed setup guide: HUGGINGFACE_SETUP.md](./HUGGINGFACE_SETUP.md)**

Quick steps:
1. Go to [Hugging Face](https://huggingface.co/) and create a free account
2. Go to [Access Tokens](https://huggingface.co/settings/tokens) 
3. Create a new token with "Read" permissions
4. Add it to your `.env.local` file as `HUGGINGFACE_API_KEY=hf_your_token_here`
5. Restart the dev server

**Benefits**: 1,000 free API calls/month, open-source models, great for development

#### Option B: OpenAI (Paid)
1. Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env.local` file as `OPENAI_API_KEY=sk-your-key-here`

#### Option C: No API Key (Template Mode)
The app works without any API keys using built-in templates - perfect for demos!

**Auto-Selection**: The app automatically uses Hugging Face → OpenAI → Templates in that order.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Key Features

### For Students

#### Dashboard (`/student/dashboard`)
- Overview of current skills, learning paths, and recommendations
- Progress tracking and quick statistics
- Links to all major features

#### Skills Management (`/student/skills`)
- View current skills with proficiency levels
- Add new skills manually
- Update skill proficiency as you improve
- Search and browse available skills

#### Learning Paths (`/student/learning-paths`)
- View active learning paths
- Generate new AI-powered learning paths
- Track progress through activities
- Customize learning preferences

#### AI Recommendations (`/student/recommendations`)
- Get personalized learning recommendations
- View AI reasoning for each suggestion
- Accept recommendations to start learning
- Refresh recommendations based on progress

#### Learning Path Details (`/student/learning-paths/[id]`)
- Detailed view of learning path activities
- Complete activities and track progress
- View target skills and current skills
- Monitor overall progress

### AI Integration

The app supports multiple AI providers with automatic fallback:

#### Primary: Hugging Face (Free Tier Available)
- Uses Llama-2-7b-chat-hf model for text generation
- Free API tier with good performance
- Analyzes skill gaps and generates learning content
- Creates personalized recommendations

#### Fallback: OpenAI GPT-4 (Paid)
- Uses GPT-4-mini for cost efficiency
- Structured generation with Zod schemas
- Higher quality responses but requires paid API

#### Template Fallback (No API Key Required)
- Rule-based skill gap analysis
- Template-based learning path generation
- Basic recommendation system
- Works without any API keys for demo purposes

The system automatically:
- Uses Hugging Face if `HUGGINGFACE_API_KEY` is available
- Falls back to OpenAI if only `OPENAI_API_KEY` is available  
- Uses templates if no API keys are configured

### Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **AI Integration**: OpenAI API with Vercel AI SDK
- **Authentication**: NextAuth.js
- **Validation**: Zod

## API Endpoints

### Skills Management
- `GET /api/students/me/skills` - Get student's skills
- `POST /api/students/me/skills` - Add new skill
- `PUT /api/students/me/skills` - Update skill proficiency

### Learning Paths
- `GET /api/students/me/learning-paths` - Get student's learning paths
- `POST /api/students/me/learning-paths` - Generate or enroll in learning path

### Recommendations
- `GET /api/students/me/recommendations` - Get AI recommendations
- `POST /api/students/me/recommendations` - Accept/regenerate recommendations

### Activities
- `POST /api/students/me/activities/complete` - Complete activity and award skills

### Public APIs
- `GET /api/public/skills` - Get available skills (with search)

## Data Models

### Key Interfaces

- `StudentSkill` - Student's acquired skills with proficiency levels
- `AIRecommendation` - AI-generated learning recommendations
- `CustomLearningPath` - Personalized learning paths
- `Activity` - Learning activities within paths
- `SkillGap` - Analysis of missing skills

## Development Notes

### Mock Data
Currently uses mock data for demonstration. In production:
- Replace `SkillsService` mock methods with database queries
- Implement proper user authentication
- Add real activity content and assessments
- Integrate with actual learning management systems

### AI Configuration
- Uses GPT-4-mini for cost efficiency
- Structured generation with Zod schemas
- Configurable prompts for different use cases
- Error handling and fallbacks

### Responsive Design
- Mobile-first responsive design
- Accessible UI components
- Keyboard navigation support
- Screen reader friendly

## Future Enhancements

1. **Advanced Analytics**
   - Learning progress analytics
   - Skill development trends
   - Time-to-completion predictions

2. **Social Learning**
   - Peer recommendations
   - Study groups and collaboration
   - Skill endorsements

3. **Integration Capabilities**
   - LMS integration
   - External course platforms
   - Certification systems

4. **Advanced AI Features**
   - Multi-modal content generation
   - Adaptive difficulty adjustment
   - Real-time learning assistance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.