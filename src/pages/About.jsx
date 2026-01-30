import { Container, Stack, Typography, Box } from "@mui/material";
import Navbar from "../components/Navbar";
import painelImage from "../assets/painel_natal_arthurricci.webp";
import BackpackIcon from '@mui/icons-material/Backpack';

export default function About() {
    return (
        <Stack sx={{ minHeight: '100vh', bgcolor: '#1a1a1a' }}>
            <Navbar />
            <Container maxWidth="xl" sx={{ mt: { xs: 4, md: 12 }, mb: 8, position: 'relative' }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: 'flex-start',
                        gap: { xs: 4, md: 0 },
                        position: 'relative'
                    }}
                >
                    {/* Decorative Icon */}
                    <Box
                        sx={{
                            position: 'absolute',
                            left: { xs: -20, md: -60 },
                            top: { xs: -20, md: 60 },
                            color: '#9089fc',
                            display: { xs: 'none', sm: 'block' }
                        }}
                    >
                        <BackpackIcon sx={{ fontSize: 80 }} />
                    </Box>

                    <Box
                        sx={{
                            width: { xs: '100%', md: '50%' },
                            position: 'relative',
                            zIndex: 1
                        }}
                    >
                        <Box
                            component="img"
                            src={painelImage}
                            alt="Sobre o projeto"
                            sx={{
                                width: '100%',
                                height: { xs: '300px', md: '600px' },
                                objectFit: 'cover',
                                display: 'block'
                            }}
                        />
                    </Box>

                    <Box 
                        sx={{ 
                            flex: 1, 
                            pt: { xs: 2, md: 10 },
                            pl: { xs: 0, md: 4 },
                            zIndex: 2,
                            position: 'relative'
                        }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontWeight: 700,
                                fontSize: { xs: '4rem', md: '8rem' },
                                mb: 6,
                                letterSpacing: '-0.02em',
                                background: 'linear-gradient(to right, #646cff, #9089fc)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                ml: { md: -25 },
                                textTransform: 'uppercase',
                                lineHeight: 0.9,
                                fontFamily: '"Inter", "Roboto", sans-serif'
                            }}
                        >
                            SOBRE
                        </Typography>

                        <Box sx={{ maxWidth: '550px', ml: { md: 15 } }}>
                            <Typography
                                variant="body1"
                                sx={{
                                    fontSize: '1.1rem',
                                    lineHeight: 1.6,
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    mb: 4,
                                    fontWeight: 300
                                }}
                            >
                                A inspiração para desenvolver esta aplicação surgiu durante a criação de painéis semelhantes ao exibido na imagem. Para montá‑los, é essencial identificar quantas vezes cada letra aparece em uma frase, e foi justamente essa necessidade que motivou o projeto.
                            </Typography>
                        </Box>
                    </Box>
                    
                    {/* Bottom bar decorative element */}
                    <Box 
                        sx={{ 
                            position: 'absolute', 
                            bottom: { xs: -40, md: 0 }, 
                            right: 0, 
                            width: 80, 
                            height: 12, 
                            bgcolor: '#9089fc' 
                        }} 
                    />
                </Box>
            </Container>
        </Stack>
    )
}