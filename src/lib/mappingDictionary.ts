// Mapping Dictionary for Tech Role Resume Conversion
// Transforms technical terms into creative but professional equivalents

export interface RoleMapping {
  roleTitle: string;
  description: string;
  skillMappings: Record<string, string>;
  projectMappings: Record<string, string>;
  achievementMappings: Record<string, string>;
  softSkillMappings: Record<string, string>;
  companyTypeMappings: Record<string, string>;
  genericTechMappings: Record<string, string>;
  toneInstructions: string[];
  color: string;
}

export type RoleKey = 'full-stack-wizard' | 'data-science-ninja' | 'devops-architect' | 'product-visionary' | 'ai-engineer';

export const ROLE_MAPPINGS: Record<RoleKey, RoleMapping> = {
  'full-stack-wizard': {
    roleTitle: 'Full-Stack Development Wizard',
    description: 'Master of both frontend and backend technologies, creating seamless end-to-end digital experiences.',
    color: '#6366f1',
    skillMappings: {
      'react': 'React Component Mastery',
      'reactjs': 'React Ecosystem Expertise',
      'vue': 'Vue.js Framework Proficiency',
      'angular': 'Angular Application Architecture',
      'javascript': 'JavaScript Engine Optimization',
      'typescript': 'TypeScript Code Safety',
      'node.js': 'Node.js Server Engineering',
      'nodejs': 'Node.js Backend Systems',
      'express': 'Express.js API Development',
      'mongodb': 'MongoDB Database Design',
      'mysql': 'MySQL Query Optimization',
      'postgresql': 'PostgreSQL Advanced Operations',
      'python': 'Python Backend Development',
      'java': 'Java Enterprise Solutions',
      'php': 'PHP Web Development',
      'html': 'HTML5 Semantic Markup',
      'css': 'CSS3 Advanced Styling',
      'sass': 'Sass/SCSS Preprocessing',
      'tailwind': 'Tailwind CSS Utility Framework',
      'bootstrap': 'Bootstrap Responsive Design',
      'git': 'Git Version Control Systems',
      'github': 'GitHub Collaboration Platform',
      'docker': 'Docker Containerization',
      'kubernetes': 'Kubernetes Orchestration',
      'aws': 'AWS Cloud Infrastructure',
      'azure': 'Microsoft Azure Platform',
      'gcp': 'Google Cloud Platform',
      'api': 'RESTful API Architecture',
      'rest': 'REST API Design Patterns',
      'graphql': 'GraphQL Query Language',
      'redux': 'Redux State Management',
      'webpack': 'Webpack Module Bundling',
      'npm': 'NPM Package Management',
      'yarn': 'Yarn Dependency Management'
    },
    projectMappings: {
      'e-commerce': 'E-commerce Platform Development',
      'website': 'Full-Stack Web Application',
      'dashboard': 'Analytics Dashboard System',
      'mobile app': 'Cross-Platform Mobile Solution',
      'web application': 'Progressive Web Application',
      'api': 'RESTful API Service',
      'database': 'Database Architecture Design',
      'system': 'Full-Stack System Architecture',
      'platform': 'Digital Platform Development',
      'tool': 'Development Tool Creation'
    },
    achievementMappings: {
      'increased performance': 'Enhanced Application Performance',
      'reduced load time': 'Optimized Loading Speed',
      'improved user experience': 'Enhanced User Interface Design',
      'optimized': 'Performance Optimization',
      'automated': 'Process Automation Implementation',
      'implemented': 'Feature Implementation',
      'developed': 'System Development',
      'designed': 'Architecture Design',
      'built': 'Full-Stack Development',
      'created': 'Solution Creation'
    },
    softSkillMappings: {
      'leadership': 'Technical Team Leadership',
      'teamwork': 'Cross-Functional Collaboration',
      'problem solving': 'Complex Problem Resolution',
      'communication': 'Technical Communication',
      'time management': 'Project Timeline Management',
      'adaptability': 'Technology Adaptation',
      'creativity': 'Innovative Solution Design',
      'attention to detail': 'Code Quality Assurance'
    },
    companyTypeMappings: {
      'startup': 'Technology Startup',
      'corporation': 'Enterprise Technology Company',
      'agency': 'Digital Development Agency',
      'consultancy': 'Technology Consultancy',
      'tech company': 'Software Technology Company',
      'software company': 'Software Development Company'
    },
    genericTechMappings: {
      'frontend': 'Frontend Development',
      'backend': 'Backend Engineering',
      'fullstack': 'Full-Stack Development',
      'devops': 'DevOps Engineering',
      'ui/ux': 'User Interface & Experience Design',
      'machine learning': 'Machine Learning Engineering',
      'artificial intelligence': 'AI System Development',
      'data science': 'Data Science & Analytics',
      'cloud computing': 'Cloud Infrastructure',
      'microservices': 'Microservices Architecture',
      'agile': 'Agile Development Methodology'
    },
    toneInstructions: [
      'Professional and confident with technical expertise',
      'Focus on full-stack capabilities and versatility',
      'Emphasize problem-solving and innovation',
      'Highlight end-to-end development skills',
      'Maintain technical accuracy while being engaging'
    ]
  },

  'data-science-ninja': {
    roleTitle: 'Data Science & Analytics Ninja',
    description: 'Expert in extracting insights from complex data, building predictive models, and driving data-driven decisions.',
    color: '#06d6a0',
    skillMappings: {
      'python': 'Python Data Science Mastery',
      'r': 'R Statistical Computing',
      'sql': 'SQL Database Querying',
      'mongodb': 'NoSQL Data Storage',
      'postgresql': 'PostgreSQL Analytics',
      'machine learning': 'ML Algorithm Implementation',
      'data science': 'Advanced Data Science',
      'analytics': 'Data Analytics & Insights',
      'tableau': 'Tableau Data Visualization',
      'power bi': 'Power BI Dashboard Creation',
      'excel': 'Advanced Excel Analytics',
      'pandas': 'Pandas Data Manipulation',
      'numpy': 'NumPy Numerical Computing',
      'matplotlib': 'Matplotlib Data Visualization',
      'seaborn': 'Seaborn Statistical Visualization',
      'tensorflow': 'TensorFlow Deep Learning',
      'pytorch': 'PyTorch Neural Networks',
      'scikit-learn': 'Scikit-Learn ML Implementation',
      'jupyter': 'Jupyter Notebook Development',
      'apache spark': 'Apache Spark Big Data',
      'hadoop': 'Hadoop Data Processing',
      'aws': 'AWS Data Services',
      'azure': 'Azure Data Platform',
      'gcp': 'Google Cloud Data Analytics'
    },
    projectMappings: {
      'dashboard': 'Data Analytics Dashboard',
      'predictive model': 'Predictive Analytics Model',
      'optimization': 'Data-Driven Optimization',
      'analysis': 'Statistical Data Analysis',
      'reporting': 'Automated Reporting System',
      'data pipeline': 'Data Processing Pipeline'
    },
    achievementMappings: {
      'increased efficiency': 'Data-Driven Efficiency Gains',
      'reduced waste': 'Cost Optimization Through Analytics',
      'improved accuracy': 'Enhanced Prediction Accuracy',
      'cost reduction': 'Data-Driven Cost Reduction',
      'performance optimization': 'Algorithm Performance Enhancement',
      'automated reporting': 'Reporting Process Automation'
    },
    softSkillMappings: {
      'analytical thinking': 'Advanced Analytical Reasoning',
      'attention to detail': 'Data Quality Assurance',
      'problem solving': 'Complex Data Problem Resolution',
      'data interpretation': 'Insight Generation & Communication',
      'process improvement': 'Data-Driven Process Enhancement',
      'quality control': 'Statistical Quality Control'
    },
    companyTypeMappings: {
      'analytics firm': 'Data Analytics Company',
      'data company': 'Data Intelligence Organization',
      'consulting': 'Data Strategy Consulting'
    },
    genericTechMappings: {
      'data visualization': 'Advanced Data Visualization',
      'statistical analysis': 'Statistical Modeling & Analysis',
      'predictive analytics': 'Predictive Model Development',
      'business intelligence': 'Business Intelligence Systems'
    },
    toneInstructions: [
      'Emphasize analytical expertise and data-driven insights',
      'Focus on quantifiable results and statistical rigor',
      'Highlight experience with large datasets and complex models',
      'Showcase business impact through data science',
      'Demonstrate both technical skills and business acumen'
    ]
  },

  'devops-architect': {
    roleTitle: 'DevOps Infrastructure Architect',
    description: 'Building scalable, reliable systems and automating deployment pipelines for high-performance applications.',
    color: '#f72585',
    skillMappings: {
      'docker': 'Docker Containerization Expert',
      'kubernetes': 'Kubernetes Orchestration Master',
      'jenkins': 'Jenkins CI/CD Pipeline Automation',
      'git': 'Git Version Control & Branching Strategies',
      'github': 'GitHub Actions Workflow Automation',
      'gitlab': 'GitLab CI/CD Implementation',
      'aws': 'AWS Cloud Infrastructure Architecture',
      'azure': 'Microsoft Azure DevOps Platform',
      'gcp': 'Google Cloud Platform Engineering',
      'terraform': 'Infrastructure as Code with Terraform',
      'ansible': 'Ansible Configuration Management',
      'nginx': 'Nginx Load Balancing & Reverse Proxy',
      'redis': 'Redis Caching & Session Management',
      'monitoring': 'System Monitoring & Alerting',
      'prometheus': 'Prometheus Metrics Collection',
      'grafana': 'Grafana Dashboard Creation',
      'elk': 'ELK Stack Log Management',
      'linux': 'Linux System Administration',
      'bash': 'Bash Scripting Automation',
      'python': 'Python Infrastructure Automation'
    },
    projectMappings: {
      'infrastructure': 'Cloud Infrastructure Design',
      'deployment': 'Automated Deployment Pipeline',
      'monitoring': 'System Monitoring Solution',
      'automation': 'Process Automation System',
      'scaling': 'Auto-Scaling Infrastructure',
      'security': 'Security & Compliance Framework'
    },
    achievementMappings: {
      'reduced deployment time': 'Deployment Automation & Speed Enhancement',
      'improved reliability': 'System Reliability & Uptime Optimization',
      'cost optimization': 'Cloud Cost Optimization',
      'automated processes': 'Infrastructure Process Automation',
      'enhanced security': 'Security Framework Implementation',
      'scaling solutions': 'Scalable Architecture Design'
    },
    softSkillMappings: {
      'automation': 'Process Automation Design',
      'problem solving': 'Infrastructure Problem Resolution',
      'system design': 'Scalable System Architecture',
      'monitoring': 'Proactive System Monitoring',
      'optimization': 'Performance Optimization',
      'reliability': 'High-Availability System Design'
    },
    companyTypeMappings: {
      'cloud provider': 'Cloud Infrastructure Provider',
      'saas company': 'SaaS Platform Company',
      'enterprise': 'Enterprise Infrastructure Solutions'
    },
    genericTechMappings: {
      'ci/cd': 'Continuous Integration & Deployment',
      'infrastructure as code': 'IaC Implementation',
      'containerization': 'Container Orchestration',
      'cloud native': 'Cloud-Native Architecture'
    },
    toneInstructions: [
      'Focus on scalability, reliability, and automation',
      'Emphasize cost optimization and efficiency',
      'Highlight security and compliance expertise',
      'Showcase experience with cloud platforms',
      'Demonstrate impact on deployment speed and system reliability'
    ]
  },

  'product-visionary': {
    roleTitle: 'Product Strategy & Growth Visionary',
    description: 'Driving product vision, user experience, and business growth through data-driven product management.',
    color: '#ffd23f',
    skillMappings: {
      'product management': 'Strategic Product Management',
      'user research': 'User Experience Research',
      'analytics': 'Product Analytics & Metrics',
      'a/b testing': 'A/B Testing & Experimentation',
      'wireframing': 'Product Wireframing & Prototyping',
      'figma': 'Figma Design & Prototyping',
      'sketch': 'Sketch UI Design',
      'adobe': 'Adobe Creative Suite',
      'sql': 'SQL Data Analysis',
      'python': 'Python Product Analytics',
      'javascript': 'JavaScript Product Integration',
      'html': 'HTML/CSS Product Implementation',
      'css': 'CSS Frontend Optimization',
      'react': 'React Product Development',
      'vue': 'Vue.js Product Interface'
    },
    projectMappings: {
      'product launch': 'Product Launch Strategy',
      'feature development': 'Feature Strategy & Development',
      'user experience': 'UX Optimization Initiative',
      'growth experiment': 'Growth Hacking Experiment',
      'analytics dashboard': 'Product Metrics Dashboard',
      'user research': 'User Research Study'
    },
    achievementMappings: {
      'increased user engagement': 'User Engagement Optimization',
      'improved conversion': 'Conversion Rate Enhancement',
      'reduced churn': 'User Retention Improvement',
      'growth metrics': 'Product Growth Acceleration',
      'feature adoption': 'Feature Adoption Strategy',
      'market expansion': 'Market Growth Strategy'
    },
    softSkillMappings: {
      'strategic thinking': 'Strategic Product Vision',
      'user empathy': 'User-Centric Design Thinking',
      'data-driven decisions': 'Analytics-Based Decision Making',
      'cross-functional leadership': 'Cross-Team Collaboration',
      'communication': 'Stakeholder Communication',
      'innovation': 'Product Innovation Leadership'
    },
    companyTypeMappings: {
      'startup': 'High-Growth Startup',
      'tech company': 'Product-Focused Tech Company',
      'saas': 'SaaS Product Company'
    },
    genericTechMappings: {
      'product strategy': 'Strategic Product Planning',
      'user experience': 'UX Strategy & Design',
      'growth hacking': 'Product Growth Optimization',
      'product analytics': 'Data-Driven Product Insights'
    },
    toneInstructions: [
      'Emphasize strategic vision and business impact',
      'Focus on user-centric approach and data-driven decisions',
      'Highlight growth achievements and market expansion',
      'Showcase cross-functional leadership abilities',
      'Demonstrate balance of creativity and analytical thinking'
    ]
  },

  'ai-engineer': {
    roleTitle: 'AI & Machine Learning Engineer',
    description: 'Designing and implementing cutting-edge AI solutions, from neural networks to production ML systems.',
    color: '#7209b7',
    skillMappings: {
      'python': 'Python AI Development',
      'tensorflow': 'TensorFlow Deep Learning',
      'pytorch': 'PyTorch Neural Network Development',
      'scikit-learn': 'Scikit-Learn ML Implementation',
      'keras': 'Keras Model Development',
      'pandas': 'Pandas Data Processing',
      'numpy': 'NumPy Mathematical Computing',
      'opencv': 'OpenCV Computer Vision',
      'nlp': 'Natural Language Processing',
      'deep learning': 'Deep Learning Architecture',
      'neural networks': 'Neural Network Design',
      'computer vision': 'Computer Vision Systems',
      'machine learning': 'Machine Learning Engineering',
      'artificial intelligence': 'AI System Architecture',
      'data science': 'AI-Driven Data Science',
      'jupyter': 'Jupyter AI Development Environment',
      'git': 'ML Model Version Control',
      'docker': 'ML Container Deployment',
      'kubernetes': 'AI Model Orchestration',
      'aws': 'AWS AI/ML Services',
      'azure': 'Azure AI Platform',
      'gcp': 'Google Cloud AI'
    },
    projectMappings: {
      'ml model': 'Machine Learning Model Development',
      'ai system': 'AI System Architecture',
      'chatbot': 'Conversational AI Development',
      'recommendation': 'AI Recommendation Engine',
      'computer vision': 'Computer Vision Application',
      'nlp system': 'NLP Processing System'
    },
    achievementMappings: {
      'model accuracy': 'ML Model Accuracy Enhancement',
      'performance optimization': 'AI System Performance Optimization',
      'automated prediction': 'Predictive AI Implementation',
      'intelligent automation': 'AI-Driven Process Automation',
      'pattern recognition': 'Advanced Pattern Recognition',
      'real-time processing': 'Real-Time AI Processing'
    },
    softSkillMappings: {
      'research': 'AI Research & Development',
      'experimentation': 'ML Experimentation & Validation',
      'problem solving': 'Complex AI Problem Resolution',
      'innovation': 'AI Innovation & Implementation',
      'continuous learning': 'Cutting-Edge AI Technology Adoption',
      'collaboration': 'AI Team Collaboration'
    },
    companyTypeMappings: {
      'ai company': 'AI Technology Company',
      'research lab': 'AI Research Laboratory',
      'tech startup': 'AI-Powered Startup'
    },
    genericTechMappings: {
      'artificial intelligence': 'AI System Development',
      'machine learning': 'ML Engineering',
      'deep learning': 'Deep Learning Architecture',
      'neural networks': 'Neural Network Engineering'
    },
    toneInstructions: [
      'Emphasize cutting-edge AI technology expertise',
      'Focus on research, experimentation, and innovation',
      'Highlight technical depth in ML/AI algorithms',
      'Showcase real-world AI application development',
      'Demonstrate continuous learning in rapidly evolving field'
    ]
  }
};

