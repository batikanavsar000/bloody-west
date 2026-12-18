import { useState } from 'react';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Divider,
  IconButton,
  InputBase,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlineOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const [query, setQuery] = useState('');
  const [accountMenuAnchor, setAccountMenuAnchor] = useState(null);
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();

  function handleSearch(event) {
    event.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  }

  function handleAccountIconClick(event) {
    if (user) {
      setAccountMenuAnchor(event.currentTarget);
    } else {
      navigate('/login');
    }
  }

  function closeAccountMenu() {
    setAccountMenuAnchor(null);
  }

  async function handleLogout() {
    closeAccountMenu();
    await logout();
    navigate('/');
  }

  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ py: 1.5, gap: 2, flexWrap: 'wrap' }}>
        <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center' }}>
          <Box
            component="img"
            src="/images/brand/bloody-west-logo.png"
            alt="Bloody West"
            data-header-logo=""
            sx={{ height: { xs: 54, md: 70 } }}
          />
        </Box>

        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{
            flex: 1,
            minWidth: 160,
            display: 'flex',
            alignItems: 'center',
            bgcolor: 'background.paper',
            border: 1,
            borderColor: 'divider',
            borderRadius: 1,
            px: 1,
          }}
        >
          <InputBase
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the store"
            fullWidth
            sx={{ color: 'text.primary', px: 1 }}
            inputProps={{ 'aria-label': 'Search products' }}
          />
          <IconButton type="submit" color="primary" aria-label="Search">
            <SearchIcon />
          </IconButton>
        </Box>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          {isAdmin && (
            <Button
              component={RouterLink}
              to="/backstage"
              variant="outlined"
              color="secondary"
              size="small"
            >
              Backstage
            </Button>
          )}
          <Tooltip title={user ? user.displayName || user.email : 'Account'}>
            <IconButton
              onClick={handleAccountIconClick}
              aria-label="Account"
              aria-haspopup={user ? 'true' : undefined}
              sx={{ color: 'text.primary' }}
            >
              <PersonOutlineIcon />
            </IconButton>
          </Tooltip>
          <Menu anchorEl={accountMenuAnchor} open={Boolean(accountMenuAnchor)} onClose={closeAccountMenu}>
            <MenuItem disabled sx={{ opacity: '1 !important' }}>
              <ListItemText primary={user?.email} />
            </MenuItem>
            <Divider />
            <MenuItem component={RouterLink} to="/orders" onClick={closeAccountMenu}>
              My orders
            </MenuItem>
            <MenuItem onClick={handleLogout}>Log out</MenuItem>
          </Menu>
          <Tooltip title="Cart">
            <IconButton
              component={RouterLink}
              to="/cart"
              aria-label="Cart"
              sx={{ color: 'text.primary' }}
            >
              <Badge badgeContent={itemCount} color="primary">
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
