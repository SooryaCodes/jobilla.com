# 🎭 Kerala Resume Converter

Transform your boring technical resume into a hilarious, culturally-rich Kerala-themed masterpiece that actually gets you hired! This Next.js application uses AI to intelligently convert your professional experience into one of five humorous Kerala roles while preserving all your technical skills and achievements.

## 🌟 Features

- **🎭 5 Hilarious Kerala Themes**:
  - 🥥 Coconut Climber & Palm Infrastructure Specialist
  - 🥟 Pani Puri Entrepreneur & Flavor Innovation Lead
  - 🍺 Toddy Shop Cook & Hospitality Systems Engineer
  - 🛺 Auto Rickshaw Cloud Navigator & Route Optimization Specialist
  - 📊 Samosa Optimization Analyst & Crispy Performance Engineer

- **🤖 AI-Powered Conversion**: ChatGPT intelligently transforms technical terms while preserving factual data
- **📄 Multi-Format Support**: Upload PDF or DOCX resumes with robust text extraction
- **🎨 Neo-Brutalist Kerala UI**: Custom theme with coconut green, banana yellow, and burnt umber colors
- **📊 Split Preview**: Side-by-side comparison of original vs themed resume
- **🌐 Portfolio Generation**: Automated themed portfolio websites
- **✉️ Cold Email Generator**: Professional and funny email templates for job applications
- **📱 Responsive Design**: Beautiful on desktop and mobile
- **🎭 Animated Elements**: Framer Motion animations with Kerala cultural motifs

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key (for AI conversion)

### Installation

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd resume-converter
   npm install
   ```

2. **Environment Setup**:
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 with custom Neo-Brutalist theme
- **Animations**: Framer Motion
- **File Processing**: 
  - `pdf-parse` for PDF text extraction
  - `mammoth` for DOCX processing
- **AI Integration**: OpenAI ChatGPT API
- **PDF Generation**: `react-pdf` and `jspdf`
- **File Upload**: `react-dropzone` with drag-and-drop
- **UI Components**: Custom brutalist components with Radix UI primitives

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── upload/        # File upload endpoint
│   │   ├── parse/         # Resume parsing endpoint  
│   │   └── convert/       # AI conversion endpoint
│   ├── globals.css        # Global styles & theme
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Landing page
├── components/
│   └── upload/           # Upload-related components
├── lib/
│   ├── types.ts          # TypeScript type definitions
│   ├── mappingDictionary.ts  # Role mappings & translations
│   ├── parseResume.ts    # Resume parsing logic
│   └── promptBuilder.ts  # ChatGPT integration
└── uploads/              # Temporary file storage
```

## 🎨 Design System

### Colors
- **Coconut Green**: `#0b6b3a` (primary)
- **Banana Yellow**: `#ffd54a` (secondary)
- **Burnt Umber**: `#7a3f1b` (accent)
- **High-contrast black/white** for borders and text

### Typography
- **Display Font**: Inter (900 weight)
- **Body Font**: Poppins (300-700 weights)
- **Mono Font**: Courier New

### Neo-Brutalist Elements
- **Thick borders**: 6px black borders on all major elements
- **Bold shadows**: 8px offset shadows with hover effects
- **No border radius**: Sharp, angular corners
- **High contrast**: Strong color contrasts for accessibility

## 🔧 API Reference

### Upload Resume
```http
POST /api/upload
Content-Type: multipart/form-data

Body: FormData with 'file' field (PDF or DOCX, max 10MB)
```

### Parse Resume
```http
POST /api/parse
Content-Type: application/json

{
  "fileId": "unique-file-id",
  "fileName": "resume.pdf"
}
```

### Convert Resume
```http
POST /api/convert
Content-Type: application/json

{
  "parsedResume": ParsedResume,
  "roleKey": "coconut-climber" | "pani-puri-entrepreneur" | ...,
  "apiKey": "optional-openai-key",
  "options": {
    "temperature": 0.7,
    "includePortfolio": true
  }
}
```

## 🎭 Role Mapping System

Each Kerala role includes:
- **Technical term mappings**: React → "React-ive Coconut Balancing"
- **Contextual translations**: Database → "Recipe & Customer Database"
- **Tone instructions**: Role-specific humor guidelines
- **Preservation rules**: Never modify dates, companies, or numbers

Example mapping for Coconut Climber:
```typescript
'react': 'React-ive Coconut Balancing',
'node.js': 'Node-to-Node Palm Routing',
'mongodb': 'Mongo-DB (Coconut Database Management)',
'aws': 'Aerial Work Station (AWS)'
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Add `OPENAI_API_KEY` environment variable
4. Deploy automatically

### Manual Deployment
```bash
npm run build
npm start
```

## 📊 Data Flow

1. **Upload**: User drags/drops resume file
2. **Parse**: Extract text and structured data (name, experience, skills, etc.)
3. **Convert**: AI transforms content using role mappings
4. **Preview**: Side-by-side comparison with editing capabilities
5. **Generate**: Create themed portfolio and cold emails
6. **Export**: Download PDF and deployment assets

## 🛡️ Security & Privacy

- **File Retention**: Uploads deleted after 24 hours
- **Data Protection**: No personal data stored permanently
- **API Key Safety**: OpenAI keys never exposed client-side
- **Rate Limiting**: Built-in API request limits

## 🧪 Testing

- **Resume Parsing**: Test with various PDF/DOCX formats
- **AI Conversion**: Validate output preserves factual data
- **UI Components**: Interactive testing with different screen sizes
- **Error Handling**: Test file upload limits and API failures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details.

## 🎯 Roadmap

- [ ] **Split-View Editor**: Live preview with editing capabilities
- [ ] **PDF Generation**: Styled resume exports
- [ ] **Portfolio Deployment**: One-click Vercel deployment
- [ ] **Cold Email Templates**: AI-generated job application emails
- [ ] **TTS Integration**: Audio resume narration
- [ ] **QR Code Generation**: Shareable portfolio links
- [ ] **Social Sharing**: Auto-generated social media content
- [ ] **Analytics Dashboard**: Track views and downloads

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Feature Requests**: Submit via GitHub Discussions
- **Email**: support@resume-converter.dev

---

**Made with ❤️ in Kerala • Transforming boring resumes into viral gold since 2024**
