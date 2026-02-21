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
    var buf = Buffer.from(
      filedata.replace(/^data:image\/\w+;base64,/, ''),
      'base64',
    )
    const destparams = {
      Bucket: process.env.VCR_MODEL_BUCKET,
      Key: filename,
      Body: buf,
      ContentType: 'application/*',
    }
    return s3
      .putObject(destparams)
      .promise()
      .then((resolve) => {
        return formatJSONResponse({ filename: filename })
      })
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(retrieve)
