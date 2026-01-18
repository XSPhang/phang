
export enum AppScreen {
  DASHBOARD = 'DASHBOARD',
  SCANNER = 'SCANNER',
  FEEDBACK = 'FEEDBACK',
  AI_HELPER = 'AI_HELPER',
  PROGRESS = 'PROGRESS',
  PROFILE = 'PROFILE'
}

export interface Assignment {
  id: string;
  title: string;
  due: string;
  status: 'TODO' | 'CHECKING' | 'COMPLETED';
  type: 'MATH' | 'ENGLISH' | 'HISTORY' | 'SCIENCE';
  details?: string;
  grade?: string;
  aiVerified?: boolean;
}

export interface Child {
  id: string;
  name: string;
  avatar: string;
  assignmentCount: number;
}
