import React, { Component } from "react";
import swal from "sweetalert";
import { Button, TextField, Link } from "@material-ui/core";
import { withRouter } from "./utils";
const axios = require("axios");
const bcrypt = require("bcryptjs");
var salt = bcrypt.genSaltSync(10);

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      password: ''
    };
  }

  onChange = (e) => this.setState({ [e.target.name]: e.target.value });

  login = () => {
    const pwd = bcrypt.hashSync(this.state.password, salt);

    axios.post('http://localhost:2000/login', {
      username: this.state.username,
      password: pwd,
    }).then((res) => {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user_id', res.data.id);
      this.props.navigate("/dashboard");
    }).catch((err) => {
      if (err.response && err.response.data && err.response.data.errorMessage) {
        swal({
          text: err.response.data.errorMessage,
          icon: "error",
          type: "error"
        });
      }
    });
  }

  render() {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "350px"
        }}>
          <h2 style={{
            marginBottom: "20px",
            color: "#3f51b5",
            fontWeight: "bold",
            letterSpacing: "1px"
          }}>
            Login
          </h2>

          <TextField
            fullWidth
            variant="outlined"
            type="text"
            autoComplete="off"
            name="username"
            value={this.state.username}
            onChange={this.onChange}
            placeholder="User Name"
            required
            style={{ marginBottom: "20px" }}
          />

          <TextField
            fullWidth
            variant="outlined"
            type="password"
            autoComplete="off"
            name="password"
            value={this.state.password}
            onChange={this.onChange}
            placeholder="Password"
            required
            style={{ marginBottom: "25px" }}
          />

          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            style={{
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "16px"
            }}
            disabled={this.state.username === '' && this.state.password === ''}
            onClick={this.login}
          >
            Login
          </Button>

          <div style={{ marginTop: "20px" }}>
            <span style={{ marginRight: "5px", color: "#555" }}>Don’t have an account?</span>
            <Link
              component="button"
              style={{
                fontFamily: "inherit",
                fontSize: "inherit",
                color: "#3f51b5",
                fontWeight: "bold",
                textDecoration: "none"
              }}
              onClick={() => {
                this.props.navigate("/register");
              }}
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Login);
