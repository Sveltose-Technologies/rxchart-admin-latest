// import React, { Component } from "react";
// import {
//   Card,
//   // CardHeader,
//   // CardTitle,
//   CardBody,
//   Row,
//   Col,
//   Form,
//   Label,
//   Input,
//   // CustomInput,
//   Button,
//   Breadcrumb,
//   BreadcrumbItem,
// } from "reactstrap";
// import axiosConfig from "../../../../axiosConfig";
// // import { history } from "../../../../history";
// import swal from "sweetalert";
// import { Route } from "react-router-dom";

// export default class AddAboutUs extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       description: "",
//       type:"about-us",
//     };
//   }

//   changeHandler1 = (e) => {
//     this.setState({ status: e.target.value });
//   };

//   changeHandler = (e) => {
//     this.setState({ [e.target.name]: e.target.value });
//   };
//   submitHandler = (e) => {
//     e.preventDefault();
//     axiosConfig
//       .post("/term-condition/addTerm",this.state)

//       .then((response) => {
//         console.log(response.data);

//         swal("Success!", "Submitted SuccessFull!", "success");
//         this.props.history.push("/app/pagesetup/aboutus/aboutUsList");
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

//   render() {
//     return (
//       <div>
//         <Row>
//           <Col sm="12">
//             <div>
//               <Breadcrumb listTag="div">
//                 <BreadcrumbItem href="/analyticsDashboard" tag="a">
//                   Home
//                 </BreadcrumbItem>
//                 <BreadcrumbItem
//                   href="/app/pagesetup/aboutus/aboutUsList"
//                   tag="a"
//                 >
//                   About Us List
//                 </BreadcrumbItem>
//                 <BreadcrumbItem active>Add About Us</BreadcrumbItem>
//               </Breadcrumb>
//             </div>
//           </Col>
//         </Row>
//         <Card>
//           <Row className="m-2">
//             <Col>
//               <h1 col-sm-6 className="float-left">
//                 Add About Us
//               </h1>
//             </Col>
//             <Col>
//               <Route
//                 render={({ history }) => (
//                   <Button
//                     className=" btn btn-success float-right"
//                     onClick={() =>
//                       history.push("/app/pagesetup/aboutus/aboutUsList")
//                     }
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
//                   <Label>Description</Label>
//                   <Input
//                     required
//                     type="text"
//                     name="description"
//                     placeholder=""
//                     value={this.state.description}
//                     onChange={this.changeHandler}
//                   ></Input>
//                 </Col>
//               </Row>
//               <Row>
//                 <Col lg="6" md="6" sm="6" className="mb-2">
//                   <Button.Ripple
//                     color="primary"
//                     type="submit"
//                     className="mr-1 mb-1"
//                   >
//                     Add
//                   </Button.Ripple>
//                 </Col>
//               </Row>
//             </Form>
//           </CardBody>
//         </Card>
//       </div>
//     );
//   }
// }


import React, { useState } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Form,
  Label,
  Button,
  Breadcrumb,
  BreadcrumbItem,
  Input,
} from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";
import { useHistory } from "react-router-dom";
import { EditorState, convertToRaw } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import draftToHtml from "draftjs-to-html";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import "../../../../assets/scss/plugins/extensions/editor.scss";

const AddAboutUs = () => {
  const [description, setDescription] = useState("");
  const [type] = useState("about-us");
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const history = useHistory();

  const handleChange = (e) => {
    setDescription(e.target.value);
  };
  const onEditorStateChange = (editorState) => {
    setEditorState(editorState);
    setDescription(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { description, type };

    axiosConfig
      .post("/term-condition/addTerm", data)
      .then((response) => {
        console.log(response.data);
        swal("Success!", "Submitted Successfully!", "success");
        history.push("/app/pagesetup/aboutus/aboutUsList");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <Row>
        <Col sm="12">
          <div>
            <Breadcrumb listTag="div">
              <BreadcrumbItem href="/analyticsDashboard" tag="a">
                Home
              </BreadcrumbItem>
              <BreadcrumbItem href="/app/pagesetup/aboutus/aboutUsList" tag="a">
                About Us List
              </BreadcrumbItem>
              <BreadcrumbItem active>Add About Us</BreadcrumbItem>
            </Breadcrumb>
          </div>
        </Col>
      </Row>
      <Card>
        <Row className="m-2">
          <Col>
            <h1 className="float-left">Add About Us</h1>
          </Col>
          <Col>
            <Button
              className="btn btn-success float-right"
              onClick={() => history.push("/app/pagesetup/aboutus/aboutUsList")}
            >
              Back
            </Button>
          </Col>
        </Row>
        <CardBody>
          <Form className="m-1" onSubmit={handleSubmit}>
            <Row>
              <Col lg="12" className="mb-2">
                <Label>Description</Label>
                <Editor
                  editorState={editorState}
                  onEditorStateChange={onEditorStateChange}
                  toolbar={{
                    options: ["inline", "blockType", "fontSize", "fontFamily"],
                    inline: {
                      options: [
                        "bold",
                        "italic",
                        "underline",
                        "strikethrough",
                      ],
                    },
                  }}
                  toolbarClassName="demo-toolbar-absolute"
                  wrapperClassName="demo-wrapper"
                  editorClassName="demo-editor"
                />
              </Col>
            </Row>
            <Row>
              <Col lg="6" md="6" sm="6" className="mb-2">
                <Button.Ripple
                  color="primary"
                  type="submit"
                  className="mr-1 mb-1"
                >
                  Add
                </Button.Ripple>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default AddAboutUs;
