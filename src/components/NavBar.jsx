import { useSelector } from 'react-redux'
import { AppBar, Toolbar, Typography, Button, Badge } from '@mui/material'
import { NavLink } from 'react-router-dom'
import SaveIcon from '@mui/icons-material/Save'

function NavBar() {
  const savedCount = useSelector((state) => state.saved.items.length)

  return (
    <AppBar position="static" sx={{ mb: 2 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h5" component="div">
          FoodFacts
        </Typography>
        <div>
          <Button
            component={NavLink}
            to="/"
            color="inherit"
            sx={{ mr: 2 }}
          >
            Search
          </Button>
          <Badge badgeContent={savedCount} color="secondary" sx={{ mr: 2 }}>
            <Button
              component={NavLink}
              to="/saved"
              color="inherit"
              startIcon={<SaveIcon />}
            >
              Saved
            </Button>
          </Badge>
        </div>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
