import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CoverView } from './components/CoverView';
import { ExplanationModal } from './components/ExplanationModal';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { ResultsView } from './components/ResultsView';
import { QUESTIONS, STIMULUS_GROUPS } from './data/questions';
import { AppView, OptionKey, QuestionItem, QuizState, StimulusGroup } from './types/quiz';
import { evaluateQuizIRT } from './utils/irt';
import {
  isSpeechSupported,
  narrator,
  NarratorStatus,
  SpeechLang,
  SpeechSegment,
} from './utils/narrator';
import {
  clearQuizState,
  createInitialQuizState,
  loadQuizState,
  saveQuizState,
} from './utils/storage';

export default function App() {
  const [quizState, setQuizState] = useState<QuizState>(() => loadQuizState(QUESTIONS.length));
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'practice';
    }
    return 'cover';
  });
  const [explanationQuestion, setExplanationQuestion] = useState<QuestionItem | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [ifpLargeMode, setIfpLargeMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Bilingual narrator state
  const speechSupported = useMemo(() => isSpeechSupported(), []);
  const [narratorStatus, setNarratorStatus] = useState<NarratorStatus>('idle');
  const [activeSegmentLabel, setActiveSegmentLabel] = useState<string | null>(null);
  const [activeSegmentLang, setActiveSegmentLang] = useState<SpeechLang | null>(null);

  const quizStateRef = useRef(quizState);
  quizStateRef.current = quizState;

  useEffect(() => {
    narrator.setCallbacks({
      onStatusChange: setNarratorStatus,
      onSegmentChange: (label, lang) => {
        setActiveSegmentLabel(label);
        setActiveSegmentLang(lang);
      },
    });
    return () => {
      narrator.stop();
    };
  }, []);

  // Persist progress automatically to localStorage
  useEffect(() => {
    saveQuizState(quizState);
  }, [quizState]);

  // Track elapsed study time while actively practicing
  useEffect(() => {
    if (view !== 'practice' || quizState.submitted) return;
    const timer = window.setInterval(() => {
      setQuizState((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, quizState.submitted]);

  // Sync Fullscreen API state across Chrome, Edge, and Escape exits
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted sandboxes safely
    }
  }, []);

  const stopNarrator = useCallback(() => {
    narrator.stop();
  }, []);

  const handleSelectQuestion = useCallback((id: number) => {
    narrator.stop();
    setQuizState((prev) => ({
      ...prev,
      currentQuestionId: id,
    }));
  }, []);

  const handleSelectAnswer = useCallback((questionId: number, option: OptionKey) => {
    setQuizState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: option,
      },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setQuizState((prev) => {
      const exists = prev.flagged.includes(questionId);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((n) => n !== questionId)
          : [...prev.flagged, questionId],
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleSubmitTryOut = useCallback(() => {
    narrator.stop();
    setExplanationQuestion(null);
    setQuizState((prev) => ({
      ...prev,
      submitted: true,
      lastSavedAt: new Date().toISOString(),
    }));
    setView('results');
  }, []);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearQuizState();
    setQuizState(createInitialQuizState());
    setExplanationQuestion(null);
    setResetModalOpen(false);
    setView('practice');
  }, []);

  const handleNarrateStimulus = useCallback((group: StimulusGroup) => {
    const segments: SpeechSegment[] = [];
    if (group.type === 'forum-table' && group.forumEntries) {
      for (const entry of group.forumEntries) {
        segments.push({
          label: `${entry.author}`,
          text: `${entry.author}, ${entry.date}. ${entry.body}`,
          lang: 'en',
        });
      }
    } else if (group.type === 'paired-passages' && group.passages) {
      for (const passage of group.passages) {
        segments.push({
          label: passage.label,
          text: `${passage.label}. ${passage.paragraphs.join(' ')}`,
          lang: 'en',
        });
      }
    }
    narrator.playSegments(segments);
  }, []);

  const handleNarrateQuestion = useCallback((question: QuestionItem) => {
    const optionsSpeech = question.options
      .map((opt) => `Option ${opt.key}: ${opt.text}.`)
      .join(' ');
    narrator.playSegments([
      {
        label: `Soal ${question.id}`,
        text: `Question ${question.id}. ${question.prompt}`,
        lang: 'en',
      },
      {
        label: `Pilihan A–E`,
        text: optionsSpeech,
        lang: 'en',
      },
    ]);
  }, []);

  const handleNarrateExplanation = useCallback((question: QuestionItem) => {
    const correctOpt = question.options.find((o) => o.key === question.correctAnswer);
    narrator.playSegments([
      {
        label: 'Kunci Jawaban',
        text: `Kunci jawaban soal nomor ${question.id} adalah ${question.correctAnswer}, yaitu ${correctOpt?.text ?? ''}.`,
        lang: 'id',
      },
      {
        label: 'Pembahasan Formal',
        text: `Pembahasan Formal. ${question.explanation.formal}`,
        lang: 'id',
      },
      {
        label: 'Cara Gacor',
        text: `Pembahasan Cepat atau Cara Gacor. ${question.explanation.fastStrategy}`,
        lang: 'id',
      },
      {
        label: 'Tips SNBT',
        text: `Tips SNBT. ${question.explanation.snbtTip}`,
        lang: 'id',
      },
    ]);
  }, []);

  const handleOpenQuestionReview = useCallback((questionId: number) => {
    const target = QUESTIONS.find((q) => q.id === questionId);
    if (!target) return;
    setQuizState((prev) => ({
      ...prev,
      currentQuestionId: questionId,
    }));
    setView('practice');
    setExplanationQuestion(target);
  }, []);

  const irtResult = useMemo(
    () => evaluateQuizIRT(QUESTIONS, STIMULUS_GROUPS, quizState.answers),
    [quizState.answers]
  );

  const answeredCount = Object.keys(quizState.answers).length;

  return (
    <>
      {view === 'cover' && (
        <CoverView
          answeredCount={answeredCount}
          totalQuestions={QUESTIONS.length}
          submitted={quizState.submitted}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStart={() => setView('practice')}
          onViewResults={() => setView('results')}
          onOpenReset={() => setResetModalOpen(true)}
        />
      )}

      {view === 'practice' && (
        <PracticeWorkspace
          currentQuestionId={quizState.currentQuestionId}
          answers={quizState.answers}
          flagged={quizState.flagged}
          elapsedSeconds={quizState.elapsedSeconds}
          ifpLargeMode={ifpLargeMode}
          isFullscreen={isFullscreen}
          narratorSupported={speechSupported}
          narratorStatus={narratorStatus}
          activeSegmentLabel={activeSegmentLabel}
          activeSegmentLang={activeSegmentLang}
          onGoCover={() => {
            narrator.stop();
            setView('cover');
          }}
          onSelectQuestion={handleSelectQuestion}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onOpenExplanation={(q) => {
            narrator.stop();
            setExplanationQuestion(q);
          }}
          onSubmitTryOut={handleSubmitTryOut}
          onOpenReset={() => setResetModalOpen(true)}
          onToggleIfpMode={() => setIfpLargeMode((v) => !v)}
          onToggleFullscreen={toggleFullscreen}
          onNarrateStimulus={handleNarrateStimulus}
          onNarrateQuestion={handleNarrateQuestion}
          onPauseNarrator={() => narrator.pause()}
          onResumeNarrator={() => narrator.resume()}
          onStopNarrator={stopNarrator}
        />
      )}

      {view === 'results' && (
        <ResultsView
          result={irtResult}
          questions={QUESTIONS}
          answers={quizState.answers}
          elapsedSeconds={quizState.elapsedSeconds}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onBackToPractice={() => setView('practice')}
          onOpenQuestionReview={handleOpenQuestionReview}
          onOpenReset={() => setResetModalOpen(true)}
        />
      )}

      <ExplanationModal
        question={explanationQuestion}
        selectedOption={
          explanationQuestion ? quizState.answers[explanationQuestion.id] : undefined
        }
        narratorSupported={speechSupported}
        narratorStatus={narratorStatus}
        activeSegmentLabel={activeSegmentLabel}
        activeSegmentLang={activeSegmentLang}
        onClose={() => {
          narrator.stop();
          setExplanationQuestion(null);
        }}
        onNarrateExplanation={handleNarrateExplanation}
        onPauseNarrator={() => narrator.pause()}
        onResumeNarrator={() => narrator.resume()}
        onStopNarrator={stopNarrator}
      />

      <ResetConfirmModal
        open={resetModalOpen}
        answeredCount={answeredCount}
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </>
  );
}
