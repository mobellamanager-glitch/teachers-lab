
import React from 'react';
import { LessonPlan, GeneratedImages, Language } from '../types';
import { Download, Printer, User, Brain, Target, Book, Image as ImageIcon, Loader2, Sparkles, Zap, Lightbulb, Library, Puzzle, HelpCircle, ExternalLink, Video, Home } from 'lucide-react';
import { translations } from '../utils/translations';

interface ViewProps {
    data: LessonPlan;
    language: Language;
}

/* --- Shared Header Helper --- */
const ViewHeader: React.FC<{ title: string; subtitle: string; onPrint?: () => void; language: Language }> = ({ title, subtitle, onPrint, language }) => {
  const t = translations[language];
  return (
      <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 mt-1">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onPrint || (() => window.print())}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Printer size={16} />
            {t.viewPrint}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
            <Download size={16} />
            {t.viewExport}
          </button>
        </div>
      </div>
  );
};

/* --- Dashboard View --- */
export const DashboardView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{data.topic}</h1>
        <div className="flex gap-4 text-sm font-medium text-gray-500">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{data.gradeLevel}</span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{data.subject}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600"><Book size={20} /></div>
            <h3 className="text-xl font-bold text-gray-800">{t.summaryTitle}</h3>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">{data.summary}</p>
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm text-gray-700">
             <span className="font-bold text-gray-900">{t.standardsTitle}:</span> {data.standards}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Target size={20} /></div>
            <h3 className="text-xl font-bold text-gray-800">{t.objectivesTitle}</h3>
          </div>
          <ul className="space-y-3">
            {data.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-600">
                <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"></span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600"><Brain size={20} /></div>
            <h3 className="text-xl font-bold text-gray-800">{t.assessmentTitle}</h3>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">{t.quizQuestions}</span>
            <span className="font-bold text-gray-900">{data.quiz.length}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
             <span className="text-gray-600">{t.homework}</span>
             <span className="font-bold text-gray-900">{data.homeworkIdeas.length}</span>
          </div>
           <div className="flex justify-between items-center">
             <span className="text-gray-600">{t.worksheetSections}</span>
             <span className="font-bold text-gray-900">{data.worksheet.length}</span>
          </div>
        </div>

         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600"><Lightbulb size={20} /></div>
            <h3 className="text-xl font-bold text-gray-800">{t.activitiesTitle}</h3>
          </div>
           <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-lg text-sm">{data.educationalGames.length}</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm">{data.iceBreakers.length}</span>
              <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm">{data.brainstormingQuestions.length}</span>
           </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
           <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><ImageIcon size={20} /></div>
            <h3 className="text-xl font-bold text-gray-800">{t.visualsTitle}</h3>
          </div>
           <p className="text-gray-600 text-sm">{t.subHeaderVisuals}</p>
        </div>
      </div>
    </div>
  );
};

/* --- Summary View --- */
export const SummaryView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <ViewHeader title={t.headerLessonPlan} subtitle={t.subHeaderLessonPlan} language={language} />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{data.topic}</h3>
          <p className="text-lg leading-relaxed text-gray-700">{data.summary}</p>
        </div>
        
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
           <h4 className="flex items-center gap-2 text-lg font-bold text-indigo-900 mb-3">
              <Target size={20} />
              {t.standardsTitle}
           </h4>
           <p className="text-indigo-800">{data.standards}</p>
        </div>

        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-4">{t.objectivesTitle}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.learningObjectives.map((obj, i) => (
              <div key={i} className="flex items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                 <div className={`w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                   {i + 1}
                 </div>
                 <span className="mt-1 font-medium text-gray-800">{obj}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- Activities View --- */
