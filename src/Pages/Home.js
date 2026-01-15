import React from "react";
import { Box, Button, Checkbox, FormControlLabel, Grid, TextField, Typography, Link, Avatar, Paper, Container, Stack, CardMedia, Card, CardContent, CardActions, AppBar, Toolbar, IconButton, MenuItem, Menu } from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import { useState } from "react";

const Home = () => {
    const data = [
        {id: 1, name: "First Blog", text: "This is the content of the first blog."
        },
        {
            id: 2, name: "Second Blog", text: "This is the content of the second blog."
        },
        {
            id: 3, name: "Third Blog", text: "This is the content of the second blog."
        },
        {
            id: 4, name: "Fourth Blog", text: "This is the content of the second blog."
        },
        {
            id: 5, name: "Fifth Blog", text: "This is the content of the second blog."
        },
        {
            id: 6, name: "Sixth Blog", text: "This is the content of the second blog."
        },
        {
            id: 7, name: "Seveth Blog", text: "This is the content of the second blog."
        },
        {
            id: 8, name: "Eight Blog", text: "This is the content of the second blog."
        },
    ];
    const [anchor, setAnchor] = useState(null);
    const handleClose = () => {
        setAnchor(null);
    }
    const handleMenu = (e) => {
        setAnchor(e.currentTarget);
    }
    return (
        <Box>
            <Box>
                <AppBar position="static">
                    <Toolbar>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            My Blog
                        </Typography>
                        <Box>
                            <IconButton size="large" color="inherit" onClick={handleMenu}>
                                <AccountCircle />
                            </IconButton>
                            <Menu id="menu-appbar" anchorEl={anchor}
                            keepMounted 
                            open={Boolean(anchor)}
                            onClose={handleClose}>
                                <MenuItem onClick={handleClose}>Profile</MenuItem>
                                <MenuItem onClick={handleClose}>My account</MenuItem>
                                <MenuItem onClick={handleClose}>Logout</MenuItem>
                            </Menu>
                        </Box>
                    </Toolbar>
                </AppBar>
            </Box>
        <Box sx={{ p: 2 }}>
            <Container maxWidth="md">
                <Typography variant="h3" align="center" color="text.primary" gutterBottom>
                    My Blog Website
                </Typography>
                <Typography variant="h5" align="center" color="text.secondary" paragraph>
                    Lorem Ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </Typography>
                <Stack sx={{ pt: 4 }} direction={"row"} spacing={2} justifyContent="center">
                    <Button variant="contained">
                        Popular Blogs
                    </Button>
                    <Button variant="outlined">
                        New Blogs
                    </Button>
                </Stack>
            </Container>
        </Box>
        <Container sx={{ py: 4 }}>
        <Grid container spacing={4}>
  {data.map((i) => (
    <Grid item key={i.id} xs={12} sm={6} md={4}>
      <Card>
        <CardMedia
          component="img"
          sx={{ height: 140 }}
          image="https://images7.alphacoders.com/130/1308692.jpeg"
          alt={i.name}
        />
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {i.name}
          </Typography>
          <Typography>{i.text}</Typography>
        </CardContent>
        <CardActions>
          <Button size="small">View</Button>
          <Button size="small">Share</Button>
        </CardActions>
      </Card>
    </Grid>
  ))}
</Grid>

</Container>
<Box sx={{ bgcolor: 'background.paper', p: 6 }} component="footer">
    <Typography variant="h6" align="center" gutterBottom>Blog footer</Typography>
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
    );
}
export default Home;