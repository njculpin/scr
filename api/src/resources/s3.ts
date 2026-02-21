import { AWS } from '@serverless/typescript'

const S3Resources: AWS['resources']['Resources'] = {
  ImageBucketReadPolicy: {
    Type: 'AWS::S3::BucketPolicy',
    Properties: {
      Bucket: '${self:provider.environment.VCR_IMAGES_BUCKET}',
      PolicyDocument: {
        Version: '2012-10-17',
        Statement: [
          {
            Sid: 'PublicReadGetObject',
            Effect: 'Allow',
            Principal: '*',
            Action: ['s3:GetObject'],
            Resource:
              'arn:aws:s3:::${self:provider.environment.VCR_IMAGES_BUCKET}/*',
          },
        ],
      },
    },
  },
  MetaBucketReadPolicy: {
    Type: 'AWS::S3::BucketPolicy',
    Properties: {
      Bucket: '${self:provider.environment.VCR_META_BUCKET}',
      PolicyDocument: {
        Version: '2012-10-17',
        Statement: [
          {
            Sid: 'PublicReadGetObject',
            Effect: 'Allow',
            Principal: '*',
            Action: ['s3:GetObject'],
            Resource:
              'arn:aws:s3:::${self:provider.environment.VCR_META_BUCKET}/*',
          },
        ],
      },
    },
  },
  ModelBucketReadPolicy: {
    Type: 'AWS::S3::BucketPolicy',
    Properties: {
      Bucket: '${self:provider.environment.VCR_MODEL_BUCKET}',
      PolicyDocument: {
        Version: '2012-10-17',
        Statement: [
          {
            Sid: 'PublicReadGetObject',
            Effect: 'Allow',
            Principal: '*',
            Action: ['s3:GetObject'],
            Resource:
              'arn:aws:s3:::${self:provider.environment.VCR_MODEL_BUCKET}/*',
          },
        ],
      },
    },
  },
}

export default S3Resources
