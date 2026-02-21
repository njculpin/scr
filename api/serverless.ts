import type { AWS } from '@serverless/typescript'
import DynamoResources from 'src/resources/dynamodb'
import CognitoResources from 'src/resources/cognito'
import AuthorizerResources from 'src/resources/authorizer'
import S3Resources from 'src/resources/s3'
import * as functions from 'src/functions'

const serverlessConfiguration: AWS = {
  service: 'vcr-backend',
  frameworkVersion: '3',
  plugins: [
    'serverless-esbuild',
    'serverless-offline',
    'serverless-dynamodb-local',
  ],
  provider: {
    name: 'aws',
    runtime: 'nodejs14.x',
    region: 'us-west-2',
    versionFunctions: false,
    apiGateway: {
      minimumCompressionSize: 1024,
      shouldStartNameWithService: true,
    },
    environment: {
      AWS_NODEJS_CONNECTION_REUSE_ENABLED: '1',
      NODE_OPTIONS: '--enable-source-maps --stack-trace-limit=1000',
      CURRENT_ENV: "${opt:stage, self:provider.stage, 'local'}",
      VCR_TOKEN_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_TOKEN_TABLE",
      VCR_BRANDS_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_BRANDS_TABLE",
      VCR_CARS_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_CARS_TABLE",
      VCR_LEVELS_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_LEVELS_TABLE",
      VCR_PARTS_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_PARTS_TABLE",
      VCR_CARNAMES_TABLE:
        "${opt:stage, self:provider.stage, 'local'}.VCR_CARNAMES_TABLE",
      VCR_IMAGES_BUCKET: "${opt:stage, self:provider.stage, 'local'}.vcrimages",
      VCR_MODEL_BUCKET: "${opt:stage, self:provider.stage, 'local'}.vcrmodels",
      VCR_META_BUCKET: "${opt:stage, self:provider.stage, 'local'}.vcrmeta",
      FILEBASE_KEY: '${env:FILEBASE_KEY}',
      FILEBASE_SECRET: '${env:FILEBASE_SECRET}',
      ALLOWED_ORIGIN: '${env:ALLOWED_ORIGIN}',
    },
    iam: {
      role: {
        statements: [
          {
            Effect: 'Allow',
            Action: [
              'dynamodb:GetItem',
              'dynamodb:PutItem',
              'dynamodb:UpdateItem',
              'dynamodb:DeleteItem',
              'dynamodb:Query',
              'dynamodb:Scan',
            ],
            Resource: [
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_TOKEN_TABLE}',
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_BRANDS_TABLE}',
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_CARS_TABLE}',
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_LEVELS_TABLE}',
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_PARTS_TABLE}',
              'arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.VCR_CARNAMES_TABLE}',
            ],
          },
          {
            Effect: 'Allow',
            Action: ['s3:GetObject', 's3:PutObject', 's3:DeleteObject'],
            Resource: [
              'arn:aws:s3:::${self:provider.environment.VCR_IMAGES_BUCKET}/*',
              'arn:aws:s3:::${self:provider.environment.VCR_MODEL_BUCKET}/*',
              'arn:aws:s3:::${self:provider.environment.VCR_META_BUCKET}/*',
            ],
          },
        ],
      },
    },
  },
  // import the function via paths
  functions: { ...functions },
  resources: {
    Resources: {
      ...DynamoResources,
      ...CognitoResources,
      ...AuthorizerResources,
      ...S3Resources,
    },
  },
  package: { individually: true },
  custom: {
    esbuild: {
      bundle: true,
      minify: false,
      sourcemap: true,
      exclude: ['aws-sdk'],
      target: 'node14',
      define: { 'require.resolve': undefined },
      platform: 'node',
      concurrency: 10,
    },
  },
}

module.exports = serverlessConfiguration
