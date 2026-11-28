/**
 * Shrinks a photo in the browser before it's sent or stored: longest side
 * up to `max` px, as a JPEG data URL. Phone photos go from several MB to
 * about 100–200 KB, and the EXIF data (including GPS location) is dropped.
 */
export async function resizeImage(file: File, max = 1024, quality = 0.8): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Can't draw the photo.")
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL("image/jpeg", quality)
}
