import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'
const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()
//@ts-ignore
import first from 'lodash/first'

const retrieve: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  const params = {
    TableName: process.env.VCR_CARS_TABLE,
    KeyConditionExpression: '#fieldName = :id',
    ExpressionAttributeNames: { '#fieldName': 'id' },
    ExpressionAttributeValues: { ':id': event.pathParameters.id },
  }
  try {
    const data = await docClient.query(params).promise()
    return formatJSONResponse(first(data.Items))
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(retrieve)
