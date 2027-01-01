import { useEffect } from 'react'

export default function DisableCopy() {
  useEffect(() => {
    const html = document.getElementsByTagName('html')[0]
    const handleCopy = event => {
      event.preventDefault()
      alert('Xin lỗi, nội dung trang này không được phép sao chép!')
    }

    html.classList.add('forbid-copy')
    document.addEventListener('copy', handleCopy)

    return () => {
      html.classList.remove('forbid-copy')
      document.removeEventListener('copy', handleCopy)
    }
  }, [])

  return null
}
