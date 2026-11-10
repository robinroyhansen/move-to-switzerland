'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { ConversionLink } from '@/components/ConversionLink';
import { trackConversion } from '@/lib/analytics';
import type { ConversionCopy, QuizResultKey } from '@/lib/conversion-copy';
import { localeNames, swissArrivalLocales } from '@/i18n/config';

type QuestionKey = 'profile' | 'priority' | 'origin' | 'timeline';
type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

type Answers = Record<QuestionKey, string>;

const resultServices: Record<QuizResultKey, string[]> = {
  zug: ['residence-permits', 'company-formation', 'private-banking', 'full-coordination'],
  zurich: ['residence-permits', 'schooling', 'real-estate', 'private-banking'],
  schwyz: ['residence-permits', 'lump-sum-taxation', 'real-estate', 'full-coordination'],
  vaudGeneva: ['residence-permits', 'lump-sum-taxation', 'schooling', 'full-coordination'],
};

function getResultKey(answers: Answers): QuizResultKey {
  if (answers.priority === 'privacy') return 'schwyz';
  if (answers.origin === 'uk' && answers.priority === 'tax') return 'vaudGeneva';
  if (answers.profile === 'private-wealth' && answers.priority === 'tax') return 'vaudGeneva';
  if (answers.priority === 'schools' || answers.priority === 'urban') return 'zurich';
  return 'zug';
}

function getFitScore(answers: Answers, resultKey: QuizResultKey) {
  let score = 76;

  if (answers.timeline === 'urgent' || answers.timeline === 'under-3-months') score += 6;
  if (answers.priority === 'tax' || answers.priority === 'business') score += 5;
  if (answers.profile === 'family-office' || answers.profile === 'private-wealth') score += 4;
  if (resultKey === 'zug' && (answers.origin === 'uae' || answers.origin === 'gcc')) score += 4;
  if (resultKey === 'zurich' && (answers.priority === 'schools' || answers.priority === 'urban')) score += 4;
  if (resultKey === 'schwyz' && answers.priority === 'privacy') score += 5;
  if (resultKey === 'vaudGeneva' && answers.priority === 'tax') score += 4;

  return Math.min(score, 94);
}

function mapProfile(profile: string) {
  if (profile === 'family-office') return 'family-office';
  if (profile === 'entrepreneur') return 'entrepreneur';
  return 'private-individual';
}

function mapPrimaryGoal(answers: Answers) {
  if (answers.priority === 'tax') return 'tax-residency';
  if (answers.priority === 'business' || answers.profile === 'family-office') return 'company-family-office';
  if (answers.priority === 'schools') return 'settlement';
  return 'family-relocation';
}

type RelocationFitQuizProps = {
  quizCopy: ConversionCopy['quiz'];
};

