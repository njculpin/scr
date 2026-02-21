import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()

const retrieve: ValidatedEventAPIGatewayProxyEvent<
  typeof schema
> = async () => {
  const params = {
    TableName: process.env.VCR_BRANDS_TABLE,
  }
  try {
    const data = await docClient.scan(params).promise()
    return formatJSONResponse(data.Items)
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(retrieve)
