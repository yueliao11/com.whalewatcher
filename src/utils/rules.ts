import { OpportunityEvent, OpportunityCandidate } from '../types';

export const rulesEngine = {
  evaluate: (event: OpportunityEvent): OpportunityCandidate => {
    let score = 10;
    
    switch (event.type) {
      case 'SOL_MOMENTUM': score = 80; break;
      case 'TRENDING_POOL_SIGNAL': score = 70; break;
      case 'NEW_TOKEN_CANDIDATE': score = 40; break;
    }

    if (event.title.toUpperCase().includes('HOT')) score += 10;
    
    return {
      id: event.id,
      dedupKey: event.id, // simplified for mobile MVP
      eventId: event.id,
      baseScore: score,
      event
    };
  }
};
