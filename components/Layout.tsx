
import React from 'react';
import { BookOpen, LayoutDashboard, FileText, Image as ImageIcon, MonitorPlay, CheckSquare, Loader2, MessageSquare, Lightbulb, Library, Globe } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../utils/translations';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  disabled?: boolean;
  isGeneratingImages?: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, activeTab, onTabChange, disabled, isGeneratingImages, language, onLanguageChange 
}) => {
  const t = translations[language];
  const isRTL = language === 'ar';

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'summary', label: t.navLessonPlan, icon: BookOpen },
    { id: 'slides', label: t.navPresentation, icon: MonitorPlay },
    { id: 'quiz', label: t.navQuiz, icon: CheckSquare },
    { id: 'worksheet', label: t.navWorksheet, icon: FileText },
    { id: 'activities', label: t.navActivities, icon: Lightbulb },
    { id: 'resources', label: t.navResources, icon: Library },
    { id: 'images', label: t.navVisuals, icon: ImageIcon },
    { id: 'assistant', label: t.navAssistant, icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-l border-gray-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2 text-indigo-600">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
               <BookOpen size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">{t.appTitle}</span>
          </div>
          <p className="text-xs text-gray-400 mt-2 px-1">{t.appSubtitle}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => !disabled && onTabChange(item.id)}
              disabled={disabled}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group flex-shrink-0
                ${activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <item.icon size={18} className={activeTab === item.id ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'} />
              <span className="flex-1 text-start">{item.label}</span>
              {item.id === 'images' && isGeneratingImages && (
                <Loader2 size={16} className="animate-spin text-indigo-500 opacity-70" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 flex-shrink-0 space-y-4">
           {/* Language Toggle */}
           <button 
             onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
             className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors"
           >
             <Globe size={16} />
             {language === 'en' ? 'العربية' : 'English'}
           </button>

           <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
              <p className="text-xs font-semibold opacity-80 uppercase tracking-wider mb-1">{t.proTipTitle}</p>
              <p className="text-sm">{t.proTipText}</p>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 relative">
        {children}
      </main>
    </div>
  );
};

export default Layout;
