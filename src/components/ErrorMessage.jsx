import { Alert } from '@mui/material'

function ErrorMessage({ message, onClose, severity = 'error' }) {
  return (
    <Alert severity={severity} sx={{ mb: 2 }} onClose={onClose}>
      {message}
    </Alert>
  )
}

export default ErrorMessage