// Helper functions for mapping
export function getMappingForRole(roleKey: RoleKey): RoleMapping {
  return ROLE_MAPPINGS[roleKey];
}

export function getAllRoles(): Array<{key: RoleKey, title: string, description: string, color: string}> {
  return Object.entries(ROLE_MAPPINGS).map(([key, mapping]) => ({
    key: key as RoleKey,
    title: mapping.roleTitle,
    description: mapping.description,
    color: mapping.color
  }));
}

export function mapTechnicalTerm(term: string, roleKey: RoleKey): string {
  const mapping = ROLE_MAPPINGS[roleKey];
  const lowerTerm = term.toLowerCase();
  
  // Check skill mappings first
  if (mapping.skillMappings[lowerTerm]) {
    return mapping.skillMappings[lowerTerm];
  }
  
  // Check generic tech mappings
  if (mapping.genericTechMappings[lowerTerm]) {
    return mapping.genericTechMappings[lowerTerm];
  }
  
  // Check project mappings
  if (mapping.projectMappings[lowerTerm]) {
    return mapping.projectMappings[lowerTerm];
  }
  
  // Return original term if no mapping found
  return term;
}

export function getContextualMappings(roleKey: RoleKey) {
  const mapping = ROLE_MAPPINGS[roleKey];
  return {
    skills: mapping.skillMappings,
    projects: mapping.projectMappings,
    achievements: mapping.achievementMappings,
    softSkills: mapping.softSkillMappings,
    companyTypes: mapping.companyTypeMappings,
    genericTech: mapping.genericTechMappings,
    toneInstructions: mapping.toneInstructions
  };
}

// Common tech terms that appear across all roles
export const COMMON_TECH_TERMS = [
  'javascript', 'typescript', 'python', 'java', 'php', 'ruby', 'go', 'rust',
  'react', 'vue', 'angular', 'svelte', 'next.js', 'nuxt.js',
  'node.js', 'express', 'fastapi', 'django', 'flask', 'spring',
  'mongodb', 'mysql', 'postgresql', 'redis', 'elasticsearch',
  'docker', 'kubernetes', 'jenkins', 'gitlab', 'github',
  'aws', 'azure', 'gcp', 'heroku', 'vercel', 'netlify',
  'html', 'css', 'sass', 'less', 'tailwind', 'bootstrap',
  'webpack', 'vite', 'rollup', 'parcel',
  'jest', 'cypress', 'playwright', 'selenium',
  'git', 'npm', 'yarn', 'pnpm'
];