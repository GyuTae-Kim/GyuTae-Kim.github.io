/** First-party GA4 adapter. Never pass file names, model data, URLs or exception text to events. */
export type AnalyticsTool = 'portfolio' | 'dwgdxf' | 'nc' | 'step' | 'skp' | 'ifc';
export type InputKind = 'local' | 'sample' | 'url';
export type OpenError = 'size_limit' | 'read_error' | 'fetch_error' | 'unsupported' | 'empty' | 'parse_error';
export type ExportFormat = 'png' | 'jpg' | 'bmp' | 'pdf' | 'svg' | 'dxf' | 'dwg';
export type ContentGroup = '포트폴리오' | '프로젝트' | '연구' | 'OpenCAD 소개' | 'OpenCAD 가이드' | 'OpenCAD 앱' | '개발 노트' | '연락' | '오류';

const HOST = 'gyutae-kim.github.io';
const CONSENT_KEY = 'opencad.analytics-consent.v1';
/**
 * OpenCAD 앱 시작 화면 광고(opencad-site-kit/ads)와 함께 쓰는 열쇠. 포트폴리오에는 광고가 없다.
 * 이 탭이 포트폴리오의 OpenCAD 밖 쪽(홈·프로젝트·연구·노트·연락)을 보았다 — 그 세션 동안 앱에도 광고가 없다.
 * 앱 광고는 이 동의 선택을 함께 따른다: 수집 안 함이면 끔(그때 광고 사이트 쿠키도 지운다)
 */
const ADS_QUIET_KEY = 'opencad.ads-quiet.v1';
const PATHS: Record<AnalyticsTool, string> = { portfolio: '/', dwgdxf: '/opencad-dwgdxf/', nc: '/opencad-nc/', step: '/opencad-step/', skp: '/opencad-skp/', ifc: '/opencad-ifc/' };
const TITLES: Record<AnalyticsTool, string> = { portfolio: '포트폴리오 | 홈', dwgdxf: 'OpenCAD | DWG/DXF 캐드', nc: 'OpenCAD | NC 뷰어', step: 'OpenCAD | STEP 뷰어', skp: 'OpenCAD | SKP 뷰어', ifc: 'OpenCAD | IFC 뷰어' };
const FORMATS = new Set(['skp', 'step', 'stp', 'p21', 'stpz', 'stpx', 'zip', 'gz', 'dxf', 'dwg', 'nc', 'gcode', 'ngc', 'h', 'mpr']);
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let localize = (value: string): string => value;
let active: { id: string; tool: AnalyticsTool } | undefined;
let started = false;
// Legacy "denied" keeps its original meaning: no Google requests at all.
type Consent = 'granted' | 'limited' | 'denied' | null;
let consent: Consent = null;
let pagePath = '/';
let pageTitle = TITLES.portfolio;
let pageGroup: ContentGroup = '포트폴리오';
let pageReferrer = '';
let lastPage = '';
let pageReady = false;
let vitalsStarted = false;
let internal = false;

const GUIDE_KEYS = new Set(['open-dwg-dxf', 'measure-export', 'open-step-stp', 'open-skp', 'check-nc-toolpath', 'choose-cad-format']);
const ENTRY_POINTS = new Set(['hub_shortcut', 'format_table']);
export function navigationEvent(href: string, entryPoint?: string): { name: string; params: Record<string, string> } | undefined {
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || url.hostname !== HOST) return undefined;
    const path = url.pathname.replace(/\/(?:en|ja|zh-CN|de)\/?$/, '/');
    // A tool page inside an app (opencad-site-kit tool pages) opens that app.
    const app = path.replace(/^(\/opencad-dwgdxf\/)(?:dwg-version-converter|dwg-pdf-converter|autocad-commands|wechat)\/?$|^(\/opencad-step\/)(?:step-stl-converter|standard-parts)\/?$|^(\/opencad-skp\/)skp-stl-converter\/?$|^(\/opencad-ifc\/)ifc-csv-converter\/?$|^(\/opencad-nc\/)gcode-dictionary\/?$/, '$1$2$3$4$5');
    const target = (Object.keys(PATHS) as AnalyticsTool[]).find(key => key !== 'portfolio' && app.replace(/\/$/, '') === PATHS[key].replace(/\/$/, ''));
    if (target) {
      const params: Record<string, string> = { target_tool: target, launch_mode: url.searchParams.has('sample') ? 'sample' : url.searchParams.has('open') ? 'url' : 'empty' };
      if (entryPoint && ENTRY_POINTS.has(entryPoint)) params['entry_point'] = entryPoint;
      return { name: 'viewer_open', params };
    }
    const guide = url.pathname.replace(/^\/(en|ja|zh-CN|de)(?=\/)/, '').match(/^\/opencad\/guides\/([^/]+)\/?$/)?.[1];
    if (guide && GUIDE_KEYS.has(guide)) return { name: 'guide_open', params: { guide_key: guide } };
  } catch { /* Only public, allowlisted navigation identities are measured. */ }
  return undefined;
}

