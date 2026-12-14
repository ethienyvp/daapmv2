import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  FileCheck2,
  FileText,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Home,
  List,
  Layers,
  Award,
  Clock,
  ShieldCheck,
  User,
  UserPlus,
  LogIn,
  LogOut,
  Cloud,
  CloudOff,
  Loader2
} from 'lucide-react';
import { QUESTIONS_BANK, THEMES } from './data/questions';
import {
  OLD_EXAM_METADATA,
  OLD_EXAM_PART1,
  OLD_EXAM_PART2,
  OLD_EXAM_ALL_ITEMS
} from './data/oldExam';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';

const ACTIVE_USER_KEY = 'pmpr_active_username_v1';
const LOCAL_USER_PREFIX = 'pmpr_user_data_';

function pickRandomQuestions(bank, count = 30) {
  const copy = [...bank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function getDefaultUserProgress() {
  return {
    mode: 'home',
    studyTypeFilter: 'all',
    studyThemeFilter: 'Todos',
    studyViewMode: 'sequence',
    studyCurrentIndex: 0,
    studyAnswers: {},
    simQuestions: [],
    simAnswers: {},
    simCurrentIndex: 0,
    simFinished: false,
    oldStudyAnswers: {},
    oldSimAnswers: {},
    oldSimFinished: false
  };
}

function normalizeUsername(raw) {
  return raw.trim().toLowerCase().replace(/\s+/g, '_');
}

export default function App() {
  // Autenticação simples por nome de usuário (sem senha)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return localStorage.getItem(ACTIVE_USER_KEY) || '';
    } catch {
      return '';
    }
  });
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'register'
  const [usernameInput, setUsernameInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Sincronização em nuvem
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'syncing' | 'saved' | 'offline'
  const isHydratingRef = useRef(false);
  const saveTimerRef = useRef(null);

  // Estados da aplicação vinculados ao usuário logado
  const [mode, setMode] = useState('home');
  const [studyTypeFilter, setStudyTypeFilter] = useState('all');
  const [studyThemeFilter, setStudyThemeFilter] = useState('Todos');
  const [studyViewMode, setStudyViewMode] = useState('sequence');
  const [studyCurrentIndex, setStudyCurrentIndex] = useState(0);
  const [studyAnswers, setStudyAnswers] = useState({});

  const [simQuestions, setSimQuestions] = useState([]);
  const [simAnswers, setSimAnswers] = useState({});
  const [simCurrentIndex, setSimCurrentIndex] = useState(0);
  const [simFinished, setSimFinished] = useState(false);

  const [oldStudyAnswers, setOldStudyAnswers] = useState({});
  const [oldSimAnswers, setOldSimAnswers] = useState({});
  const [oldSimFinished, setOldSimFinished] = useState(false);

  const applyUserProgress = (data) => {
    const safe = { ...getDefaultUserProgress(), ...(data || {}) };
    isHydratingRef.current = true;
    setMode(safe.mode || 'home');
    setStudyTypeFilter(safe.studyTypeFilter || 'all');
    setStudyThemeFilter(safe.studyThemeFilter || 'Todos');
    setStudyViewMode(safe.studyViewMode || 'sequence');
    setStudyCurrentIndex(safe.studyCurrentIndex || 0);
    setStudyAnswers(safe.studyAnswers || {});
    setSimQuestions(safe.simQuestions || []);
    setSimAnswers(safe.simAnswers || {});
    setSimCurrentIndex(safe.simCurrentIndex || 0);
    setSimFinished(Boolean(safe.simFinished));
    setOldStudyAnswers(safe.oldStudyAnswers || {});
    setOldSimAnswers(safe.oldSimAnswers || {});
    setOldSimFinished(Boolean(safe.oldSimFinished));
    setTimeout(() => {
      isHydratingRef.current = false;
    }, 100);
  };

  // Restaura progresso ao abrir o app com usuário já ativo
  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;

    async function hydrateUser() {
      // Carrega cache local imediatamente para resposta rápida
      try {
        const localRaw = localStorage.getItem(LOCAL_USER_PREFIX + currentUser);
        if (localRaw && !cancelled) {
          applyUserProgress(JSON.parse(localRaw));
        }
      } catch (e) {
        console.error(e);
      }

      // Busca dados mais recentes no Supabase
      if (isSupabaseConfigured && supabase) {
        setSyncStatus('syncing');
        try {
          const { data, error } = await supabase
            .from('user_progress')
            .select('data')
            .eq('username', currentUser)
            .maybeSingle();

          if (!cancelled) {
            if (!error && data?.data) {
              applyUserProgress(data.data);
              localStorage.setItem(
                LOCAL_USER_PREFIX + currentUser,
                JSON.stringify(data.data)
              );
              setSyncStatus('saved');
            } else if (error) {
              console.error('Erro Supabase:', error);
              setSyncStatus('offline');
            } else {
              setSyncStatus('saved');
            }
          }
        } catch (err) {
          if (!cancelled) setSyncStatus('offline');
        }
      } else {
        setSyncStatus('offline');
      }
    }

    hydrateUser();
    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  // Salva progresso localmente e na nuvem (Supabase) sempre que houver alteração
  useEffect(() => {
    if (!currentUser || isHydratingRef.current) return;

    const payload = {
      mode,
      studyTypeFilter,
      studyThemeFilter,
      studyViewMode,
      studyCurrentIndex,
      studyAnswers,
      simQuestions,
      simAnswers,
      simCurrentIndex,
      simFinished,
      oldStudyAnswers,
      oldSimAnswers,
      oldSimFinished,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(LOCAL_USER_PREFIX + currentUser, JSON.stringify(payload));
    } catch (e) {
      console.error('Erro ao salvar cache local:', e);
    }

    if (!isSupabaseConfigured || !supabase) {
      setSyncStatus('offline');
      return;
    }

    setSyncStatus('syncing');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

    saveTimerRef.current = setTimeout(async () => {
      try {
        const { error } = await supabase.from('user_progress').upsert(
          {
            username: currentUser,
            data: payload,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'username' }
        );
        if (error) {
          console.error('Erro ao sincronizar no Supabase:', error);
          setSyncStatus('offline');
        } else {
          setSyncStatus('saved');
        }
      } catch {
        setSyncStatus('offline');
      }
    }, 500);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [
    currentUser,
    mode,
    studyTypeFilter,
    studyThemeFilter,
    studyViewMode,
    studyCurrentIndex,
    studyAnswers,
    simQuestions,
    simAnswers,
    simCurrentIndex,
    simFinished,
    oldStudyAnswers,
    oldSimAnswers,
    oldSimFinished
  ]);

  // Handler de Login / Criação de Usuário
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const normalized = normalizeUsername(usernameInput);

    if (normalized.length < 3) {
      setAuthError('Digite um nome de usuário com pelo menos 3 caracteres.');
      return;
    }

    setAuthLoading(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { data: existing, error: fetchError } = await supabase
          .from('user_progress')
          .select('username, data')
          .eq('username', normalized)
          .maybeSingle();

        if (fetchError) {
          throw new Error(fetchError.message);
        }

        if (authTab === 'register') {
          if (existing) {
            setAuthError(
              'Este nome de usuário já existe. Escolha outro ou clique em "Entrar".'
            );
            setAuthLoading(false);
            return;
          }

          const initialData = getDefaultUserProgress();
          const { error: insertError } = await supabase
            .from('user_progress')
            .insert({
              username: normalized,
              data: initialData,
              updated_at: new Date().toISOString()
            });

          if (insertError) throw new Error(insertError.message);

          localStorage.setItem(
            LOCAL_USER_PREFIX + normalized,
            JSON.stringify(initialData)
          );
          localStorage.setItem(ACTIVE_USER_KEY, normalized);
          applyUserProgress(initialData);
          setCurrentUser(normalized);
          setSyncStatus('saved');
        } else {
          // Modo Entrar
          if (!existing) {
            setAuthError(
              'Usuário não encontrado. Verifique o nome ou clique na aba "Criar Usuário".'
            );
            setAuthLoading(false);
            return;
          }

          localStorage.setItem(
            LOCAL_USER_PREFIX + normalized,
            JSON.stringify(existing.data)
          );
          localStorage.setItem(ACTIVE_USER_KEY, normalized);
          applyUserProgress(existing.data);
          setCurrentUser(normalized);
          setSyncStatus('saved');
        }
      } else {
        // Fallback offline caso VITE_SUPABASE_URL ainda não esteja configurada na Vercel
        const localRaw = localStorage.getItem(LOCAL_USER_PREFIX + normalized);
        if (authTab === 'register') {
          if (localRaw) {
            setAuthError('Este usuário já existe neste navegador. Use a aba "Entrar".');
            setAuthLoading(false);
            return;
          }
          const initialData = getDefaultUserProgress();
          localStorage.setItem(
            LOCAL_USER_PREFIX + normalized,
            JSON.stringify(initialData)
          );
          localStorage.setItem(ACTIVE_USER_KEY, normalized);
          applyUserProgress(initialData);
          setCurrentUser(normalized);
        } else {
          const dataToLoad = localRaw ? JSON.parse(localRaw) : getDefaultUserProgress();
          localStorage.setItem(
            LOCAL_USER_PREFIX + normalized,
            JSON.stringify(dataToLoad)
          );
          localStorage.setItem(ACTIVE_USER_KEY, normalized);
          applyUserProgress(dataToLoad);
          setCurrentUser(normalized);
        }
        setSyncStatus('offline');
      }
    } catch (err) {
      setAuthError(
        `Erro ao conectar ao banco de dados: ${err.message}. Verifique se a tabela user_progress foi criada no Supabase.`
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ACTIVE_USER_KEY);
    setCurrentUser('');
    setUsernameInput('');
    setAuthError('');
    setMode('home');
  };

  const filteredStudyQuestions = useMemo(() => {
    return QUESTIONS_BANK.filter((q) => {
      const matchType = studyTypeFilter === 'all' || q.type === studyTypeFilter;
      const matchTheme = studyThemeFilter === 'Todos' || q.theme === studyThemeFilter;
      return matchType && matchTheme;
    });
  }, [studyTypeFilter, studyThemeFilter]);

  useEffect(() => {
    if (studyCurrentIndex >= filteredStudyQuestions.length) {
      setStudyCurrentIndex(0);
    }
  }, [filteredStudyQuestions.length, studyCurrentIndex]);

  const startNewSimulado = () => {
    const selected = pickRandomQuestions(QUESTIONS_BANK, 30);
    setSimQuestions(selected);
    setSimAnswers({});
    setSimCurrentIndex(0);
    setSimFinished(false);
    setMode('simulado');
  };

  const startNewOldSimulado = () => {
    setOldSimAnswers({});
    setOldSimFinished(false);
    setMode('old_simulado');
  };

  const resetStudyProgress = () => {
    if (window.confirm('Deseja zerar todas as respostas salvas no Modo Estudo?')) {
      setStudyAnswers({});
      setStudyCurrentIndex(0);
    }
  };

  const resetOldStudyProgress = () => {
    if (window.confirm('Deseja zerar todas as respostas salvas no Estudo Prova Antiga?')) {
      setOldStudyAnswers({});
    }
  };

  const studyStats = useMemo(() => {
    const answeredIds = Object.keys(studyAnswers);
    let correct = 0;
    answeredIds.forEach((id) => {
      const q = QUESTIONS_BANK.find((item) => item.id === Number(id));
      if (q && studyAnswers[id] === q.answer) correct++;
    });
    return {
      totalAnswered: answeredIds.length,
      correct,
      percentage: answeredIds.length > 0 ? Math.round((correct / answeredIds.length) * 100) : 0
    };
  }, [studyAnswers]);

  const oldStudyStats = useMemo(() => {
    const answeredIds = Object.keys(oldStudyAnswers);
    let correct = 0;
    answeredIds.forEach((id) => {
      const item = OLD_EXAM_ALL_ITEMS.find((q) => q.id === id);
      if (item && oldStudyAnswers[id] === item.answer) correct++;
    });
    return {
      totalAnswered: answeredIds.length,
      total: OLD_EXAM_ALL_ITEMS.length,
      correct
    };
  }, [oldStudyAnswers]);

  const oldSimStats = useMemo(() => {
    let correct = 0;
    OLD_EXAM_ALL_ITEMS.forEach((item) => {
      if (oldSimAnswers[item.id] === item.answer) correct++;
    });
    const total = OLD_EXAM_ALL_ITEMS.length;
    return {
      correct,
      total,
      grade: ((correct / total) * 10).toFixed(2)
    };
  }, [oldSimAnswers]);

  // ==========================================
  // TELA DE LOGIN / CRIAÇÃO DE USUÁRIO
  // ==========================================
  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
              1º CFO PMPR • Direito Aplicado
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Acesso do Aluno
            </h1>
            <p className="text-slate-400 text-xs md:text-sm">
              Crie ou digite seu nome de usuário para salvar seu progresso na nuvem e continuar de onde parou em qualquer dispositivo.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
            {/* Abas Entrar / Criar Usuário */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setAuthError('');
                }}
                className={`py-2.5 rounded-lg text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                  authTab === 'login'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Entrar</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setAuthError('');
                }}
                className={`py-2.5 rounded-lg text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                  authTab === 'register'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Criar Usuário</span>
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Nome de Usuário (sem senha)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Ex: cadete_silva"
                    autoFocus
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  Use o mesmo nome ao abrir no celular ou em outro computador.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 leading-relaxed">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${
                  authTab === 'login'
                    ? 'bg-blue-600 hover:bg-blue-500'
                    : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Conectando...</span>
                  </>
                ) : authTab === 'login' ? (
                  <>
                    <span>Entrar e Carregar Progresso</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>Criar Usuário e Começar</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Barra superior de status do usuário logado
  const renderUserBadge = () => (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
        <User className="w-3.5 h-3.5 text-amber-400" />
        <span className="font-bold text-slate-200">{currentUser}</span>
        {syncStatus === 'syncing' && (
          <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin ml-1" title="Salvando na nuvem..." />
        )}
        {syncStatus === 'saved' && (
          <Cloud className="w-3.5 h-3.5 text-emerald-400 ml-1" title="Progresso salvo na nuvem" />
        )}
        {syncStatus === 'offline' && (
          <CloudOff className="w-3.5 h-3.5 text-slate-500 ml-1" title="Salvo apenas localmente (configure VITE_SUPABASE_URL)" />
        )}
      </div>
      <button
        onClick={handleLogout}
        className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
        title="Trocar de usuário / Sair"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  );

  // ==========================================
  // COMPONENTE DE CARD (BANCO 200 QUESTÕES)
  // ==========================================
  const renderQuestionCard = (question, userAnswer, onSelectAnswer, showImmediateFeedback, displayNumber) => {
    const isAnswered = userAnswer !== undefined;
    const isCorrect = isAnswered && userAnswer === question.answer;

    return (
      <div
        key={question.id}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30">
              Questão {displayNumber} (ID #{question.id})
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300">
              {question.type === 'vf' ? 'Verdadeiro ou Falso' : 'Múltipla Escolha'}
            </span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            {question.theme}
          </span>
        </div>

        <p className="text-base md:text-lg leading-relaxed text-slate-100 font-medium">
          {question.statement}
        </p>

        {question.type === 'vf' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Verdadeiro (V)', value: true },
              { label: 'Falso (F)', value: false }
            ].map((opt) => {
              const selected = userAnswer === opt.value;
              let btnStyle =
                'border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200';

              if (showImmediateFeedback && isAnswered) {
                if (opt.value === question.answer) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-semibold';
                } else if (selected && opt.value !== question.answer) {
                  btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-300';
                }
              } else if (selected) {
                btnStyle = 'border-blue-500 bg-blue-600/20 text-blue-300 font-semibold';
              }

              return (
                <button
                  key={String(opt.value)}
                  onClick={() => onSelectAnswer(question.id, opt.value)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt.label}</span>
                  {showImmediateFeedback && isAnswered && opt.value === question.answer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  )}
                  {showImmediateFeedback && isAnswered && selected && opt.value !== question.answer && (
                    <XCircle className="w-5 h-5 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            {question.options.map((optionText, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const selected = userAnswer === idx;
              let btnStyle =
                'border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200';

              if (showImmediateFeedback && isAnswered) {
                if (idx === question.answer) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-200 font-medium';
                } else if (selected && idx !== question.answer) {
                  btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-200';
                }
              } else if (selected) {
                btnStyle = 'border-blue-500 bg-blue-600/20 text-blue-200 font-medium';
              }

              return (
                <button
                  key={idx}
                  onClick={() => onSelectAnswer(question.id, idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="w-7 h-7 rounded-lg bg-slate-950/70 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {letter}
                  </span>
                  <span className="flex-1 text-sm md:text-base">{optionText}</span>
                  {showImmediateFeedback && isAnswered && idx === question.answer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {showImmediateFeedback && isAnswered && selected && idx !== question.answer && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {showImmediateFeedback && isAnswered && (
          <div
            className={`p-4 rounded-xl border text-sm leading-relaxed ${
              isCorrect
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Resposta Correta!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Resposta Incorreta</span>
                </>
              )}
            </div>
            <p className="text-slate-300">{question.explanation}</p>
          </div>
        )}
      </div>
    );
  };

  // ==========================================
  // COMPONENTE DE RENDERIZAÇÃO DA PROVA ANTIGA (WORD)
  // ==========================================
  const renderOldExamDocument = (answersMap, onSelectAnswer, showFeedback) => {
    const renderVFButtons = (itemId, correctAnswer, explanation) => {
      const userVal = answersMap[itemId];
      const isAnswered = userVal !== undefined;
      const isCorrect = isAnswered && userVal === correctAnswer;

      return (
        <div className="space-y-3 mt-3">
          <div className="flex flex-wrap gap-3">
            {[
              { label: '( V ) Verdadeiro', value: true },
              { label: '( F ) Falso', value: false }
            ].map((opt) => {
              const selected = userVal === opt.value;
              let btnClass =
                'border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200';

              if (showFeedback && isAnswered) {
                if (opt.value === correctAnswer) {
                  btnClass = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-bold';
                } else if (selected && opt.value !== correctAnswer) {
                  btnClass = 'border-rose-500 bg-rose-500/20 text-rose-300 font-semibold';
                }
              } else if (selected) {
                btnClass = 'border-amber-400 bg-amber-500/20 text-amber-200 font-bold';
              }

              return (
                <button
                  key={String(opt.value)}
                  onClick={() => onSelectAnswer(itemId, opt.value)}
                  className={`px-4 py-2 rounded-lg border text-xs md:text-sm transition-all flex items-center gap-2 ${btnClass}`}
                >
                  <span>{opt.label}</span>
                  {showFeedback && isAnswered && opt.value === correctAnswer && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                  {showFeedback && isAnswered && selected && opt.value !== correctAnswer && (
                    <XCircle className="w-4 h-4 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {showFeedback && isAnswered && (
            <div
              className={`p-3.5 rounded-xl border text-xs md:text-sm leading-relaxed ${
                isCorrect
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              }`}
            >
              <div className="font-bold mb-1 flex items-center gap-1.5">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Correto! Gabarito oficial: {correctAnswer ? 'V (Verdadeiro)' : 'F (Falso)'}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Incorreto. Gabarito oficial: {correctAnswer ? 'V (Verdadeiro)' : 'F (Falso)'}</span>
                  </>
                )}
              </div>
              <p className="text-slate-300">{explanation}</p>
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="space-y-8">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {OLD_EXAM_METADATA.institution}
              </div>
              <h2 className="text-lg md:text-xl font-extrabold text-white">
                Verificação Final — {OLD_EXAM_METADATA.course}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm text-slate-300 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-500 font-semibold">Disciplina:</span>{' '}
              {OLD_EXAM_METADATA.discipline}
            </div>
            <div>
              <span className="text-slate-500 font-semibold">Valor da prova:</span> 10,00 pontos (66 itens)
            </div>
            <div className="md:col-span-2">
              <span className="text-slate-500 font-semibold">Instrutores:</span>{' '}
              {OLD_EXAM_METADATA.instructors}
            </div>
          </div>
        </div>

        <section className="space-y-4">
          <div className="bg-slate-900/90 border-l-4 border-blue-500 rounded-r-xl p-4">
            <h3 className="font-bold text-white text-base md:text-lg">
              1ª QUESTÃO — FALSO OU VERDADEIRO
            </h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Abaixo estão frases falsas e verdadeiras. Assinale nos itens ao lado com “F” as FALSAS e com “V” as VERDADEIRAS (Itens 01 a 21).
            </p>
          </div>

          <div className="space-y-4">
            {OLD_EXAM_PART1.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold shrink-0 mt-0.5">
                    {item.number}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm md:text-base text-slate-100 leading-relaxed">
                      {item.statement}
                    </p>
                    {renderVFButtons(item.id, item.answer, item.explanation)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="bg-slate-900/90 border-l-4 border-amber-500 rounded-r-xl p-4">
            <h3 className="font-bold text-white text-base md:text-lg">
              2ª QUESTÃO — JULGAMENTO DE ASSERTIVAS
            </h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Julgue os itens adiante e continue assinalando, em cada assertiva, se as afirmações constantes são falsas (F) ou verdadeiras (V) (Questões 22 a 30).
            </p>
          </div>

          <div className="space-y-6">
            {OLD_EXAM_PART2.map((q) => (
              <div
                key={q.number}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-lg space-y-5"
              >
                <div className="border-b border-slate-800 pb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-2">
                    Questão {q.number}
                  </span>
                  <p className="text-sm md:text-base text-slate-100 font-medium leading-relaxed">
                    {q.stem}
                  </p>
                </div>

                <div className="space-y-4">
                  {q.items.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/90"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="font-bold text-amber-400 text-sm md:text-base shrink-0">
                          {sub.letter}.
                        </span>
                        <div className="flex-1">
                          <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                            {sub.statement}
                          </p>
                          {renderVFButtons(sub.id, sub.answer, sub.explanation)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  // ==========================================
  // TELA INICIAL (4 MODOS + IDENTIFICAÇÃO DO USUÁRIO)
  // ==========================================
  if (mode === 'home') {
    const hasOngoingSimulado =
      simQuestions.length > 0 && !simFinished && Object.keys(simAnswers).length > 0;
    const hasOngoingOldSimulado =
      !oldSimFinished && Object.keys(oldSimAnswers).length > 0;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-5xl w-full space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 px-4 py-3 rounded-2xl">
            <div className="text-xs text-slate-400">
              {syncStatus === 'saved'
                ? 'Sincronizado na nuvem • Seu progresso está salvo.'
                : syncStatus === 'syncing'
                ? 'Sincronizando progresso...'
                : 'Progresso salvo localmente neste navegador.'}
            </div>
            {renderUserBadge()}
          </div>

          <div className="text-center space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
              1º CFO PMPR • Direito Aplicado à Atividade Policial
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Plataforma de Estudos & Simulados
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
              Todas as 200 questões do banco e as 66 assertivas da prova antiga foram elaboradas exclusivamente a partir do material oficial da disciplina.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400 px-1">
              Banco de Questões do Material (100 Verdadeiro/Falso + 100 Múltipla Escolha)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Estudo</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Todas as 200 questões com navegação por números, filtro por tema ou modalidade (V/F ou Múltipla Escolha) e <strong className="text-slate-200">correção comentada na hora</strong>.
                  </p>
                  {studyStats.totalAnswered > 0 && (
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                      <span>Progresso salvo:</span>
                      <span className="font-bold text-blue-400">
                        {studyStats.totalAnswered}/200 ({studyStats.percentage}% acertos)
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setMode('study')}
                  className="mt-5 w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <span>{studyStats.totalAnswered > 0 ? 'Continuar Estudo' : 'Abrir Estudo'}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <FileCheck2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Simulado</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Sorteia 30 questões aleatórias inéditas a cada abertura. Sem feedback imediato: <strong className="text-slate-200">nota e gabarito comentado apenas ao finalizar</strong>.
                  </p>
                  {hasOngoingSimulado && (
                    <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Em andamento:
                      </span>
                      <span className="font-bold">{Object.keys(simAnswers).length}/30 marcadas</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2">
                  <button
                    onClick={startNewSimulado}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Novo Simulado (30 Questões)</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  {hasOngoingSimulado && (
                    <button
                      onClick={() => setMode('simulado')}
                      className="w-full py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold transition-colors"
                    >
                      Retomar Simulado Anterior
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 px-1">
              Verificação Final • Prova Antiga (66 Assertivas Oficiais)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Estudo Prova Antiga</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Reprodução integral da prova (1ª Questão: itens 01 a 21; 2ª Questão: itens 22 a 30) mostrando <strong className="text-slate-200">na hora se acertou ou errou e a justificativa</strong>.
                  </p>
                  {oldStudyStats.totalAnswered > 0 && (
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                      <span>Progresso salvo:</span>
                      <span className="font-bold text-emerald-400">
                        {oldStudyStats.totalAnswered}/{oldStudyStats.total} ({oldStudyStats.correct} acertos)
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setMode('old_study')}
                  className="mt-5 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <span>
                    {oldStudyStats.totalAnswered > 0
                      ? 'Continuar Estudo Prova Antiga'
                      : 'Abrir Estudo Prova Antiga'}
                  </span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Simulado Prova Antiga</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Resolva a prova antiga completa em condições reais de avaliação. A <strong className="text-slate-200">nota (0 a 10) e o gabarito comentado são liberados apenas no final</strong>.
                  </p>
                  {hasOngoingOldSimulado && (
                    <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Em andamento:
                      </span>
                      <span className="font-bold">
                        {Object.keys(oldSimAnswers).length}/{OLD_EXAM_ALL_ITEMS.length} marcadas
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2">
                  <button
                    onClick={startNewOldSimulado}
                    className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Iniciar Simulado Prova Antiga</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  {hasOngoingOldSimulado && (
                    <button
                      onClick={() => setMode('old_simulado')}
                      className="w-full py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-semibold transition-colors"
                    >
                      Continuar Simulado Prova Antiga
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // MODO 1: ESTUDO (BANCO 200 QUESTÕES)
  // ==========================================
  if (mode === 'study') {
    const currentQuestion = filteredStudyQuestions[studyCurrentIndex];

    const handleSelectStudyAnswer = (questionId, value) => {
      setStudyAnswers((prev) => ({
        ...prev,
        [questionId]: value
      }));
    };

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
        <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMode('home')}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                title="Voltar ao Início"
              >
                <Home className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-bold text-white text-base md:text-lg">Modo Estudo</h1>
                <p className="text-xs text-slate-400">
                  {studyStats.totalAnswered}/200 respondidas • {studyStats.correct} acertos ({studyStats.percentage}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setStudyViewMode(studyViewMode === 'sequence' ? 'list' : 'sequence')}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-blue-300 border border-slate-700 flex items-center gap-1.5"
              >
                {studyViewMode === 'sequence' ? (
                  <>
                    <List className="w-4 h-4" />
                    <span>Ver Todas em Lista</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-4 h-4" />
                    <span>Responder em Sequência</span>
                  </>
                )}
              </button>

              <button
                onClick={resetStudyProgress}
                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
                title="Zerar progresso salvo"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {renderUserBadge()}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Modalidade
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Todas (200)' },
                    { id: 'vf', label: 'Verdadeiro ou Falso (100)' },
                    { id: 'mc', label: 'Múltipla Escolha (100)' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setStudyTypeFilter(tab.id);
                        setStudyCurrentIndex(0);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        studyTypeFilter === tab.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Tema / Disciplina
                </label>
                <select
                  value={studyThemeFilter}
                  onChange={(e) => {
                    setStudyThemeFilter(e.target.value);
                    setStudyCurrentIndex(0);
                  }}
                  className="w-full md:w-64 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  {THEMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {studyViewMode === 'sequence' && filteredStudyQuestions.length > 0 && (
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">
                    Navegação rápida ({filteredStudyQuestions.length} questões filtradas):
                  </span>
                  <span className="text-xs font-semibold text-blue-400">
                    Questão {studyCurrentIndex + 1} de {filteredStudyQuestions.length}
                  </span>
                </div>
                <div className="max-h-28 overflow-y-auto flex flex-wrap gap-1.5 pr-1">
                  {filteredStudyQuestions.map((q, idx) => {
                    const ans = studyAnswers[q.id];
                    const isCurrent = idx === studyCurrentIndex;
                    let pillClass = 'bg-slate-800 text-slate-400 border-slate-700';

                    if (ans !== undefined) {
                      pillClass =
                        ans === q.answer
                          ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
                          : 'bg-rose-600/30 text-rose-300 border-rose-500/50';
                    }
                    if (isCurrent) {
                      pillClass += ' ring-2 ring-blue-400 font-bold text-white';
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => setStudyCurrentIndex(idx)}
                        className={`w-8 h-8 rounded-md text-xs border transition-all ${pillClass}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {filteredStudyQuestions.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              Nenhuma questão encontrada para os filtros selecionados.
            </div>
          ) : studyViewMode === 'sequence' ? (
            <div className="space-y-4">
              {renderQuestionCard(
                currentQuestion,
                studyAnswers[currentQuestion.id],
                handleSelectStudyAnswer,
                true,
                studyCurrentIndex + 1
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStudyCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={studyCurrentIndex === 0}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  onClick={() =>
                    setStudyCurrentIndex((prev) =>
                      Math.min(filteredStudyQuestions.length - 1, prev + 1)
                    )
                  }
                  disabled={studyCurrentIndex === filteredStudyQuestions.length - 1}
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
                >
                  <span>Próxima</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredStudyQuestions.map((q, idx) =>
                renderQuestionCard(q, studyAnswers[q.id], handleSelectStudyAnswer, true, idx + 1)
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  // ==========================================
  // MODO 2: SIMULADO (30 QUESTÕES ALEATÓRIAS)
  // ==========================================
  if (mode === 'simulado') {
    const handleSelectSimAnswer = (questionId, value) => {
      if (simFinished) return;
      setSimAnswers((prev) => ({
        ...prev,
        [questionId]: value
      }));
    };

    const simScore = (() => {
      let correct = 0;
      simQuestions.forEach((q) => {
        if (simAnswers[q.id] === q.answer) correct++;
      });
      return {
        correct,
        total: simQuestions.length,
        grade: simQuestions.length > 0 ? ((correct / simQuestions.length) * 10).toFixed(2) : '0.00'
      };
    })();

    const currentSimQuestion = simQuestions[simCurrentIndex];

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
        <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMode('home')}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                title="Voltar ao Início"
              >
                <Home className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-bold text-amber-400 text-base md:text-lg">
                  Modo Simulado • 30 Questões Aleatórias
                </h1>
                <p className="text-xs text-slate-400">
                  {Object.keys(simAnswers).length} de {simQuestions.length} respondidas
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!simFinished ? (
                <button
                  onClick={() => {
                    const unanswered = simQuestions.length - Object.keys(simAnswers).length;
                    const msg =
                      unanswered > 0
                        ? `Ainda faltam ${unanswered} questões em branco. Deseja finalizar o simulado assim mesmo?`
                        : 'Deseja finalizar o simulado e conferir sua nota?';
                    if (window.confirm(msg)) {
                      setSimFinished(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold transition-colors"
                >
                  Finalizar Simulado
                </button>
              ) : (
                <button
                  onClick={startNewSimulado}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs md:text-sm font-bold flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Novo Simulado Aleatório</span>
                </button>
              )}

              {renderUserBadge()}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
          {simFinished && (
            <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 text-center space-y-3 shadow-xl">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">Resultado do Simulado</h2>
              <div className="flex flex-wrap justify-center gap-6 pt-2">
                <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400 uppercase">Acertos</div>
                  <div className="text-2xl font-bold text-emerald-400">
                    {simScore.correct} / {simScore.total}
                  </div>
                </div>
                <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400 uppercase">Nota Final (0 a 10)</div>
                  <div className="text-2xl font-bold text-amber-400">{simScore.grade}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 pt-2">
                Confira abaixo a revisão completa com o gabarito comentado de todas as 30 questões sorteadas.
              </p>
            </div>
          )}

          {!simFinished && currentSimQuestion ? (
            <>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex flex-wrap gap-1.5">
                  {simQuestions.map((q, idx) => {
                    const answered = simAnswers[q.id] !== undefined;
                    const isCurrent = idx === simCurrentIndex;
                    return (
                      <button
                        key={q.id}
                        onClick={() => setSimCurrentIndex(idx)}
                        className={`w-8 h-8 rounded-md text-xs font-semibold border transition-all ${
                          answered
                            ? 'bg-blue-600/30 text-blue-200 border-blue-500/50'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        } ${isCurrent ? 'ring-2 ring-amber-400 text-white' : ''}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {renderQuestionCard(
                currentSimQuestion,
                simAnswers[currentSimQuestion.id],
                handleSelectSimAnswer,
                false,
                simCurrentIndex + 1
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setSimCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={simCurrentIndex === 0}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  onClick={() =>
                    setSimCurrentIndex((prev) => Math.min(simQuestions.length - 1, prev + 1))
                  }
                  disabled={simCurrentIndex === simQuestions.length - 1}
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-sm font-bold flex items-center gap-2"
                >
                  <span>Próxima</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {simQuestions.map((q, idx) =>
                renderQuestionCard(q, simAnswers[q.id], () => {}, true, idx + 1)
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  // ==========================================
  // MODO 3: ESTUDO PROVA ANTIGA (FEEDBACK NA HORA)
  // ==========================================
  if (mode === 'old_study') {
    const handleSelectOldStudy = (itemId, val) => {
      setOldStudyAnswers((prev) => ({
        ...prev,
        [itemId]: val
      }));
    };

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
        <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMode('home')}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                title="Voltar ao Início"
              >
                <Home className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-bold text-emerald-400 text-base md:text-lg">
                  Estudo Prova Antiga • Verificação Final
                </h1>
                <p className="text-xs text-slate-400">
                  {oldStudyStats.totalAnswered}/{oldStudyStats.total} respondidas •{' '}
                  {oldStudyStats.correct} acertos (gabarito imediato)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetOldStudyProgress}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-xs font-semibold text-slate-300 hover:text-rose-300 border border-slate-700 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Zerar Respostas</span>
              </button>

              {renderUserBadge()}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 md:p-6">
          {renderOldExamDocument(oldStudyAnswers, handleSelectOldStudy, true)}
        </main>
      </div>
    );
  }

  // ==========================================
  // MODO 4: SIMULADO PROVA ANTIGA (NOTA SÓ NO FINAL)
  // ==========================================
  const handleSelectOldSim = (itemId, val) => {
    if (oldSimFinished) return;
    setOldSimAnswers((prev) => ({
      ...prev,
      [itemId]: val
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMode('home')}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
              title="Voltar ao Início"
            >
              <Home className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-bold text-purple-400 text-base md:text-lg">
                Simulado Prova Antiga • Verificação Final
              </h1>
              <p className="text-xs text-slate-400">
                {Object.keys(oldSimAnswers).length} de {OLD_EXAM_ALL_ITEMS.length} itens marcados
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!oldSimFinished ? (
              <button
                onClick={() => {
                  const unanswered =
                    OLD_EXAM_ALL_ITEMS.length - Object.keys(oldSimAnswers).length;
                  const msg =
                    unanswered > 0
                      ? `Ainda faltam ${unanswered} assertivas em branco. Deseja finalizar a prova e calcular sua nota agora?`
                      : 'Deseja finalizar o Simulado da Prova Antiga e conferir sua nota?';
                  if (window.confirm(msg)) {
                    setOldSimFinished(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold transition-colors"
              >
                Finalizar Prova
              </button>
            ) : (
              <button
                onClick={startNewOldSimulado}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs md:text-sm font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Refazer Simulado Prova Antiga</span>
              </button>
            )}

            {renderUserBadge()}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
        {oldSimFinished && (
          <div className="bg-slate-900 border border-purple-500/40 rounded-2xl p-6 text-center space-y-3 shadow-xl">
            <div className="w-14 h-14 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              Resultado — Verificação Final (Prova Antiga)
            </h2>
            <div className="flex flex-wrap justify-center gap-6 pt-2">
              <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400 uppercase">Nº de Acertos</div>
                <div className="text-2xl font-bold text-emerald-400">
                  {oldSimStats.correct} / {oldSimStats.total}
                </div>
              </div>
              <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400 uppercase">Nota Final (Valor 10,00)</div>
                <div className="text-2xl font-bold text-purple-400">{oldSimStats.grade}</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Role abaixo para conferir a correção completa item por item com o gabarito oficial comentado.
            </p>
          </div>
        )}

        {renderOldExamDocument(oldSimAnswers, handleSelectOldSim, oldSimFinished)}

        {!oldSimFinished && (
          <div className="pt-4 flex justify-end">
            <button
              onClick={() => {
                const unanswered =
                  OLD_EXAM_ALL_ITEMS.length - Object.keys(oldSimAnswers).length;
                const msg =
                  unanswered > 0
                    ? `Ainda faltam ${unanswered} assertivas em branco. Deseja finalizar a prova e calcular sua nota agora?`
                    : 'Deseja finalizar o Simulado da Prova Antiga e conferir sua nota?';
                if (window.confirm(msg)) {
                  setOldSimFinished(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg transition-colors"
            >
              Finalizar Prova e Ver Nota ({Object.keys(oldSimAnswers).length}/
              {OLD_EXAM_ALL_ITEMS.length} respondidas)
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
