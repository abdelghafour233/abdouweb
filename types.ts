
export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  image: string;
  readTime: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}
