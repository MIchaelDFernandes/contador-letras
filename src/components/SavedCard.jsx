import { Card, CardContent, Chip, CardActions, Typography, Stack, Button, Divider } from "@mui/material";

export default function SavedCard({ text, letters, id, deleteItem }) {
    return (
        <Card>
            <CardContent>
                <Stack direction="row" spacing={2}>
                    <Typography variant="body2" sx={{ mb: 2, flexGrow: 1, textAlign: 'center' }}>{text}</Typography>
                </Stack>
            </CardContent>
            <Divider />
            <CardActions sx={{ justifyContent: 'center' }}>
                <Stack spacing={2} direction="row" flexGrow={1}>
                    <Stack direction="row" spacing={2} flexGrow={1} justifyContent="center" flexWrap="wrap">
                        {Object.entries(letters).map(([letter, count]) => (
                            <Chip key={letter} label={letter.toUpperCase() + ' : ' + count} color="primary" />
                        ))}
                    </Stack>
                    <Button variant="outlined" color="error" onClick={() => deleteItem(id)}>Excluir</Button>
                </Stack>
            </CardActions>
        </Card>
    )
}