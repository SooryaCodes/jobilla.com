import * as pdfParse from 'pdf-parse';
import * as mammoth from 'mammoth';
import { 
  ParsedResume, 
  ContactInfo, 
  WorkExperience, 
  Project, 
  Education, 
  Certification, 
  Achievement,
  ParsedSection,
  ParsingResult,
  ParsingConfig
} from './types';

// Default parsing configuration
const DEFAULT_CONFIG: ParsingConfig = {
  enableHeuristics: true,
  confidenceThreshold: 0.6,
  sectionKeywords: {
    contact: ['contact', 'personal information', 'details'],
    summary: ['summary', 'objective', 'profile', 'about', 'overview', 'introduction'],
    experience: ['experience', 'work experience', 'employment', 'career', 'work history', 'professional experience'],
    education: ['education', 'academic', 'qualification', 'degree', 'university', 'college'],
    skills: ['skills', 'technical skills', 'competencies', 'technologies', 'expertise', 'proficiencies'],
    projects: ['projects', 'portfolio', 'work samples', 'personal projects', 'key projects'],
    certifications: ['certifications', 'certificates', 'credentials', 'licenses'],
    achievements: ['achievements', 'accomplishments', 'awards', 'honors', 'recognition']
  }
};

/**
 * Main function to parse resume from buffer
 */
