export interface NoteData {
  id: string,
  title: string,
  content: string,
  status: string,
  created_at: Date,
  due_date: Date,
  author: {
    id: string,
    username: string,    
  }
};