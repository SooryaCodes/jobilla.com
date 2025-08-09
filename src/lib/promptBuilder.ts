import { OpenAI } from 'openai';
import { 
  ParsedResume, 
  ConvertedResume, 
  ChatGPTPrompt, 
  ChatGPTResponse 
} from './types';
import { 
  RoleKey, 
  getMappingForRole, 
  getContextualMappings,
  COMMON_TECH_TERMS 
} from './mappingDictionary';

// Initialize OpenAI client
let openaiClient: OpenAI | null = null;

export function initializeOpenAI(apiKey: string) {
  openaiClient = new OpenAI({
    apiKey: apiKey,
  });
}

/**
 * Convert parsed resume to themed resume using ChatGPT
 */
export async function convertResumeWithAI(
  parsedResume: ParsedResume,
  roleKey: RoleKey,
  options: {
    temperature?: number;
    maxTokens?: number;
    includePortfolio?: boolean;
  } = {}
): Promise<ChatGPTResponse> {
  if (!openaiClient) {
    return {
      success: false,
      error: 'OpenAI client not initialized. Please provide API key.'
    };
  }

  try {
    const roleMapping = getMappingForRole(roleKey);
    const contextualMappings = getContextualMappings(roleKey);
    
    // Build the prompt
    const prompt = buildConversionPrompt(parsedResume, roleKey, options.includePortfolio || false);
    
    // Call OpenAI API
    const response = await openaiClient.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: prompt.systemPrompt
        },
        {
          role: 'user', 
          content: prompt.userPrompt
        }
      ],
      temperature: options.temperature || 0.7,
      max_tokens: options.maxTokens || 2000,
      response_format: { type: 'json_object' }
    });

    if (!response.choices[0]?.message?.content) {
      return {
        success: false,
        error: 'Empty response from OpenAI'
      };
    }

    // Parse and validate response
    const convertedResume = parseAIResponse(response.choices[0].message.content, parsedResume, roleKey);
    
    return {
      success: true,
      data: convertedResume,
      usage: {
        promptTokens: response.usage?.prompt_tokens || 0,
        completionTokens: response.usage?.completion_tokens || 0,
        totalTokens: response.usage?.total_tokens || 0
      }
    };

  } catch (error) {
    console.error('ChatGPT conversion error:', error);
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
}

/**
 * Build comprehensive conversion prompt
 */
