import axios, { AxiosInstance, AxiosError } from 'axios';

// --------------------
// Config
// --------------------
const API_URL = import.meta.env.VITE_API_URL || '';
const USE_MOCK = !API_URL; // Auto-use mock when no backend URL is set

// --------------------
// Types
// --------------------
export interface ContractIssue {
  clause: string;
  risk_level: 'HIGH' | 'MEDIUM' | 'LOW';
  law_cited: string;
  eli5: string;
  confidence: number;
}

export type DecisionVerdict = 'TAKE' | 'NEGOTIATE' | 'AVOID';

export interface ContractDecision {
  verdict: DecisionVerdict;
  one_liner: string;
  why: string;
}

export interface AnalysisResponse {
  risk_score: number;
  decision?: ContractDecision;
  plain_english_summary?: string;
  negotiation_suggestions?: string[];
  issues: ContractIssue[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  user_input: string;
  conversation_history: ChatMessage[];
  detected_issues: {
    clause: string;
    risk_level: string;
    law_cited: string;
    explanation: string;
  }[];
}

// --------------------
// Axios client (only created when API_URL is set)
// --------------------
let apiClient: AxiosInstance | null = null;

if (API_URL) {
  apiClient = axios.create({
    baseURL: API_URL,
    timeout: 60000,
    headers: {
      Accept: 'application/json',
    },
  });

  apiClient.interceptors.request.use(
    (config) => {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => {
      console.error('[API] Request Error:', error);
      return Promise.reject(error);
    }
  );

  apiClient.interceptors.response.use(
    (response) => {
      console.log(`[API] Response:`, response.status);
      return response;
    },
    (error: AxiosError) => {
      if (error.response) {
        console.error('[API] Response Error:', error.response.status, error.response.data);
      } else if (error.request) {
        console.error('[API] No Response:', error.message);
      } else {
        console.error('[API] Error:', error.message);
      }
      return Promise.reject(error);
    }
  );
}

// --------------------
// Mock Data
// --------------------
const MOCK_ANALYSIS: AnalysisResponse = {
  risk_score: 72,
  decision: {
    verdict: 'NEGOTIATE',
    one_liner: 'Several risky clauses detected. Negotiate before signing.',
    why: '2 high-risk and 2 medium-risk clauses detected that need attention.',
  },
  plain_english_summary:
    '## Overall Risk Score: 72/100\n\n### Key Findings:\n- **Non-compete clause** is overly broad and likely unenforceable under Indian law\n- **Foreign jurisdiction** clause could cause undue hardship\n- **Unilateral modification** clause lacks fairness\n- **Wage forfeiture** clause may violate labor protections\n- Confidentiality clause is standard and acceptable',
  negotiation_suggestions: [
    'Remove or significantly narrow the post-termination non-compete clause to comply with Section 27 of the Indian Contract Act.',
    'Change the dispute resolution jurisdiction from Singapore to an Indian court.',
    'Add a mutual consent requirement for any contract modifications.',
    'Remove the wage forfeiture clause or limit it to a reasonable notice period penalty.',
  ],
  issues: [
    {
      clause:
        'The Employee agrees not to engage in any business or employment that competes with the Company for a period of 5 years after termination, across all of India.',
      risk_level: 'HIGH',
      law_cited: 'Indian Contract Act, 1872 – Section 27',
      eli5:
        'This non-compete clause is likely unenforceable in India. Section 27 makes any agreement in restraint of trade void. A 5-year, all-India non-compete is excessively broad.',
      confidence: 0.94,
    },
    {
      clause:
        'Any disputes shall be resolved exclusively under the jurisdiction of courts in Singapore, and Singapore law shall apply.',
      risk_level: 'HIGH',
      law_cited: 'Consumer Protection Act, 2019 – Section 2(7)',
      eli5: 'Foreign jurisdiction can be challenged if it causes undue hardship to an Indian party. This may also be unfair under the Indian Contract Act.',
      confidence: 0.88,
    },
    {
      clause:
        'The Company reserves the right to modify the terms of this agreement at any time without prior notice to the Employee.',
      risk_level: 'MEDIUM',
      law_cited: 'Indian Contract Act, 1872 – Section 14',
      eli5: "Contracts require free consent from both parties. Unilateral changes without notice can be challenged as unfair and may render the contract voidable.",
      confidence: 0.82,
    },
    {
      clause:
        'The Employee shall forfeit all pending dues and bonuses if they resign before completing 2 years of service.',
      risk_level: 'MEDIUM',
      law_cited: 'Payment of Wages Act, 1936 – Section 7',
      eli5: 'Earned wages generally cannot be forfeited. While companies can have bond/notice periods, withholding already-earned wages is typically not enforceable.',
      confidence: 0.79,
    },
    {
      clause: 'Employee agrees to maintain confidentiality of company information during and after employment.',
      risk_level: 'LOW',
      law_cited: 'Information Technology Act, 2000 – Section 72A',
      eli5: 'This is a standard confidentiality clause and is generally enforceable. It protects legitimate business interests without unfairly restricting the employee.',
      confidence: 0.95,
    },
  ],
};

const MOCK_CHAT_RESPONSES: Record<string, string> = {
  'default':
    "I can help you understand Indian contract law. Based on the analysis of your contract, I can see several clauses that need attention. Could you ask me about a specific section or clause you'd like to understand better?",
  'section 27':
    "## Section 27 — Restraint of Trade\n\n**Section 27 of the Indian Contract Act, 1872** states:\n\n> *\"Every agreement by which anyone is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void.\"*\n\n### Key Points:\n- **Non-compete clauses** are generally **void** in India\n- The only exception is during the **sale of goodwill** of a business\n- Post-employment non-compete clauses are **unenforceable**\n- Courts have consistently upheld this position\n\n### Relevance to Your Contract:\nThe non-compete clause in your contract restricting employment for 5 years across all of India would almost certainly be struck down under Section 27.",
  'undue influence':
    "## Undue Influence (Section 16)\n\n**Section 16** of the Indian Contract Act defines undue influence as:\n\n> When one party dominates the will of another and uses that position to obtain an unfair advantage.\n\n### When Does It Apply?\n- **Employer-employee** relationships (power imbalance)\n- **Parent-child** relationships\n- **Doctor-patient** relationships\n\n### Effect on Contract:\nA contract induced by undue influence is **voidable** at the option of the party whose consent was influenced.\n\n### In Your Contract:\nClauses imposed through undue employer influence (like unreasonable forfeiture terms) could potentially be challenged under this section.",
};

// --------------------
// API Functions
// --------------------

export const analyzeContract = async (file: File): Promise<AnalysisResponse> => {
  if (USE_MOCK) {
    console.log('[API] Using mock mode — no backend configured');
    await new Promise((resolve) => setTimeout(resolve, 2500));
    return MOCK_ANALYSIS;
  }

  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient!.post<AnalysisResponse>('/analyze-contract', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const generateSummary = async (clauses: string[]): Promise<string> => {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return MOCK_ANALYSIS.plain_english_summary || 'Summary not available in mock mode.';
  }

  const response = await apiClient!.post<{ summary: string }>('/generate-summary', {
    clauses,
  });
  return response.data.summary;
};

export const chatWithAssistant = async (request: ChatRequest): Promise<string> => {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const query = request.user_input.toLowerCase();

    // Match known topics
    for (const [key, response] of Object.entries(MOCK_CHAT_RESPONSES)) {
      if (key !== 'default' && query.includes(key)) {
        return response;
      }
    }

    return MOCK_CHAT_RESPONSES['default'];
  }

  const response = await apiClient!.post<{ response: string }>('/legal-chat', {
    type: 'chat',
    data: request,
  });

  return response.data.response;
};

export default apiClient;