export const ActivitiesView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <ViewHeader title={t.headerActivities} subtitle={t.subHeaderActivities} language={language} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Games Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600"><Puzzle size={20} /></div>
            <h3 className="text-2xl font-bold text-gray-800">{t.games}</h3>
          </div>
          {data.educationalGames.map((game, idx) => (
             <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-lg text-gray-900">{game.title}</h4>
                   <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">{game.duration}</span>
                </div>
                <p className="text-gray-600">{game.description}</p>
             </div>
          ))}

          <div className="flex items-center gap-3 mb-2 pt-6">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Zap size={20} /></div>
            <h3 className="text-2xl font-bold text-gray-800">{t.icebreakers}</h3>
          </div>
          {data.iceBreakers.map((activity, idx) => (
             <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-lg text-gray-900">{activity.title}</h4>
                   <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">{activity.duration}</span>
                </div>
                <p className="text-gray-600">{activity.description}</p>
             </div>
          ))}
        </div>

        {/* Brainstorming Section */}
        <div>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-100 h-full">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-white rounded-lg text-indigo-600 shadow-sm"><HelpCircle size={20} /></div>
               <h3 className="text-2xl font-bold text-gray-800">{t.brainstorming}</h3>
            </div>
            <div className="space-y-4">
              {data.brainstormingQuestions.map((q, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-indigo-50 hover:shadow-md transition-shadow">
                   <div className="flex gap-3">
                     <span className="font-bold text-indigo-300 text-lg">?</span>
                     <p className="font-medium text-gray-800 text-lg">{q}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- Resources View --- */
export const ResourcesView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <ViewHeader title={t.headerResources} subtitle={t.subHeaderResources} language={language} />
      
      <div className="grid grid-cols-1 gap-8 mb-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
             <Library className="text-indigo-600" size={20} />
             <h3 className="font-bold text-lg text-gray-900">{t.enrichment}</h3>
          </div>
          <div className="divide-y divide-gray-100">
             {data.enrichmentResources.map((res, idx) => (
               <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                     <div className={`p-3 rounded-lg flex-shrink-0 ${
                       res.type === 'Video' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                     }`}>
                        {res.type === 'Video' ? <Video size={24} /> : <ExternalLink size={24} />}
                     </div>
                     <div>
                        <div className="flex items-center gap-2 mb-1">
                           <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                             res.type === 'Video' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
                           }`}>{res.type}</span>
                           <h4 className="font-bold text-gray-900">{res.title}</h4>
                        </div>
                        <p className="text-gray-600 mb-2">{res.description}</p>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="col-span-full mb-2 flex items-center gap-2">
           <Home className="text-indigo-600" size={20} />
           <h3 className="font-bold text-2xl text-gray-900">{t.homework}</h3>
        </div>
        {data.homeworkIdeas.map((hw, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
             <div className="flex justify-between items-start mb-4">
                <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                   {idx + 1}
                </span>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  hw.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  hw.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {hw.difficulty}
                </span>
             </div>
             <h4 className="font-bold text-lg text-gray-800 mb-2">{hw.title}</h4>
             <p className="text-gray-600 text-sm flex-1">{hw.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* --- Quiz View --- */
export const QuizView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <ViewHeader title={t.headerQuiz} subtitle={t.subHeaderQuiz} language={language} />
      
      <div className="space-y-6">
        {data.quiz.map((q, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex gap-4">
              <span className="text-lg font-bold text-gray-400">0{idx + 1}</span>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{q.question}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.options.map((opt, i) => (
                    <div 
                      key={i} 
                      className={`p-3 rounded-lg border flex items-center gap-3 ${
                        opt === q.correctAnswer 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                         opt === q.correctAnswer ? 'border-green-500' : 'border-gray-300'
                      }`}>
                         {opt === q.correctAnswer && <div className="w-2.5 h-2.5 rounded-full bg-green-500" />}
                      </div>
                      <span className={`text-sm ${opt === q.correctAnswer ? 'font-semibold text-green-900' : 'text-gray-600'}`}>
                        {opt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800 text-sm flex items-center justify-center">
         {t.answerKey}
      </div>
    </div>
  );
};

/* --- Worksheet View --- */
export const WorksheetView: React.FC<ViewProps> = ({ data, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <ViewHeader title={t.headerWorksheet} subtitle={t.subHeaderWorksheet} language={language} />
      
      <div className="bg-white shadow-lg border border-gray-200 min-h-[800px] p-12 mx-auto max-w-3xl relative">
        {/* Worksheet Header Mock */}
        <div className="border-b-2 border-gray-900 pb-4 mb-8 flex justify-between items-end">
           <div>
             <h1 className="text-3xl font-bold uppercase tracking-wider text-gray-900">{data.subject}</h1>
             <p className="text-gray-600 mt-1">{data.topic}</p>
           </div>
           <div className="text-right">
             <div className="mb-2 w-48 border-b border-gray-400"></div>
             <p className="text-xs text-gray-500 uppercase">{language === 'ar' ? 'الاسم' : 'Name'}</p>
             <div className="mb-2 w-48 border-b border-gray-400 mt-4"></div>
             <p className="text-xs text-gray-500 uppercase">{language === 'ar' ? 'التاريخ' : 'Date'}</p>
           </div>
        </div>

        {data.worksheet.map((section, idx) => (
          <div key={idx} className="mb-10">
            <h3 className={`text-lg font-bold text-gray-900 mb-2 uppercase border-gray-900 ${language === 'ar' ? 'border-r-4 pr-3' : 'border-l-4 pl-3'}`}>
              {language === 'ar' ? 'الجزء' : 'Part'} {idx + 1}: {section.title}
            </h3>
            <p className="italic text-gray-600 mb-4 text-sm">{section.instructions}</p>
            <div className="space-y-6">
              {section.items.map((item, i) => (
                <div key={i} className="break-inside-avoid">
                  <p className="font-medium text-gray-800 mb-2">{i + 1}. {item}</p>
                  <div className="w-full h-24 border-b border-gray-200 bg-[linear-gradient(to_bottom,transparent_23px,#e5e7eb_24px)] bg-[length:100%_24px]"></div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <div className="absolute bottom-8 left-0 w-full text-center text-xs text-gray-400">
           Generated by EduGenius Studio
        </div>
      </div>
    </div>
  );
};

/* --- Slides View --- */
export const SlidesView: React.FC<ViewProps> = ({ data, language }) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const t = translations[language];

  return (
    <div className="p-8 h-full flex flex-col items-center justify-center bg-gray-100">
       <div className="w-full max-w-5xl flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{t.headerSlides}</h2>
          <div className="flex gap-2 text-sm font-mono text-gray-500">
             {currentSlide + 1} / {data.slides.length}
          </div>
       </div>

       {/* Slide Container */}
       <div className="w-full max-w-5xl aspect-video bg-white rounded-xl shadow-2xl overflow-hidden relative flex flex-col" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {/* Slide Content */}
          <div className="flex-1 p-12 flex flex-col justify-center relative z-10">
            {currentSlide === 0 ? (
               // Title Slide Style
               <div className="text-center">
                  <h1 className="text-6xl font-bold text-indigo-900 mb-6">{data.slides[currentSlide].title}</h1>
                  <div className="w-32 h-2 bg-indigo-500 mx-auto mb-8"></div>
                  <p className="text-2xl text-gray-500">{data.subject} | {data.gradeLevel}</p>
               </div>
            ) : (
               // Content Slide Style
               <div className="h-full flex flex-col">
                 <h2 className="text-4xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-200">
                   {data.slides[currentSlide].title}
                 </h2>
                 <ul className="space-y-6 flex-1">
                   {data.slides[currentSlide].content.map((point, i) => (
                     <li key={i} className="flex items-start text-2xl text-gray-700">
                       <span className={`text-indigo-500 mt-2 ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>•</span>
                       {point}
                     </li>
                   ))}
                 </ul>
               </div>
            )}
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          <div className="absolute bottom-4 right-6 text-gray-300 font-mono text-sm z-20">EduGenius</div>
       </div>

       {/* Controls */}
       <div className="mt-8 flex gap-4" dir="ltr">
          <button 
            disabled={currentSlide === 0}
            onClick={() => setCurrentSlide(c => c - 1)}
            className="px-6 py-3 rounded-full bg-white shadow-sm hover:shadow-md disabled:opacity-50 font-medium transition-all"
          >
            {language === 'ar' ? '←' : 'Previous'}
          </button>
          
          <div className="flex gap-2 overflow-x-auto px-2">
             {data.slides.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-3 h-3 rounded-full transition-colors ${i === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
                />
             ))}
          </div>

          <button 
            disabled={currentSlide === data.slides.length - 1}
            onClick={() => setCurrentSlide(c => c + 1)}
            className="px-6 py-3 rounded-full bg-white shadow-sm hover:shadow-md disabled:opacity-50 font-medium transition-all"
          >
            {language === 'ar' ? '→' : 'Next'}
          </button>
       </div>

       {/* Speaker Notes */}
       <div className="mt-8 w-full max-w-5xl bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Speaker Notes</h4>
          <p className="text-gray-700">{data.slides[currentSlide].speakerNotes}</p>
       </div>
    </div>
  );
};

