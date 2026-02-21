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
  try {
    let name = await getName(event.body.name)
    if (name) {
      return formatJSONResponse({ message: name })
    } else {
      return formatJSONResponse({ message: 'something went wrong' })
    }
  } catch (err) {
    return formatJSONResponse(err)
  }
}

async function getName(name) {
  let check = await checkForName(name)
  if (!check) {
    return { status: false, message: 'name exists already!', name: name }
  } else {
    await createName(name)
    return {
      status: true,
      message: 'name does not exist yet, you are good to go!',
      name: name,
    }
  }
}

async function checkForName(name: string) {
  const params = {
    TableName: process.env.VCR_CARNAMES_TABLE,
    KeyConditionExpression: '#fieldName = :id',
    ExpressionAttributeNames: { '#fieldName': 'id' },
    ExpressionAttributeValues: {
      ':id': name.split(' ').join('-').toLocaleLowerCase(),
    },
  }
  const data = await docClient.query(params).promise()
  if (data && data.Items.length >= 1) {
    return false
  } else {
    return true
  }
}

async function createName(name: string) {
  const params = {
    TableName: process.env.VCR_CARNAMES_TABLE,
    Item: {
      id: name.split(' ').join('-').toLowerCase(),
      name: name,
      created_at: new Date().toLocaleDateString('en-US'),
    },
  }
  await docClient.put(params).promise()
  return
}

export const main = middyfy(retrieve)
