import { Box, Typography } from '@mui/material'

function NutritionRow({ label, value, unit = 'g' }) {
  if (value == null || isNaN(value)) return null

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #f0f0f0' }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={500}>
        {value.toFixed(1)} {unit}/100g
      </Typography>
    </Box>
  )
}

export default NutritionRow
