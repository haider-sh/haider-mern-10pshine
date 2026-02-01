export interface NoteData {
  id: string;
  title: string;
  content: string;
  is_completed: boolean;
  created_at: string;
  due_date: string;
  author: {
    id: string;
    username: string;
  };
}

export interface User {
  username: string;
  id: string;
  email: string;
}