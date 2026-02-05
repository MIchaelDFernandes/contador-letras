import {Card, CardContent, Typography, CardActions, Button, Divider, Badge} from '@mui/material';

export default function LetterCard({ letter, count }) {
    return (
        <Badge badgeContent={count} color="primary">
            <Card >
                <CardContent>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: '.1rem',
                            color: 'inherit',
                            textDecoration: 'none',
                            textAlign: 'center',
                            fontSize: '1.6rem',
                            textTransform: 'uppercase',

                        }}
                    >{letter}
                    </Typography>
                </CardContent>

            </Card>
        </Badge>

    );
}