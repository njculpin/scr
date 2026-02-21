import axios from 'axios'

export const createVehicleName = async (name) => {
  return axios
    .post('/api/vehicles/createName', { name: name })
    .then((res) => {
      return res.data.message.message
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const deleteVehicleName = async (name) => {
  return axios
    .post('/api/vehicles/deleteName', { name: name })
    .then((res) => {
      return res.data.message.name
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const pinImage = async (file, filename) => {
  const fileNameWithExt = `${filename}.jpg`
  return axios
    .post('/api/pin/image', {
      filename: fileNameWithExt,
      data: file,
    })
    .then((res) => {
      return res.data.message.IpfsHash
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const uploadImage = async (file, filename) => {
  const fileNameWithExt = `${filename}.jpg`
  return axios
    .post('/api/upload/image', {
      filename: fileNameWithExt,
      data: file,
    })
    .then((res) => {
      const filename = res.data.message.filename
      return filename
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const pinModel = async (file, filename) => {
  const fileNameWithExt = `${filename}.glb`
  return axios
    .post('/api/pin/model', {
      filename: fileNameWithExt,
      data: file,
    })
    .then((res) => {
      return res.data.message.IpfsHash
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const uploadModel = async (file, filename) => {
  const fileNameWithExt = `${filename}.glb`
  return axios
    .post('/api/upload/model', {
      filename: fileNameWithExt,
      data: file,
    })
    .then((res) => {
      return res.data.message.filename
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const pinMeta = (name, imageHash, model, additionalMeta, filename) => {
  const fileNameWithExt = `${filename}.json`
  const body = {
    name: name,
    description: 'Sunset City Racers',
    image: `ipfs://${imageHash}`,
    external_url: `https://www.sunsetcityracers.com/vehicles/${filename}`,
    animation_url: `ipfs://${model}`,
    attributes: additionalMeta,
  }
  return axios
    .post('/api/pin/meta', {
      filename: fileNameWithExt,
      data: body,
    })
    .then((res) => {
      return res.data.message.IpfsHash
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const uploadMeta = (name, imageUrl, model, additionalMeta, filename) => {
  const fileNameWithExt = `${filename}.json`
  let env = process.env.NODE_ENV !== 'development' ? 'prod' : 'dev'
  const body = {
    name: name,
    description: 'Sunset City Racers',
    image: `https://s3.us-west-2.amazonaws.com/${env}.vcrimages/${imageUrl}`,
    external_url: `https://www.sunsetcityracers.com/vehicles/${filename}`,
    animation_url: `https://s3.us-west-2.amazonaws.com/${env}.vcrmodels/${model}`,
    attributes: additionalMeta,
  }
  return axios
    .post('/api/upload/meta', {
      filename: fileNameWithExt,
      data: body,
    })
    .then((res) => {
      const filename = res.data.message.filename
      return filename
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const createVehicle = (car) => {
  return axios.post('/api/cars', car).catch((err) => {
    console.log('err', err)
  })
}

export const updateVehicle = (data) => {
  console.log('updateVehicle', data)
  return axios.put(`/api/cars`, data).catch((err) => {
    console.log('err', err)
  })
}

export const updateTokenId = (data) => {
  console.log('updateTokenId', data)
  return axios
    .post('/api/vehicles/getVehicleByTokenUri', data)
    .then((res) => {
      let vehicleId = res.data.message.id
      console.log(`updating ${vehicleId} with ${data.token_id}`)
      updateVehicle({ id: vehicleId, token_id: data.token_id })
      return vehicleId
    })
    .catch((err) => {
      console.log('err', err)
    })
}

export const getVehicle = (id) => {
  return axios
    .post('/api/vehicles/getVehicle', { id: id })
    .then((res) => {
      return res.data.message
    })
    .catch((err) => {
      console.log(err)
    })
}

export const createLevel = (level) => {
  return axios.post('/api/level', level).catch((err) => {
    console.log('err', err)
  })
}
