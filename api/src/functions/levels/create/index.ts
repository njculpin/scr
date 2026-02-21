import schema from './schema'
import { handlerPath } from '@libs/handler-resolver'

export default {
  handler: `${handlerPath(__dirname)}/handler.main`,
  events: [
    {
      http: {
        method: 'post',
        path: 'levels',
        cors: true,
        authorizer: {
          name: 'authorizer',
          resultTtlInSeconds: 0,
          type: 'REQUEST',
          identitySource: 'method.request.header.X-Amz-Security-Token',
        },
        request: {
          schemas: {
            'application/json': schema,
          },
        },
      },
    },
  ],
}
