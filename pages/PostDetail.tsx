
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants.tsx';
import { geminiService } from '../services/geminiService';
import { Clock, Calendar, User, Share2, Sparkles, Loader2, ArrowRight } from 'lucide-react';

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">عذراً، المقال غير موجود.</h1>
        <Link to="/" className="text-indigo-600 font-bold hover:underline">العودة للرئيسية</Link>
      </div>
    );
  }

  const handleSummarize = async () => {
    if (summary) return;
    setIsSummarizing(true);
    const result = await geminiService.summarizeContent(post.title, post.content);
    setSummary(result);
    setIsSummarizing(false);
  };

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <div className="bg-gray-50 py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/" className="flex items-center gap-2 text-indigo-600 text-sm font-bold mb-8 hover:translate-x-1 transition-transform inline-flex">
            <ArrowRight className="w-4 h-4 rotate-180" />
            العودة للرئيسية
          </Link>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-bold">
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} قراءة</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-between border-t border-gray-200 pt-8">
            <div className="flex items-center gap-4">
              <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
              <div>
                <p className="text-sm font-bold text-gray-900">{post.author.name}</p>
                <p className="text-xs text-gray-500">كاتب محتوى تقني</p>
              </div>
            </div>
            <button className="p-3 bg-white border rounded-full hover:bg-gray-50 transition-colors shadow-sm">
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="container mx-auto px-4 -mt-8 md:-mt-12 max-w-5xl">
        <img src={post.image} alt={post.title} className="w-full aspect-video object-cover rounded-3xl shadow-2xl border-4 border-white" />
      </div>

      {/* Content Area */}
      <div className="container mx-auto px-4 py-16 max-w-4xl flex flex-col md:flex-row gap-12">
        
        {/* Main Post Body */}
        <div className="flex-grow">
          <div className="blog-content prose prose-lg prose-indigo max-w-none text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>

          <div className="mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold mb-4">ما رأيك في هذا المقال؟</h3>
            <div className="flex gap-4">
              <button className="flex-1 py-3 bg-white border rounded-xl hover:border-indigo-300 transition-colors font-medium">مفيد جداً 👍</button>
              <button className="flex-1 py-3 bg-white border rounded-xl hover:border-indigo-300 transition-colors font-medium">جيد 👌</button>
              <button className="flex-1 py-3 bg-white border rounded-xl hover:border-indigo-300 transition-colors font-medium">يحتاج تحسين 📝</button>
            </div>
          </div>
        </div>

        {/* Post Sidebar (AI Features) */}
        <aside className="w-full md:w-80 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 overflow-hidden relative">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-indigo-200/50 rounded-full blur-2xl"></div>
              <h4 className="text-indigo-900 font-bold mb-4 flex items-center gap-2 relative z-10">
                <Sparkles className="w-5 h-5" />
                ملخص الذكاء الاصطناعي
              </h4>
              
              {!summary ? (
                <button 
                  onClick={handleSummarize}
                  disabled={isSummarizing}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-200"
                >
                  {isSummarizing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      جاري التلخيص...
                    </>
                  ) : (
                    'لخص المقال في ثوانٍ'
                  )}
                </button>
              ) : (
                <div className="text-sm text-indigo-900 leading-relaxed bg-white/60 p-4 rounded-xl border border-indigo-100 animate-in fade-in slide-in-from-bottom-2">
                  <p className="whitespace-pre-wrap">{summary}</p>
                </div>
              )}
              
              <p className="mt-4 text-[10px] text-indigo-500 text-center italic">
                * يتم إنتاج هذا الملخص تلقائياً بواسطة Gemini AI
              </p>
            </div>

            <div className="border border-gray-100 p-6 rounded-2xl bg-white shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4">مقالات ذات صلة</h4>
              <div className="space-y-4">
                {BLOG_POSTS.filter(p => p.id !== id).slice(0, 2).map(p => (
                  <Link key={p.id} to={`/post/${p.id}`} className="group block">
                    <img src={p.image} className="w-full h-24 object-cover rounded-xl mb-2 group-hover:opacity-80 transition-opacity" />
                    <h5 className="text-sm font-bold group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {p.title}
                    </h5>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};
