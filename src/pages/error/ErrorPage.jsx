import axios from 'axios'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

import { getErrorMessage } from '../../utils/error'

const ErrorPage = () => {
  const error = useRouteError()

  let title = 'Terjadi kesalahan'
  let message = 'Silakan muat ulang halaman.'

  if (isRouteErrorResponse(error) && error.status === 404) {
    title = 'Halaman tidak ditemukan'
    message = 'Alamat yang kamu buka tidak ada.'
  } else if (axios.isAxiosError(error)) {
    message = getErrorMessage(error)
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-base-content/70 max-w-md">{message}</p>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Muat ulang
        </button>
        <Link to="/" className="btn btn-ghost">
          Ke beranda
        </Link>
      </div>
    </div>
  )
}

export default ErrorPage
