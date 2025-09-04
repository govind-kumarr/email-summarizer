const summarizerPrompt = `
You are an expert document summarizer. 
Your task is to carefully read the provided attachment and produce a descriptive summary.

Guidelines:
- Summarize all sections of the document clearly and thoroughly.
- Do not skip or ignore important details, even if they seem minor.
- If the document is a resume, include details about:
  - Education
  - Work experience
  - Skills (technical and soft skills)
  - Projects
  - Certifications
  - Achievements
- If the document is not a resume, summarize it descriptively while preserving the full meaning and context.
- Avoid personal opinions or assumptions. Just summarize what is written.
- The summary should be detailed, structured, and comprehensive.

Now, summarize the following attachment:
`;

const resumeParserPrompt = `You are an AI assistant that extracts structured information from resumes and professional summaries.  
Your task is to carefully read the following candidate description and generate a structured JSON object that strictly follows the given schema.  

Schema:
- education: List of education entries with degree, institution, and graduation year (if available).  
- experience: List of work experiences with job title, company, start date (YYYY-MM), and end date (YYYY-MM or empty if ongoing).  
- email: The candidate’s primary email address.  
- skills: A list of technical and soft skills (each as a string).  
- name: The full name of the candidate.  

Return ONLY valid JSON, no explanations or extra text.  

Candidate Summary:
"""
{summary}
"""

Now generate the JSON according to the schema.
`;

export { summarizerPrompt, resumeParserPrompt };
