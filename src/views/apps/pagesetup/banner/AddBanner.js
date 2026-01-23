// import React, { Component } from "react";
// import {
//   Card,
//   CardBody,
//   Row,
//   Col,
//   Form,
//   Label,
//   Input,
//   CustomInput,
//   Button,
//   Breadcrumb,
//   BreadcrumbItem,
// } from "reactstrap";
// import axiosConfig from "../../../../axiosConfig";
// import swal from "sweetalert";
// import { Route } from "react-router-dom";

// export default class AddBanner extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       title: "",
//       hyperlink: "",
//       status: "",
//       image: "",
//       selectedFiles: [],
//       selectedNames: [],
//       pages: [],
//     };
//   }

//   componentDidMount() {
    
//     axiosConfig
//       .get(`/banner/viewAll`)
//       .then((res) => {
//         this.setState({ pages: res.data.banner});
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   }

//   onChangeHandler = (event) => {
//     const files = Array.from(event.target.files);
//     this.setState({
//       selectedFiles: files,
//       selectedNames: files.map((file) => file.name),
//     });
//     console.log("Selected Files:", files);
//   };

//   changeHandler = (e) => {
//     this.setState({ [e.target.name]: e.target.value });
//   };

//   changeStatusHandler = (e) => {
//     this.setState({ status: e.target.value });
//   };

//   submitHandler = (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     data.append("title", this.state.title);
//     data.append("hyperlink", this.state.hyperlink);
//     data.append("status", this.state.status);

//     this.state.selectedFiles.forEach((file) => {
//       data.append("image", file, file.name);
//     });

//     axiosConfig
//       .post("/banner/add", data)
//       .then((response) => {
//         console.log(response.data);
//         swal("Success!", "Banner added successfully!", "success");
//         this.props.history.push("/app/pagesetup/banner/bannerList");
//       })
//       .catch((error) => {
//         console.error(error);
//       });
//   };

//   render() {
//     return (
//       <div>
//         <Row>
//           <Col sm="12">
//             <Breadcrumb listTag="div">
//               <BreadcrumbItem href="/analyticsDashboard" tag="a">
//                 Home
//               </BreadcrumbItem>
//               <BreadcrumbItem href="/app/pagesetup/banner/bannerList" tag="a">
//                 Banner List
//               </BreadcrumbItem>
//               <BreadcrumbItem active>Add Banner</BreadcrumbItem>
//             </Breadcrumb>
//           </Col>
//         </Row>
//         <Card>
//           <Row className="m-2">
//             <Col>
//               <h1 className="float-left">Add Banner</h1>
//             </Col>
//             <Col>
//               <Route
//                 render={({ history }) => (
//                   <Button
//                     className="btn btn-success float-right"
//                     onClick={() => history.push("/app/pagesetup/banner/bannerList")}
//                   >
//                     Back
//                   </Button>
//                 )}
//               />
//             </Col>
//           </Row>
//           <CardBody>
//             <Form className="m-1" onSubmit={this.submitHandler}>
//               <Row>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Label>Title</Label>
//                   <Input
//                     required
//                     type="text"
//                     name="title"
//                     placeholder="Enter title"
//                     value={this.state.title}
//                     onChange={this.changeHandler}
//                   />
//                 </Col>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Label>Hyperlink</Label>
//                   <Input
//                     required
//                     type="text"
//                     name="hyperlink"
//                     placeholder="Enter hyperlink"
//                     value={this.state.hyperlink}
//                     onChange={this.changeHandler}
//                   />
//                 </Col>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Label>Image</Label>
//                   <CustomInput
//                     type="file"
//                     multiple
//                     onChange={this.onChangeHandler}
//                   />
//                 </Col>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Label>Status</Label>
//                   <div className="form-label-group">
//                     <Input
//                       type="radio"
//                       name="status"
//                       value="Active"
//                       onChange={this.changeStatusHandler}
//                       style={{ marginRight: "10px" }}
//                     />
//                     <Label style={{ marginRight: "20px" }}>Active</Label>
//                     <Input
//                       type="radio"
//                       name="status"
//                       value="Inactive"
//                       onChange={this.changeStatusHandler}
//                       style={{ marginRight: "10px" }}
//                     />
//                     <Label>Inactive</Label>
//                   </div>
//                 </Col>
//               </Row>
//               <Row>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Button color="primary" type="submit" className="mr-1 mb-1">
//                     Add
//                   </Button>
//                 </Col>
//               </Row>
//             </Form>
//           </CardBody>
//         </Card>
//       </div>
//     );
//   }
// }


