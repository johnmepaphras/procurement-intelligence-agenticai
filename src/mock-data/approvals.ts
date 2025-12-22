import { Approval } from '@/types/entities';

export const mockApprovals: Approval[] = [
  {
    id: 'appr-001',
    consolidationId: 'cg-001',
    name: 'Industrial Valves Batch Q1',
    totalValue: 245000,
    confidenceScore: 92,
    requestedBy: 'Emily Johnson',
    requestedAt: '2024-01-18',
    reason: 'Value exceeds $200K threshold',
    prCount: 3,
    plants: ['PLANT-A', 'PLANT-B', 'PLANT-C'],
    priority: 'high',
    requiredLevel: 'manager',
    status: 'pending',
    lineItems: [
      { prId: 'pr-001', item: 'Ball Valve 4"', quantity: 50, plant: 'PLANT-A', value: 75000 },
      { prId: 'pr-002', item: 'Gate Valve 6"', quantity: 30, plant: 'PLANT-B', value: 90000 },
      { prId: 'pr-003', item: 'Check Valve 3"', quantity: 100, plant: 'PLANT-C', value: 80000 },
    ],
  },
  {
    id: 'appr-002',
    consolidationId: 'cg-002',
    name: 'Heavy Machinery Components',
    totalValue: 275000,
    confidenceScore: 88,
    requestedBy: 'Lisa Anderson',
    requestedAt: '2024-01-17',
    reason: 'Value exceeds $250K - requires manager approval',
    prCount: 2,
    plants: ['PLANT-A', 'PLANT-B'],
    priority: 'high',
    requiredLevel: 'manager',
    status: 'pending',
    lineItems: [
      { prId: 'pr-006', item: 'Hydraulic Pump', quantity: 10, plant: 'PLANT-A', value: 150000 },
      { prId: 'pr-007', item: 'Motor Assembly', quantity: 5, plant: 'PLANT-B', value: 125000 },
    ],
  },
  {
    id: 'appr-003',
    consolidationId: 'cg-004',
    name: 'Raw Materials Q1 Batch',
    totalValue: 90000,
    confidenceScore: 85,
    requestedBy: 'Mike Chen',
    requestedAt: '2024-01-16',
    reason: 'Value exceeds $50K - requires buyer approval',
    prCount: 2,
    plants: ['PLANT-A', 'PLANT-B'],
    priority: 'medium',
    requiredLevel: 'buyer',
    status: 'pending',
    lineItems: [
      { prId: 'pr-004', item: 'Steel Plates', quantity: 200, plant: 'PLANT-A', value: 48000 },
      { prId: 'pr-005', item: 'Aluminum Rods', quantity: 150, plant: 'PLANT-B', value: 42000 },
    ],
  },
  {
    id: 'appr-004',
    consolidationId: 'cg-005',
    name: 'Chemical Supplies Batch',
    totalValue: 89000,
    confidenceScore: 65,
    requestedBy: 'Sarah Williams',
    requestedAt: '2024-01-15',
    reason: 'Low AI confidence (65%) - manual review required',
    prCount: 2,
    plants: ['PLANT-B'],
    priority: 'medium',
    requiredLevel: 'buyer',
    status: 'pending',
    lineItems: [
      { prId: 'pr-008', item: 'Solvent A', quantity: 100, plant: 'PLANT-B', value: 35000 },
      { prId: 'pr-009', item: 'Catalyst B', quantity: 50, plant: 'PLANT-B', value: 54000 },
    ],
  },
  {
    id: 'appr-005',
    consolidationId: 'cg-003',
    name: 'Office Equipment Bundle',
    totalValue: 18000,
    confidenceScore: 96,
    requestedBy: 'Admin Team',
    requestedAt: '2024-01-08',
    reason: 'Under $50K - eligible for auto-approval',
    prCount: 1,
    plants: ['HQ'],
    priority: 'low',
    requiredLevel: 'auto',
    status: 'approved',
    lineItems: [
      { prId: 'pr-010', item: 'Office Monitors', quantity: 20, plant: 'HQ', value: 18000 },
    ],
    approvedBy: 'System',
    approvedAt: '2024-01-08',
  },
];

export const getApprovalById = (id: string): Approval | undefined => {
  return mockApprovals.find((a) => a.id === id);
};

export const getPendingApprovals = (): Approval[] => {
  return mockApprovals.filter((a) => a.status === 'pending');
};
