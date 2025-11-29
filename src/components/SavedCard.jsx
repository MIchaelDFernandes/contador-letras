import { Card, CardContent, Chip, CardActions, Typography, Stack, Button, Divider } from "@mui/material";

export default function SavedCard({ letter, count }) {
    return (
        <Card>
            <CardContent>
                <Stack direction="row" spacing={2}>
                    <Typography variant="body2" sx={{ mb: 2, flexGrow: 1, textAlign: 'center' }}>Itens Salvos</Typography>
                </Stack>
            </CardContent>
            <Divider />
            <CardActions sx={{ justifyContent: 'center' }}>
                <Stack spacing={2} direction="row" flexGrow={1}>
                    <Stack direction="row" spacing={2} flexGrow={1} justifyContent="center" flexWrap="wrap">
                        <Chip label={letter + ' : ' + count} color="primary" />
                    </Stack>
                    <Button variant="outlined" color="error">Excluir</Button>
                </Stack>
            </CardActions>
        </Card>
    )
}