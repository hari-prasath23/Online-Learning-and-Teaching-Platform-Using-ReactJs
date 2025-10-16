import React from "react";
import { Box, Grid, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  footer: {
    backgroundColor: "black",
    color: "white",
    padding: theme.spacing(4),
    marginTop: theme.spacing(4),
  },
  link: {
    textDecoration: "none",
    color: "white",
    "&:hover": {
      textDecoration: "underline",
    },
  },
}));

function Footer() {
  const classes = useStyles();

  return (
    <Box className={classes.footer}>
      <Grid container spacing={4}>
        <Grid item xs={12} sm={4}>
          <Typography variant="h6">Learny</Typography>
          <Typography variant="body2">
            Learn from the best instructors around the world.
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography variant="h6">Links</Typography>
          <a href="/" className={classes.link}>
            <Typography variant="body2">Home</Typography>
          </a>
          <a href="/courses" className={classes.link}>
            <Typography variant="body2">Courses</Typography>
          </a>
          <a href="/instructor" className={classes.link}>
            <Typography variant="body2">Become an Instructor</Typography>
          </a>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography variant="h6">Contact</Typography>
          <Typography variant="body2">Email: contact@learny.com</Typography>
          <Typography variant="body2">Phone: +1 234 567 890</Typography>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Footer;