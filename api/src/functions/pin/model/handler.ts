import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const AWS = require('aws-sdk')
import type { HeadObjectOutput } from 'aws-sdk/clients/s3'
const s3 = new AWS.S3({
  apiVersion: '2006-03-01',
  accessKeyId: process.env.FILEBASE_KEY,
  secretAccessKey: process.env.FILEBASE_SECRET,
  endpoint: 'https://s3.filebase.com',
  region: 'us-east-1',
  s3ForcePathStyle: true,
})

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
      Bucket: 'vcr',
      Key: filename,
      Body: buf,
      ContentType: 'application/*',
    }
    try {
      const request = await s3.putObject(destparams).promise()
    } catch (err) {
      throw new Error(err)
    }
    try {
      const details = (await getCID(filename)) as HeadObjectOutput
      const cid = details.Metadata.cid
      return formatJSONResponse({ IpfsHash: cid })
    } catch (err) {
      throw new Error(err)
    }
  } catch (err) {
    return formatJSONResponse(err)
  }
}

function getCID(key) {
  return new Promise((resolve, reject) => {
    s3.headObject({ Bucket: 'vcr', Key: key }, (err, metadata) => {
      if (err) {
        return reject(err)
      }
      return resolve(metadata)
    })
  })
}

export const main = middyfy(retrieve)
