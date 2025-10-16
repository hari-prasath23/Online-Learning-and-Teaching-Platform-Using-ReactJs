import { Box, makeStyles, Typography } from "@material-ui/core";
import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { db } from "../fire";
import MyLearning from "./MyLearning";
const useStyles = makeStyles((theme) => ({
  box1: {
    marginTop: "60px",
    height: "150px",
    backgroundColor: "#3e4145",
  },
  h1: {
    textAlign: "left",
    color: "white",
    paddingLeft: "50px",
    paddingTop: "30px",
  },
  box2: {
    marginTop: "50px",
  },
}));

function Studentprofile(props) {
  const [name, setName] = useState();
  const { currentUser } = useAuth();
  const classes = useStyles();
  const getName = () => {
    db.collection("users")
      .doc(currentUser.uid)
      .get()
      .then((doc) => {
        setName(doc.data().name);
      });
  };
  useEffect(() => {
    getName();
  }, []);
  console.log(name);
  return (
    <div>
      <Box className={classes.box1}>
        <h1 className={classes.h1}>Welcome {name}</h1>
      </Box>
      <Box className={classes.box2}>
        <Typography variant="h5"> Courses you have enrolled</Typography>
        <MyLearning />
      </Box>
    </div>
  );
}

export default Studentprofile;
