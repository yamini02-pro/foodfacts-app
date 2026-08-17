import { Card, CardActionArea, CardContent, CardMedia, Typography, Chip } from '@mui/material'
import { NavLink } from 'react-router-dom'

function FoodCard({ product }) {
  const calories = product.nutriments?.['energy-kcal_per_100g'] ? `${Math.round(product.nutriments['energy-kcal_per_100g'])} kcal` : 'N/A'
  const image = product.image_url || 'https://via.placeholder.com/300x200?text=No+Image'

  return (
    <NavLink to={`/detail/${product.code}`} style={{ textDecoration: 'none' }}>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardActionArea sx={{ flexGrow: 1 }}>
          <CardMedia
            component="img"
            height="200"
            image={image}
            alt={product.product_name}
          />
          <CardContent sx={{ p: 3, flexGrow: 1 }}>
            <Typography gutterBottom variant="h6" component="div" noWrap>
              {product.product_name?.substring(0, 50)}...
            </Typography>
            <Chip label={calories} color="primary" size="medium" sx={{ mb: 1 }} />
            {product.brands && (
              <Typography variant="body2" color="text.secondary">
                {product.brands}
              </Typography>
            )}
          </CardContent>
        </CardActionArea>
      </Card>
    </NavLink>
  )
}

export default FoodCard
