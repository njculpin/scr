export default {
  type: 'object',
  properties: {
    filename: { type: 'string' },
  },
  required: ['filename'],
} as const
