import { handlerPath } from '@libs/handler-resolver'

export default {
  handler: `${handlerPath(__dirname)}/handler.main`,
  events: [
    {
      http: {
        method: 'post',
        path: 'upload/model',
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
