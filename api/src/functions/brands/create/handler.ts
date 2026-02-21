import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const { v4: uuid } = require('uuid')

const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()

const create: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  if (!event.body.id) {
    event.body.id = uuid()
  }
  const params = {
    TableName: process.env.VCR_BRANDS_TABLE,
    Item: event.body,
  }
  try {
    await docClient.put(params).promise()
    return formatJSONResponse(event.body)
  } catch (err) {
    return formatJSONResponse({ message: 'error' })
  }
}

export const main = middyfy(create)
