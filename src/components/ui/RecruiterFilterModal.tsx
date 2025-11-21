
import React, { useState } from 'react';
import { X, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface RecruiterFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const RecruiterFilterModal: React.FC<RecruiterFilterModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'intro' | 'quiz' | 'success' | 'reject'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [failReason, setFailReason] = useState('');

  if (!isOpen) return null;

  const questions = t.recruiterFilter.questions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setFailReason('');
  };

  const handleAnswer = (answer: boolean) => {
    if (answer === currentQuestion.requiredAnswer) {
      // Correct answer
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setStep('success');
        // Save verification state and dispatch event
        localStorage.setItem('job_opportunity_verified', 'true');
        window.dispatchEvent(new Event('job-verified'));
      }
    } else {
      // Wrong answer
      setFailReason(currentQuestion.failMessage);
      setStep('reject');
    }
  };

  const handleClose = () => {
    setStep('intro');
    setCurrentQuestionIndex(0);
    setFailReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose} aria-hidden="true"></div>
      <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl max-w-lg w-full relative z-10 overflow-hidden animate-fade-in-up">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          {step === 'intro' && (
            <div className="text-center">
              <h3 id="modal-title" className="text-2xl font-bold text-white mb-4">{t.recruiterFilter.title}</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                {t.recruiterFilter.intro}
              </p>
              <button
                onClick={handleStart}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {t.recruiterFilter.startButton}
              </button>
            </div>
          )}

          {step === 'quiz' && (
            <div className="text-center">
              <div className="mb-6 flex justify-center space-x-1" aria-hidden="true">
                {questions.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentQuestionIndex ? 'w-8 bg-primary-500' : 
                      idx < currentQuestionIndex ? 'w-4 bg-primary-800' : 'w-4 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              
              <h4 className="text-xl text-white font-medium mb-8 min-h-[80px] flex items-center justify-center">
                {currentQuestion.text}
              </h4>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  className="px-6 py-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-600/50 rounded-xl font-semibold transition-all hover:scale-105 flex items-center gap-2 w-32 justify-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <Check size={18} /> {t.recruiterFilter.yes}
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="px-6 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50 rounded-xl font-semibold transition-all hover:scale-105 flex items-center gap-2 w-32 justify-center focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <X size={18} /> {t.recruiterFilter.no}
                </button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={32} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t.recruiterFilter.successMessage}</h3>
              <button
                onClick={() => {
                  onSuccess();
                  handleClose();
                }}
                className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold transition-all shadow-lg shadow-emerald-600/20 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {t.recruiterFilter.successButton}
              </button>
            </div>
          )}

          {step === 'reject' && (
            <div className="text-center">
               <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{t.recruiterFilter.rejectTitle}</h3>
              <p className="text-slate-300 mb-8 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                {failReason}
              </p>
              <button
                onClick={handleClose}
                className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                {t.recruiterFilter.rejectButton}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
