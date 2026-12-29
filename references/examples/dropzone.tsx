import { useDropzone } from 'react-dropzone'

// This example selects files locally. It does not send files anywhere.
export function PickImages() {
  const {getRootProps, getInputProps, isDragActive, acceptedFiles, fileRejections} = useDropzone({
    accept:{'image/png':['.png']}, maxSize:2*1024*1024, multiple:true, maxFiles:3
  })
  return <>
    <div {...getRootProps({role:'button', 'aria-label':'选择 PNG 图片'})}>
      <input {...getInputProps()} />
      {isDragActive ? '松开选择' : '拖入或点选 PNG，每批最多 3 张，每张 ≤ 2 MiB'}
    </div>
    <div role="status">已选择 {acceptedFiles.length} 张
      {fileRejections.map(({file,errors},i) =>
        <p key={i}>{file.name} 未通过检查（{errors.map(e => e.code).join(', ')}）</p>)}
    </div>
  </>
}
