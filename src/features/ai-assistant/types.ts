export type AssistantPageContextId =
  | "home"
  | "catalog"
  | "catalog-sector"
  | "services"
  | "service-detail"
  | "demo-detail"
  | "pricing"
  | "quote"
  | "contact"
  | "book"
  | "faq"
  | "portfolio"
  | "generic";

export type AssistantCtaTone = "primary" | "secondary" | "ghost";

export type AssistantFlowId =
  | "website-recommendation"
  | "pricing-guidance"
  | "ai-automation"
  | "custom-project"
  | "catalog-guidance";

export type AssistantFlowState = {
  id: AssistantFlowId;
  step: string;
  answers: Record<string, string>;
};

export type LeadQualification = {
  sourcePage?: AssistantPageContextId;
  businessType?: string;
  primaryGoal?: string;
  desiredPages?: string[];
  designStyle?: string;
  timeline?: string;
  budgetSensitivity?: string;
  maintenance?: "yes" | "no" | "unsure";
  aiInterest?: "high" | "medium" | "low";
};

export type AssistantQuickAction = {
  id: string;
  label: string;
  prompt: string;
  flow?: {
    id: AssistantFlowId;
    step?: string;
    answerKey?: string;
    answerValue?: string;
  };
};

export type AssistantCta = {
  id: string;
  label: string;
  href: string;
  tone: AssistantCtaTone;
};

export type AssistantMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  createdAt: string;
  ctas?: AssistantCta[];
  quickActions?: AssistantQuickAction[];
  flow?: {
    id: AssistantFlowId;
    step: string;
    source: "structured" | "openai" | "graceful-fallback";
  };
};

export type AssistantPageContext = {
  id: AssistantPageContextId;
  label: string;
  description: string;
  tone: string;
  welcome: string;
  routePatterns: RegExp[];
  quickActions: AssistantQuickAction[];
  ctas: AssistantCta[];
  recommendedServices: string[];
  qualificationFocus: Array<keyof LeadQualification>;
};

export type AssistantReply = {
  content: string;
  ctas?: AssistantCta[];
  quickActions?: AssistantQuickAction[];
  qualificationDelta?: Partial<LeadQualification>;
  nextFlow?: AssistantFlowState | null;
  flow?: {
    id: AssistantFlowId;
    step: string;
    source: "structured" | "openai" | "graceful-fallback";
  };
};

export type AssistantServiceInput = {
  context: AssistantPageContext;
  history: AssistantMessage[];
  message: string;
  qualification: LeadQualification;
  activeFlow?: AssistantFlowState | null;
  selectedQuickAction?: AssistantQuickAction | null;
};

export type AssistantService = {
  reply(input: AssistantServiceInput): Promise<AssistantReply>;
};
