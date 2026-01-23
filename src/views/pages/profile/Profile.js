// // import React from "react";
// // import {
// //   Row,
// //   Col,
// //   Button,
// //   Form,
// //   Label,
// //   Input,
// //   Card,
// //   CardTitle,
// // } from "reactstrap";
// // import "../../../assets/scss/pages/users-profile.scss";
// // import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
// // import { Check } from "react-feather";
// // import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// // import axios from "axios";
// // import swal from "sweetalert";
// // import axiosConfig from "../../../axiosConfig";

// // class Profile extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {
// //       name: "",
// //       email: "",
// //       mobile: "",
// //       cnfmPassword: "",
// //       password: "",
// //       adminimg: "",
// //       selectedName: "",
// //       selectedFile: null,
// //       data: {},
// //     };
// //   }

// //   //Image Submit Handler
// //   onChangeHandler = (event) => {
// //     this.setState({ selectedFile: event.target.files[0] });
// //     this.setState({ selectedName: event.target.files[0].name });
// //     console.log(event.target.files[0]);
// //   };

// //   componentDidMount() {
// //     let AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
// //     axiosConfig
// //       .get(`/admin/viewById/${AyuhAdminPanel?._id}`)
// //       .then((response) => {
// //         console.log(response.data?.admin);
// //         const { name, mobileNo, email, image, password, cnfmPassword } =
// //           response.data.admin;
// //         // console.log(image);
// //         this.setState({
// //           name: name,
// //           email: email,
// //           mobile: mobileNo,
// //           // password: password,
// //           // cnfmPassword: cnfmPassword,
// //           image: image,
// //         });
// //       })
// //       .catch((error) => {
// //         console.log(error);
// //       });
// //   }

// //   changeHandler = (e) => {
// //     this.setState({ [e.target.name]: e.target.value });
// //   };

// //   submitHandler = (e) => {
// //     e.preventDefault();
// //     const data = new FormData();
// //     data.append("name", this.state.name);
// //     data.append("email", this.state.email);
// //     data.append("mobileNo", this.state.mobile);
// //     // data.append("password", this.state.password);
// //     // data.append("cnfmPassword", this.state.cnfmPassword);
// //     if (this.state.selectedFile !== null) {
// //       data.append("image", this.state.selectedFile, this.state.selectedName);
// //     }

// //     for (var value of data.values()) {
// //       console.log(value);
// //     }

// //     for (var key of data.keys()) {
// //       console.log(key);
// //     }
// //     let AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
// //     // let { id } = this.props.match.params;
// //     axiosConfig
// //       .put(`/admin/update/${AyuhAdminPanel?._id}`, data, {
// //         // headers: {
// //         //   "ad-token": sessionStorage.getItem("ad-token"),
// //         // },
// //       })
// //       .then((response) => {
// //         this.setState(response.data)
// //         console.log(response.data);
// //         swal("Success!", "Submitted SuccessFull!", "success");
// //         // window.location.reload("/#/pages/profile");
// //       })

