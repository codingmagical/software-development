import { useDropzone } from 'react-dropzone'

// This example selects files locally. It does not send files anywhere.
export function PickImages() {
  const {getRootProps, getInputProps, isDragActive, acceptedFiles, fileRejections} = useDropzone({
    accept:{'image/png':['.png']}, maxSize:2*1024*1024, multiple:true, maxFiles:3
  })
  return <>
    <div {...getRootProps({role:'button', 'aria-label':'Choose PNG files'})}>
      <input {...getInputProps()} />
      {isDragActive ? 'Release to select' : 'Drop or select up to 3 PNGs, each ≤ 2 MiB'}
    </div>
    <div role="status">Selected: {acceptedFiles.length}
      {fileRejections.map(({file,errors},i) =>
        <p key={i}>{file.name} rejected ({errors.map(e => e.code).join(', ')})</p>)}
    </div>
  </>
}
