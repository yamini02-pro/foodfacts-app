import { useSelector, useDispatch } from 'react-redux'
import { Container, Grid, Typography, Box, Button, Card, CardContent, CardActions, Chip, IconButton } from '@mui/material'
import { Delete as DeleteIcon } from '@mui/icons-material'
import { removeItem } from '../store/savedSlice'
import { Link } from 'react-router-dom'

function SavedPage() {
  const savedItems = useSelector((state) => state.saved.items)
  const dispatch = useDispatch()

  const handleRemove = (code) => {
    dispatch(removeItem(code))
  }

  if (savedItems.length === 0) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
          No saved items
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Save foods from detail pages to see them here.
        </Typography>
        <Button component={Link} to="/" variant="contained" size="large">
          Start Searching
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Saved Items ({savedItems.length})
      </Typography>
      <Grid container spacing={3}>
        {savedItems.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.code}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography gutterBottom variant="h6" noWrap>
                  {product.product_name}
                </Typography>
                {product.brands && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {product.brands}
                  </Typography>
                )}
                {product.nutriments && (
                  <Chip 
                    label={`${Math.round(product.nutriments['energy-kcal_100g'] || 0)} kcal/100g`} 
                    color="primary" 
                    size="small" 
                    sx={{ mb: 1 }} 
                  />
                )}
              </CardContent>
              <CardActions sx={{ justifyContent: 'space-between' }}>
                <Button component={Link} to={`/detail/${product.code}`} size="small" variant="outlined">
                  View Details
                </Button>
                <IconButton onClick={() => handleRemove(product.code)} size="small">
                  <DeleteIcon color="error" />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default SavedPage