// //       .catch((error) => {
// //         swal("Error!", "You clicked the button!", "error");
// //         console.log(error.response);
// //       });
// //   };
// //   render() {
// //     return (
// //       <React.Fragment>
// //         <Breadcrumbs
// //           breadCrumbTitle="Profile"
// //           breadCrumbParent="Pages"
// //           breadCrumbActive="Profile"
// //         />
// //         <div id="user-profile">
// //           <Row className="m-0 justify-content-center">
// //             <Col lg="4" md="4" xl="4" sm="12">
// //               <Card className="bg-authentication rounded-0 mb-0 w-100">
// //                 <div className="profile-img text-center st-1">
// //                   <img
// //                     src={`https://sample.rupioo.com/Images/${this.state.image}`}
// //                     alt="adminimg"
// //                     className="img-fluid img-border rounded-circle box-shadow-1"
// //                     width={150}
// //                     height={150}
// //                   />
// //                   <ul className="lst-1">
// //                     <li className="lst-2">
// //                       Name: <span className="lst-3">{this.state.name}</span>
// //                     </li>
// //                     <li className="lst-2">
// //                       Mobile: <span className="lst-3">{this.state.mobile}</span>
// //                     </li>
// //                     <li className="lst-2">
// //                       Email: <span className="lst-3">{this.state.email}</span>
// //                     </li>
// //                   </ul>
// //                 </div>
// //               </Card>
// //             </Col>
// //             <Col
// //               sm="12"
// //               xl="8"
// //               lg="8"
// //               md="8"
// //               className="d-flex justify-content-center"
// //             >
// //               <Card className="bg-authentication rounded-0 mb-0 w-100">
// //                 <Form className="m-1" onSubmit={this.submitHandler}>
// //                   <div className="st-2">
// //                     <CardTitle>
// //                       <h4 className="mb-3">Edit Profile</h4>
// //                       <Col></Col>
// //                     </CardTitle>
// //                     <Row className="m-0">
// //                       <Col sm="12" className="p-0">
// //                         <Form action="/">
// //                           <Label>Name</Label>
// //                           <Input
// //                             type="text"
// //                             name="name"
// //                             placeholder="Name"
// //                             value={this.state.name}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Email</Label>
// //                           <Input
// //                             type="email"
// //                             name="email"
// //                             placeholder="email"
// //                             value={this.state.email}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Mobile No.</Label>
// //                           <Input
// //                             type="number"
// //                             name="mobile"
// //                             placeholder="Mobile No."
// //                             value={this.state.mobile}
// //                             onChange={this.changeHandler}
// //                           />
// //                           {/* <Label>Password</Label>
// //                           <Input
// //                             type="password"
// //                             name="password"
// //                             placeholder="Password"
// //                             value={this.state.password}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Confirm Password</Label>
// //                           <Input
// //                             type="password"
// //                             name="cnfmPassword"
// //                             placeholder="Reset password"
// //                             value={this.state.cnfmPassword}
// //                             onChange={this.changeHandler}
// //                           /> */}
// //                           <Label>User Image</Label>
// //                           <Input
// //                             className="form-control"
// //                             type="file"
// //                             name="adminimg"
// //                             onChange={this.onChangeHandler}
// //                           />
// //                           <CheckBoxesVuexy
// //                             color="primary"
// //                             icon={<Check className="vx-icon" size={16} />}
// //                             label=" I accept the terms & conditions."
// //                             defaultChecked={true}
// //                           />
// //                           <div className="d-flex justify-content-between">
// //                             <Button.Ripple color="primary" type="submit">
// //                               Submit
// //                             </Button.Ripple>
// //                           </div>
// //                         </Form>
// //                       </Col>
// //                     </Row>
// //                   </div>
// //                 </Form>
// //               </Card>
// //             </Col>
// //           </Row>
// //         </div>
// //       </React.Fragment>
// //     );
// //   }
// // }
// // export default Profile;



// import React, { useState, useEffect } from "react";
// import {
//   Row,
//   Col,
//   Button,
//   Form,
//   Label,
//   Input,
//   Card,
//   CardTitle,
// } from "reactstrap";
// import "../../../assets/scss/pages/users-profile.scss";
// import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Check } from "react-feather";
// import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// import swal from "sweetalert";
// import axiosConfig from "../../../axiosConfig";

// const Profile = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile: "",
//     file: "",
//     selectedFile: null,
//   });

//   const { name, mobile, image, selectedFile } = formData;

//   // Fetch user data on component mount
//   useEffect(() => {
//     const fetchUserData = async () => {
//       const AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
//       try {
//         const response = await axiosConfig.get(`/admin/viewById/${AyuhAdminPanel._id}`);
//         const { name, mobileNo, image } = response.data.admin;
//         setFormData((prevState) => ({
//           ...prevState,
//           name,
//           mobile: mobileNo,
//           image,
//         }));
//       } catch (error) {
//         console.error("Error fetching user data:", error);
//       }
//     };

//     fetchUserData();
//   }, []);

//   // Handle input changes
//   const changeHandler = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   // Handle file selection
//   const onChangeHandler = (event) => {
//     setFormData({
//       ...formData,
//       selectedFile: event.target.files[0],
//     });
//   };

//   // Submit updated profile
//   const submitHandler = async (e) => {
//     e.preventDefault();

//     const data = new FormData();
//     data.append("name", name);
//     data.append("mobileNo", mobile);
//     if (selectedFile) {
//       data.append("image", selectedFile);
//     }

