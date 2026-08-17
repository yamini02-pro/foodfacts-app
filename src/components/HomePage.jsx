import { useState, useEffect } from 'react'
import axios from 'axios'
import { Container, Grid, Typography, Box, CircularProgress } from '@mui/material'
import SearchBar from './SearchBar.jsx'
import FoodCard from './FoodCard.jsx'

function HomePage() {
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [validationError, setValidationError] = useState('')

  const search = async () => {
    if (!query.trim()) {
      setValidationError('Please enter a food name')
      return
    }
    setValidationError('')
    setLoading(true)
    try {
      const response = await axios.get(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&json=1&page_size=24&page=1&fields=code,product_name,image_url,nutriments,brands,nutrition_score_uk_wa`
      )
      setProducts(response.data.products || [])
    } catch (error) {
      console.error('Search error:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    search()
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center" sx={{ mb: 4, color: 'primary.main' }}>
        FoodFacts
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
        Search for any food to get detailed nutrition information powered by OpenFoodFacts
      </Typography>
      <SearchBar 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onSubmit={handleSubmit}
        error={validationError}
        helperText={validationError || 'Enter a food name like apple, pizza, or banana'}
      />
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
          <CircularProgress size={60} thickness={4} />
        </Box>
      ) : products.length > 0 ? (
        <>
          <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
            Results for "{query}" ({products.length} found)
          </Typography>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.code}>
                <FoodCard product={product} />
              </Grid>
            ))}
          </Grid>
        </>
      ) : query ? (
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mt: 8 }}>
          No results found for "{query}". Try a different food name.
        </Typography>
      ) : (
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Welcome to FoodFacts!
          </Typography>
          <Typography color="text.secondary">
            Start searching for foods to discover their nutrition facts.
          </Typography>
        </Box>
      )}
    </Container>
  )
}

export default HomePage