function buildConversionPrompt(
  parsedResume: ParsedResume, 
  roleKey: RoleKey, 
  includePortfolio: boolean
): ChatGPTPrompt {
  const roleMapping = getMappingForRole(roleKey);
  const contextualMappings = getContextualMappings(roleKey);

  const systemPrompt = `You are a creative resume rewriter specializing in humorous Kerala-themed career transformations. Your task is to convert a technical resume into a "${roleMapping.roleTitle}" themed version while maintaining all factual accuracy.

CRITICAL RULES:
1. NEVER INVENT or MODIFY factual data (company names, dates, numbers, years of experience)
2. PRESERVE all original company names, project names, and quantifiable achievements
3. Only transform technical terms and job descriptions using the provided mappings
4. Keep the humor light, clever, and professional
5. Maintain the original resume structure and sections
6. Output ONLY valid JSON in the specified format

ROLE CONTEXT:
- Target Role: ${roleMapping.roleTitle} ${roleMapping.emoji}
- Theme: ${roleMapping.description}
- Tone Instructions: ${roleMapping.toneInstructions.join(', ')}

MAPPING DICTIONARY:
Use these mappings to transform technical terms:
${JSON.stringify(contextualMappings, null, 2)}

RESPONSE FORMAT:
Return a JSON object with this exact structure:
{
  "roleTitle": "string",
  "contact": {
    "name": "string",
    "email": "string",
    "phone": "string", 
    "location": "string",
    "linkedin": "string",
    "github": "string"
  },
  "nickname": "string (creative Kerala-themed nickname)",
  "summary": "string (transformed but accurate summary)",
  "workExperience": [
    {
      "company": "string (KEEP ORIGINAL)",
      "position": "string (themed version)",
      "startDate": "string (KEEP ORIGINAL)", 
      "endDate": "string (KEEP ORIGINAL)",
      "duration": "string (KEEP ORIGINAL)",
      "description": ["array of themed bullet points"],
      "location": "string (KEEP ORIGINAL)",
      "isCurrentRole": boolean
    }
  ],
  "projects": [
    {
      "name": "string (keep original in parentheses)",
      "description": ["themed descriptions"],
      "technologies": ["themed tech names"],
      "url": "string (KEEP ORIGINAL)",
      "github": "string (KEEP ORIGINAL)"
    }
  ],
  "education": [
    {
      "institution": "string (KEEP ORIGINAL)",
      "degree": "string (can theme lightly)",
      "field": "string (can theme)",
      "startDate": "string (KEEP ORIGINAL)",
      "endDate": "string (KEEP ORIGINAL)",
      "gpa": "string (KEEP ORIGINAL)",
      "location": "string (KEEP ORIGINAL)"
    }
  ],
  "skills": ["array of themed skill names"],
  "certifications": [
    {
      "name": "string (can theme lightly)",
      "issuer": "string (KEEP ORIGINAL)",
      "date": "string (KEEP ORIGINAL)",
      "credentialId": "string (KEEP ORIGINAL)"
    }
  ],
  "achievements": [
    {
      "title": "string (themed version)",
      "description": "string (themed but factual)",
      "date": "string (KEEP ORIGINAL)",
      "organization": "string (KEEP ORIGINAL)"
    }
  ],
  "softSkills": ["array of themed soft skills relevant to role"],
  ${includePortfolio ? `
  "portfolioSummary": {
    "headline": "string (catchy Kerala-themed headline)",
    "heroText": "string (2-3 sentences about the person in theme)",
    "sections": [
      {
        "title": "string", 
        "content": "string",
        "emoji": "string",
        "items": ["array of key points"]
      }
    ]
  }` : ''}
}`;

  const userPrompt = `Convert this resume for the ${roleMapping.roleTitle} role:

ORIGINAL RESUME DATA:
${JSON.stringify({
    contact: parsedResume.contact,
    summary: parsedResume.summary,
    workExperience: parsedResume.workExperience.slice(0, 5), // Limit for token efficiency
    projects: parsedResume.projects.slice(0, 3),
    education: parsedResume.education.slice(0, 2),
    skills: parsedResume.skills.slice(0, 15),
    certifications: parsedResume.certifications.slice(0, 3),
    achievements: parsedResume.achievements.slice(0, 3)
  }, null, 2)}

Transform this resume into the ${roleMapping.roleTitle} theme while following all the rules above. Be creative but respectful, and ensure the themed version would make the person smile while still being professionally viable.`;

  return {
    systemPrompt,
    userPrompt,
    temperature: 0.7,
    maxTokens: 2000
  };
}

/**
 * Parse AI response and validate structure
 */
