import { useState, useCallback } from 'react'
import Cropper from 'react-easy-crop'
import './ImageCropper.css'

const createImage = (url) =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', (error) => reject(error))
    image.setAttribute('crossOrigin', 'anonymous')
    image.src = url
  })

async function getCroppedImg(imageSrc, pixelCrop) {
  const image = await createImage(imageSrc)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  )

  return new Promise((resolve) => {
    canvas.toBlob((file) => {
      resolve(file)
    }, 'image/jpeg', 0.95)
  })
}

export default function ImageCropper({ image, onCropDone, onCancel }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [busy, setBusy] = useState(false)

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const handleSave = async () => {
    setBusy(true)
    try {
      const croppedBlob = await getCroppedImg(image, croppedAreaPixels)
      onCropDone(croppedBlob)
    } catch (e) {
      console.error(e)
      alert("Failed to crop image.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="crop-overlay">
      <div className="crop-modal">
        <h3 className="crop-title">Position Cover Image</h3>
        <div className="crop-wrap">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={2.7}
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
          />
        </div>
        
        <div className="crop-ctrl">
          <div className="crop-z">
            <span style={{color: 'var(--tx2)', fontSize: 13, minWidth: 40}}>Zoom</span>
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.05}
              onChange={(e) => setZoom(e.target.value)}
              style={{flex: 1}}
            />
          </div>
          <div className="crop-acts">
            <button className="btn-ghost" style={{padding: '8px 16px', fontSize: 13}} onClick={onCancel} disabled={busy}>Cancel</button>
            <button className="btn-or" style={{padding: '8px 16px', fontSize: 13}} onClick={handleSave} disabled={busy}>
              {busy ? 'Saving...' : 'Crop & Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
