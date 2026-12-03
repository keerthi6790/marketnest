export { MiordrEventsClient } from './client';
export type {
  AttributionData,
  ConsentState,
  ContextType,
  EventContext,
  EventEnvelope,
  MiordrEventName,
  MiordrEventsConfig,
  PlatformEventName,
  StorefrontEventName,
} from './types';

import { MiordrEventsClient } from './client';
import type { MiordrEventsConfig } from './types';

export function createMiordrClient(config: MiordrEventsConfig): MiordrEventsClient {
  return new MiordrEventsClient(config);
}
