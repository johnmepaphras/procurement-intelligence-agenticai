import { Feedback, ParsedRule } from '@/types/entities';

export const mockFeedback: Feedback[] = [
  {
    id: 'fb-001',
    consolidationId: 'cg-001',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    feedbackText: 'Only consolidate identical valve types - don\'t mix ball valves with gate valves',
    parsedRules: [
      {
        id: 'rule-001',
        type: 'constraint',
        description: 'Restrict consolidation to matching valve categories',
        confidence: 94,
        parameters: { category: 'valve_type', match: 'exact' },
      },
    ],
    status: 'applied',
    appliedBy: 'System',
    appliedAt: '2024-01-16',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'fb-002',
    consolidationId: 'cg-002',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    feedbackText: 'Don\'t wait more than 5 days for consolidation window',
    parsedRules: [
      {
        id: 'rule-002',
        type: 'timing',
        description: 'Set maximum consolidation wait period',
        confidence: 98,
        parameters: { max_days: 5, unit: 'days' },
      },
    ],
    status: 'applied',
    appliedBy: 'System',
    appliedAt: '2024-01-14',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'fb-003',
    consolidationId: 'cg-004',
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    feedbackText: 'Prefer suppliers with existing contracts for this plant',
    parsedRules: [
      {
        id: 'rule-003',
        type: 'preference',
        description: 'Prioritize contracted vendors per facility',
        confidence: 87,
        parameters: { priority: 'contracted_vendors', scope: 'plant' },
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'fb-004',
    consolidationId: 'cg-001',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    feedbackText: 'Group items by delivery region to reduce shipping costs',
    parsedRules: [
      {
        id: 'rule-004',
        type: 'grouping',
        description: 'Enable regional delivery clustering',
        confidence: 91,
        parameters: { group_by: 'delivery_region', optimize: 'shipping_cost' },
      },
    ],
    status: 'applied',
    appliedBy: 'Admin',
    appliedAt: '2024-01-12',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'fb-005',
    consolidationId: 'cg-005',
    userId: 'usr-001',
    userName: 'Sarah Chen',
    userRole: 'admin',
    feedbackText: 'Chemicals require hazmat certification - only use approved vendors',
    parsedRules: [
      {
        id: 'rule-005',
        type: 'constraint',
        description: 'Require hazmat vendor certification for chemicals',
        confidence: 96,
        parameters: { certification: 'hazmat', required: 'yes' },
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

export const getFeedbackById = (id: string): Feedback | undefined => {
  return mockFeedback.find((f) => f.id === id);
};

export const getFeedbackByConsolidation = (consolidationId: string): Feedback[] => {
  return mockFeedback.filter((f) => f.consolidationId === consolidationId);
};
