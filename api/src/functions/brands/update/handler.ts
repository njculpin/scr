import type { ValidatedEventAPIGatewayProxyEvent } from '@libs/api-gateway'
import { formatJSONResponse } from '@libs/api-gateway'
import { middyfy } from '@libs/lambda'
import schema from './schema'

const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()

type Params = {
  TableName: string | undefined
  Key: string | {}
  ExpressionAttributeValues: any
  ExpressionAttributeNames: any
  UpdateExpression: string
  ReturnValues: string
}

const update: ValidatedEventAPIGatewayProxyEvent<typeof schema> = async (
  event,
) => {
  let brand = event.body
  let params: Params = {
    TableName: process.env.VCR_BRANDS_TABLE,
    Key: {
      id: event.pathParameters.id,
    },
    UpdateExpression: '',
    ExpressionAttributeNames: {},
    ExpressionAttributeValues: {},
    ReturnValues: 'UPDATED_NEW',
  }
  let prefix = 'set '
  let attributes = Object.keys(brand)
  for (let i = 0; i < attributes.length; i++) {
    let attribute = attributes[i]
    if (attribute !== 'id') {
      params['UpdateExpression'] +=
        prefix + '#' + attribute + ' = :' + attribute
      params['ExpressionAttributeValues'][':' + attribute] = brand[attribute]
      params['ExpressionAttributeNames']['#' + attribute] = attribute
      prefix = ', '
    }
  }
  try {
    await docClient.update(params).promise()
    return formatJSONResponse(brand)
  } catch (err) {
    return formatJSONResponse({ message: 'error' })
  }
}

export const main = middyfy(update)
