import React, { Component } from 'react'
import { Card, CardContent, Typography } from '@mui/material'

class ClassFoodCard extends Component {
  constructor(props) {
    super(props)
    this.state = { expanded: false }
  }

  componentDidMount() {
    console.log('ClassFoodCard mounted')
  }

  componentWillUnmount() {
    console.log('ClassFoodCard unmounting')
  }

  toggleExpanded = () => {
    this.setState({ expanded: !this.state.expanded })
  }

  render() {
    const { product } = this.props
    const { expanded } = this.state

    return (
      <Card>
        <CardContent>
          <Typography variant="h6">{product.product_name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {product.brands}
          </Typography>
          <button onClick={this.toggleExpanded}>
            {expanded ? 'Collapse' : 'Expand'}
          </button>
          {expanded && (
            <Typography>{product.product_name} details...</Typography>
          )}
        </CardContent>
      </Card>
    )
  }
}

export default ClassFoodCard
