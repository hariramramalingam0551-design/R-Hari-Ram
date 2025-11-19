export interface UserDetails {
  parentName: string;
  childName: string;
  email: string;
  phone: string;
  admissionNumber?: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  isStreaming?: boolean;
}