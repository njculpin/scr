import axios from 'axios'

let url = process.env.DEV_URL
let api_key = process.env.DEV_KEY
if (process.env.NODE_ENV !== 'development') {
  api_key = process.env.PROD_KEY
  url = process.env.PROD_URL
}

export default async function handler(req, res) {
  if (req.method === 'POST') {
    var config = {
      method: 'post',
      url: `${url}/cars/name`,
      headers: {
        'X-Amz-Security-Token': api_key,
        'Content-Type': 'application/json',
      },
      data: {
        name: req.body.name,
      },
    }
    await axios(config)
      .then((result) => {
        res.status(200).json({ status: 'success', message: result.data })
      })
      .catch((error) => {
        res.status(400).json({ status: 'error', message: error.data })
      })
  }

  if (req.method === 'GET') {
    return res
      .status(403)
      .json({ status: 'error', message: 'forbidden action' })
  }

  if (req.method === 'PUT') {
    return res
      .status(403)
      .json({ status: 'error', message: 'forbidden action' })
  }

  if (req.method === 'DELETE') {
    return res
      .status(403)
      .json({ status: 'error', message: 'forbidden action' })
  }
}
