export default {
  type: 'object',
  properties: {
    id: { type: 'string' },
    walletAddress: { type: 'string' },
    status: { type: 'string' },
    name: { type: 'string' },
    imageUrl: { type: 'string' },
    tokenURI: { type: 'string' },
    tokenId: { type: 'string' },
    primaryColor: { type: 'string' },
    secondaryColor: { type: 'string' },
    history: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          admin: { type: 'boolean' },
          comment: { type: 'string' },
          date: { type: 'string' },
        },
      },
    },
  },
  required: ['id'],
} as const
