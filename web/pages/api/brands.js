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
      url: `${url}/brands`,
      headers: {
        'X-Amz-Security-Token': api_key,
        'Content-Type': 'application/json',
      },
      data: req.body,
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
    var config = {
      method: 'get',
      url: `${url}/brands`,
      headers: {
        'X-Amz-Security-Token': api_key,
        'Content-Type': 'application/json',
      },
    }
    await axios(config)
      .then((result) => {
        res.status(200).json({ status: 'success', message: result.data })
      })
      .catch((err) => {
        res.status(400).json({ status: 'error', message: err.message })
      })
  }

  if (req.method === 'PUT') {
    var config = {
      method: 'put',
      url: `${url}/brands/${req.body.id}`,
      headers: {
        'X-Amz-Security-Token': api_key,
        'Content-Type': 'application/json',
      },
      data: req.body,
    }
    await axios(config)
      .then((result) => {
        res.status(200).json({ status: 'success', message: result.data })
      })
      .catch((err) => {
        res.status(400).json({ status: 'error', message: err.message })
      })
  }

  if (req.method === 'DELETE') {
    var config = {
      method: 'delete',
      url: `${url}/brands/${req.body.id}`,
      headers: {
        'X-Amz-Security-Token': api_key,
        'Content-Type': 'application/json',
      },
    }
    await axios(config)
      .then((result) => {
        res.status(200).json({ status: 'success', message: result.data })
      })
      .catch((err) => {
        res.status(400).json({ status: 'error', message: err.message })
      })
  }
}