export async function parseResume(
  buffer: Buffer, 
  filename: string, 
  config: ParsingConfig = DEFAULT_CONFIG
): Promise<ParsingResult> {
  try {
    const fileType = getFileType(filename);
    let rawText: string;

    // Extract text based on file type
    if (fileType === 'pdf') {
      rawText = await extractTextFromPDF(buffer);
    } else if (fileType === 'docx') {
      rawText = await extractTextFromDOCX(buffer);
    } else {
      return {
        success: false,
        error: 'Unsupported file format. Please upload PDF or DOCX files.',
        warnings: [],
        confidence: 0
      };
    }

    if (!rawText || rawText.trim().length < 50) {
      return {
        success: false,
        error: 'Could not extract sufficient text from the file. Please ensure the file contains readable text.',
        warnings: [],
        confidence: 0
      };
    }

    // Parse structured data from raw text
    const parsedData = await parseStructuredData(rawText, config);
    const confidence = calculateConfidence(parsedData, rawText);

    if (confidence < config.confidenceThreshold) {
      return {
        success: false,
        error: `Parsing confidence too low (${Math.round(confidence * 100)}%). Please ensure the resume has clear section headers and standard format.`,
        warnings: parsedData.warnings || [],
        confidence
      };
    }

    return {
      success: true,
      data: parsedData.resume,
      warnings: parsedData.warnings || [],
      confidence
    };

  } catch (error) {
    return {
      success: false,
      error: `Parsing failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      warnings: [],
      confidence: 0
    };
  }
}

/**
 * Extract text from PDF buffer
 */
async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer);
    return cleanText(data.text);
  } catch (error) {
    throw new Error(`PDF parsing failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Extract text from DOCX buffer
 */
async function extractTextFromDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer });
    if (result.messages.length > 0) {
      console.warn('DOCX parsing warnings:', result.messages);
    }
    return cleanText(result.value);
  } catch (error) {
    throw new Error(`DOCX parsing failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Clean and normalize extracted text
 */
function cleanText(text: string): string {
  return text
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    // Remove special characters that might interfere with parsing
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    // Normalize line breaks
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
}

/**
 * Parse structured data from raw text
 */
async function parseStructuredData(
  rawText: string, 
  config: ParsingConfig
): Promise<{ resume: ParsedResume; warnings: string[] }> {
  const warnings: string[] = [];
  
  // Detect sections using heuristics
  const sections = detectSections(rawText, config);
  const parsedSections: Record<string, string> = {};
  
  sections.forEach(section => {
    parsedSections[section.title.toLowerCase()] = section.content;
  });

  // Extract contact information
  const contact = extractContactInfo(rawText, sections);
  if (!contact.name) {
    warnings.push('Could not detect name from resume');
  }
  if (!contact.email && !contact.phone) {
    warnings.push('No contact information found');
  }

  // Extract summary
  const summary = extractSummary(rawText, sections);

  // Extract work experience
  const workExperience = extractWorkExperience(rawText, sections);
  if (workExperience.length === 0) {
    warnings.push('No work experience detected');
  }

  // Extract projects
  const projects = extractProjects(rawText, sections);

  // Extract education
  const education = extractEducation(rawText, sections);

  // Extract skills
  const skills = extractSkills(rawText, sections);
  if (skills.length === 0) {
    warnings.push('No skills detected');
  }

  // Extract certifications
  const certifications = extractCertifications(rawText, sections);

  // Extract achievements
  const achievements = extractAchievements(rawText, sections);

  // Extract additional info
  const languages = extractLanguages(rawText, sections);
  const interests = extractInterests(rawText, sections);

  const resume: ParsedResume = {
    contact,
    summary,
    workExperience,
    projects,
    education,
    skills,
    certifications,
    achievements,
    languages,
    interests,
    rawText,
    parsedSections
  };

  return { resume, warnings };
}

/**
 * Detect sections in the resume using pattern matching
 */
function detectSections(text: string, config: ParsingConfig): ParsedSection[] {
  const lines = text.split('\n');
  const sections: ParsedSection[] = [];
  
  // Common section header patterns
  const sectionPatterns = [
    // Standard headers (case insensitive)
    /^(EXPERIENCE|WORK EXPERIENCE|EMPLOYMENT|PROFESSIONAL EXPERIENCE|CAREER HISTORY)/i,
    /^(EDUCATION|ACADEMIC|QUALIFICATIONS|ACADEMIC BACKGROUND)/i,
    /^(SKILLS|TECHNICAL SKILLS|COMPETENCIES|TECHNOLOGIES|EXPERTISE)/i,
    /^(PROJECTS|PORTFOLIO|PERSONAL PROJECTS|KEY PROJECTS)/i,
    /^(CERTIFICATIONS|CERTIFICATES|CREDENTIALS|LICENSES)/i,
    /^(ACHIEVEMENTS|ACCOMPLISHMENTS|AWARDS|HONORS)/i,
    /^(SUMMARY|OBJECTIVE|PROFILE|ABOUT|OVERVIEW)/i,
    /^(CONTACT|PERSONAL INFORMATION)/i,
    /^(LANGUAGES|LANGUAGE SKILLS)/i,
    /^(INTERESTS|HOBBIES|PERSONAL INTERESTS)/i,
    
    // Headers with bullets or numbers
    /^\s*[-•*]\s*(EXPERIENCE|EDUCATION|SKILLS|PROJECTS)/i,
    /^\s*\d+\.\s*(EXPERIENCE|EDUCATION|SKILLS|PROJECTS)/i,
    
    // Headers with special formatting
    /^={2,}\s*(EXPERIENCE|EDUCATION|SKILLS|PROJECTS)\s*={2,}/i,
    /^-{2,}\s*(EXPERIENCE|EDUCATION|SKILLS|PROJECTS)\s*-{2,}/i
  ];

  let currentSection: ParsedSection | null = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (line.length === 0) continue;
    
    // Check if this line is a section header
    const isSectionHeader = sectionPatterns.some(pattern => pattern.test(line)) ||
                           isLikelySectionHeader(line, config);
    
    if (isSectionHeader) {
      // Save previous section
      if (currentSection) {
        currentSection.endIndex = i - 1;
        sections.push(currentSection);
      }
      
      // Start new section
      currentSection = {
        title: normalizeSectionTitle(line),
        content: '',
        startIndex: i,
        endIndex: lines.length - 1
      };
    } else if (currentSection) {
      // Add content to current section
      currentSection.content += (currentSection.content ? '\n' : '') + line;
    } else if (sections.length === 0) {
      // If no sections detected yet, this might be header/contact info
      if (!currentSection) {
        currentSection = {
          title: 'header',
          content: line,
          startIndex: i,
          endIndex: lines.length - 1
        };
      } else {
        currentSection.content += '\n' + line;
      }
    }
  }
  
  // Add the last section
  if (currentSection) {
    sections.push(currentSection);
  }

  return sections;
}

/**
 * Check if a line is likely a section header using heuristics
 */
function isLikelySectionHeader(line: string, config: ParsingConfig): boolean {
  // Check for common patterns
  const isAllCaps = line === line.toUpperCase() && line.length > 2;
  const hasKeywords = Object.values(config.sectionKeywords).flat()
    .some(keyword => line.toLowerCase().includes(keyword.toLowerCase()));
  const isShort = line.length < 30;
  const hasNoNumbers = !/\d/.test(line);
  
  return (isAllCaps || hasKeywords) && isShort && hasNoNumbers;
}

/**
 * Normalize section titles for consistent processing
 */
function normalizeSectionTitle(title: string): string {
  return title
    .replace(/[=\-*•]/g, '')
    .replace(/\d+\./g, '')
    .trim()
    .toLowerCase();
}

/**
 * Extract contact information
 */
function extractContactInfo(text: string, sections: ParsedSection[]): ContactInfo {
  // First few lines usually contain contact info
  const headerText = text.split('\n').slice(0, 10).join(' ');
  const contactSection = sections.find(s => 
    s.title.includes('contact') || s.title.includes('personal') || s.title === 'header'
  );
  
  const searchText = contactSection ? contactSection.content : headerText;
  
  // Extract name (usually first meaningful line)
  const nameMatch = text.split('\n')[0]?.trim();
  const name = nameMatch && nameMatch.length < 100 && nameMatch.length > 2 ? nameMatch : '';
  
  // Extract email
  const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/g;
  const emailMatch = searchText.match(emailRegex);
  const email = emailMatch ? emailMatch[0] : undefined;
  
  // Extract phone
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\+?\d{10,15}/g;
  const phoneMatch = searchText.match(phoneRegex);
  const phone = phoneMatch ? phoneMatch[0] : undefined;
  
  // Extract LinkedIn
  const linkedinRegex = /linkedin\.com\/in\/[\w\-]+|linkedin\.com\/pub\/[\w\-]+/i;
  const linkedinMatch = text.match(linkedinRegex);
  const linkedin = linkedinMatch ? linkedinMatch[0] : undefined;
  
  // Extract GitHub
  const githubRegex = /github\.com\/[\w\-]+/i;
  const githubMatch = text.match(githubRegex);
  const github = githubMatch ? githubMatch[0] : undefined;
  
  // Extract location (common patterns)
  const locationRegex = /(?:Location:|Address:|Based in:)?\s*([A-Z][a-z]+(?: [A-Z][a-z]+)*,?\s*[A-Z]{2,})/;
  const locationMatch = searchText.match(locationRegex);
  const location = locationMatch ? locationMatch[1] : undefined;

  return {
    name,
    email,
    phone,
    location,
    linkedin,
    github
  };
}

/**
 * Extract summary/objective section
 */
function extractSummary(text: string, sections: ParsedSection[]): string | undefined {
  const summarySection = sections.find(s => 
    ['summary', 'objective', 'profile', 'about', 'overview'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (summarySection) {
    return summarySection.content.trim();
  }
  
  // Fallback: look for summary-like content in the beginning
  const lines = text.split('\n');
  let summaryLines: string[] = [];
  let foundStart = false;
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    if (trimmedLine.length === 0) continue;
    
    // Skip name and contact info
    if (!foundStart && (
      trimmedLine.includes('@') || 
      /^\+?\d/.test(trimmedLine) ||
      trimmedLine === trimmedLine.toUpperCase()
    )) {
      continue;
    }
    
    foundStart = true;
    
    // Stop at section headers
    if (isLikelySectionHeader(trimmedLine, DEFAULT_CONFIG)) {
      break;
    }
    
    summaryLines.push(trimmedLine);
    
    // Limit summary length
    if (summaryLines.join(' ').length > 500) {
      break;
    }
  }
  
  const summary = summaryLines.join(' ').trim();
  return summary.length > 20 ? summary : undefined;
}

/**
 * Extract work experience
 */
function extractWorkExperience(text: string, sections: ParsedSection[]): WorkExperience[] {
  const experienceSection = sections.find(s => 
    ['experience', 'work experience', 'employment', 'professional experience', 'career'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!experienceSection) return [];
  
  const experiences: WorkExperience[] = [];
  const content = experienceSection.content;
  
  // Split by common separators (dates, company names, etc.)
  const jobBlocks = content.split(/\n(?=\S)/).filter(block => block.trim().length > 10);
  
  for (const block of jobBlocks) {
    const lines = block.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    if (lines.length < 2) continue;
    
    // Extract job details
    const firstLine = lines[0];
    const secondLine = lines.length > 1 ? lines[1] : '';
    
    // Common patterns for position/company
    let position = '';
    let company = '';
    let dateInfo = '';
    
    // Pattern 1: "Position at Company" or "Position | Company"
    const positionCompanyMatch = firstLine.match(/^(.+?)\s+(?:at|@|\|)\s+(.+?)(?:\s+\|\s+(.+?))?$/);
    if (positionCompanyMatch) {
      position = positionCompanyMatch[1].trim();
      company = positionCompanyMatch[2].trim();
      dateInfo = positionCompanyMatch[3] || '';
    } else {
      // Pattern 2: First line is position, second line is company
      position = firstLine;
      if (secondLine && !secondLine.includes('•') && !secondLine.startsWith('-')) {
        company = secondLine;
      }
    }
    
    // Extract dates
    const dateRegex = /(\d{1,2}\/\d{4}|\d{4}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s*[-–]\s*(\d{1,2}\/\d{4}|\d{4}|Present|Current|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/gi;
    const dateMatches = block.match(dateRegex);
    const duration = dateMatches ? dateMatches[0] : undefined;
    
    // Extract description bullets
    const description = lines.filter(line => 
      line.startsWith('•') || line.startsWith('-') || line.startsWith('*') ||
      (line.length > 10 && !line.includes(position) && !line.includes(company))
    ).map(line => line.replace(/^[•\-*]\s*/, ''));
    
    if (position && company) {
      experiences.push({
        position: cleanJobTitle(position),
        company: cleanCompanyName(company),
        duration,
        description,
        isCurrentRole: duration?.toLowerCase().includes('present') || duration?.toLowerCase().includes('current')
      });
    }
  }
  
  return experiences;
}

/**
 * Extract projects
 */
function extractProjects(text: string, sections: ParsedSection[]): Project[] {
  const projectsSection = sections.find(s => 
    ['projects', 'portfolio', 'personal projects', 'key projects'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!projectsSection) return [];
  
  const projects: Project[] = [];
  const content = projectsSection.content;
  
  // Split projects by common patterns
  const projectBlocks = content.split(/\n(?=[A-Z]|\d+\.)/).filter(block => block.trim().length > 5);
  
  for (const block of projectBlocks) {
    const lines = block.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    if (lines.length === 0) continue;
    
    const name = lines[0].replace(/^\d+\.\s*/, '').trim();
    const description = lines.slice(1).filter(line => 
      !line.toLowerCase().includes('technologies:') && 
      !line.toLowerCase().includes('tech stack:')
    );
    
    // Extract technologies
    const techLine = lines.find(line => 
      line.toLowerCase().includes('technologies:') || 
      line.toLowerCase().includes('tech stack:') ||
      line.toLowerCase().includes('built with:')
    );
    
    const technologies = techLine 
      ? techLine.split(':')[1]?.split(/[,|]/).map(tech => tech.trim()).filter(Boolean)
      : [];
    
    projects.push({
      name: name.substring(0, 100), // Limit name length
      description: description.slice(0, 3), // Limit description lines
      technologies: technologies?.slice(0, 10) // Limit tech count
    });
  }
  
  return projects;
}

/**
 * Extract education
 */
function extractEducation(text: string, sections: ParsedSection[]): Education[] {
  const educationSection = sections.find(s => 
    ['education', 'academic', 'qualifications', 'degree'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!educationSection) return [];
  
  const education: Education[] = [];
  const lines = educationSection.content.split('\n').map(line => line.trim()).filter(Boolean);
  
  let currentEducation: Partial<Education> = {};
  
  for (const line of lines) {
    // Check for degree patterns
    const degreePatterns = [
      /\b(Bachelor|Master|Ph\.?D|MBA|B\.?S\.?|M\.?S\.?|B\.?A\.?|M\.?A\.?)\b/i,
      /\b(BE|BTech|ME|MTech|BCA|MCA|BSc|MSc)\b/i
    ];
    
    const hasDegree = degreePatterns.some(pattern => pattern.test(line));
    
    if (hasDegree || line.includes('University') || line.includes('College') || line.includes('Institute')) {
      // Save previous education entry
      if (currentEducation.degree || currentEducation.institution) {
        education.push({
          institution: currentEducation.institution || 'Unknown',
          degree: currentEducation.degree || 'Unknown',
          field: currentEducation.field,
          startDate: currentEducation.startDate,
          endDate: currentEducation.endDate,
          gpa: currentEducation.gpa,
          location: currentEducation.location
        });
      }
      
      // Start new education entry
      currentEducation = {};
      
      if (hasDegree) {
        currentEducation.degree = line;
      } else {
        currentEducation.institution = line;
      }
    } else {
      // Add additional info to current education
      if (!currentEducation.institution && !hasDegree) {
        currentEducation.institution = line;
      } else if (!currentEducation.field && line.length < 100) {
        currentEducation.field = line;
      }
    }
  }
  
  // Add the last education entry
  if (currentEducation.degree || currentEducation.institution) {
    education.push({
      institution: currentEducation.institution || 'Unknown',
      degree: currentEducation.degree || 'Unknown',
      field: currentEducation.field,
      startDate: currentEducation.startDate,
      endDate: currentEducation.endDate,
      gpa: currentEducation.gpa,
      location: currentEducation.location
    });
  }
  
  return education;
}

/**
 * Extract skills
 */
function extractSkills(text: string, sections: ParsedSection[]): string[] {
  const skillsSection = sections.find(s => 
    ['skills', 'technical skills', 'competencies', 'technologies', 'expertise'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!skillsSection) {
    // Fallback: extract common tech terms from entire text
    return extractTechSkillsFromText(text);
  }
  
  const content = skillsSection.content;
  const skills: string[] = [];
  
  // Split by common delimiters
  const skillItems = content.split(/[,|•\-\n]/).map(item => item.trim()).filter(Boolean);
  
  for (const item of skillItems) {
    // Clean up skill items
    const cleanedItem = item
      .replace(/^[\s•\-*]+/, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    if (cleanedItem.length > 1 && cleanedItem.length < 50) {
      skills.push(cleanedItem);
    }
  }
  
  return [...new Set(skills)]; // Remove duplicates
}

/**
 * Extract technical skills from text using common patterns
 */
function extractTechSkillsFromText(text: string): string[] {
  const commonTechTerms = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
    'React', 'Vue', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js',
    'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'Laravel',
    'MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Elasticsearch',
    'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub', 'GitLab',
    'AWS', 'Azure', 'GCP', 'Heroku', 'Vercel', 'Netlify',
    'HTML', 'CSS', 'Sass', 'Less', 'Tailwind', 'Bootstrap',
    'Webpack', 'Vite', 'Rollup', 'Jest', 'Cypress', 'Selenium'
  ];
  
  const foundSkills: string[] = [];
  
  for (const term of commonTechTerms) {
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    if (regex.test(text)) {
      foundSkills.push(term);
    }
  }
  
  return foundSkills;
}

/**
 * Extract certifications
 */
function extractCertifications(text: string, sections: ParsedSection[]): Certification[] {
  const certSection = sections.find(s => 
    ['certifications', 'certificates', 'credentials', 'licenses'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!certSection) return [];
  
  const certifications: Certification[] = [];
  const lines = certSection.content.split('\n').map(line => line.trim()).filter(Boolean);
  
  for (const line of lines) {
    // Common certification patterns
    const certMatch = line.match(/^(.+?)\s+[-|]\s+(.+?)(?:\s+\((\d{4})\))?$/);
    
    if (certMatch) {
      certifications.push({
        name: certMatch[1].trim(),
        issuer: certMatch[2].trim(),
        date: certMatch[3]
      });
    } else if (line.length > 5 && line.length < 150) {
      // Simple format
      const parts = line.split(/[-|,]/);
      certifications.push({
        name: parts[0].trim(),
        issuer: parts[1]?.trim() || 'Unknown'
      });
    }
  }
  
  return certifications;
}

/**
 * Extract achievements
 */
function extractAchievements(text: string, sections: ParsedSection[]): Achievement[] {
  const achievementSection = sections.find(s => 
    ['achievements', 'accomplishments', 'awards', 'honors', 'recognition'].some(keyword => 
      s.title.includes(keyword)
    )
  );
  
  if (!achievementSection) return [];
  
  const achievements: Achievement[] = [];
  const lines = achievementSection.content.split('\n').map(line => line.trim()).filter(Boolean);
  
  for (const line of lines) {
    if (line.length > 10) {
      achievements.push({
        title: line.replace(/^[•\-*]\s*/, ''),
        description: line.length > 100 ? line.substring(0, 100) + '...' : undefined
      });
    }
  }
  
  return achievements;
}

/**
 * Extract languages
 */
function extractLanguages(text: string, sections: ParsedSection[]): string[] {
  const langSection = sections.find(s => s.title.includes('language'));
  if (!langSection) return [];
  
  return langSection.content.split(/[,|\n]/)
    .map(lang => lang.trim().replace(/^[•\-*]\s*/, ''))
    .filter(lang => lang.length > 1 && lang.length < 30);
}

/**
 * Extract interests
 */
function extractInterests(text: string, sections: ParsedSection[]): string[] {
  const interestSection = sections.find(s => 
    s.title.includes('interest') || s.title.includes('hobbies')
  );
  
  if (!interestSection) return [];
  
  return interestSection.content.split(/[,|\n]/)
    .map(interest => interest.trim().replace(/^[•\-*]\s*/, ''))
    .filter(interest => interest.length > 1 && interest.length < 50);
}

/**
 * Calculate parsing confidence score
 */
function calculateConfidence(
  result: { resume: ParsedResume; warnings: string[] }, 
  rawText: string
): number {
  const { resume } = result;
  let score = 0;
  let maxScore = 0;
  
  // Name detection
  maxScore += 20;
  if (resume.contact.name && resume.contact.name.length > 2) score += 20;
  
  // Contact info
  maxScore += 15;
  if (resume.contact.email) score += 10;
  if (resume.contact.phone) score += 5;
  
  // Work experience
  maxScore += 25;
  if (resume.workExperience.length > 0) score += 15;
  if (resume.workExperience.length > 1) score += 10;
  
  // Skills
  maxScore += 20;
  if (resume.skills.length > 2) score += 10;
  if (resume.skills.length > 5) score += 10;
  
  // Education
  maxScore += 10;
  if (resume.education.length > 0) score += 10;
  
  // Projects or certifications
  maxScore += 10;
  if (resume.projects.length > 0 || resume.certifications.length > 0) score += 10;
  
  return Math.min(score / maxScore, 1);
}

// Helper functions
function getFileType(filename: string): 'pdf' | 'docx' | 'unsupported' {
  const extension = filename.toLowerCase().split('.').pop();
  if (extension === 'pdf') return 'pdf';
  if (extension === 'docx') return 'docx';
  return 'unsupported';
}

function cleanJobTitle(title: string): string {
  return title
    .replace(/^\d+\.\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanCompanyName(company: string): string {
  return company
    .replace(/\s+/g, ' ')
    .replace(/[|•\-]+$/, '')
    .trim();
}
