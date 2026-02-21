import axios from 'axios'

let url = process.env.DEV_URL
let api_key = process.env.DEV_KEY
if (process.env.NODE_ENV !== 'development') {
  api_key = process.env.PROD_KEY
  url = process.env.PROD_URL
}

export default async function handler(req, res) {
  if (req.method === 'POST') {
    if (req.body.id) {
      const user = await axios
        .get(`${url}/users/${req.body.id}`, {
          mode: 'cors',
          cache: 'no-cache',
          headers: {
            'X-Amz-Security-Token': api_key,
          },
        })
        .catch(() => null)
      let userData = user?.data
      res.status(200).json({ status: 'success', message: userData })
    } else {
      res.status(400).json({ status: 'failed', message: 'no id' })
    }
  }

  if (req.method === 'GET') {
    res.status(403).json({ status: 'error', message: 'forbidden action' })
  }

  if (req.method === 'PUT') {
    res.status(403).json({ status: 'error', message: 'forbidden action' })
  }

  if (req.method === 'DELETE') {
    res.status(403).json({ status: 'error', message: 'forbidden action' })
  }
}
