import { useState } from "react";
import api from "../api/axios";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            await api.post("/auth/register", { name, email, password });
            alert("Registered successfully");
            navigate("/login");
        } catch (err) {
            alert("Email already exists");
        }
    };

    return (
        <Card sx={{ maxWidth: 400, margin: "80px auto", p: 2 }}>
            <CardContent>
                <Typography variant="h5" mb={2}>Register</Typography>

                <TextField label="Name" fullWidth margin="normal"
                    value={name} onChange={(e) => setName(e.target.value)} />

                <TextField label="Email" fullWidth margin="normal"
                    value={email} onChange={(e) => setEmail(e.target.value)} />

                <TextField type="password" label="Password" fullWidth margin="normal"
                    value={password} onChange={(e) => setPassword(e.target.value)} />

                <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleRegister}>
                    Register
                </Button>
            </CardContent>
        </Card>
    );
}
