/**
 * Subscription & Entitlement boundary (Stage 12).
 *
 * All users default to the `'free'` tier until a trusted server-side
 * entitlement verification endpoint is configured and enabled.
 */

import { APP_ENV } from '@/constants/env';
import type { SubscriptionTier } from '@/types/models';

export interface SubscriptionEntitlement {
  tier: SubscriptionTier;
  verifiedServerSide: boolean;
  subscriptionsEnabled: boolean;
  statusNote: string;
}

export function getDefaultEntitlement(): SubscriptionEntitlement {
  return {
    tier: 'free',
    verifiedServerSide: false,
    subscriptionsEnabled: APP_ENV.enableSubscriptions,
    statusNote: APP_ENV.enableSubscriptions
      ? 'Awaiting server-side entitlement verification.'
      : 'PURANAH PLUS subscriptions are not yet active; core scriptures remain free.',
  };
}
