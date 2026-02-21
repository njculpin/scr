export default {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    width: { type: 'number' },
    height: { type: 'number' },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          x: { type: 'number' },
          y: { type: 'number' },
          z: { type: 'number' },
          color: { type: 'string' },
          threeY: { type: 'number' },
          fourY: { type: 'number' },
          sixY: { type: 'number' },
          eightY: { type: 'number' },
        },
      },
    },
  },
  required: ['id'],
} as const
