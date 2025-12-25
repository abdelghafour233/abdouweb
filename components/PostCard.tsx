
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Tag } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <Link to={`/post/${post.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600 flex items-center gap-1 shadow-sm">
            <Tag className="w-3 h-3" />
            {post.category}
          </div>
        </div>
      </Link>
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Clock className="w-3.5 h-3.5" />
          <span>{post.readTime} قراءة</span>
          <span className="mx-1">•</span>
          <span>{post.date}</span>
        </div>
        
        <Link to={`/post/${post.id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors leading-tight">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed mb-4">
          {post.excerpt}
        </p>
        
        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full border border-gray-200" />
            <span className="text-xs font-medium text-gray-700">{post.author.name}</span>
          </div>
          <Link to={`/post/${post.id}`} className="text-sm font-bold text-indigo-600 hover:underline">
            اقرأ المزيد
          </Link>
        </div>
      </div>
    </article>
  );
};
