import { AppBar, Toolbar, Typography, Button, Box, Container, Stack } from '@mui/material';
import { Home, History, Info } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';


export default function Navbar() {
    return (
        <AppBar position="static" color="transparent" elevation={0} sx={{
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(26, 26, 26, 0.8)'
        }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' } }}        >
                <Typography
                    variant="h6"
                    noWrap
                    component="div"
                    sx={{
                        flexGrow: 1,
                        display: 'flex',
                        fontWeight: 700,
                        letterSpacing: '.1rem',
                        color: 'inherit',
                        textDecoration: 'none'
                    }}
                >
                    LETTER COUNTER
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <NavLink to="/">
                        <Button
                            startIcon={<Home />}
                            sx={{ color: 'white', textTransform: 'none', '&:hover': { background: 'rgba(255,255,255,0.1)' } }}
                        >
                            Início
                        </Button>
                    </NavLink>
                    <NavLink to="/saved-items">
                        <Button
                            startIcon={<History />}
                            sx={{ color: 'white', textTransform: 'none', '&:hover': { background: 'rgba(255,255,255,0.1)' } }}
                        >
                            Itens Salvos
                        </Button>
                    </NavLink>
                    <NavLink to="/about">
                        <Button
                            startIcon={<Info />}
                            sx={{ color: 'white', textTransform: 'none', '&:hover': { background: 'rgba(255,255,255,0.1)' } }}
                        >
                            Sobre
                        </Button>
                    </NavLink>


                </Box>
            </Toolbar>
        </AppBar>
    );
}
