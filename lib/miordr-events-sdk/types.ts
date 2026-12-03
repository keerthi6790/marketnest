export type ContextType = 'platform' | 'storefront';

export type PlatformEventName =
  | 'landing_page_view'
  | 'pricing_page_view'
  | 'template_gallery_view'
  | 'template_preview'
  | 'signup_started'
  | 'signup_completed'
  | 'onboarding_started'
  | 'store_created'
  | 'template_selected'
  | 'product_created'
  | 'payment_configured'
  | 'store_published'
  | 'subscription_started'
  | 'subscription_cancelled';

export type StorefrontEventName =
  | 'page_view'
  | 'collection_view'
  | 'product_view'
  | 'search_performed'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'checkout_started'
  | 'payment_initiated'
  | 'payment_failed'
  | 'purchase_completed'
  | 'review_submitted';

export type MiordrEventName = PlatformEventName | StorefrontEventName;

export interface ConsentState {
  analytics: boolean;
}

export interface AttributionData {
  referrer?: string | null;
  landing_page?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  first_touch_source?: string | null;
  last_non_direct_source?: string | null;
}

export interface EventContext {
  context_type: ContextType;
  store_id?: string | null;
  session_id: string;
  anonymous_id: string;
  customer_id?: string | null;
  user_id?: string | null;
  device_type?: 'mobile' | 'desktop' | 'tablet';
  user_agent?: string | null;
  is_internal?: boolean;
  attribution?: AttributionData;
}

export interface EventEnvelope {
  event_id: string;
  event_name: MiordrEventName;
  event_version: number;
  context: EventContext;
  properties: Record<string, unknown>;
  timestamp: string;
  consent: ConsentState;
}

export interface MiordrEventsConfig {
  endpoint: string;
  contextType: ContextType;
  storeId?: string | null;
  customerId?: string | null;
  userId?: string | null;
  isInternal?: boolean;
  consent?: ConsentState;
  flushIntervalMs?: number;
  maxBatchSize?: number;
}
