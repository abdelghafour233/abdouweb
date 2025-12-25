
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, Bell, User, MessageSquareCode } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  toggleAiPanel: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, toggleAiPanel }) => {
  return (
    <div className="min-h-screen flex flex-col font-['Cairo']">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold text-indigo-600 tracking-tight">
              abdouweb<span className="text-gray-900">.</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
              <Link to="/" className="hover:text-indigo-600 transition-colors">الرئيسية</Link>
              <Link to="/" className="hover:text-indigo-600 transition-colors">عن المدونة</Link>
              <Link to="/" className="hover:text-indigo-600 transition-colors">اتصل بنا</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-gray-100 px-3 py-1.5 rounded-full border border-transparent focus-within:border-indigo-300 transition-all">
              <Search className="w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="ابحث عن مقالات..." 
                className="bg-transparent border-none outline-none text-sm px-2 w-48"
              />
            </div>
            
            <button 
              onClick={toggleAiPanel}
              className="p-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-all shadow-sm"
              title="مساعد الذكاء الاصطناعي"
            >
              <MessageSquareCode className="w-5 h-5" />
            </button>
            
            <button className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            
            <button className="flex items-center gap-2 border px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
              <User className="w-4 h-4" />
              <span>تسجيل دخول</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-4">abdouweb.</h2>
              <p className="max-w-md text-gray-400 leading-relaxed mb-6">
                منصتك المفضلة لاستكشاف أحدث الاتجاهات في عالم التقنية والتصميم. نحن نسعى لتقديم محتوى عربي عالي الجودة يثري المحتوى العربي على الإنترنت.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-indigo-400">سياسة الخصوصية</Link></li>
                <li><Link to="/" className="hover:text-indigo-400">شروط الاستخدام</Link></li>
                <li><Link to="/" className="hover:text-indigo-400">فريق العمل</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-4">اشترك في النشرة</h3>
              <div className="flex flex-col gap-2">
                <input 
                  type="email" 
                  placeholder="بريدك الإلكتروني" 
                  className="bg-gray-800 border-none px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition-colors">اشتراك</button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            &copy; {new Date().getFullYear()} جميع الحقوق محفوظة لـ abdouweb.
          </div>
        </div>
      </footer>
    </div>
  );
};
