import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Home, History, Info } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';


export default function Navbar() {
    return (
        <AppBar position="static" color="transparent" elevation={0} sx={{
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(26, 26, 26, 0.8)'
        }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' } }}>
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
                    FREQUÊNCIA DE LETRAS
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    {[
                        { label: 'Início', path: '/', icon: <Home />, end: true },
                        { label: 'Frases Salvas', path: '/saved-items', icon: <History /> },
                        { label: 'Sobre', path: '/about', icon: <Info /> }
                    ].map((item) => (
                        <NavLink key={item.path} to={item.path} end={item.end}>
                            {({ isActive }) => (
                                <Button
                                    startIcon={item.icon}
                                    sx={{
                                        color: isActive ? 'linear-gradient(to right, #646cff, #9089fc)' : 'white',
                                        textTransform: 'none',
                                        '&:hover': { background: 'rgba(255,255,255,0.1)' }
                                    }}
                                >
                                    {item.label}
                                </Button>
                            )}
                        </NavLink>
                    ))}
                </Box>
            </Toolbar>
        </AppBar>
    );
}