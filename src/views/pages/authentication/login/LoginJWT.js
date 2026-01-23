import React from "react";
import { Link } from "react-router-dom";
import { CardBody, FormGroup, Form, Input, Button, Label } from "reactstrap";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Mail, Lock, Check } from "react-feather";
import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";
import { connect } from "react-redux";
import logo from '../../../../assets/img/logo/jeet.png.jpeg'
import { Route } from "react-router-dom";
import Swal from "sweetalert2";

import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";
class LoginJWT extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
    };
  }
  handlechange = (e) => {
    e.preventDefault();
    this.setState({ [e.target.name]: e.target.value });
  };

  handleLogin = async (e) => {
    e.preventDefault();
    await axiosConfig
      .post("/admin/login", {
        email: this.state.email,
        password: this.state.password,
      })
      .then((response) => {
        console.log(response.data.user);
        sessionStorage.setItem("ad-token", response.data.user.token);
        sessionStorage.setItem(
          "AyuhAdminPanel",
          JSON.stringify(response.data.user)
        );
        // swal(`${response?.data.message}`);
        swal("Success!", "Login successfully!", "success");

        if (response?.data?.user?.token) {
          window.location.replace("/");
        }
        // this.props.history.push("/");
      })
      .catch((err) => {
        console.log(err);
        // swal("");
      });
    // try {
    //   const response = await axiosConfig.post("/admin/login", {
    //     email: this.state.email,
    //     password: this.state.password,
    //   });
    //   console.log(response);
    //   sessionStorage.setItem("ad-token", response.data.token);
    //   sessionStorage.setItem(
    //     "AyuhAdminPanel",
    //     JSON.stringify(response.data.user)
    //   );

    //   Swal.fire({
    //     icon: "success",
    //     title: "Success!",
    //     text: "Log In successfully.",
    //     confirmButtonColor: "#3085d6",
    //     confirmButtonText: "OK",
    //   }).then(() => {
    //     window.location.replace("/");
    //   });
    // } catch (error) {
    //   console.error("Login Error:", error);
    //   Swal.fire({
    //     icon: "error",
    //     title: "Oops...",
    //     text: "Something went wrong! Please try again later.",
    //   });
    // }
  };

  render() {
    return (
      <React.Fragment>
        <CardBody className="pt-1">
        <div className="logo-container mb-2">
          <img
            src={logo}
            alt="Logo"
            style={{ width: "150px", height: "100px",paddingLeft:"70px" }}
          />
        </div>
          <Form onSubmit={this.handleLogin}>
            <FormGroup className="form-label-group position-relative has-icon-left">
              <Input
                type="email"
                name="email"
                placeholder="E-mail"
                value={this.state.email}
                onChange={this.handlechange}
                required
              />
              <div className="form-control-position">
                <Mail size={15} />
              </div>
              <Label>Email </Label>
            </FormGroup>
            <FormGroup className="form-label-group position-relative has-icon-left">
              <Input
                type="password"
                name="password"
                placeholder="Password"
                value={this.state.password}
                onChange={this.handlechange}
                required
              />
              <div className="form-control-position">
                <Lock size={15} />
              </div>
              <Label>Password</Label>
            </FormGroup>
            <FormGroup className="d-flex justify-content-between align-items-center">
              <Checkbox
                color="primary"
                icon={<Check className="vx-icon" size={16} />}
                label="Remember me"
                defaultChecked={false}
                onChange={this.handleRemember}
                required
              />
              <div className="float-right">
                <Link to="/pages/forgot-password">Forgot Password?</Link>
              </div>
            </FormGroup>
            <div className="d-flex justify-content-between">
              <Route
                render={({ history }) => (
                  <Button.Ripple color="primary" type="submit">
                    Login
                  </Button.Ripple>
                )}
              />
            </div>
          </Form>
        </CardBody>
      </React.Fragment>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    values: state.auth.login,
  };
};
export default connect(mapStateToProps, { loginWithJWT })(LoginJWT);
