import { useCallback, useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

async function getData() {
  const response = await fetch(`${API_URL}/banners`, {
    method: 'GET',
    credentials: 'include',
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.message || 'No se pudieron cargar los banners')
  }

  const data = await response.json()
  return Array.isArray(data) ? data : []
}

export function useBanners() {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const refetch = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getData()
      setBanners(data)
    } catch (fetchError) {
      setBanners([])
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : 'Error inesperado al cargar banners.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  const saveBanner = useCallback(async (banner) => {
    setSaving(true)
    setMessage('')
    setError('')

    try {
      const formData = new FormData()
      formData.append('title', banner.title)
      formData.append('subtitle', banner.subtitle)
      formData.append('image', banner.image[0])

      const response = await fetch(`${API_URL}/banners`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || 'No se pudo guardar el banner.')
      }

      const newBanners = await getData()
      setBanners(newBanners)
      setMessage('Banner guardado correctamente.')
      return true
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Error inesperado al guardar el banner.',
      )
      return false
    } finally {
      setSaving(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    async function firstLoad() {
      try {
        const data = await getData()

        if (isMounted) {
          setBanners(data)
          setError('')
        }
      } catch (fetchError) {
        if (isMounted) {
          setBanners([])
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : 'Error inesperado al cargar banners.',
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    firstLoad()

    return () => {
      isMounted = false
    }
  }, [])

  return {
    banners,
    loading,
    saving,
    message,
    error,
    refetch,
    saveBanner,
  }
}
