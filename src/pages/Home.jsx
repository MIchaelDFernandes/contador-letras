import { Save as SaveIcon } from '@mui/icons-material'
import {
    Alert, 
    Box, 
    Button, 
    Container, 
    Divider, 
    FormControlLabel, 
    Snackbar, 
    Switch, 
    TextField, 
    Typography} from '@mui/material'
import OrderAlphabetically from '../utils/OrderAlphabetically'
import OrderByFrequencyThenAlphabetically from '../utils/OrderByFrequencyThenAlphaberically'
import { useEffect, useState } from 'react'
import LetterCard from '../components/LetterCard'
import Navbar from '../components/Navbar'

export default function Home() {
    const [text, setText] = useState('')
    const [letters, setLetters] = useState({})
    const [openSuccess, setOpenSuccess] = useState(false)
    const [openError, setOpenError] = useState(false)
    const [orderByFrequency, setOrderByFrequency] = useState(false)
    const savedItems = JSON.parse(localStorage.getItem('savedItems')) || []

    function saveItem(text) {
        // Check if the text is already saved
        const isSaved = savedItems.some(savedItem => savedItem.text.toLowerCase() === text.toLowerCase())
        if (isSaved) return

        try {
            const item = {
                text,
                letters,
                timestamp: new Date().toISOString()
            }


            savedItems.push(item)
            localStorage.setItem('savedItems', JSON.stringify(savedItems))
            console.log(savedItems)
            setOpenSuccess(true)

        } catch (error) {
            console.error('Erro ao salvar item:', error)
            setOpenError(true)
        }
    }

    useEffect(() => {

        function withoutAccent(text) {
            text = text.toLowerCase();
            let res = text.replace(/[áàâãä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[íìîï]/g, 'i').replace(/[óòôõö]/g, 'o').replace(/[úùûü]/g, 'u')
            count(res)
        }

        function count(text) {
            const letterCount = text.split('').reduce((acc, letter) => {
                if (letter.trim() !== '') {
                    acc[letter] = (acc[letter] || 0) + 1
                }
                return acc
            }, {})
            setLetters(letterCount)
        }
        withoutAccent(text)
    }, [text])

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Container maxWidth="md" sx={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 4,
                py: 8
            }}>
                <Typography variant="h2" component="h1" sx={{
                    background: 'linear-gradient(to right, #646cff, #9089fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 'bold',
                    textAlign: 'center'
                }}>
                    Qual a frequência de cada letra?
                </Typography>

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    variant="outlined"
                    placeholder="Digite uma frase aqui!"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    sx={{ maxWidth: 800 }}
                />
                {text.trim().length > 0 && (
                    <Button variant="contained" startIcon={<SaveIcon />} color="primary" onClick={() => saveItem(text)}>Salvar</Button>
                )}
                <Container maxWidth="md" sx={{textAlign: 'center'}}>
                    {text.trim().length > 0 && (
                        <>
                            <Typography variant="h4" sx={{ mb: 2 }}>Resultados</Typography>
                            <FormControlLabel
                                control={<Switch />}
                                label="Ordenar por frequência"
                                checked={orderByFrequency}
                                onChange={(e) => setOrderByFrequency(e.target.checked)}
                                sx={{ mb: 2 }}
                            />
                            <Divider sx={{ mb: 4 }}/>
                        </>

                    )}
                    <Container sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                        {orderByFrequency ? OrderByFrequencyThenAlphabetically(letters).map(([letter, count]) => (
                            <LetterCard key={letter} letter={letter} count={count} />
                        )) : OrderAlphabetically(letters).map(([letter, count]) => (
                            <LetterCard key={letter} letter={letter} count={count} />
                        ))}
                    </Container>
                </Container>
            </Container>
            <Snackbar open={openSuccess} onClose={() => setOpenSuccess(false)} autoHideDuration={4000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <Alert
                    onClose={() => setOpenSuccess(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    Salvo com sucesso!
                </Alert>
            </Snackbar >
            <Snackbar open={openError} onClose={() => setOpenError(false)} autoHideDuration={4000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <Alert
                    onClose={() => setOpenError(false)}
                    severity="error"
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    Erro ao salvar item!
                </Alert>
            </Snackbar >
        </Box>
    )
}
