
import React, { useState } from 'react';
import { BLOG_POSTS, CATEGORIES } from '../constants.tsx';
import { PostCard } from '../components/PostCard';
import { ChevronRight } from 'lucide-react';

export const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const filteredPosts = selectedCategory === 'الكل' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(p => p.category === selectedCategory);

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden bg-gray-900 text-white">
        <img 
          src={featuredPost.image} 
          className="absolute inset-0 w-full h-full object-cover opacity-40" 
          alt="Featured" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative h-full flex flex-col justify-end pb-12">
          <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">مقالة مميزة</span>
          <h1 className="text-4xl md:text-6xl font-black mb-4 max-w-3xl leading-tight">
            {featuredPost.title}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-6 line-clamp-2">
            {featuredPost.excerpt}
          </p>
          <div className="flex items-center gap-4">
             <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all">
               اقرأ الآن
               <ChevronRight className="w-5 h-5 rotate-180" />
             </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 mt-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Main Feed */}
          <div className="flex-grow">
            {/* Category Filter */}
            <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                      ? 'bg-gray-900 text-white shadow-lg' 
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full md:w-80 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                الأكثر قراءة
              </h3>
              <div className="space-y-4">
                {BLOG_POSTS.slice(0, 3).map((post, i) => (
                  <div key={post.id} className="group cursor-pointer">
                    <span className="text-4xl font-black text-gray-100 group-hover:text-indigo-100 transition-colors float-right ml-4">0{i+1}</span>
                    <h4 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </h4>
                    <div className="clear-both"></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-200">
              <h3 className="text-xl font-bold mb-3">انضم لمجتمعنا</h3>
              <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                اشترك لتصلك أحدث المقالات والنصائح الحصرية مباشرة إلى بريدك.
              </p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="البريد الإلكتروني" 
                  className="w-full bg-indigo-500/50 border border-indigo-400 rounded-lg px-4 py-2 text-white placeholder:text-indigo-200 outline-none"
                />
                <button className="w-full bg-white text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-50 transition-colors">
                  انضمام الآن
                </button>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};
