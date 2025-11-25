
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import InputForm from './components/InputForm';
import ChatAssistant from './components/ChatAssistant';
import { 
  DashboardView, 
  SummaryView, 
  QuizView, 
  WorksheetView, 
  SlidesView, 
  ImagesView,
  ActivitiesView,
  ResourcesView
} from './components/ResourceViews';
import { generateLessonPlan, generateEducationalImage } from './services/geminiService';
import { AppState, LoadingState, Language } from './types';

export default function App() {
  const [state, setState] = useState<AppState>({
    status: LoadingState.IDLE,
    lessonPlan: null,
    images: {},
    language: 'en'
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Handle global direction
  useEffect(() => {
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.language;
  }, [state.language]);

  const handleLanguageChange = (lang: Language) => {
    setState(prev => ({ ...prev, language: lang }));
  };

  const fileToGenerativePart = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleCreateLesson = async (
    topic: string, 
    grade: string, 
    subject: string, 
    additionalContext?: string, 
    imageFile?: File
  ) => {
    setState(prev => ({ ...prev, status: LoadingState.GENERATING_TEXT, error: undefined, images: {} }));
    
    try {
      let imageBase64 = undefined;
      let imageMimeType = undefined;

      if (imageFile) {
        imageBase64 = await fileToGenerativePart(imageFile);
        imageMimeType = imageFile.type;
      }

      // 1. Generate Text Content
      const lessonPlan = await generateLessonPlan(
        topic, 
        grade, 
        subject,
        state.language,
        additionalContext, 
        imageBase64, 
        imageMimeType
      );
      
      setState(prev => ({ 
        ...prev, 
        lessonPlan, 
        status: LoadingState.GENERATING_IMAGES 
      }));
      setActiveTab('dashboard');

      // 2. Generate Images (Async with incremental updates)
      const generateInfographic = async () => {
        try {
          const img = await generateEducationalImage(topic, 'infographic');
          setState(prev => ({ ...prev, images: { ...prev.images, infographic: img } }));
        } catch (e) {
          console.error("Failed to generate infographic", e);
        }
      };

      const generateThematic = async () => {
        try {
          const img = await generateEducationalImage(topic, 'cinematic');
          setState(prev => ({ ...prev, images: { ...prev.images, thematic: img } }));
        } catch (e) {
           console.error("Failed to generate thematic image", e);
        }
      };

      // Trigger both
      await Promise.allSettled([generateInfographic(), generateThematic()]);

      setState(prev => ({ 
        ...prev, 
        status: LoadingState.COMPLETE,
      }));

    } catch (e: any) {
      setState(prev => ({ 
        ...prev, 
        status: LoadingState.ERROR, 
        error: e.message || "An unexpected error occurred." 
      }));
    }
  };

  // Render content based on active tab
  const renderContent = () => {
    if (!state.lessonPlan) return null;

    const commonProps = {
      data: state.lessonPlan,
      language: state.language
    };

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView {...commonProps} />;
      case 'summary':
        return <SummaryView {...commonProps} />;
      case 'quiz':
        return <QuizView {...commonProps} />;
      case 'worksheet':
        return <WorksheetView {...commonProps} />;
      case 'slides':
        return <SlidesView {...commonProps} />;
      case 'activities':
        return <ActivitiesView {...commonProps} />;
      case 'resources':
        return <ResourcesView {...commonProps} />;
      case 'images':
        return <ImagesView {...commonProps} images={state.images} />;
      case 'assistant':
        return <ChatAssistant lessonPlan={state.lessonPlan} language={state.language} />;
      default:
        return <DashboardView {...commonProps} />;
    }
  };

  // If loading text
  if (state.status === LoadingState.GENERATING_TEXT) {
    return (
      <div className="h-screen bg-gray-50 text-gray-900 font-sans">
        <InputForm 
            onSubmit={() => {}} 
            isLoading={true} 
            language={state.language}
          />
      </div>
    );
  }

  // If no plan generated yet, show input form
  if (!state.lessonPlan) {
    return (
      <div className="h-screen bg-gray-50 text-gray-900 font-sans relative">
         <div className="absolute top-4 right-4 z-50">
             <button 
             onClick={() => handleLanguageChange(state.language === 'en' ? 'ar' : 'en')}
             className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white shadow-sm border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium transition-colors"
           >
             {state.language === 'en' ? 'العربية' : 'English'}
           </button>
         </div>
        <InputForm 
          onSubmit={handleCreateLesson} 
          isLoading={false} 
          language={state.language}
        />
        {state.status === LoadingState.ERROR && (
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-100 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-lg">
              Error: {state.error}
           </div>
        )}
      </div>
    );
  }

  // Main App View
  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      disabled={state.status === LoadingState.GENERATING_TEXT}
      isGeneratingImages={state.status === LoadingState.GENERATING_IMAGES}
      language={state.language}
      onLanguageChange={handleLanguageChange}
    >
      {renderContent()}
    </Layout>
  );
}