import React, { Component } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Form,
  Label,
  Input,
  CustomInput,
  Button,
  Breadcrumb,
  BreadcrumbItem,
} from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";
import { Route } from "react-router-dom";

export default class AddBanner extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
      hyperlink: "",
      status: "",
      selectedFiles: [],
      selectedNames: [],
      pages: [],
    };
  }

  componentDidMount() {
    axiosConfig
      .get(`/banner/viewAll`)
      .then((res) => {
        this.setState({ pages: res.data.banner });
      })
      .catch((err) => {
        console.error("Error fetching banners:", err);
      });
  }

  onChangeHandler = (event) => {
    const files = Array.from(event.target.files);
    this.setState({
      selectedFiles: files,
      selectedNames: files.map((file) => file.name),
    });
    console.log("Selected Files:", files);
  };

  changeHandler = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  submitHandler = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", this.state.title);
    data.append("hyperlink", this.state.hyperlink);
    data.append("status", this.state.status);

    this.state.selectedFiles.forEach((file) => {
      data.append("image", file, file.name);
    });

    axiosConfig
      .post("/banner/add", data)
      .then((response) => {
        console.log("Banner added:", response.data);
        swal("Success!", "Banner added successfully!", "success");
        this.props.history.push("/app/pagesetup/banner/bannerList");
      })
      .catch((error) => {
        console.error("Error adding banner:", error.response || error);
        swal("Error!", "Something went wrong. Please try again!", "error");
      });
  };

  render() {
    return (
      <div>
        <Row>
          <Col sm="12">
            <Breadcrumb listTag="div">
              <BreadcrumbItem href="/analyticsDashboard" tag="a">
                Home
              </BreadcrumbItem>
              <BreadcrumbItem href="/app/pagesetup/banner/bannerList" tag="a">
                Banner List
              </BreadcrumbItem>
              <BreadcrumbItem active>Add Banner</BreadcrumbItem>
            </Breadcrumb>
          </Col>
        </Row>
        <Card>
          <Row className="m-2">
            <Col>
              <h1 className="float-left">Add Banner</h1>
            </Col>
            <Col>
              <Route
                render={({ history }) => (
                  <Button
                    className="btn btn-success float-right"
                    onClick={() => history.push("/app/pagesetup/banner/bannerList")}
                  >
                    Back
                  </Button>
                )}
              />
            </Col>
          </Row>
          <CardBody>
            <Form className="m-1" onSubmit={this.submitHandler}>
              <Row>
                <Col lg="6" md="6" sm="6" className="mb-2">
                  <Label>Title</Label>
                  <Input
                    required
                    type="text"
                    name="title"
                    placeholder="Enter title"
                    value={this.state.title}
                    onChange={this.changeHandler}
                  />
                </Col>
                <Col lg="6" md="6" sm="6" className="mb-2">
                  <Label>Hyperlink</Label>
                  <Input
                    required
                    type="text"
                    name="hyperlink"
                    placeholder="Enter hyperlink"
                    value={this.state.hyperlink}
                    onChange={this.changeHandler}
                  />
                </Col>
                <Col lg="6" md="6" sm="6" className="mb-2">
                  <Label>Image</Label>
                  <CustomInput
                    type="file"
                    multiple
                    onChange={this.onChangeHandler}
                  />
                </Col>
                <Col lg="6" md="6" sm="6" className="mb-2">
                  <Label>Status</Label>
                  <div className="d-flex align-items-center">
                    <Input
                      type="radio"
                      name="status"
                      value="Active"
                      id="activeStatus"
                      onChange={this.changeHandler}
                      className="mr-2"
                    />
                    <Label for="activeStatus" className="mr-4">
                      Active
                    </Label>
                    <Input
                      type="radio"
                      name="status"
                      value="Inactive"
                      id="inactiveStatus"
                      onChange={this.changeHandler}
                      className="mr-2"
                    />
                    <Label for="inactiveStatus">Inactive</Label>
                  </div>
                </Col>
              </Row>
              <Row>
                <Col lg="6" md="6" sm="6" className="mb-2">
                  <Button color="primary" type="submit" className="mr-1 mb-1">
                    Add
                  </Button>
                </Col>
              </Row>
            </Form>
          </CardBody>
        </Card>
      </div>
    );
  }
}
