import React, { Component } from "react";
import swal from "sweetalert";
import { Button, TextField, Link } from "@material-ui/core";
import { withRouter } from "./utils";
const axios = require("axios");

class Register extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      password: '',
      confirm_password: ''
    };
  }

  onChange = (e) => this.setState({ [e.target.name]: e.target.value });

  register = () => {
    axios.post('http://localhost:2000/register', {
      username: this.state.username,
      password: this.state.password,
    }).then((res) => {
      swal({
        text: res.data.title,
        icon: "success",
        type: "success"
      });
      this.props.navigate("/");
    }).catch((err) => {
      swal({
        text: err.response.data.errorMessage,
        icon: "error",
        type: "error"
      });
    });
  }

  render() {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center"
        }}>
          <h2 style={{ marginBottom: "20px", color: "#333" }}>Register</h2>

          <TextField
            fullWidth
            margin="normal"
            type="text"
            autoComplete="off"
            name="username"
            value={this.state.username}
            onChange={this.onChange}
            placeholder="User Name"
            required
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            autoComplete="off"
            name="password"
            value={this.state.password}
            onChange={this.onChange}
            placeholder="Password"
            required
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            autoComplete="off"
            name="confirm_password"
            value={this.state.confirm_password}
            onChange={this.onChange}
            placeholder="Confirm Password"
            required
          />

          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            style={{
              marginTop: "20px",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "bold",
              textTransform: "none",
              background: "#3f51b5"
            }}
            disabled={this.state.username === '' || this.state.password === ''}
            onClick={this.register}
          >
            Register
          </Button>

          <div style={{ marginTop: "20px" }}>
            <span style={{ color: "#555" }}>Already have an account? </span>
            <Link
              component="button"
              style={{ fontFamily: "inherit", fontSize: "14px", color: "#3f51b5", fontWeight: "bold" }}
              onClick={() => {
                this.props.navigate("/");
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Register);