//     const AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
//     try {
//       const response = await axiosConfig.put(`/admin/update/${AyuhAdminPanel._id}`, data);
//       if (response.data.status) {
//         swal("Success!", "Profile updated successfully!", "success");
//         // Reload user data after update
//         const { name, mobileNo, image } = response.data.admin || {};
//         setFormData((prevState) => ({
//           ...prevState,
//           name,
//           mobile: mobileNo,
//           image,
//         }));
//       } else {
//         swal("Error!", response.data.message || "Failed to update profile.", "error");
//       }
//     } catch (error) {
//       console.error("Error updating profile:", error);
//       swal("Error!", "Failed to update profile.", "error");
//     }
//   };

//   return (
//     <React.Fragment>
//       <Breadcrumbs
//         breadCrumbTitle="Profile"
//         breadCrumbParent="Pages"
//         breadCrumbActive="Profile"
//       />
//       <div id="user-profile">
//         <Row className="m-0 justify-content-center">
//           <Col lg="4" md="4" xl="4" sm="12">
//             <Card className="bg-authentication rounded-0 mb-0 w-100">
//               <div className="profile-img text-center st-1">
//                 {image ? (
//                   <img
//                     src={`https://node.yahuplus.in/Images/${image}`}
//                     alt="adminimg"
//                     className="img-fluid img-border rounded-circle box-shadow-1"
//                     width={150}
//                     height={150}
//                   />
//                 ) : (
//                   <p>Image not available</p>
//                 )}
//                 <ul className="lst-1">
//                   <li className="lst-2">
//                     Name: <span className="lst-3">{name}</span>
//                   </li>
//                   <li className="lst-2">
//                     Mobile: <span className="lst-3">{mobile}</span>
//                   </li>
//                 </ul>
//               </div>
//             </Card>
//           </Col>
//           <Col sm="12" xl="8" lg="8" md="8" className="d-flex justify-content-center">
//             <Card className="bg-authentication rounded-0 mb-0 w-100">
//               <Form className="m-1" onSubmit={submitHandler}>
//                 <div className="st-2">
//                   <CardTitle>
//                     <h4 className="mb-3">Edit Profile</h4>
//                   </CardTitle>
//                   <Row className="m-0">
//                     <Col sm="12" className="p-0">
//                       <Label>Name</Label>
//                       <Input
//                         type="text"
//                         name="name"
//                         placeholder="Name"
//                         value={name}
//                         onChange={changeHandler}
//                       />
//                       <Label>Mobile No.</Label>
//                       <Input
//                         type="number"
//                         name="mobile"
//                         placeholder="Mobile No."
//                         value={mobile}
//                         onChange={changeHandler}
//                       />
//                       <Label>User Image</Label>
//                       <Input
//                         className="form-control"
//                         type="file"
//                         name="adminimg"
//                         onChange={onChangeHandler}
//                       />
//                       <CheckBoxesVuexy
//                         color="primary"
//                         icon={<Check className="vx-icon" size={16} />}
//                         label="I accept the terms & conditions."
//                         defaultChecked={true}
//                       />
//                       <div className="d-flex justify-content-between">
//                         <Button.Ripple color="primary" type="submit">
//                           Submit
//                         </Button.Ripple>
//                       </div>
//                     </Col>
//                   </Row>
//                 </div>
//               </Form>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     </React.Fragment>
//   );
// };

// export default Profile;


import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Button,
  Form,
  Label,
  Input,
  Card,
  CardTitle,
} from "reactstrap";
import "../../../assets/scss/pages/users-profile.scss";
import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Check } from "react-feather";
import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
import swal from "sweetalert";
import axiosConfig from "../../../axiosConfig"; // Axios instance import

