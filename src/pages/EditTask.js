import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { Button, TextField, Card, CardContent, Typography } from "@mui/material";

export default function EditTask() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [task, setTask] = useState({
        title: "",
        description: "",
        priority: 3,
        completed: false
    });

    useEffect(() => {
        loadTask();
    }, []);

    const loadTask = async () => {
        const res = await api.get(`/tasks/${id}`);
        setTask(res.data);
    };

    const updateTask = async () => {
        await api.put(`/tasks/${id}`, task);
        navigate("/");
    };

    return (
        <Card sx={{ maxWidth: 450, m: "50px auto", p: 2 }}>
            <CardContent>
                <Typography variant="h5" mb={2}>Edit Task</Typography>

                <TextField label="Title" fullWidth margin="normal"
                           value={task.title} onChange={(e) => setTask({ ...task, title: e.target.value })}/>

                <TextField label="Description" fullWidth margin="normal"
                           value={task.description} onChange={(e) => setTask({ ...task, description: e.target.value })}/>

                <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={updateTask}>
                    Update
                </Button>
            </CardContent>
        </Card>
    );
}
