
import React, { useState, useRef } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Loader2, Upload, FileText, Image as ImageIcon, X } from 'lucide-react';
import { Language } from '../types';
import { translations, grades, subjects } from '../utils/translations';

interface InputFormProps {
  onSubmit: (topic: string, grade: string, subject: string, context?: string, image?: File) => void;
  isLoading: boolean;
  language: Language;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading, language }) => {
  const t = translations[language];
  const isRTL = language === 'ar';
  
  const [topic, setTopic] = useState('');
  const [grade, setGrade] = useState(grades[language][7]); // Default to 8th grade equivalent
  const [subject, setSubject] = useState(subjects[language][1]); // Default to Science
  const [additionalContext, setAdditionalContext] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onSubmit(topic, grade, subject, additionalContext, selectedImage || undefined);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
          <div className="bg-white p-4 rounded-full shadow-lg relative z-10 mb-6">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.loadingTitle}</h2>
        <p className="text-gray-500 max-w-md">
          {t.loadingText}
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-white/50 backdrop-blur-sm my-auto overflow-y-auto max-h-[90vh]">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-2xl mb-4">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
            {t.heroTitleStart} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{t.heroTitleEnd}</span>
          </h1>
          <p className="text-base text-gray-500">
            {t.heroSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="topic" className="block text-sm font-semibold text-gray-700 px-1">
              {t.labelTopic}
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={t.placeholderTopic}
              className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-gray-300"
              autoFocus
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="grade" className="block text-sm font-semibold text-gray-700 px-1">
                {t.labelGrade}
              </label>
              <select
                id="grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all"
              >
                {grades[language].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 px-1">
                {t.labelSubject}
              </label>
              <select
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all"
              >
                {subjects[language].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Context Section */}
          <div className="pt-2 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{t.labelContextTitle}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 px-1">
                  <FileText size={16} className="text-gray-400" />
                  {t.labelLessonText}
                </label>
                <textarea
                  value={additionalContext}
                  onChange={(e) => setAdditionalContext(e.target.value)}
                  placeholder={t.placeholderContext}
                  className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all resize-none text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 px-1">
                  <ImageIcon size={16} className="text-gray-400" />
                  {t.labelRefImage}
                </label>
                
                {!imagePreview ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-32 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 hover:border-indigo-400 transition-colors cursor-pointer flex flex-col items-center justify-center group"
                  >
                    <div className="bg-white p-2 rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
                      <Upload size={20} className="text-indigo-500" />
                    </div>
                    <span className="text-xs font-medium text-gray-500">{t.uploadImage}</span>
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      accept="image/*"
                      className="hidden" 
                    />
                  </div>
                ) : (
                  <div className="w-full h-32 relative rounded-xl overflow-hidden border border-gray-200 group">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        type="button"
                        onClick={removeImage}
                        className="bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={!topic.trim()}
              className="group w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {t.btnGenerate}
              {isRTL ? (
                 <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              ) : (
                 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputForm;
