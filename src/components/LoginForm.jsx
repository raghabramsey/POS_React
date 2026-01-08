import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";
import { Container, Grid, TextField } from "@material-ui/core";
import { Button, InputAdornment, IconButton } from "@material-ui/core";
import { FormControl, InputLabel, OutlinedInput } from "@material-ui/core";
import { VisibilityOff, Visibility } from "@material-ui/icons";

import clsx from "clsx";
import { useForm } from "react-hook-form";
import { loadPostAuth } from "../redux/actions/auth/authActions";
import { login } from "../services/authService";
import { useHistory } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
    height: "100vh",
    alignContent: "center",
    padding: theme.spacing(3),
  },
  form: {
    marginBottom: "20vh",
  },
  textField: {
    width: "100%",
  },
}));

const LoginForm = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const [data, setData] = useState({ showPassword: false });

  const classes = useStyles();
  const { handleSubmit, register } = useForm();

  const onSubmit = handleSubmit(async (fromValues) => {
    console.log(fromValues);
    // await dispatch(loadPostAuth(fromValues));
    
    try {
      await login(fromValues);
    alert("login success");
    window.location.assign("/Dashboard");
    console.log("Authkey");
      
    } catch (error) {
      console.log("error", typeof(error.response.status));
      if(error.response.status == 404){
        alert("Incorrect password");
        
      }
      if(error.response.status ==400){
        alert("Bad Request");
      }
      
    }
  });

  const handleClickShowPassword = () => {
    setData({ ...data, showPassword: !data.showPassword });
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <Container className={classes.container} maxWidth="xs">
      <form onSubmit={onSubmit} className={classes.form}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  inputRef={register}
                  label="Username"
                  name="username"
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl
                  className={clsx(classes.textField)}
                  variant="outlined"
                >
                  <InputLabel htmlFor="adornment-password">Password</InputLabel>
                  <OutlinedInput
                    id="adornment-password"
                    inputRef={register}
                    type={data.showPassword ? "text" : "password"}
                    name="password"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {data.showPassword ? (
                            <Visibility />
                          ) : (
                            <VisibilityOff />
                          )}
                        </IconButton>
                      </InputAdornment>
                    }
                    labelWidth={70}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Button color="primary" fullWidth type="submit" variant="contained">
              Log in
            </Button>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

export default LoginForm;