export function RelocationFitQuiz({ quizCopy }: RelocationFitQuizProps) {
  const disclosureRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const openFromFragment = () => {
      if (window.location.hash !== '#relocation-fit') return;
      const disclosure = disclosureRef.current;
      if (!disclosure) return;
      disclosure.open = true;
      disclosure.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    openFromFragment();
    window.addEventListener('hashchange', openFromFragment);
    return () => window.removeEventListener('hashchange', openFromFragment);
  }, []);
  const locale = useLocale();
  const guideLocale = swissArrivalLocales.find((code) => code === locale) ?? 'en';
  const [answers, setAnswers] = useState<Answers>({
    profile: 'entrepreneur',
    priority: 'tax',
    origin: 'uae',
    timeline: '3-6-months',
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [startedAt] = useState(() => Date.now().toString());

  const resultKey = useMemo(() => getResultKey(answers), [answers]);
  const result = {
    ...quizCopy.results[resultKey],
    services: resultServices[resultKey],
  };
  const fitScore = useMemo(() => getFitScore(answers, resultKey), [answers, resultKey]);
  const selectedAnswerRows = useMemo(
    () =>
      quizCopy.questions.map((question) => ({
        label: question.label,
        value:
          question.options.find((option) => option.value === answers[question.key])?.label ??
          answers[question.key],
      })),
    [answers, quizCopy.questions]
  );

  function setAnswer(key: QuestionKey, value: string) {
    setAnswers((current) => ({ ...current, [key]: value }));
    trackConversion('quiz_answer_selected', {
      question: key,
      value,
    });
  }

  async function submitResult(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const payload = {
      name,
      email,
      country: quizCopy.originLabels[answers.origin],
      enquiryType: mapProfile(answers.profile),
      primaryGoal: mapPrimaryGoal(answers),
      timeline: answers.timeline,
      servicesNeeded: result.services,
      targetCanton: result.title,
      familySize: answers.profile === 'family' ? 'Family profile from relocation fit quiz' : '',
      existingAdvisors: 'not-sure',
      preferredContact: 'email',
      hearAbout: 'Relocation fit quiz',
      privacyConsent: 'yes',
      formStartedAt: startedAt,
      locale: document.documentElement.lang,
      pageUrl: window.location.href,
      referrer: document.referrer,
      message: [
        'Relocation fit quiz result request.',
        '',
        `Recommended path: ${result.title}`,
        `Summary: ${result.summary}`,
        `Profile: ${answers.profile}`,
        `Priority: ${answers.priority}`,
        `Origin: ${quizCopy.originLabels[answers.origin]}`,
        `Timeline: ${answers.timeline}`,
      ].join('\n'),
    };

    trackConversion('quiz_result_submit', {
      result: result.title,
      timeline: answers.timeline,
      origin: answers.origin,
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || quizCopy.error);
      }

      setStatus('success');
      setName('');
      setEmail('');
      trackConversion('quiz_result_success', {
        result: result.title,
      });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : quizCopy.error);
      trackConversion('quiz_result_error', {
        result: result.title,
      });
    }
  }

  return (
    <details ref={disclosureRef} id="relocation-fit" className="scroll-mt-24 border-y border-text-light/20">
      <summary className="py-6">
        <span>
          <span className="block text-sm font-medium text-gold">{quizCopy.eyebrow}</span>
          <span className="mt-2 block font-serif text-2xl font-semibold leading-snug text-text-light sm:text-3xl">{quizCopy.title}</span>
        </span>
      </summary>
    <section className="bg-navy pb-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
          <p className="max-w-[65ch] text-base leading-relaxed text-text-light/85">{quizCopy.description}</p>

          <div className="rounded-lg border border-gold/15 bg-text-light/[0.03] p-4 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {quizCopy.questions.map((question) => (
                <div key={question.key}>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-text-light/62">
                    {question.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {question.options.map((option) => {
                      const selected = answers[question.key] === option.value;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setAnswer(question.key, option.value)}
                          aria-pressed={selected}
                          className={`min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                            selected
                              ? 'border-gold bg-gold text-navy'
                              : 'border-text-light/20 text-text-light/72 hover:border-gold/70 hover:text-gold'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-md bg-cream p-5 text-charcoal sm:p-6">
              <div className="flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">{quizCopy.likelyRoute}</p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">{result.title}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-charcoal/72">{result.summary}</p>
                </div>
                <div className="shrink-0 rounded-full border border-gold/25 bg-white px-4 py-3 text-center shadow-sm sm:px-5 sm:py-4">
                  <p className="font-serif text-2xl font-semibold text-navy sm:text-3xl">{fitScore}%</p>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-navy/10">
                <div
                  className="h-full rounded-full bg-gold"
                  style={{ width: fitScore + '%' }}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {selectedAnswerRows.map((row) => (
                  <div key={row.label} className="rounded-sm border border-navy/8 bg-white px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/80">
                      {row.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-charcoal/70">{row.value}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={submitResult} className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={quizCopy.namePlaceholder}
                  aria-label={quizCopy.namePlaceholder}
                  autoComplete="name"
                  required
                  className="min-h-12 rounded-sm border border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder-charcoal/50 sm:text-sm"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={quizCopy.emailPlaceholder}
                  aria-label={quizCopy.emailPlaceholder}
                  autoComplete="email"
                  required
                  className="min-h-12 rounded-sm border border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder-charcoal/50 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="min-h-12 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-text-light transition-colors hover:bg-navy-light disabled:opacity-50"
                >
                  {status === 'sending' ? quizCopy.sending : quizCopy.sendPlan}
                </button>
              </form>

              {status === 'success' && (
                <p role="status" className="mt-3 text-sm text-green-800">{quizCopy.success}</p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-3 text-sm text-red-700">{errorMessage}</p>
              )}

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                <ConversionLink
                  href="/contact"
                  eventName="quiz_full_intake_click"
                  eventParams={{ result: result.title }}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
                >
                  {quizCopy.fullIntake}
                </ConversionLink>
                <ConversionLink
                  href="/swiss-arrival"
                  locale={guideLocale}
                  eventName="quiz_swiss_arrival_click"
                  eventParams={{ result: result.title }}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-charcoal/75 underline decoration-navy/20 underline-offset-4 hover:text-charcoal"
                >
                  {quizCopy.guide}{guideLocale !== locale && ` (${localeNames.en})`}
                </ConversionLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </details>
  );
}
