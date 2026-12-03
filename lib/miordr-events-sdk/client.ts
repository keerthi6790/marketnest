import type {
  AttributionData,
  ConsentState,
  EventEnvelope,
  MiordrEventName,
  MiordrEventsConfig,
} from './types';

const ANON_STORAGE_KEY = 'miordr_anon_id';
const SESSION_STORAGE_KEY = 'miordr_session_id';
const FIRST_TOUCH_KEY = 'miordr_first_touch_v1';
const LAST_NON_DIRECT_KEY = 'miordr_last_non_direct_v1';
const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function safeStorageGet(storage: 'local' | 'session', key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    return store.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(storage: 'local' | 'session', key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    store.setItem(key, value);
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

function detectDeviceType(): 'mobile' | 'desktop' | 'tablet' {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) return 'mobile';
  return 'desktop';
}

function readPersistedTouch(key: string): string | null {
  const raw = safeStorageGet('local', key);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { source: string; expiresAt: number };
    if (Date.now() > parsed.expiresAt) return null;
    return parsed.source;
  } catch {
    return null;
  }
}

function writePersistedTouch(key: string, source: string): void {
  safeStorageSet(
    'local',
    key,
    JSON.stringify({ source, expiresAt: Date.now() + ATTRIBUTION_TTL_MS })
  );
}

function deriveSourceLabel(utmSource: string | null, referrer: string | null): string | null {
  if (utmSource) return utmSource;
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    if (typeof window !== 'undefined' && host === window.location.hostname.replace(/^www\./, '')) {
      return null;
    }
    return host || null;
  } catch {
    return null;
  }
}

export class MiordrEventsClient {
  private config: Required<
    Pick<MiordrEventsConfig, 'endpoint' | 'contextType' | 'flushIntervalMs' | 'maxBatchSize'>
  > &
    MiordrEventsConfig;
  private consent: ConsentState;
  private queue: EventEnvelope[] = [];
  private timer: ReturnType<typeof setInterval> | null = null;
  private initialized = false;

  constructor(config: MiordrEventsConfig) {
    this.config = {
      flushIntervalMs: 2000,
      maxBatchSize: 10,
      ...config,
    };
    this.consent = config.consent ?? { analytics: false };
    this.startLifecycleListeners();
  }

  private getAnonymousId(): string {
    let id = safeStorageGet('local', ANON_STORAGE_KEY);
    if (!id) {
      id = generateId('anon');
      safeStorageSet('local', ANON_STORAGE_KEY, id);
    }
    return id;
  }

  private getSessionId(): string {
    let id = safeStorageGet('session', SESSION_STORAGE_KEY);
    if (!id) {
      id = generateId('sess');
      safeStorageSet('session', SESSION_STORAGE_KEY, id);
    }
    return id;
  }

  private getAttribution(): AttributionData {
    if (typeof window === 'undefined') return {};
    const params = new URLSearchParams(window.location.search);
    const utm_source = params.get('utm_source');
    const utm_medium = params.get('utm_medium');
    const utm_campaign = params.get('utm_campaign');
    const utm_content = params.get('utm_content');
    const utm_term = params.get('utm_term');
    const referrer = typeof document !== 'undefined' && document.referrer ? document.referrer : null;
    const landing_page = window.location.pathname + window.location.search;

    const currentSource = deriveSourceLabel(utm_source, referrer);
    let firstTouch = readPersistedTouch(FIRST_TOUCH_KEY);
    if (!firstTouch) {
      firstTouch = currentSource || 'Direct';
      writePersistedTouch(FIRST_TOUCH_KEY, firstTouch);
    }

    let lastNonDirect = readPersistedTouch(LAST_NON_DIRECT_KEY);
    if (currentSource) {
      lastNonDirect = currentSource;
      writePersistedTouch(LAST_NON_DIRECT_KEY, lastNonDirect);
    }

    return {
      referrer,
      landing_page,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      first_touch_source: firstTouch,
      last_non_direct_source: lastNonDirect || firstTouch || 'Direct',
    };
  }

  private startLifecycleListeners(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    this.timer = setInterval(() => {
      void this.flush();
    }, this.config.flushIntervalMs);

    const flushOnHide = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        this.flushWithBeacon();
      }
    };
    window.addEventListener('visibilitychange', flushOnHide);
    window.addEventListener('pagehide', () => this.flushWithBeacon());
  }

  public setConsent(consent: ConsentState): void {
    this.consent = { ...consent };
    if (!this.consent.analytics) {
      this.queue = [];
    } else {
      void this.flush();
    }
  }

  public setStoreId(storeId: string | null): void {
    this.config.storeId = storeId;
  }

  public setIdentity(identity: { customerId?: string | null; userId?: string | null }): void {
    if (identity.customerId !== undefined) this.config.customerId = identity.customerId;
    if (identity.userId !== undefined) this.config.userId = identity.userId;
  }

  public track(
    eventName: MiordrEventName,
    properties: Record<string, unknown> = {},
    options?: { eventId?: string }
  ): void {
    if (!this.consent.analytics) {
      return;
    }

    const envelope: EventEnvelope = {
      event_id: options?.eventId || generateId('evt'),
      event_name: eventName,
      event_version: 1,
      context: {
        context_type: this.config.contextType,
        store_id: this.config.storeId ?? null,
        session_id: this.getSessionId(),
        anonymous_id: this.getAnonymousId(),
        customer_id: this.config.customerId ?? null,
        user_id: this.config.userId ?? null,
        device_type: detectDeviceType(),
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
        is_internal: this.config.isInternal ?? false,
        attribution: this.getAttribution(),
      },
      properties,
      timestamp: new Date().toISOString(),
      consent: { ...this.consent },
    };

    this.queue.push(envelope);

    if (this.queue.length >= this.config.maxBatchSize) {
      void this.flush();
    }
  }

  public async flush(): Promise<void> {
    if (!this.consent.analytics || this.queue.length === 0) return;

    const batch = this.queue.splice(0, 50);
    const base = this.config.endpoint.replace(/\/+$/, '');
    const url = batch.length === 1 ? `${base}/collect` : `${base}/batch`;
    const body = batch.length === 1 ? JSON.stringify(batch[0]) : JSON.stringify({ events: batch });

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      });
      if (!res.ok && res.status >= 500) {
        this.queue.unshift(...batch.slice(0, 50 - this.queue.length));
      }
    } catch {
      this.queue.unshift(...batch.slice(0, 50 - this.queue.length));
    }
  }

  public flushWithBeacon(): void {
    if (!this.consent.analytics || this.queue.length === 0) return;
    if (typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
      void this.flush();
      return;
    }

    const batch = this.queue.splice(0, 50);
    const base = this.config.endpoint.replace(/\/+$/, '');
    const url = batch.length === 1 ? `${base}/collect` : `${base}/batch`;
    const payload = batch.length === 1 ? JSON.stringify(batch[0]) : JSON.stringify({ events: batch });
    const blob = new Blob([payload], { type: 'application/json' });
    navigator.sendBeacon(url, blob);
  }

  public destroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
