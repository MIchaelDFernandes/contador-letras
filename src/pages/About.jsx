import { Container, Stack, Typography } from "@mui/material";
import Navbar from "../components/Navbar";

export default function About() {
    return (
        <Stack>
            <Navbar />
            <Container maxWidth="md">
                <Typography variant="h2" component="h1" sx={{ mb: 2 }}>About</Typography>
            </Container>
        </Stack>
    )
}