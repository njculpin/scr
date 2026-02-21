import { handlerPath } from '@libs/handler-resolver'

export default {
  handler: `${handlerPath(__dirname)}/handler.main`,
  events: [
    {
      http: {
        method: 'get',
        path: 'cars/imagehash/{id}',
        cors: true,
        authorizer: {
          name: 'authorizer',
          resultTtlInSeconds: 0,
          type: 'REQUEST',
          identitySource: 'method.request.header.X-Amz-Security-Token',
        },
      },
    },
  ],
}
