export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
  description?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  tags: string[];
}

export enum ChatSender {
  USER = 'user',
  AI = 'ai'
}

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
  timestamp: number;
}