// Deterministic food safety rules & capacity/allocation formulas
// Rules decide, AI assists — AI never overrides a safety gate.

export const SAFETY_OUTCOMES = {
  ACCEPT: {
    code: 'ACCEPT',
    label: 'ACCEPT',
    className: 'badge-accept',
    description: 'All hard gates pass. Proceed to matching.',
  },
  RESTRICT: {
    code: 'RESTRICT',
    label: 'RESTRICT',
    className: 'badge-restrict',
    description: 'Feasible only with conditions: cooler box, smaller quantity, shorter window.',
  },
  REJECT: {
    code: 'REJECT',
    label: 'REJECT',
    className: 'badge-reject',
    description: 'A hard gate fails: time, storage, transport or safety. Reason shown.',
  },
  REVIEW: {
    code: 'REVIEW',
    label: 'REVIEW',
    className: 'badge-review',
    description: 'Information missing or uncertain. A trained human decides.',
  },
};

export function evaluateDonationSafety(donation) {
  const { category, dateType, hoursRemaining, storage, condition, batchNumber } = donation;

  if (hoursRemaining <= 0) {
    return {
      outcome: 'REJECT',
      reason:
        dateType === 'USE-BY'
          ? 'Use-by deadline has passed. Food is deemed unsafe and cannot be distributed.'
          : 'Usable window has expired before collection can be completed.',
      nextStep: 'Do not list. Safely dispose or compost according to store policy.',
      requiredHandling: 'Blocked by hard safety gate (expired deadline).',
    };
  }

  if (condition === 'Damaged / unsealed') {
    return {
      outcome: 'REJECT',
      reason: 'Packaging is damaged or unsealed, failing hygiene and contamination gates.',
      nextStep: 'Withdraw item from donation flow.',
      requiredHandling: 'Not eligible for redistribution.',
    };
  }

  if (!batchNumber || batchNumber.trim() === '') {
    return {
      outcome: 'REVIEW',
      reason: 'Batch number or traceability code is missing. A trained reviewer must verify before listing.',
      nextStep: 'Add batch number or submit to human safety review queue.',
      requiredHandling:
        category === 'Chilled dairy' || category === 'Frozen meat'
          ? 'Cool transport required · deliver before deadline · receiver needs cold storage'
          : 'Clean dry transport · deliver before deadline',
    };
  }

  if (hoursRemaining <= 3 && (category === 'Chilled dairy' || category === 'Frozen meat')) {
    return {
      outcome: 'RESTRICT',
      reason: `Only ${hoursRemaining}h remaining for temperature-sensitive ${category.toLowerCase()}.`,
      nextStep: 'Restrict to nearby recipients with verified cold storage and insulated cooler box.',
      requiredHandling: 'Insulated cooler box mandatory · shorter collection window · FCFS with quotas',
    };
  }

  return {
    outcome: 'ACCEPT',
    reason: `Sealed, ${storage.toLowerCase()}, ${dateType.toLowerCase()} not passed (${hoursRemaining}h usable), enough time for allocation.`,
    nextStep: 'Find suitable recipients and transport.',
    requiredHandling:
      category === 'Chilled dairy'
        ? 'Cool transport required · deliver before use-by · receiver needs fridge space'
        : category === 'Frozen meat'
          ? 'Freezer transport required · receiver needs freezer & prep capacity'
          : 'Clean covered crates · deliver within window',
  };
}

// Quantity formulas from Round 1 Proposal (Page 5):
// Estimated Demand = N × P × M
// Maximum Allocatable = MIN(Recommended, Recipient Storage Capacity, Available Donation)
export function calculateAllocationCap({ peopleServed, portionsPerMeal, mealsBeforeDeadline, storageCapacity, availableQty }) {
  const estimatedDemand = peopleServed * portionsPerMeal * mealsBeforeDeadline;
  const maxAllocatable = Math.min(estimatedDemand, storageCapacity, availableQty);
  return {
    estimatedDemand,
    maxAllocatable,
  };
}

export function recommendAllocationMode(category, hoursRemaining) {
  if (hoursRemaining <= 4 || category === 'Bakery items') {
    return {
      recommended: 'fcfs',
      reason: 'Very short usable window. Capped, time-stamped requests prevent waste.',
    };
  }
  if (hoursRemaining >= 36) {
    return {
      recommended: 'hybrid',
      reason: 'Large window / high stock. Reserve 50% for verified organisations and release remainder.',
    };
  }
  return {
    recommended: 'timed',
    reason: 'Enough time for a request window. Weighs need, fit, capacity, distance, fairness.',
  };
}