/* --- Images View --- */
export const ImagesView: React.FC<{ data: LessonPlan, images: GeneratedImages, language: Language }> = ({ data, images, language }) => {
  const t = translations[language];
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <ViewHeader title={t.headerVisuals} subtitle={t.subHeaderVisuals} language={language} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Infographic Card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col h-full">
           <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <div className="flex items-center gap-2">
               <Zap className="text-amber-500" size={18} />
               <h3 className="font-bold text-lg text-gray-800">{t.infographic}</h3>
             </div>
           </div>
           
           <div className="flex-1 bg-gray-50 min-h-[400px] flex items-center justify-center relative group overflow-hidden">
              {images.infographic ? (
                 <img src={`data:image/png;base64,${images.infographic}`} alt="Infographic" className="w-full h-full object-cover animate-fade-in" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8">
                   {/* Animated Background */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 via-gray-50 to-gray-100 animate-pulse"></div>
                   
                   <div className="relative z-10 flex flex-col items-center">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 bg-amber-200 rounded-full blur-xl opacity-40 animate-pulse"></div>
                        <div className="bg-white p-4 rounded-full shadow-sm relative border border-gray-100">
                           <Loader2 size={32} className="text-amber-500 animate-spin" />
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-700 mb-1">{t.generatingInfo}</h4>
                   </div>
                </div>
              )}
           </div>
           
           <div className="p-4 bg-white border-t border-gray-100">
             <button disabled={!images.infographic} className="w-full py-2 flex items-center justify-center gap-2 text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
               <Download size={18} />
               {t.download}
             </button>
           </div>
        </div>

        {/* Thematic Image Card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col h-full">
           <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <div className="flex items-center gap-2">
               <Sparkles className="text-purple-500" size={18} />
               <h3 className="font-bold text-lg text-gray-800">{t.thematic}</h3>
             </div>
           </div>
           
           <div className="flex-1 bg-gray-50 min-h-[400px] flex items-center justify-center relative group overflow-hidden">
             {images.thematic ? (
                 <img src={`data:image/png;base64,${images.thematic}`} alt="Thematic" className="w-full h-full object-cover animate-fade-in" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8">
                   {/* Animated Background */}
                   <div className="absolute inset-0 bg-gradient-to-bl from-gray-100 via-gray-50 to-gray-100 animate-pulse"></div>
                   
                   <div className="relative z-10 flex flex-col items-center">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 bg-purple-200 rounded-full blur-xl opacity-40 animate-pulse"></div>
                        <div className="bg-white p-4 rounded-full shadow-sm relative border border-gray-100">
                           <Loader2 size={32} className="text-purple-500 animate-spin" />
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-700 mb-1">{t.generatingThematic}</h4>
                   </div>
                </div>
              )}
           </div>
           
           <div className="p-4 bg-white border-t border-gray-100">
             <button disabled={!images.thematic} className="w-full py-2 flex items-center justify-center gap-2 text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
               <Download size={18} />
               {t.download}
             </button>
           </div>
        </div>

      </div>
    </div>
  );
};
