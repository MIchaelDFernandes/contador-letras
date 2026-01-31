import { Container, Stack, Typography } from "@mui/material";
import Navbar from "../components/Navbar";
import SavedCard from "../components/SavedCard";
import EmptyStateCard from "../components/EmptyStateCard";
import { useEffect } from "react";
import { useState } from "react";

export default function SavedItens() {
    const [savedItems, setSavedItems] = useState([])
    useEffect(() => {
        const savedItems = JSON.parse(localStorage.getItem('savedItems')) || []
        setSavedItems(savedItems)
    }, [])

    function deleteItem(id) {
        const updatedItems = savedItems.filter(item => item.timestamp !== id)
        localStorage.setItem('savedItems', JSON.stringify(updatedItems))
        setSavedItems(updatedItems)
    }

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
                    {savedItems.length >0 ? savedItems.map((item) => (
                        <SavedCard key={item.timestamp} text={item.text} letters={item.letters} id={item.timestamp} deleteItem={deleteItem} />
                    )
                    ) : (
                        <Container maxWidth="md">
                            <EmptyStateCard />
                        </Container>

                    )}

                </Stack>
            </Container>
        </Stack>
    )
}