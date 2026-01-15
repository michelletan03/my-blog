import React from "react";
import { Box, Button, Checkbox, FormControlLabel, Grid, TextField, Typography, Link, Avatar, Paper } from "@mui/material";

const Login = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        console.log({
            email: data.get('email'),
            password: data.get('password'),
        });
    }
  return (

    <Grid container component="main" sx={{height: '100vh'}}>
        <Grid 
        item xs={false} sm={4} md={7}
        sx={{
            minHeight: '100vh',
            backgroundImage: "url(https://wallpapercave.com/wp/wp8151581.jpg)",
            backgroundRepeat: 'no-repeat',
            backgroundColor: (t) =>
                t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
            backgroundSize: 'cover',
            backgroundPosition: 'center',   
        }}/>
        <Grid item xs={12} sm={8} md={5} component={Paper} square elevation={6}> 
        <Box sx={{width: '300px', my: 8, mx: 4, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Avatar sx={{m: 1, bgcolor: 'secondary.main'}}></Avatar>
        <Typography variant="h5">Sign In</Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{mt: 1}}>
            <TextField margin="normal" required fullWidth id='email' label="Email Address" name="email" autoFocus/>
            <TextField margin="normal" required fullWidth id='password' label="Password" name="password" type="password" autoFocus/>
            <FormControlLabel control={<Checkbox/>} label="Remember Me"/>
            <Button fullWidth type="submit" variant="contained" sx={{mt: 3, mb: 3}}>Sign In</Button>
            <Grid container justifyContent="space-between">
                <Grid item xs>
                    <Link href="#" variant="body2">Forgot password?</Link>
                </Grid>
                <Grid item>
                    <Link href="#" variant="body2">Don't have an account? Sign Up</Link>
                </Grid>
            </Grid>
            <Typography variant="body2" color="text.secondary" align="center" sx={{mt: 5}}>
                Copyright © {''}
                <Link color="inherit" href="#"> 
                Michelle's Website {''}
                </Link>
                {''}
                {new Date().getFullYear()}
            </Typography>
        </Box>
        </Box>

        </Grid>
       
    </Grid>

  );
};

export default Login;