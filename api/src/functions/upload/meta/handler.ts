import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const AWS = require('aws-sdk')
const s3 = new AWS.S3()

const retrieve: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  try {
    let filedata = event.body.data as String
    let filename = event.body.filename as String
    let ext = filename.split('.').pop().toLowerCase()
    let content_type = ''
    switch (ext) {
      case 'json':
        content_type = 'application/json'
        break
      default:
        content_type = ''
        break
    }
    if (content_type !== '') {
      const destparams = {
        Bucket: process.env.VCR_META_BUCKET,
        Key: filename,
        Body: JSON.stringify(filedata),
        ContentType: event.headers['content-type'],
      }
      const putResult = await s3.putObject(destparams).promise()
      return formatJSONResponse({ filename })
    }
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(retrieve)
