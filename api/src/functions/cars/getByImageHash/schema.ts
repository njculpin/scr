export default {
  type: 'object',
  properties: {
    id: { type: 'string' },
    walletAdress: { type: 'string' },
    category: { type: 'string' },
    brand: { type: 'string' },
    sku: { type: 'string' },
    name: { type: 'string' },
    description: { type: 'string' },
    bodyId: { type: 'string' },
    chassisId: { type: 'string' },
    engineId: { type: 'string' },
    suspensionId: { type: 'string' },
    rearWheelId: { type: 'string' },
    frontWheelId: { type: 'string' },
    upgradeIds: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: ['id'],
} as const
