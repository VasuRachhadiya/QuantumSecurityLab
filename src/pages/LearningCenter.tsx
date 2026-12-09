import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Search,
  XCircle,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { GlassCard } from '@/components/common/GlassCard';
import { TopicDiagram } from '@/components/visualizations/TopicDiagram';
import { LEARNING_MODULES } from '@/data/lessons';
import type { LessonTrack } from '@/types/learning';
import { cn } from '@/utils/cn';

const TRACK_FILTERS: Array<'All' | LessonTrack> = [
  'All',
  'Foundations',
  'Classical Crypto',
  'Quantum Mechanics & QKD',
  'Post-Quantum',
];

export function LearningCenter() {
  const [searchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(() => {
    const requested = searchParams.get('module');
    return LEARNING_MODULES.some((m) => m.id === requested)
      ? (requested as string)
      : LEARNING_MODULES[0]!.id;
  });
  const [trackFilter, setTrackFilter] = useState<'All' | LessonTrack>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    const requested = searchParams.get('module');
    if (requested && LEARNING_MODULES.some((m) => m.id === requested)) {
      setSelectedId(requested);
    }
  }, [searchParams]);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_MODULES.filter((mod) => {
      if (trackFilter !== 'All' && mod.track !== trackFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.simpleExplanation.toLowerCase().includes(q) ||
        mod.terminology.some((t) => t.term.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, trackFilter]);

  const activeModule =
    LEARNING_MODULES.find((m) => m.id === selectedId) ?? LEARNING_MODULES[0]!;

  const completedCount = useMemo(
    () =>
      LEARNING_MODULES.filter(
        (m) => selectedAnswers[m.id] === m.quiz.correctIndex
      ).length,
    [selectedAnswers]
  );

  const chosenAnswer = selectedAnswers[activeModule.id];
  const isAnswered = typeof chosenAnswer === 'number';
  const isCorrect = isAnswered && chosenAnswer === activeModule.quiz.correctIndex;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Progress */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <Badge tone="cyan">12 Structured Curriculum Modules</Badge>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
            Quantum &amp; Cryptography Learning Center
          </h1>
          <p className="max-w-2xl text-base text-[var(--qsl-text-secondary)]">
            Beginner-friendly explanations paired with technical depth, real-world examples,
            interactive diagrams, glossary terms, and self-check quizzes.
          </p>
        </div>

        <GlassCard padding="sm" className="min-w-[230px] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[var(--qsl-text-secondary)]">Quiz Mastery Progress</span>
            <span className="font-mono text-[var(--qsl-cyan)]">
              {completedCount} / {LEARNING_MODULES.length}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--qsl-bg-elevated)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--qsl-cyan)] to-[var(--qsl-violet)] transition-all duration-300"
              style={{ width: `${(completedCount / LEARNING_MODULES.length) * 100}%` }}
            />
          </div>
        </GlassCard>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter modules by track">
          {TRACK_FILTERS.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setTrackFilter(track)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                trackFilter === track
                  ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                  : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)] hover:border-[var(--qsl-border-hover)]'
              )}
            >
              {track}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--qsl-text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="module-search" className="sr-only">
            Search curriculum modules
          </label>
          <input
            id="module-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter topics or terms..."
            className="h-9 w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] pl-9 pr-3 text-sm text-[var(--qsl-text-primary)] placeholder:text-[var(--qsl-text-muted)] focus:border-[var(--qsl-cyan)] focus:outline-none"
          />
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Sidebar Topic Index */}
        <aside aria-label="Module List" className="space-y-2">
          {filteredModules.length === 0 ? (
            <GlassCard padding="sm" className="text-center space-y-2">
              <p className="text-xs text-[var(--qsl-text-muted)]">No modules match your search.</p>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setTrackFilter('All');
                  setSearchQuery('');
                }}
              >
                Show All 12 Topics
              </Button>
            </GlassCard>
          ) : (
            filteredModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const quizPassed = selectedAnswers[mod.id] === mod.quiz.correctIndex;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedId(mod.id)}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer',
                    active
                      ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)]/55'
                      : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/80 hover:border-[var(--qsl-border-hover)]'
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold',
                      quizPassed
                        ? 'bg-[var(--qsl-emerald)]/20 text-[var(--qsl-emerald)]'
                        : active
                        ? 'bg-[var(--qsl-cyan)] text-[#04101E]'
                        : 'bg-[var(--qsl-bg-elevated)] text-[var(--qsl-text-muted)]'
                    )}
                  >
                    {quizPassed ? '✓' : mod.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[var(--qsl-text-primary)]">
                      {mod.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--qsl-text-muted)]">
                      {mod.track} · {mod.readingMinutes} min
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Active Module Content */}
        <article className="space-y-6">
          <GlassCard padding="lg" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--qsl-border)] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="cyan">Module {activeModule.number} of 12</Badge>
                  <Badge tone="violet">{activeModule.track}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--qsl-text-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeModule.readingMinutes} min read
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)] sm:text-3xl">
                  {activeModule.title}
                </h2>
              </div>

              <Link to={activeModule.relatedLabPath}>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  {activeModule.relatedLabLabel}
                </Button>
              </Link>
            </div>

            {/* 1. Simple Explanation */}
            <section className="space-y-2">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--qsl-cyan)]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Simple Explanation</span>
              </h3>
              <p className="text-base leading-relaxed text-[var(--qsl-text-primary)]">
                {activeModule.simpleExplanation}
              </p>
            </section>

            {/* 2. Technical Explanation */}
            <section className="space-y-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-violet)]">
                Technical Explanation
              </h3>
              <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
                {activeModule.technicalExplanation}
              </p>
            </section>

            {/* 3. Practical Example */}
            <section className="space-y-2 rounded-xl border border-[var(--qsl-emerald)]/30 bg-[var(--qsl-emerald)]/8 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-emerald)]">
                Practical Example
              </h3>
              <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
                {activeModule.practicalExample}
              </p>
            </section>

            {/* 4. Diagram / Visualization */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-text-secondary)]">
                Visual Concept Diagram
              </h3>
              <TopicDiagram type={activeModule.diagramType} />
              <p className="text-xs text-[var(--qsl-text-muted)]">{activeModule.diagramCaption}</p>
            </section>

            {/* 5. Important Terminology */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-text-secondary)]">
                Important Terminology
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {activeModule.terminology.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--qsl-cyan)]">
                      {item.term}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--qsl-text-muted)]">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Knowledge Quiz */}
            <section className="space-y-3 rounded-2xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--qsl-violet)]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>Knowledge Check Quiz</span>
              </div>
              <p className="text-sm font-semibold text-[var(--qsl-text-primary)]">
                {activeModule.quiz.question}
              </p>

              <div className="space-y-2">
                {activeModule.quiz.options.map((option, optionIdx) => {
                  const isChosen = chosenAnswer === optionIdx;
                  const isRightOption = optionIdx === activeModule.quiz.correctIndex;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [activeModule.id]: optionIdx,
                        }))
                      }
                      className={cn(
                        'flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer',
                        !isAnswered &&
                          'border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)]/60 hover:border-[var(--qsl-border-hover)]',
                        isAnswered &&
                          isRightOption &&
                          'border-[var(--qsl-emerald)]/60 bg-[var(--qsl-emerald)]/12 text-[var(--qsl-text-primary)]',
                        isAnswered &&
                          isChosen &&
                          !isRightOption &&
                          'border-[var(--qsl-rose)]/60 bg-[var(--qsl-rose)]/12 text-[var(--qsl-text-primary)]',
                        isAnswered &&
                          !isChosen &&
                          !isRightOption &&
                          'border-[var(--qsl-border)] opacity-60'
                      )}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-[var(--qsl-text-muted)]">
                        {String.fromCharCode(65 + optionIdx)}.{' '}
                      </span>
                      <span className="flex-1">{option}</span>
                      {isAnswered && isRightOption && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[var(--qsl-emerald)]"
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isChosen && !isRightOption && (
                        <XCircle
                          className="h-4 w-4 shrink-0 text-[var(--qsl-rose)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={cn(
                    'rounded-xl border p-3.5 text-xs leading-relaxed',
                    isCorrect
                      ? 'border-[var(--qsl-emerald)]/40 bg-[var(--qsl-emerald)]/10 text-[var(--qsl-text-primary)]'
                      : 'border-[var(--qsl-amber)]/40 bg-[var(--qsl-amber)]/10 text-[var(--qsl-text-primary)]'
                  )}
                >
                  <strong>{isCorrect ? 'Correct: ' : 'Explanation: '}</strong>
                  {activeModule.quiz.explanation}
                </div>
              )}
            </section>

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={activeModule.number === 1}
                onClick={() => {
                  const prev = LEARNING_MODULES.find((m) => m.number === activeModule.number - 1);
                  if (prev) setSelectedId(prev.id);
                }}
              >
                Previous Topic
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={activeModule.number === LEARNING_MODULES.length}
                onClick={() => {
                  const next = LEARNING_MODULES.find((m) => m.number === activeModule.number + 1);
                  if (next) setSelectedId(next.id);
                }}
              >
                Next Topic
              </Button>
            </div>
          </GlassCard>
        </article>
      </div>
    </div>
  );
}