/** Recruiter contact intent: only the channel is measured, never the address or message. */
export function contactEvent(href: string): { name: string; params: Record<string, string> } | undefined {
  try {
    const url = new URL(href);
    if (url.protocol === 'mailto:') return { name: 'contact_open', params: { contact_method: 'email' } };
    if (url.protocol === 'https:' && url.hostname === 'github.com' && /^\/GyuTae-Kim\/?$/i.test(url.pathname)) return { name: 'contact_open', params: { contact_method: 'github' } };
  } catch { /* Not a contact link. */ }
  return undefined;
}

const INTERNAL_KEY = 'opencad.analytics-internal.v1';
/**
 * Owner and QA visits are tagged `traffic_type=internal` so the GA4 "Internal
 * Traffic" data filter can drop them. `#ga-internal=on|off` marks this browser
 * (shared with the apps on the same origin); a `utm_source=qa` link marks only
 * the current tab.
 */
export function internalTraffic(search: string, hash: string, store: { local?: Storage; session?: Storage } = {}): boolean {
  try {
    const local = store.local ?? localStorage;
    const session = store.session ?? sessionStorage;
    const toggle = /^#(?:.*&)?ga-internal=(on|off)(?:&|$)/.exec(hash)?.[1];
    if (toggle === 'on') local.setItem(INTERNAL_KEY, '1');
    if (toggle === 'off') { local.removeItem(INTERNAL_KEY); session.removeItem(INTERNAL_KEY); }
    if (new URLSearchParams(search).get('utm_source')?.toLowerCase() === 'qa') session.setItem(INTERNAL_KEY, '1');
    return local.getItem(INTERNAL_KEY) === '1' || session.getItem(INTERNAL_KEY) === '1';
  } catch { return false; }
}

/** Keep campaign slugs, excluding user-supplied file/URL parameters and fragments. */
export function campaignQuery(search: string): string {
  const out = new URLSearchParams();
  const input = new URLSearchParams(search);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = input.get(key);
    if (value && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(value)) out.set(key, value);
  }
  return out.toString() ? `?${out}` : '';
}

function referrer(): string {
  try { return new URL(document.referrer).origin; } catch { return ''; }
}

function fields(): Record<string, string> {
  const pageLanguage = location.pathname.match(/\/(en|ja|zh-CN|de)(?:\/|$)/)?.[1] ?? 'ko';
  return { tool: active!.tool, page_title: pageTitle, content_group: pageGroup, page_language: pageLanguage, page_location: `https://${HOST}${pagePath}${consent === 'granted' ? campaignQuery(location.search) : ''}`, page_referrer: consent === 'granted' ? pageReferrer : '', ...(internal ? { traffic_type: 'internal' } : {}) };
}

function send(name: string, params: Record<string, string | number> = {}, context?: Record<string, string>): void {
  if (consent !== 'granted' || !started || !active) return;
  try { (window as AnalyticsWindow).gtag?.('event', name, { ...params, ...(context ?? fields()), send_to: active.id }); } catch { /* Analytics never interrupts CAD. */ }
}

function startVitals(): void {
  if (vitalsStarted || consent !== 'granted' || !started || !pageReady) return;
  vitalsStarted = true;
  // Standard document metrics belong to the initial route, including callbacks
  // fired after an Angular navigation. Never send element selectors or file URLs.
  const initialPage = fields();
  import('web-vitals').then(({ onLCP, onINP, onCLS }) => {
    const report = (metric: { name: string; value: number; delta: number; id: string; rating: string }): void => {
      if (!['LCP', 'INP', 'CLS'].includes(metric.name) || !Number.isFinite(metric.value)) return;
      send('web_vital', { metric_name: metric.name, metric_value: metric.value, metric_delta: metric.delta, metric_id: metric.id, metric_rating: metric.rating }, initialPage);
    };
    onLCP(report); onINP(report); onCLS(report);
  }).catch(() => { /* Optional telemetry never interrupts the page. */ });
}

