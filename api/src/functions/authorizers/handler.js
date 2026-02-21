const AWS = require('aws-sdk')
const docClient = new AWS.DynamoDB.DocumentClient()
import success from './success.json'
import fail from './fail.json'

const authorizer = async (event) => {
  const tokenID =
    (event.headers &&
      (event.headers['X-Amz-Security-Token'] ||
        event.headers['x-amz-security-token'])) ||
    event.authorizationToken

  if (!tokenID) {
    return fail
  }
  try {
    const tokenParams = {
      TableName: process.env.VCR_TOKEN_TABLE,
      Key: {
        id: tokenID,
      },
    }
    const token = await docClient.get(tokenParams).promise()

    if (!token.Item) {
      return fail
    }

    return success
  } catch (error) {
    console.error('authorization error')
    return fail
  }
}

export const main = authorizer
