import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PianoFlyerCanvas, THEME_OPTIONS } from './components/PianoFlyerCanvas';
import type {
  HostContext,
  HostTier,
  PaperSize,
  PianoStyle,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  instructor: string;
  skill1: string;
  skill2: string;
  skill3: string;
  schedule: string;
  showCallout: boolean;
  calloutText: string;
  ctaLabel: string;
  phone: string;
  contactHandle: string;
  pianoStyle: PianoStyle;
  showClefs: boolean;
  showKeyBackdrop: boolean;
  showTearOffStrip: boolean;
  tearOffTitle: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'modern-piano-lessons-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  headlineTop: 'PIANO',
  headlineBottom: 'LESSONS',
  tagline: 'Develop Your Piano Skills With Us!',
  instructor: 'WITH MRS. OLIVIA WILSON',
  skill1: 'Harmony Lessons',
  skill2: 'Improvisation',
  skill3: 'Chord Mastery',
  schedule: 'EVERY MONDAY & TUESDAY',
  showCallout: false,
  calloutText: 'All Ages & Levels · First 30-Min Trial Lesson Free',
  ctaLabel: 'JOIN NOW',
  phone: '(555) 234-8910',
  contactHandle: '@oliviapianostudio',
  pianoStyle: 'upright',
  showClefs: true,
  showKeyBackdrop: true,
  showTearOffStrip: false,
  tearOffTitle: 'Piano Lessons · Olivia',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function readString(
  raw: Record<string, unknown>,
  key: keyof FlyerFormState,
  fallback: string,
  maxLen: number
): string {
  const val = raw[key];
  return typeof val === 'string' ? val.slice(0, maxLen) : fallback;
}

function readBoolean(
  raw: Record<string, unknown>,
  key: keyof FlyerFormState,
  fallback: boolean
): boolean {
  const val = raw[key];
  return typeof val === 'boolean' ? val : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;
  const pianoStyle: PianoStyle =
    raw.pianoStyle === 'upright' || raw.pianoStyle === 'grand'
      ? raw.pianoStyle
      : defaults.pianoStyle;

  return {
    headlineTop: readString(raw, 'headlineTop', defaults.headlineTop, 22),
    headlineBottom: readString(raw, 'headlineBottom', defaults.headlineBottom, 22),
    tagline: readString(raw, 'tagline', defaults.tagline, 64),
    instructor: readString(raw, 'instructor', defaults.instructor, 48),
    skill1: readString(raw, 'skill1', defaults.skill1, 26),
    skill2: readString(raw, 'skill2', defaults.skill2, 26),
    skill3: readString(raw, 'skill3', defaults.skill3, 26),
    schedule: readString(raw, 'schedule', defaults.schedule, 48),
    showCallout: readBoolean(raw, 'showCallout', defaults.showCallout),
    calloutText: readString(raw, 'calloutText', defaults.calloutText, 64),
    ctaLabel: readString(raw, 'ctaLabel', defaults.ctaLabel, 18),
    phone: readString(raw, 'phone', defaults.phone, 24),
    contactHandle: readString(raw, 'contactHandle', defaults.contactHandle, 34),
    pianoStyle,
    showClefs: readBoolean(raw, 'showClefs', defaults.showClefs),
    showKeyBackdrop: readBoolean(raw, 'showKeyBackdrop', defaults.showKeyBackdrop),
    showTearOffStrip: readBoolean(raw, 'showTearOffStrip', defaults.showTearOffStrip),
    tearOffTitle: readString(raw, 'tearOffTitle', defaults.tearOffTitle, 28),
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawHeadline: string): string {
  const slug = rawHeadline
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

interface ToggleRowProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

function ToggleRow({ id, label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span className="block text-xs font-medium text-slate-800 leading-snug">
          {label}
        </span>
        <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">
          {description}
        </span>
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
          checked
            ? 'bg-slate-900 border-slate-900'
            : 'bg-slate-200 border-slate-300 hover:bg-slate-300/80'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5.5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    headlineTop,
    headlineBottom,
    tagline,
    instructor,
    skill1,
    skill2,
    skill3,
    schedule,
    showCallout,
    calloutText,
    ctaLabel,
    phone,
    contactHandle,
    pianoStyle,
    showClefs,
    showKeyBackdrop,
    showTearOffStrip,
    tearOffTitle,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default piano lessons copy, US Letter paper size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const combinedHeadline = `${headlineTop} ${headlineBottom}`.trim();
    const filename = toSafeFilename(
      combinedHeadline ? `${combinedHeadline} flyer` : ''
    );
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Flyer Headline & Copy */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Flyer Headline &amp; Copy
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/22
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={22}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="PIANO"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-bottom" className="text-xs font-medium text-slate-700">
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineBottom.length}/22
              </span>
            </div>
            <input
              id="headline-bottom"
              type="text"
              value={headlineBottom}
              maxLength={22}
              onChange={(e) => updateFormField('headlineBottom', e.target.value)}
              placeholder="LESSONS"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-tagline" className="text-xs font-medium text-slate-700">
              Tagline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {tagline.length}/64
            </span>
          </div>
          <input
            id="flyer-tagline"
            type="text"
            value={tagline}
            maxLength={64}
            onChange={(e) => updateFormField('tagline', e.target.value)}
            placeholder="Develop Your Piano Skills With Us!"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-instructor" className="text-xs font-medium text-slate-700">
              Instructor or Studio
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instructor.length}/48
            </span>
          </div>
          <input
            id="flyer-instructor"
            type="text"
            value={instructor}
            maxLength={48}
            onChange={(e) => updateFormField('instructor', e.target.value)}
            placeholder="WITH MRS. OLIVIA WILSON"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">
              Lesson Highlights (up to 3)
            </span>
            <span className="text-[11px] text-slate-400 font-tabular">
              Shown separated by dashes
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            <input
              aria-label="Lesson highlight 1"
              type="text"
              value={skill1}
              maxLength={26}
              onChange={(e) => updateFormField('skill1', e.target.value)}
              placeholder="Harmony Lessons"
              className={INPUT_CLASS}
            />
            <input
              aria-label="Lesson highlight 2"
              type="text"
              value={skill2}
              maxLength={26}
              onChange={(e) => updateFormField('skill2', e.target.value)}
              placeholder="Improvisation"
              className={INPUT_CLASS}
            />
            <input
              aria-label="Lesson highlight 3"
              type="text"
              value={skill3}
              maxLength={26}
              onChange={(e) => updateFormField('skill3', e.target.value)}
              placeholder="Chord Mastery"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-schedule" className="text-xs font-medium text-slate-700">
              Lesson Schedule
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {schedule.length}/48
            </span>
          </div>
          <input
            id="flyer-schedule"
            type="text"
            value={schedule}
            maxLength={48}
            onChange={(e) => updateFormField('schedule', e.target.value)}
            placeholder="EVERY MONDAY & TUESDAY"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Offer & Contact Banner */}
      <section aria-labelledby="section-contact" className="space-y-3.5">
        <h2 id="section-contact" className="text-xs font-semibold text-slate-900">
          2. Offer &amp; Contact Banner
        </h2>

        <ToggleRow
          id="toggle-callout"
          label="Pricing / Trial Lesson Callout"
          description="Add a subtle line above the bottom banner for rates or free trials"
          checked={showCallout}
          onChange={(next) => updateFormField('showCallout', next)}
        />

        {showCallout ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-callout" className="text-xs font-medium text-slate-700">
                Callout Text
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {calloutText.length}/64
              </span>
            </div>
            <input
              id="flyer-callout"
              type="text"
              value={calloutText}
              maxLength={64}
              onChange={(e) => updateFormField('calloutText', e.target.value)}
              placeholder="All Ages & Levels · First 30-Min Trial Lesson Free"
              className={INPUT_CLASS}
            />
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="flyer-cta" className="text-xs font-medium text-slate-700">
                CTA Label
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ctaLabel.length}/18
              </span>
            </div>
            <input
              id="flyer-cta"
              type="text"
              value={ctaLabel}
              maxLength={18}
              onChange={(e) => updateFormField('ctaLabel', e.target.value)}
              placeholder="JOIN NOW"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="flyer-phone" className="text-xs font-medium text-slate-700">
                Phone Number
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {phone.length}/24
              </span>
            </div>
            <input
              id="flyer-phone"
              type="text"
              value={phone}
              maxLength={24}
              onChange={(e) => updateFormField('phone', e.target.value)}
              placeholder="(555) 234-8910"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-handle" className="text-xs font-medium text-slate-700">
              Website, Email, or Social Handle
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactHandle.length}/34
            </span>
          </div>
          <input
            id="flyer-handle"
            type="text"
            value={contactHandle}
            maxLength={34}
            onChange={(e) => updateFormField('contactHandle', e.target.value)}
            placeholder="@oliviapianostudio"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Piano Artwork & Layout Options */}
      <section aria-labelledby="section-artwork" className="space-y-3.5">
        <h2 id="section-artwork" className="text-xs font-semibold text-slate-900">
          3. Piano Artwork &amp; Layout
        </h2>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">
            Piano Illustration
          </span>
          <div
            role="group"
            aria-label="Piano illustration style"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'upright', label: 'Upright Piano' },
                { id: 'grand', label: 'Grand Piano' },
              ] as const
            ).map((option) => {
              const active = pianoStyle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('pianoStyle', option.id)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5 pt-0.5">
          <ToggleRow
            id="toggle-clefs"
            label="Decorative Treble Clefs"
            description="Show stylized treble clefs flanking the piano illustration"
            checked={showClefs}
            onChange={(next) => updateFormField('showClefs', next)}
          />

          <ToggleRow
            id="toggle-backdrop"
            label="Piano Key Backdrop"
            description="Subtle repeating keyboard pattern along the flyer edges"
            checked={showKeyBackdrop}
            onChange={(next) => updateFormField('showKeyBackdrop', next)}
          />

          <ToggleRow
            id="toggle-tearoff"
            label="Bottom Tear-Off Contact Strip"
            description="Adds 6 dashed cut-and-tear contact tabs for bulletin boards"
            checked={showTearOffStrip}
            onChange={(next) => updateFormField('showTearOffStrip', next)}
          />
        </div>

        {showTearOffStrip ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="tearoff-title" className="text-xs font-medium text-slate-700">
                Tear-Off Tab Label
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {tearOffTitle.length}/28
              </span>
            </div>
            <input
              id="tearoff-title"
              type="text"
              value={tearOffTitle}
              maxLength={28}
              onChange={(e) => updateFormField('tearOffTitle', e.target.value)}
              placeholder="Piano Lessons · Olivia"
              className={INPUT_CLASS}
            />
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–65 lb (90–176 gsm) matte stock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Select &ldquo;Actual Size&rdquo; in your PDF viewer so the piano illustration, capsule
          banner, and 36 pt safe margins align accurately.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Match Paper to Posting Style
          </strong>
          Use 32–65 lb matte cardstock for studio walls or windows, or lighter 24–28 lb paper when
          enabling bottom tear-off contact tabs.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Pre-Cut Tear-Off Tabs
          </strong>
          When using the optional tear-off strip, snip along each vertical dashed line up to the
          horizontal cut guide before posting on boards.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Modern Piano Lessons Flyer Maker"
      toolSubtitle="Customize headlines, piano art, lesson details, tabs & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PianoFlyerCanvas
          headlineTop={headlineTop}
          headlineBottom={headlineBottom}
          tagline={tagline}
          instructor={instructor}
          skill1={skill1}
          skill2={skill2}
          skill3={skill3}
          schedule={schedule}
          showCallout={showCallout}
          calloutText={calloutText}
          ctaLabel={ctaLabel}
          phone={phone}
          contactHandle={contactHandle}
          pianoStyle={pianoStyle}
          showClefs={showClefs}
          showKeyBackdrop={showKeyBackdrop}
          showTearOffStrip={showTearOffStrip}
          tearOffTitle={tearOffTitle}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
