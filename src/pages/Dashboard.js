import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { Button, Card, CardContent, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const res = await api.get("/tasks");
        setTasks(res.data);
    };

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        loadTasks();
    };

    return (
        <>
            <Button sx={{ float: "right", mt: 2, mr: 2 }} onClick={logout}>Logout</Button>

            <Typography variant="h4" textAlign="center" mt={4}>My Tasks</Typography>

            <Button variant="contained" sx={{ display: "block", mx: "auto", mt: 3 }}
                    onClick={() => navigate("/create")}>
                Create Task
            </Button>

            <Grid container spacing={2} sx={{ p: 4 }}>
                {tasks.map((task) => (
                    <Grid item xs={12} md={4} key={task.id}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{task.title}</Typography>
                                <Typography>{task.description}</Typography>

                                <Button
                                    variant="outlined"
                                    sx={{ mt: 2, mr: 1 }}
                                    onClick={() => navigate(`/edit/${task.id}`)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    variant="contained"
                                    color="error"
                                    sx={{ mt: 2 }}
                                    onClick={() => deleteTask(task.id)}
                                >
                                    Delete
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </>
    );
}
