const envBaseUrl = (import.meta.env.VITE_BASE_URL || '').trim()
const baseUrl = envBaseUrl || `${window.location.protocol}//${window.location.hostname}:9090`

export default baseUrl
