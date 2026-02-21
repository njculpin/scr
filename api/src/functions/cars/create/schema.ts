export default {
  type: 'object',
  properties: {
    id: { type: 'string' },
    walletAdress: { type: 'string' },
    bodies: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          colors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                face: { type: 'string' },
                hex: { type: 'string' },
              },
            },
          },
          one: {
            type: 'array',
            items: { type: 'number' },
          },
          two: {
            type: 'array',
            items: { type: 'number' },
          },
          three: {
            type: 'array',
            items: { type: 'number' },
          },
          four: {
            type: 'array',
            items: { type: 'number' },
          },
          five: {
            type: 'array',
            items: { type: 'number' },
          },
          six: {
            type: 'array',
            items: { type: 'number' },
          },
          seven: {
            type: 'array',
            items: { type: 'number' },
          },
          eight: {
            type: 'array',
            items: { type: 'number' },
          },
        },
      },
    },
    wheels: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          colors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                face: { type: 'string' },
                hex: { type: 'string' },
              },
            },
          },
          axis: { type: 'string' },
          radius: { type: 'string' },
          rotation: {
            type: 'array',
            items: { type: 'number' },
          },
          position: {
            type: 'array',
            items: { type: 'number' },
          },
        },
      },
    },
  },
  required: ['id'],
} as const