function parseAIResponse(
  response: string, 
  originalResume: ParsedResume, 
  roleKey: RoleKey
): ConvertedResume {
  try {
    const parsed = JSON.parse(response);
    
    // Validate required fields
    if (!parsed.roleTitle || !parsed.contact || !parsed.summary) {
      throw new Error('Missing required fields in AI response');
    }
    
    // Ensure we preserve original contact info where not themed
    const contact = {
      ...originalResume.contact,
      ...parsed.contact,
      // Always preserve original contact details
      email: originalResume.contact.email || parsed.contact.email,
      phone: originalResume.contact.phone || parsed.contact.phone,
      linkedin: originalResume.contact.linkedin || parsed.contact.linkedin,
      github: originalResume.contact.github || parsed.contact.github
    };

    // Validate and clean work experience
    const workExperience = (parsed.workExperience || []).map((exp: any, index: number) => {
      const original = originalResume.workExperience[index];
      return {
        ...exp,
        // Preserve original factual data
        company: original?.company || exp.company,
        startDate: original?.startDate || exp.startDate,
        endDate: original?.endDate || exp.endDate,
        duration: original?.duration || exp.duration,
        location: original?.location || exp.location,
        isCurrentRole: original?.isCurrentRole || exp.isCurrentRole
      };
    });

    // Validate projects
    const projects = (parsed.projects || []).map((proj: any, index: number) => {
      const original = originalResume.projects[index];
      return {
        ...proj,
        // Preserve original URLs
        url: original?.url || proj.url,
        github: original?.github || proj.github
      };
    });

    // Validate education
    const education = (parsed.education || []).map((edu: any, index: number) => {
      const original = originalResume.education[index];
      return {
        ...edu,
        // Preserve original data
        institution: original?.institution || edu.institution,
        startDate: original?.startDate || edu.startDate,
        endDate: original?.endDate || edu.endDate,
        gpa: original?.gpa || edu.gpa,
        location: original?.location || edu.location
      };
    });

    // Validate certifications
    const certifications = (parsed.certifications || []).map((cert: any, index: number) => {
      const original = originalResume.certifications[index];
      return {
        ...cert,
        // Preserve original issuer and dates
        issuer: original?.issuer || cert.issuer,
        date: original?.date || cert.date,
        credentialId: original?.credentialId || cert.credentialId,
        url: original?.url || cert.url
      };
    });

    // Validate achievements
    const achievements = (parsed.achievements || []).map((ach: any, index: number) => {
      const original = originalResume.achievements[index];
      return {
        ...ach,
        // Preserve original dates and organizations
        date: original?.date || ach.date,
        organization: original?.organization || ach.organization
      };
    });

    const convertedResume: ConvertedResume = {
      roleTitle: parsed.roleTitle,
      contact,
      nickname: parsed.nickname,
      summary: parsed.summary,
      workExperience,
      projects,
      education,
      skills: parsed.skills || [],
      certifications,
      achievements,
      softSkills: parsed.softSkills || [],
      portfolioSummary: parsed.portfolioSummary || {
        headline: `Professional ${getMappingForRole(roleKey).roleTitle}`,
        heroText: `Experienced professional with expertise in ${getMappingForRole(roleKey).description}`,
        sections: []
      }
    };

    return convertedResume;

  } catch (error) {
    console.error('Error parsing AI response:', error);
    
    // Return fallback converted resume
    return createFallbackConvertedResume(originalResume, roleKey);
  }
}

/**
 * Create fallback converted resume when AI fails
 */
function createFallbackConvertedResume(
  originalResume: ParsedResume, 
  roleKey: RoleKey
): ConvertedResume {
  const roleMapping = getMappingForRole(roleKey);
  const contextualMappings = getContextualMappings(roleKey);

  // Apply basic mappings to skills
  const themedSkills = originalResume.skills.map(skill => {
    const lowerSkill = skill.toLowerCase();
    return contextualMappings.skills[lowerSkill] || 
           contextualMappings.genericTech[lowerSkill] || 
           skill;
  });

  return {
    roleTitle: roleMapping.roleTitle,
    contact: originalResume.contact,
    nickname: generateNickname(originalResume.contact.name, roleKey),
    summary: originalResume.summary || `Experienced professional transitioning to ${roleMapping.roleTitle}`,
    workExperience: originalResume.workExperience,
    projects: originalResume.projects,
    education: originalResume.education,
    skills: themedSkills,
    certifications: originalResume.certifications,
    achievements: originalResume.achievements,
    softSkills: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration'],
    portfolioSummary: {
      headline: `Professional ${roleMapping.roleTitle}`,
      heroText: roleMapping.description,
      sections: [
        {
          title: 'Experience',
          content: 'Professional background with relevant experience',
          emoji: '💼'
        },
        {
          title: 'Skills',
          content: 'Technical and professional competencies',
          emoji: '🛠️'
        }
      ]
    }
  };
}

/**
 * Generate creative nickname based on role
 */
