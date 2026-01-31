import { Card, CardContent, Typography, Box } from "@mui/material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder"

export default function EmptyStateCard() {
    return (
        <Card
            sx={{
                maxWidth: 360,
                margin: "0 auto",
                textAlign: "center",
                padding: 2,
                boxShadow: 3,
            }}
        >
            <CardContent>
                <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                    <BookmarkBorderIcon sx={{ fontSize: 80, color: "grey.400" }} />
                </Box>

                <Typography variant="h6" color="text.secondary">
                    Você ainda não salvou nenhum item
                </Typography>
            </CardContent>
        </Card>
    );
}
