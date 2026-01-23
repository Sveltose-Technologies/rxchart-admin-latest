// import React from "react"
// import { Form, FormGroup, Input, Label, Button } from "reactstrap"
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy"
// import { Check } from "react-feather"
// import { connect } from "react-redux"
// import logo from '../../../../assets/img/logo/jeet.png.jpeg'
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions"
// import { history } from "../../../../history"

// class RegisterJWT extends React.Component {
//   state = {
//     email: "",
//     password: "",
//     name: "",
//     confirmPass: ""
//   }

//   handleRegister = e => {
//     e.preventDefault()
//     this.props.signupWithJWT(
//       this.state.email,
//       this.state.password,
//       this.state.name
//     )
//   }

//   render() {
//     return (
//       <>
//       <div className="logo-container mb-2">
//           <img
//             src={logo}
//             alt="Logo"
//             style={{ width: "150px", height: "100px",paddingLeft:"70px" }}
//           />
//         </div>
//       <Form action="/" onSubmit={this.handleRegister}>
//         <FormGroup className="form-label-group">
//           <Input
//             type="text"
//             placeholder="Name"
//             required
//             value={this.state.name}
//             onChange={e => this.setState({ name: e.target.value })}
//           />
//           <Label>Name</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="email"
//             placeholder="Email"
//             required
//             value={this.state.email}
//             onChange={e => this.setState({ email: e.target.value })}
//           />
//           <Label>Email</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Password"
//             required
//             value={this.state.password}
//             onChange={e => this.setState({ password: e.target.value })}
//           />
//           <Label>Password</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Confirm Password"
//             required
//             value={this.state.confirmPass}
//             onChange={e => this.setState({ confirmPass: e.target.value })}
//           />
//           <Label>Confirm Password</Label>
//         </FormGroup>
//         <FormGroup>
//           <Checkbox
//             color="primary"
//             icon={<Check className="vx-icon" size={16} />}
//             label=" I accept the terms & conditions."
//             defaultChecked={true}
//           />
//         </FormGroup>
//         <div className="d-flex justify-content-between">
//           <Button.Ripple
//             color="primary"
//             outline
//             onClick={() => {
//               history.push("/pages/login")
//             }}
//           >
//             Login
//           </Button.Ripple>
//           <Button.Ripple color="primary" type="submit">
//             Register
//           </Button.Ripple>
//         </div>
//       </Form>
//       </>
//     )
//   }
// }
// const mapStateToProps = state => {
//   return {
//     values: state.auth.register
//   }
// }
// export default connect(mapStateToProps, { signupWithJWT })(RegisterJWT)



import React, { useState } from "react";
import { Form, FormGroup, Input, Label, Button } from "reactstrap";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Check } from "react-feather";
import { useDispatch } from "react-redux";
import logo from "../../../../assets/img/logo/jeet.png.jpeg";
import axiosConfig from '../../../../axiosConfig'
import { signupWithJWT } from "../../../../redux/actions/auth/registerActions";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
// import { useHistory } from "../../../../history";

const RegisterJWT = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPass: "",
  });

  const dispatch = useDispatch();
  const history = useHistory();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const { email, password, name, confirmPass } = formData;

    if (password !== confirmPass) {
      alert("Passwords do not match!");
      return;
    }
    axiosConfig.post()
    dispatch(signupWithJWT(email, password, name));
  };

  return (
    <>
      <div className="logo-container mb-2">
        <img
          src={logo}
          alt="Logo"
          style={{ width: "150px", height: "100px", paddingLeft: "70px" }}
        />
      </div>
      <Form onSubmit={handleRegister}>
        <FormGroup className="form-label-group">
          <Input
            type="text"
            name="name"
            placeholder="Name"
            required
            value={formData.name}
            onChange={handleInputChange}
          />
          <Label>Name</Label>
        </FormGroup>
        <FormGroup className="form-label-group">
          <Input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleInputChange}
          />
          <Label>Email</Label>
        </FormGroup>
        <FormGroup className="form-label-group">
          <Input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleInputChange}
          />
          <Label>Password</Label>
        </FormGroup>
        <FormGroup className="form-label-group">
          <Input
            type="password"
            name="confirmPass"
            placeholder="Confirm Password"
            required
            value={formData.confirmPass}
            onChange={handleInputChange}
          />
          <Label>Confirm Password</Label>
        </FormGroup>
        <FormGroup>
          <Checkbox
            color="primary"
            icon={<Check className="vx-icon" size={16} />}
            label=" I accept the terms & conditions."
            defaultChecked={true}
          />
        </FormGroup>
        <div className="d-flex justify-content-between">
          <Button.Ripple
            color="primary"
            outline
            type="button"
            onClick={() => history.push("/pages/login")}
          >
            Login
          </Button.Ripple>
          <Button.Ripple color="primary" type="submit">
            Register
          </Button.Ripple>
        </div>
      </Form>
    </>
  );
};

export default RegisterJWT;
