import { Card, CardContent, Typography, CardActions, Button, Divider } from '@mui/material';

export default function LetterCard({ letter, count }) {
    return (
        <Card sx={{ minWidth: 100 }}>
            <CardContent>
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 700,
                        letterSpacing: '.1rem',
                        color: 'inherit',
                        textDecoration: 'none',
                        textAlign: 'center',
                        fontSize: '2rem',
                        textTransform: 'uppercase',

                    }}
                >{letter}
                </Typography>
            </CardContent>
            <Divider />
            <CardActions sx={{ justifyContent: 'center', fontSize: '1.5rem' }}>
                {count}
            </CardActions>
        </Card>
    );
}