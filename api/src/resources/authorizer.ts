import { AWS } from '@serverless/typescript'

const AuthorizerResources: AWS['resources']['Resources'] = {
  GatewayResponseDefault4XX: {
    Type: 'AWS::ApiGateway::GatewayResponse',
    Properties: {
      ResponseParameters: {
        'gatewayresponse.header.Access-Control-Allow-Origin':
          "'${env:ALLOWED_ORIGIN}'",
        'gatewayresponse.header.Access-Control-Allow-Headers':
          "'Content-Type,X-Amz-Security-Token,Authorization'",
      },
      ResponseType: 'DEFAULT_4XX',
      RestApiId: { Ref: 'ApiGatewayRestApi' },
    },
  },
}

export default AuthorizerResources