const Profile = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    image: "", // Consistent with fetch
    selectedFile: null,
  });

  const { name, mobile, image, selectedFile } = formData;

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      // Session storage se admin data lena
      const AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
      if (AyuhAdminPanel && AyuhAdminPanel._id) {
        try {
          const response = await axiosConfig.get(`/admin/viewById/${AyuhAdminPanel._id}`);
          const { name, mobileNo, image } = response.data.admin;
          setFormData((prevState) => ({
            ...prevState,
            name: name || "",
            mobile: mobileNo || "",
            image: image || "",
          }));
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };

    fetchUserData();
  }, []);

  // Handle input changes
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle file selection
  const onChangeHandler = (event) => {
    setFormData({
      ...formData,
      selectedFile: event.target.files[0],
    });
  };

  // Submit updated profile
  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", name);
    data.append("mobileNo", mobile);
    if (selectedFile) {
      data.append("image", selectedFile);
    }

    const AyuhAdminPanel = JSON.parse(sessionStorage.getItem("AyuhAdminPanel"));
    try {
      const response = await axiosConfig.put(`/admin/update/${AyuhAdminPanel._id}`, data);
      if (response.data.status) {
        swal("Success!", "Profile updated successfully!", "success");
        
        // Update local state with new data from response
        const updatedAdmin = response.data.admin || {};
        setFormData((prevState) => ({
          ...prevState,
          name: updatedAdmin.name,
          mobile: updatedAdmin.mobileNo,
          image: updatedAdmin.image,
          selectedFile: null, // Reset file input state
        }));
      } else {
        swal("Error!", response.data.message || "Failed to update profile.", "error");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      swal("Error!", "Failed to update profile.", "error");
    }
  };

  // axiosConfig se baseURL lekar image path banana
  // baseURL: "https://node.rxchartsquare.com/"
  const getImageUrl = (imgName) => {
    return `${axiosConfig.defaults.baseURL}Images/${imgName}`;
  };

  return (
    <React.Fragment>
      <Breadcrumbs
        breadCrumbTitle="Profile"
        breadCrumbParent="Pages"
        breadCrumbActive="Profile"
      />
      <div id="user-profile">
        <Row className="m-0 justify-content-center">
          <Col lg="4" md="4" xl="4" sm="12">
            <Card className="bg-authentication rounded-0 mb-0 w-100">
              <div className="profile-img text-center st-1 p-2">
                {image ? (
                  <img
                    src={getImageUrl(image)} // axiosConfig based URL
                    alt="adminimg"
                    className="img-fluid img-border rounded-circle box-shadow-1"
                    style={{ objectFit: "cover" }}
                    width={150}
                    height={150}
                    onError={(e) => { e.target.src = "https://via.placeholder.com/150" }}
                  />
                ) : (
                  <div className="rounded-circle bg-secondary d-inline-block p-5 text-white">
                    No Image
                  </div>
                )}
                <ul className="lst-1 mt-2" style={{ listStyle: "none", padding: 0 }}>
                  <li className="lst-2">
                    <strong>Name:</strong> <span className="lst-3">{name}</span>
                  </li>
                  <li className="lst-2">
                    <strong>Mobile:</strong> <span className="lst-3">{mobile}</span>
                  </li>
                </ul>
              </div>
            </Card>
          </Col>
          <Col sm="12" xl="8" lg="8" md="8" className="d-flex justify-content-center">
            <Card className="bg-authentication rounded-0 mb-0 w-100">
              <Form className="m-2" onSubmit={submitHandler}>
                <div className="st-2">
                  <CardTitle>
                    <h4 className="mb-3">Edit Profile</h4>
                  </CardTitle>
                  <Row className="m-0">
                    <Col sm="12" className="p-0">
                      <Label>Name</Label>
                      <Input
                        className="mb-1"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={changeHandler}
                      />
                      <Label>Mobile No.</Label>
                      <Input
                        className="mb-1"
                        type="number"
                        name="mobile"
                        placeholder="Mobile No."
                        value={mobile}
                        onChange={changeHandler}
                      />
                      <Label>User Image</Label>
                      <Input
                        className="form-control mb-1"
                        type="file"
                        name="image"
                        onChange={onChangeHandler}
                      />
                      <CheckBoxesVuexy
                        color="primary"
                        icon={<Check className="vx-icon" size={16} />}
                        label="I accept the terms & conditions."
                        defaultChecked={true}
                      />
                      <div className="d-flex justify-content-between mt-2">
                        <Button.Ripple color="primary" type="submit">
                          Submit Changes
                        </Button.Ripple>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </React.Fragment>
  );
};

export default Profile;