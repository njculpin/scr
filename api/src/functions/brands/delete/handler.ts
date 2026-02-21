import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'

const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()

const deleteLevel: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  const queryParams = {
    TableName: process.env.VCR_BRANDS_TABLE,
    KeyConditionExpression: '#fieldName = :id',
    ExpressionAttributeNames: { '#fieldName': 'id' },
    ExpressionAttributeValues: { ':id': event.pathParameters.id },
  }

  try {
    const data = await docClient.query(queryParams).promise()
    if (data.Items.length <= 0) {
      return formatJSONResponse({ message: 'no brand' })
    }
    const deleteParams = {
      TableName: process.env.VCR_BRANDS_TABLE,
      Key: {
        id: event.pathParameters.id,
      },
      ReturnValues: 'ALL_OLD',
    }
    const deleteRes = await docClient.delete(deleteParams, () => {}).promise()
    if (!deleteRes) {
      return formatJSONResponse({ message: 'delete failed' })
    } else {
      return formatJSONResponse({ message: 'delete successful' })
    }
  } catch (err) {
    return formatJSONResponse(err)
  }
}

export const main = middyfy(deleteLevel)
