export default async function handler(req, res) {
  if (req.method === 'POST') {
    return res
      .status(403)
      .json({ status: 'error', message: 'forbidden action' })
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
