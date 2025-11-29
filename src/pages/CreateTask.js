import { useState } from "react";
import api from "../api/axios";
import { Button, TextField, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    const createTask = async () => {
        await api.post("/tasks", { title, description, priority: 3 });
        navigate("/");
    };

    return (
        <Card sx={{ maxWidth: 450, m: "50px auto", p: 2 }}>
            <CardContent>
                <Typography variant="h5" mb={2}>Create Task</Typography>

                <TextField label="Title" fullWidth margin="normal"
                           value={title} onChange={(e) => setTitle(e.target.value)} />

                <TextField label="Description" fullWidth margin="normal"
                           value={description} onChange={(e) => setDescription(e.target.value)} />

                <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={createTask}>
                    Save
                </Button>
            </CardContent>
        </Card>
    );
}
