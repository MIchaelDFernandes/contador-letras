import { Container, Stack, Typography } from "@mui/material";
import Navbar from "../components/Navbar";
import SavedCard from "../components/SavedCard";

export default function SavedItens() {
    return (
        <Stack sx={{ minHeight: '100vh', backgroundColor: '#1a1a1a' }}>
            <Navbar />
            <Container maxWidth="md">
                <Typography variant="h2" component="h1" sx={{
                    background: 'linear-gradient(to right, #646cff, #9089fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    my: 4
                }}>
                    Itens Salvos
                </Typography>
                <Stack spacing={2}>
                    <SavedCard letter="A" count={10} />
                    <SavedCard letter="B" count={10} />
                    <SavedCard letter="C" count={10} />
                    <SavedCard letter="D" count={10} />
                </Stack>
            </Container>
        </Stack>
    )
}