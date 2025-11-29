import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            const res = await api.post("/auth/login", { email, password });
            login(res.data.token);
            navigate("/");
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <Card sx={{ maxWidth: 400, margin: "80px auto", p: 2 }}>
            <CardContent>
                <Typography variant="h5" mb={2}>Login</Typography>

                <TextField label="Email" fullWidth margin="normal"
                    value={email} onChange={(e) => setEmail(e.target.value)} />

                <TextField type="password" label="Password" fullWidth margin="normal"
                    value={password} onChange={(e) => setPassword(e.target.value)} />

                <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
                    Login
                </Button>

                <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/register")}>
                    Register
                </Button>
            </CardContent>
        </Card>
    );
}
