import {Card, CardContent, Chip, CardActions, Typography, Stack, Button, Divider, Avatar} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

export default function SavedCard({text, letters, id, deleteItem}) {
    return (
        <Card>
            <CardContent>
                <Stack direction="row" spacing={2} alignItems={"center"} justifyContent={"space-around"}>
                    <Stack>
                        <Typography variant="h6" sx={{mb: 2, flexGrow: 1, textAlign: 'center'}}>{text}</Typography>
                        <Divider sx={{mb: 2}}/>
                        <Stack spacing={2} direction="row" flexGrow={1}>
                            <Stack direction="row" spacing={2} flexGrow={1} justifyContent="center" flexWrap="wrap">
                                {Object.entries(letters).map(([letter, count]) => (

                                    <Chip color="primary" avatar={<Avatar>{letter.toUpperCase()}</Avatar>}
                                          label={count.toString()} key={letter} sx={{mb: 1}} variant="outlined"
                                          size="medium"/>

                                ))}
                            </Stack>

                        </Stack>
                    </Stack>
                    <Stack>
                        <Button variant="outlined" color="error" startIcon={<DeleteIcon/>} onClick={() => deleteItem(id)}>Excluir</Button>
                    </Stack>
                </Stack>


            </CardContent>
        </Card>
    )
}