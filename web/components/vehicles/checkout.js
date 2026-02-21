import React, {
  forwardRef,
  useImperativeHandle,
  useEffect,
  useState,
} from 'react'
import { useThree } from '@react-three/fiber'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter'
import useStore from '../game/store'
import { v4 as uuidv4 } from 'uuid'
import {
  pinImage,
  pinMeta,
  pinModel,
  uploadImage,
  uploadMeta,
  uploadModel,
  createVehicleName,
  createVehicle,
  updateTokenId,
} from '../../services/axios'
import names from '../../game/edit-car/names.json'

export const Build = forwardRef((props, ref) => {
  const minter = props.mint
  const router = props.router
  const canvasRef = props.canvasRef
  const exporter = new GLTFExporter()
  const get = useThree((state) => state.get)
  const activeCar = useStore((state) => state.activeCar)

  useImperativeHandle(ref, () => ({
    async mint(method) {
      const vehicleId = uuidv4()
      props.setVehicleId(vehicleId)

      props.setStatus({ code: 1, message: 'generating name' })
      const vehicleName = await rollName()
      const imageData = await getImageFromCanvas()
      props.setStatus({
        code: 1,
        message: 'pinning model',
      })
      const modelFilebase = await getModelFromCanvasAndPin(vehicleId)
      if (!modelFilebase) {
        return props.setStatus({
          code: 3,
          message: 'error pinning model, please try again later',
        })
      }
      props.setStatus({
        code: 1,
        message: 'pinning image',
      })
      const imageFilebase = await pinImage(imageData, vehicleId)
      if (!imageFilebase) {
        return props.setStatus({
          code: 3,
          message: 'error pinning image, please try again later',
        })
      }
      props.setStatus({
        code: 1,
        message: 'pinning meta data',
      })
      const metaFilebase = await buildDataFilebase()
      if (!metaFilebase) {
        return props.setStatus({
          code: 3,
          message: 'error building meta, please try again later',
        })
      }
      const filebaseUrl = await pinMeta(
        vehicleName,
        imageFilebase,
        modelFilebase,
        metaFilebase,
        vehicleId,
      )
      if (!filebaseUrl) {
        return props.setStatus({
          code: 3,
          message: 'error pinning meta, please try again later',
        })
      }
      if (!filebaseUrl) {
        return props.setStatus({
          code: 3,
          message: 'error, please try again later',
        })
      }

      props.setStatus({
        code: 1,
        message: 'saving data',
      })

      const modelAws = await getModelFromCanvasAndUpload(vehicleId)
      const imageAws = await uploadImage(imageData, vehicleId)
      const metaAws = await buildDataAws()
      const awsUrl = await uploadMeta(
        vehicleName,
        imageAws,
        modelAws,
        metaAws,
        vehicleId,
      )
      let env = process.env.NODE_ENV !== 'development' ? 'prod' : 'dev'

      props.setStatus({
        code: 1,
        message: 'minting',
      })

      if (method == 'matic') {
        return minter
          .mint(`ipfs://${filebaseUrl}`, 'VehicleNFT')
          .then(async (tokenId) => {
            createVehicle({
              id: vehicleId,
              token_id: tokenId,
              name: vehicleName,
              meta: metaAws,
              image: `https://s3.us-west-2.amazonaws.com/${env}.vcrimages/${imageAws}`,
              model: `https://s3.us-west-2.amazonaws.com/${env}.vcrmodels/${modelAws}`,
              url: `https://s3.us-west-2.amazonaws.com/${env}.vcrmeta/${awsUrl}`,
              image_ipfs: `ipfs://${imageFilebase}`,
              model_ipfs: `https://vcr.s3.filebase.com/${modelFilebase}.glb`,
              meta_ipfs: `ipfs://${filebaseUrl}`,
              created_at: new Date().toLocaleDateString('en-US'),
            })
            router.push(`/vehicles/${vehicleId}`)
          })
          .catch((error) => {
            return console.log(error)
          })
      }
      if (method == 'credit') {
        let cartUrl = ''
        let env = process.env.NODE_ENV !== 'development' ? 'prod' : 'dev'
        if (env !== 'development') {
          cartUrl = `https://checkout.usewinter.com/?projectId=${'8410'}&extraMintParams=${encodeURIComponent(
            JSON.stringify({ tokenURI: `ipfs://${filebaseUrl}` }),
          )}`
        } else {
          cartUrl = `https://sandbox-winter-checkout.onrender.com/?projectId=${'8410'}&extraMintParams=${encodeURIComponent(
            JSON.stringify({ tokenURI: `ipfs://${filebaseUrl}` }),
          )}`
        }
        var iframe = document.getElementById('winter-checkout')
        document.body.appendChild(iframe)
        iframe.style.visibility = 'visible'
        document.getElementById('winter-checkout').style.display = 'inline'
        iframe.src = cartUrl

        createVehicle({
          id: vehicleId,
          token_id: '',
          name: vehicleName,
          meta: metaAws,
          image: `https://s3.us-west-2.amazonaws.com/${env}.vcrimages/${imageAws}`,
          model: `https://s3.us-west-2.amazonaws.com/${env}.vcrmodels/${modelAws}`,
          url: `https://s3.us-west-2.amazonaws.com/${env}.vcrmeta/${awsUrl}`,
          image_ipfs: `ipfs://${imageFilebase}`,
          model_ipfs: `https://vcr.s3.filebase.com/${modelFilebase}.glb`,
          meta_ipfs: `ipfs://${filebaseUrl}`,
          created_at: new Date().toLocaleDateString('en-US'),
        })
      }
    },
  }))

  useEffect(() => {
    async function handleWindowEvent(event) {
      if (event.data === 'closeWinterCheckoutModal') {
        props.setOpenCheckout(false)
        document.getElementById('winter-checkout').style.visibility = 'hidden'
        document.getElementById('winter-checkout').style.display = 'none'
      } else if (event.data.name === 'successfulWinterCheckout') {
        props.setOpenCheckout(false)
        let tid = event.data.nftTokenIds[0]
        let imageUrl = event.data.nftUrls[0]
        let split = imageUrl.split('/')
        let hash = split[split.length - 1].split('.')[0]
        if (tid && imageUrl) {
          const vid = await updateTokenId({ image_ipfs: hash, token_id: tid })
          router.push(`/vehicles/${vid}`)
        } else {
          router.push(`/vehicles`)
        }
      }
    }
    window.addEventListener('message', (event) => {
      handleWindowEvent(event)
    })
    return () => window.removeEventListener('message', handleWindowEvent)
  }, [])

  const rollName = async () => {
    const numbers = [1, 2, 2, 2, 3, 3, 3, 3, 3]
    const numberOfNames = numbers[Math.floor(Math.random() * numbers.length)]
    const nameValues = []
    for (let i = 0; i < numberOfNames; i++) {
      let name = names[Math.floor(Math.random() * names.length)]
      nameValues.push(name)
    }
    if (nameValues.length >= 1) {
      const check = await createVehicleName(nameValues.join(' '))
      console.log(check.message)
      if (check.status) {
        return nameValues.join(' ')
      } else {
        return rollName()
      }
    } else {
      return rollName()
    }
  }

  const getModelFromCanvasAndPin = async (vehicleId) => {
    let scene = get().scene
    return new Promise((resolve, reject) => {
      exporter.parse(
        scene,
        function (gltf) {
          let b64 = Buffer.from(gltf).toString('base64')
          pinModel(b64, `${vehicleId}`).then((data) => {
            resolve(data)
          })
        },
        function (err) {
          reject(null)
        },
        { binary: true, forceIndices: true },
      )
    })
  }

  const getModelFromCanvasAndUpload = async (vehicleId) => {
    let scene = get().scene
    return new Promise((resolve, reject) => {
      exporter.parse(
        scene,
        function (gltf) {
          let b64 = Buffer.from(gltf).toString('base64')
          uploadModel(b64, `${vehicleId}`).then((data) => {
            resolve(data)
          })
        },
        function (err) {
          reject(null)
        },
        { binary: true, forceIndices: true },
      )
    })
  }

  const buildDataFilebase = async () => {
    const date = new Date()
    const seconds = Math.floor(date.getTime() / 1000)

    let components = []

    if (activeCar.environment == 'Land') {
      if (activeCar.name === 'Bike') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Sport',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo All Season',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo All Season',
        })
      }
      if (activeCar.name === 'Trike') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo V-Twin Micro',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo All Season',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo All Season',
        })
      }
      if (activeCar.name === 'Car') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo V6 Turbo',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo All Season',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo All Season',
        })
      }
    }
    if (activeCar.environment == 'Air') {
      if (activeCar.name === 'Single Stealth') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Single Stealth',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo Flight',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo Flight',
        })
      }
      if (activeCar.name === 'Twin Stealth') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Twin Stealth',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo Flight',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo Flight',
        })
      }
      if (activeCar.name === 'Single Turbo') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Single Turbo',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo Flight',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo Flight',
        })
      }
      if (activeCar.name === 'Twin Turbo') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Twin Turbo',
        })
        components.push({
          trait_type: 'Front Tires',
          value: 'Kaimo Flight',
        })
        components.push({
          trait_type: 'Rear Tires',
          value: 'Kaimo Flight',
        })
      }
    }
    if (activeCar.environment == 'Sea') {
      if (activeCar.name === 'Single Inboard') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Single Inboard',
        })
      }
      if (activeCar.name === 'Dual Inboard') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Dual Inboard',
        })
      }
      if (activeCar.name === 'Single Outboard') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Single Outboard',
        })
      }
      if (activeCar.name === 'Dual Outboard') {
        components.push({
          trait_type: 'Engine',
          value: 'Kaimo Dual Outboard',
        })
      }
    }

    let meta = [
      {
        trait_type: 'Brand',
        value: 'Kaimo',
      },
      {
        display_type: 'date',
        trait_type: 'Production Date',
        value: seconds,
      },
      ...components,
      {
        display_type: 'number',
        trait_type: 'Speed',
        value: activeCar.speed,
      },
      {
        display_type: 'number',
        trait_type: 'Handling',
        value: activeCar.handling,
      },
      {
        display_type: 'number',
        trait_type: 'Acceleration',
        value: activeCar.acceleration,
      },
      {
        display_type: 'number',
        trait_type: 'Mass',
        value: activeCar.mass,
      },
      {
        display_type: 'number',
        trait_type: 'Brake',
        value: activeCar.brake,
      },
      {
        display_type: 'number',
        trait_type: 'Power',
        value: activeCar.power,
      },
    ]
    return meta
  }

  const buildDataAws = async () => {
    let usedWheels = activeCar.wheels.filter(
      (x) =>
        x.environment === activeCar.environment &&
        x.name === activeCar.name.split(' ')[0],
    )
    let usedEngines = activeCar.engines.filter(
      (x) =>
        x.environment === activeCar.environment && x.name === activeCar.name,
    )
    return {
      ...activeCar,
      wheels: usedWheels,
      engines: usedEngines,
    }
  }

  const getImageFromCanvas = async () => {
    if (canvasRef.current) {
      const dataURL = canvasRef.current.toDataURL()
      let destinationCanvas = document.createElement('canvas')
      destinationCanvas.width = 512
      destinationCanvas.height = 512
      let ctx = destinationCanvas.getContext('2d')
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, 512, 512)
      let img = new Image()
      await new Promise((r) => (img.onload = r), (img.src = dataURL))
      ctx.drawImage(img, 0, 0, 512, 512)
      let updatedDataUrl = destinationCanvas.toDataURL()
      if (!updatedDataUrl) {
        return null
      }
      return updatedDataUrl
    } else {
      return null
    }
  }

  return <></>
})

Build.displayName = 'Build'
export default Build
