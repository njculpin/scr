import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const AWS = require('aws-sdk')
//@ts-ignore
import first from 'lodash/first'

let options = {}
if (process.env.IS_OFFLINE && process.env.CURRENT_ENV === 'local') {
  options = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}
const docClient = new AWS.DynamoDB.DocumentClient(options)

const retrieve: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  // ipfs://QmP6TMWH4RMmAs3RDi8eGjTwq2R8nxpbKMg8NsrVL5E6Ae
  var params = {
    TableName: process.env.VCR_CARS_TABLE,
    IndexName: 'image_ipfs-index',
    KeyConditionExpression: 'image_ipfs = :image_ipfs',
    ExpressionAttributeValues: {
      ':image_ipfs': `ipfs://${event.pathParameters.id}`,
    },
  }
  try {
    const data = await docClient.query(params).promise()
    return formatJSONResponse(first(data.Items))
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(retrieve)