function generateNickname(name: string, roleKey: RoleKey): string {
  if (!name) return 'The Professional';
  
  const firstName = name.split(' ')[0];
  const roleMapping = getMappingForRole(roleKey);
  
  const nicknameTemplates: Record<RoleKey, string[]> = {
    'coconut-climber': [
      `${firstName} the Tree Navigator`,
      `Coconut ${firstName}`,
      `${firstName} the Height Master`,
      `Palm-climbing ${firstName}`
    ],
    'pani-puri-entrepreneur': [
      `${firstName} the Flavor Engineer`,
      `Pani-Puri ${firstName}`,
      `${firstName} the Spice Master`,
      `Chaat Champion ${firstName}`
    ],
    'toddy-shop-cook': [
      `${firstName} the Brew Master`,
      `Traditional ${firstName}`,
      `${firstName} the Hospitality Expert`,
      `Chef ${firstName}`
    ],
    'auto-rickshaw-navigator': [
      `${firstName} the Route Master`,
      `Navigator ${firstName}`,
      `${firstName} the Street Expert`,
      `Auto-pilot ${firstName}`
    ],
    'samosa-optimization-analyst': [
      `${firstName} the Data Cruncher`,
      `Analytics ${firstName}`,
      `${firstName} the Optimization Expert`,
      `Professor ${firstName}`
    ]
  };

  const templates = nicknameTemplates[roleKey];
  return templates[Math.floor(Math.random() * templates.length)];
}

/**
 * Generate cold email using AI
 */
export async function generateColdEmail(
  convertedResume: ConvertedResume,
  tone: 'funny' | 'semi-serious',
  targetCompany?: string,
  targetPosition?: string
): Promise<{ success: boolean; data?: { subject: string; body: string }; error?: string }> {
  if (!openaiClient) {
    return {
      success: false,
      error: 'OpenAI client not initialized'
    };
  }

  try {
    const systemPrompt = `You are an expert at writing ${tone} cold emails for job applications with a Kerala twist. Create engaging, memorable emails that showcase personality while remaining professional.

TONE: ${tone === 'funny' ? 'Light-hearted, witty, and memorable with Kerala cultural references' : 'Professional but warm with subtle Kerala charm'}

OUTPUT FORMAT: JSON object with "subject" and "body" fields only.`;

    const userPrompt = `Write a cold email for:

CANDIDATE: ${convertedResume.contact.name} (${convertedResume.nickname})
ROLE: ${convertedResume.roleTitle}
${targetCompany ? `TARGET COMPANY: ${targetCompany}` : ''}
${targetPosition ? `TARGET POSITION: ${targetPosition}` : ''}

KEY SKILLS: ${convertedResume.skills.slice(0, 5).join(', ')}
EXPERIENCE: ${convertedResume.workExperience.length > 0 ? convertedResume.workExperience[0].position + ' at ' + convertedResume.workExperience[0].company : 'Professional experience'}

Create a ${tone} cold email that:
- Has an attention-grabbing subject line
- Is 3-4 paragraphs maximum
- Mentions key qualifications briefly
- Includes a clear call-to-action
- ${tone === 'funny' ? 'Uses humor appropriately' : 'Maintains professionalism'}
- References the attached themed resume`;

    const response = await openaiClient.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: tone === 'funny' ? 0.8 : 0.6,
      max_tokens: 500,
      response_format: { type: 'json_object' }
    });

    if (!response.choices[0]?.message?.content) {
      throw new Error('Empty response from OpenAI');
    }

    const parsed = JSON.parse(response.choices[0].message.content);
    
    return {
      success: true,
      data: {
        subject: parsed.subject,
        body: parsed.body
      }
    };

  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Validate OpenAI API key
 */
export async function validateOpenAIKey(apiKey: string): Promise<boolean> {
  try {
    const testClient = new OpenAI({ apiKey });
    
    await testClient.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: 'Test' }],
      max_tokens: 5
    });
    
    return true;
  } catch (error) {
    console.error('API key validation failed:', error);
    return false;
  }
}
