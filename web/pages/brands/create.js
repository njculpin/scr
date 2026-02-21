import { useState, useCallback, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import axios from 'axios'
import reactCSS from 'reactcss'
import { SketchPicker } from 'react-color'
import { useDropzone } from 'react-dropzone'
import { useRouter } from 'next/router'
import { HomeIcon } from '@heroicons/react/20/solid'
import useStore from '../../game/store'

const pages = [
  { name: 'Brands', href: '/brands', current: false },
  { name: 'Create Brand', href: '/brands/create', current: true },
]

function ColorPicker(props) {
  const [displayColorPicker, setDisplayColorPicker] = useState(false)
  const [pickedColor, setPickedColor] = useState({
    r: '242',
    g: '48',
    b: '5',
    a: '1',
  })
  const styles = reactCSS({
    default: {
      color: {
        width: '36px',
        height: '14px',
        borderRadius: '2px',
        background: `rgba(${pickedColor.r}, ${pickedColor.g}, ${pickedColor.b}, ${pickedColor.a})`,
      },
      swatch: {
        padding: '5px',
        background: '#fff',
        borderRadius: '1px',
        boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
        display: 'inline-block',
        cursor: 'pointer',
      },
      popover: {
        position: 'absolute',
        zIndex: '2',
      },
      cover: {
        position: 'fixed',
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px',
      },
    },
  })
  const handleColorPickerChange = (e) => {
    setPickedColor(e.rgb)
    props.handleColorPickerChange(e.hex)
  }
  return (
    <div>
      <div
        style={styles.swatch}
        onClick={() => setDisplayColorPicker(!displayColorPicker)}
      >
        <div style={styles.color} />
      </div>
      {displayColorPicker ? (
        <div style={styles.popover}>
          <div
            style={styles.cover}
            onClick={() => setDisplayColorPicker(false)}
          />
          <SketchPicker
            color={pickedColor}
            onChange={(e) => handleColorPickerChange(e)}
          />
        </div>
      ) : null}
    </div>
  )
}

export default function Create(props) {
  const router = useRouter()
  const [tokenURI, setTokenURI] = useState(null)
  const [brand, setBrand] = useState('')
  const [primaryColor, setPrimaryColor] = useState('#f23005')
  const [secondaryColor, setSecondaryColor] = useState('#f23005')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const actions = useStore((state) => state.actions)
  const [filename, setFilename] = useState('')

  const onDrop = useCallback((acceptedFiles) => {
    setFile(acceptedFiles[0])
  }, [])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  useEffect(() => {
    const fn = uuidv4()
    setFilename(fn)
  }, [])

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const uploadImage = async () => {
    const fileNameWithExt = `${filename}.${file.name.split('.')[1]}`
    const base64 = await getBase64(file)
    return axios
      .post('/api/upload/image', {
        filename: fileNameWithExt,
        data: base64,
      })
      .then((res) => {
        console.log('res.data.message', res.data.message)
        const filename = res.data.message.filename
        return filename
      })
      .catch((err) => {
        console.log('err', err)
      })
  }

  const getBase64 = (file) => {
    return new Promise((resolve) => {
      let baseURL = ''
      let reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        baseURL = reader.result
        resolve(baseURL)
      }
    })
  }

  const pinImage = async () => {
    const fileNameWithExt = `${filename}.${file.name.split('.')[1]}`
    const base64 = await getBase64(file)
    return axios
      .post('/api/pin/image', {
        filename: fileNameWithExt,
        data: base64,
      })
      .then((res) => {
        return res.data.message.IpfsHash
      })
      .catch((err) => {
        console.log('err', err)
      })
  }

  const uploadMeta = (imageHash) => {
    const fileNameWithExt = `${filename}.json`
    const date = new Date()
    const seconds = Math.floor(date.getTime() / 1000)
    const body = {
      name: 'Sunset City Racers Brand',
      description:
        'This license provides its holder with rights to mint parts and vehicles inside Sunset City Racers.',
      image: `ipfs://${imageHash}`,
      external_url: `sunsetcityracers.com/brands/${filename}`,
      attributes: [
        {
          trait_type: 'Brand',
          value: brand,
        },
        {
          trait_type: 'Primary Color',
          value: primaryColor,
        },
        {
          trait_type: 'Secondary Color',
          value: secondaryColor,
        },
        {
          display_type: 'number',
          trait_type: 'Version',
          value: '1',
        },
        {
          display_type: 'date',
          trait_type: 'Founding Date',
          value: seconds,
        },
      ],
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
        console.log(err)
      })
  }

  const pinMeta = (imageHash) => {
    const fileNameWithExt = `${filename}.json`
    const date = new Date()
    const seconds = Math.floor(date.getTime() / 1000)
    const body = {
      name: 'Sunset City Racers Brand License',
      description:
        'This license provides its holder with rights to mint parts and vehicles inside Sunset City Racers.',
      image: `ipfs://${imageHash}`,
      external_url: `sunsetcityracers.com/brands/${filename}`,
      attributes: [
        {
          trait_type: 'Brand',
          value: brand,
        },
        {
          trait_type: 'Primary Color',
          value: primaryColor,
        },
        {
          trait_type: 'Secondary Color',
          value: secondaryColor,
        },
        {
          display_type: 'number',
          trait_type: 'Version',
          value: '1',
        },
        {
          display_type: 'date',
          trait_type: 'Founding Date',
          value: seconds,
        },
      ],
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
        console.log(err)
      })
  }

  const upload = async () => {
    if (file) {
      const imageUpload = await uploadImage()
      const imagePin = await pinImage()
      await uploadMeta(imageUpload)
      const metaPin = await pinMeta(imagePin)
      console.log('Token URI', metaPin)
      if (metaPin) {
        setTokenURI(`ipfs://${metaPin}`)
      }
    }
  }

  const submitApplication = async () => {
    let brandData = {
      id: uuidv4(),
      status: 'pending',
      name: brand,
      image: `https://s3.us-west-2.amazonaws.com/dev.vcrimages/${filename}.${
        file.name.split('.')[1]
      }`,
      image_ipfs: '',
      meta_ipfs: tokenURI,
      primary_color: primaryColor,
      secondary_color: secondaryColor,
      url: '',
      token_id: 0,
      created_at: new Date(),
    }
    return actions.addNewBrand(brandData).then(() => {
      router.push('/brands')
    })
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl pt-16 px-4 lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
        <nav className="flex h-12 p-1" aria-label="Breadcrumb">
          <ol
            role="list"
            className="flex space-x-4 rounded-md bg-white px-6 shadow"
          >
            <li className="flex">
              <div className="flex items-center">
                <a href="\" className="text-gray-400 hover:text-gray-500">
                  <HomeIcon
                    className="h-5 w-5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Home</span>
                </a>
              </div>
            </li>
            {pages.map((page) => (
              <li key={page.name} className="flex">
                <div className="flex items-center">
                  <svg
                    className="h-full w-6 flex-shrink-0 text-gray-200"
                    viewBox="0 0 24 44"
                    preserveAspectRatio="none"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M.293 0l22 22-22 22h1.414l22-22-22-22H.293z" />
                  </svg>
                  <a
                    href={page.href}
                    className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
                    aria-current={page.current ? 'page' : undefined}
                  >
                    {page.name}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Brand License Application
          </h1>
        </div>
      </div>
      <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8 border-b">
        <div className="lg:max-w-lg lg:self-end">
          <div className="mt-4 space-y-6">
            <p className="text-base text-gray-500">
              Owning a Brand is a special privledge which permits you to design
              and sell parts and vehicles in Sunset City. First lets choose a
              name.
            </p>
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="brand"
            className="block text-sm font-medium text-gray-700"
          >
            Brand Name
          </label>
          <div className="mt-1">
            <input
              type="text"
              name="brand"
              id="brand"
              onChange={(e) => setBrand(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="Grid Motors"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8 border-b">
        <div className="lg:max-w-lg lg:self-end">
          <div className="mt-4 space-y-6">
            <p className="text-base text-gray-500">Select your Brand colors.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 mt-4">
          <div>
            <label
              htmlFor="cover-photo"
              className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
            >
              Primary Brand Color
            </label>
            <div className="mt-2 sm:col-span-2">
              <ColorPicker
                handleColorPickerChange={(e) => setPrimaryColor(e)}
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="cover-photo"
              className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
            >
              Secondary Brand Color
            </label>
            <div className="mt-2 sm:col-span-2">
              <ColorPicker
                handleColorPickerChange={(e) => setSecondaryColor(e)}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8 border-b">
        <div className="lg:max-w-lg lg:self-end">
          <div className="mt-4 space-y-6">
            <p className="text-base text-gray-500">
              Finally upload your Brand Logo. An ideal logo is one that can be
              easily modeled in 3d and can be printed on physical goods. Listed
              below are some rules to follow.
            </p>
            <ul role="list" className="divide-y divide-gray-50">
              {[
                '512px by 512px',
                'SVG file format',
                'Maximum 2 colors (The colors you selected above)',
                'No Gradients',
              ].map((item) => (
                <li key={item.id} className="py-4">
                  <p className="text-base text-gray-500">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-4">
          {preview ? (
            <div>
              <div className="flex justify-end">
                <button onClick={() => setFile(null)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <img src={preview} />
              <div className="mt-10">
                {tokenURI ? (
                  <div className="flex w-full items-center justify-center border border-transparent bg-grass py-3 px-8 text-base font-medium text-white hover:bg-grass focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-gray-50">
                    Ready
                  </div>
                ) : (
                  <button
                    onClick={() => upload()}
                    type="submit"
                    className="flex w-full items-center justify-center border border-transparent bg-black py-3 px-8 text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-gray-50"
                  >
                    Upload
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-1">
              <div className="flex justify-center rounded-md border-2 border-dashed border-gray-300 px-6 pt-5 pb-6">
                <div className="space-y-1 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div {...getRootProps()}>
                    <input {...getInputProps()} />
                    {isDragActive ? (
                      <p>Drop the files here ...</p>
                    ) : (
                      <p>
                        Drag and drop some files here, or click to select files
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, SVG, or PDF up to 10MB
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
        <div className="lg:max-w-lg lg:self-end">
          <div className="mt-4 space-y-6">
            <p className="text-base text-gray-500">Submit your application.</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="mt-1">
            <div className="mt-10">
              <button
                onClick={() => submitApplication()}
                type="submit"
                className="flex w-full items-center justify-center border border-transparent bg-gatered py-3 px-8 text-base font-medium text-white hover:bg-gatereddark focus:outline-none focus:ring-2 focus:ring-gatereddark focus:ring-offset-2 focus:ring-offset-gray-50"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
