import { Box, TextField, Button } from '@mui/material'

function SearchBar({ value, onChange, onSubmit, error, helperText }) {
  return (
    <Box component="form" onSubmit={onSubmit} sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField 
          fullWidth
          value={value}
          onChange={onChange}
          placeholder="Search for a food (e.g., apple, banana, pizza)..."
          error={!!error}
          helperText={helperText}
        />
        <Button 
          type="submit" 
          variant="contained" 
          size="large"
          sx={{ minWidth: 120 }}
        >
          Search
        </Button>
      </Box>
    </Box>
  )
}

export default SearchBar
