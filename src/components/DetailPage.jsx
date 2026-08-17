import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'
import { 
  Container, Grid, Paper, Typography, Chip, Button, Box, CircularProgress,
  CardMedia, Alert 
} from '@mui/material'
import { addItem, removeItem } from '../store/savedSlice'
import NutritionRow from './NutritionRow.jsx'

function DetailPage() {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const savedItems = useSelector((state) => state.saved.items)
  const isSaved = savedItems.some((item) => item.code === productId)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${productId}.json`
        )
        setProduct(response.data.product)
      } catch (err) {
        setError('Product not found')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [productId])

  const toggleSave = () => {
    if (isSaved) {
      dispatch(removeItem(productId))
    } else {
      dispatch(addItem(product))
    }
  }

  if (loading) {
    return (
      <Container sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    )
  }

  if (error || !product) {
    return (
      <Container sx={{ py: 8 }}>
        <Alert severity="error">
          Product not found. <Button href="/" variant="outlined">Go Home</Button>
        </Alert>
      </Container>
    )
  }

  const nutriments = product.nutriments || {}

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button variant="outlined" sx={{ mb: 4 }} onClick={() => window.history.back()}>
        ← Back to results
      </Button>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <CardMedia
              component="img"
              height="300"
              image={product.image_url || 'https://via.placeholder.com/300x300?text=No+Image'}
              alt={product.product_name}
              sx={{ borderRadius: 2, objectFit: 'cover' }}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" gutterBottom>
              {product.product_name}
            </Typography>
            {product.brands && (
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {product.brands}
              </Typography>
            )}
            {product.nutrition_grades && (
              <Chip 
                label={`Nutrition Grade: ${product.nutrition_grades}`} 
                color={product.nutrition_grades === 'a' ? 'success' : product.nutrition_grades === 'b' ? 'primary' : 'warning'} 
                size="large" 
                sx={{ mb: 3 }} 
              />
            )}
            <Button 
              variant="contained" 
              size="large" 
              fullWidth 
              onClick={toggleSave}
              color={isSaved ? 'secondary' : 'primary'}
            >
              {isSaved ? 'Remove from Saved' : 'Save to List'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Typography variant="h5" gutterBottom sx={{ mt: 4, mb: 3 }}>
        Nutrition Facts (per 100g)
      </Typography>
      <Paper elevation={2} sx={{ p: 3 }}>
        <NutritionRow label="Calories" value={nutriments['energy-kcal_100g']} />
        <NutritionRow label="Fat" value={nutriments['fat_100g']} />
        <NutritionRow label="Saturated Fat" value={nutriments['saturated-fat_100g']} />
        <NutritionRow label="Carbohydrates" value={nutriments['carbohydrates_100g']} />
        <NutritionRow label="Sugars" value={nutriments['sugars_100g']} />
        <NutritionRow label="Fiber" value={nutriments['fiber_100g']} unit="g" />
        <NutritionRow label="Proteins" value={nutriments['proteins_100g']} />
        <NutritionRow label="Salt" value={nutriments['salt_100g']} />
      </Paper>
    </Container>
  )
}

export default DetailPage