function pageView(): void {
  if (!started || !active || !pageReady || (consent !== 'granted' && consent !== 'limited')) return;
  startVitals();
  if (lastPage === pagePath) return;
  const w = window as AnalyticsWindow;
  // Also pin automatic engagement/session events to public titles and locations.
  try {
    w.gtag?.('set', fields());
  } catch { return; }
  try { w.gtag?.('event', 'page_view', { ...fields(), send_to: active.id }); } catch { return; }
  lastPage = pagePath;
}

function start(): void {
  if (!active || started || (consent !== 'granted' && consent !== 'limited')) return;
  const w = window as AnalyticsWindow;
  w.dataLayer ??= [];
  w.gtag ??= function (..._args: unknown[]): void { w.dataLayer!.push(arguments); };
  w.gtag('consent', 'default', { analytics_storage: consent === 'granted' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.gtag('set', { ...fields(), allow_google_signals: false, allow_ad_personalization_signals: false, ads_data_redaction: true, url_passthrough: false });
  // Configure once per document. Route metadata lives in global set/event parameters.
  w.gtag('config', active.id, { send_page_view: false, cookie_domain: HOST, cookie_path: '/', allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.id = 'opencad-ga4';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${active.id}`;
  document.head.append(script);
  started = true;
  pageView();
}

function storedConsent(value: string | null): Consent {
  return value === 'granted' || value === 'limited' || value === 'denied' ? value : null;
}

function choice(): Consent {
  try { return storedConsent(localStorage.getItem(CONSENT_KEY)); } catch { return null; }
}

function choose(value: Consent, persist = true): void {
  if (persist) {
    try { if (value) localStorage.setItem(CONSENT_KEY, value); else localStorage.removeItem(CONSENT_KEY); } catch { /* Session-only choice. */ }
  }
  const previous = consent;
  consent = value;
  const collecting = value === 'granted' || value === 'limited';
  (window as unknown as Record<string, unknown>)[`ga-disable-${active!.id}`] = !collecting;
  if (value !== 'granted') {
    for (const cookie of document.cookie.split(';')) {
      const key = cookie.trim().split('=')[0]!;
      // 수집 안 함이면 앱에서 받은 광고의 사이트 쿠키도 지운다(거절은 _ga만 — 앱 광고는 거절에도 보인다)
      if (/^_ga(?:_|$)/.test(key) || (value === 'denied' && /^(?:__gads|__gpi|__eoi)$/.test(key))) {
        document.cookie = `${key}=; Max-Age=0; path=/; domain=${HOST}`;
        document.cookie = `${key}=; Max-Age=0; path=/`;
      }
    }
  }
  if (started && previous !== value) {
    try {
      const w = window as AnalyticsWindow;
      w.gtag?.('set', fields());
      w.gtag?.('consent', 'update', { analytics_storage: value === 'granted' ? 'granted' : 'denied' });
    } catch { /* Blocked tag. */ }
  }
  if (collecting) { start(); pageView(); }
  // Do not echo storage events to other tabs or create an extra page_view on a setting change.
  controls(value === null);
}

function controls(expanded: boolean): void {
  document.getElementById('opencad-analytics-choice')?.remove();
  if (!expanded) return;
  const box = document.createElement('aside');
  box.id = 'opencad-analytics-choice';
  box.setAttribute('aria-label', localize('방문 통계 설정'));
  box.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:10000;box-sizing:border-box;width:340px;max-width:calc(100vw - 24px);padding:10px;border:1px solid #888;border-radius:6px;background:Canvas;color:CanvasText;font:13px/1.5 system-ui;box-shadow:0 2px 8px #0002';
  const button = (label: string, run: () => void): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = localize(label);
    b.style.cssText = 'margin:4px;padding:6px 10px;font:inherit;cursor:pointer';
    b.addEventListener('click', run);
    return b;
  };
  const text = document.createElement('p');
  text.style.margin = '0 0 6px';
  text.textContent = localize('허용하면 쿠키로 유입·기능 통계를 수집합니다. 거절하면 쿠키 없이 기본 방문 신호만 Google Analytics로 전송합니다. 파일명·내용·입력 주소는 보내지 않습니다. 푸터나 앱 메뉴에서 변경할 수 있습니다.');
  box.append(text, button('허용', () => choose('granted')), button('거절 (기본 방문만)', () => choose('limited')), button('수집 안 함', () => choose('denied')));
  document.body.append(box);
}

export function refreshAnalyticsSettings(): void {
  if (typeof document !== 'undefined' && document.getElementById('opencad-analytics-choice')) controls(true);
}

/** Reopen from a normal footer/menu, without a persistent floating button. */
export function showAnalyticsSettings(): void {
  if (active) controls(true);
}

/** Published pages only; no Google request until the visitor makes a choice. */
export function initAnalytics(id: string, tool: AnalyticsTool, translate: (value: string) => string = value => value): void {
  localize = translate;
  try { initialize(id, tool); } catch { /* Tracking failures never prevent opening the app. */ }
}

function initialize(id: string, tool: AnalyticsTool): void {
  if (typeof window === 'undefined' || active || location.hostname !== HOST || location.protocol !== 'https:' || !/^G-[A-Z0-9]+$/.test(id)) return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl || nav.doNotTrack === '1') return;
  active = { id, tool };
  internal = internalTraffic(location.search, location.hash);
  pagePath = PATHS[tool]; pageTitle = TITLES[tool];
  pageGroup = tool === 'portfolio' ? '포트폴리오' : 'OpenCAD 앱';
  pageReferrer = referrer();
  pageReady = tool !== 'portfolio';
  choose(choice(), false);
  window.addEventListener('storage', (event) => {
    if (event.key === CONSENT_KEY || event.key === null) choose(event.key === null ? null : storedConsent(event.newValue), false);
  });
  document.addEventListener('click', (event) => {
    const link = (event.target instanceof Element ? event.target.closest('a[href]') : null) as HTMLAnchorElement | null;
    if (!link) return;
    try {
      const url = new URL(link.href);
      const navigation = navigationEvent(link.href, link.dataset['analyticsEntry']) ?? contactEvent(link.href);
      if (navigation) send(navigation.name, navigation.params);
      else if (url.hostname === 'github.com' && /^\/GyuTae-Kim\/(?:opencad-(?:dwgdxf|nc|step|skp|ifc|viewer3d)|GyuTae-Kim.github.io)\/?$/i.test(url.pathname)) {
        const repo = url.pathname.split('/')[2]!.toLowerCase();
        send('source_open', { target_tool: repo.startsWith('opencad-') ? repo.slice(8) : 'portfolio' });
      }
    } catch { /* Non-HTTP links are irrelevant. */ }
  });
}

/** Call after SEO updates on an Angular navigation; never pass document-specific titles. */
/** OpenCAD 소개·가이드(/opencad…)가 아닌 포트폴리오 쪽: 이 탭에서 여는 OpenCAD 앱에도 광고를 보이지 않는다 */
export function quietForAds(path: string): boolean {
  return !/^\/(?:(?:en|ja|zh-CN|de)\/)?opencad(?:[/-]|$)/.test(path);
}

export function trackPage(path: string, title: string, group: ContentGroup = '포트폴리오'): void {
  if (!active || active.tool !== 'portfolio') return;
  const nextPath = path.startsWith('/') ? path.split(/[?#]/)[0]! : '/404';
  if (quietForAds(nextPath)) { try { sessionStorage.setItem(ADS_QUIET_KEY, '1'); } catch { /* 저장소를 못 쓰면 앞 페이지 주소로만 거른다 */ } }
  if (pageReady && pagePath !== nextPath) pageReferrer = `https://${HOST}${pagePath}`;
  pagePath = nextPath;
  pageTitle = title;
  pageGroup = group;
  pageReady = true;
  pageView();
}

export interface OpenAttempt { success(): void; error(code: OpenError): void }
export function beginOpen(input: InputKind, format: string): OpenAttempt {
  const safeFormat = FORMATS.has(format.toLowerCase()) ? format.toLowerCase() : 'other';
  const startAt = performance.now();
  const params = { input_kind: input, file_format: safeFormat };
  let done = false;
  send('file_open_start', params);
  return {
    success(): void {
      if (done) return; done = true;
      send(input === 'sample' ? 'sample_open_success' : 'file_open_success', { ...params, duration_ms: Math.min(3_600_000, Math.max(0, Math.round(performance.now() - startAt))) });
    },
    error(code): void {
      if (done) return; done = true;
      send(input === 'sample' ? 'sample_open_error' : 'file_open_error', { ...params, error_code: code });
    },
  };
}

export function trackExport(format: ExportFormat): void { send('export_complete', { export_format: format }); }
