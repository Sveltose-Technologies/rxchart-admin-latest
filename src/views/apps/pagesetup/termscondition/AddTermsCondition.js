// import React from "react";
// import { Card, CardBody, Col, Row, Form, Button, Label } from "reactstrap";
// import "react-toastify/dist/ReactToastify.css";
// import { EditorState, convertToRaw } from "draft-js";
// import { Editor } from "react-draft-wysiwyg";
// import draftToHtml from "draftjs-to-html";
// import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
// import "../../../../assets/scss/plugins/extensions/editor.scss";
// import axiosConfig from "../../../../axiosConfig";
// import { history } from "../../../../history";
// import swal from "sweetalert";
// import { Route } from "react-router-dom";
// // var htmlParser = require("html-parser");

// class AddTermsCondition extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       desc: "",
//       editorState: EditorState.createEmpty(),
//     };
//   }

//   // uploadImageCallBack = (file) => {
//   //   return new Promise((resolve, reject) => {
//   //     const xhr = new XMLHttpRequest();
//   //     xhr.open("POST", "https://api.imgur.com/3/image");
//   //     xhr.setRequestHeader("Authorization", "Client-ID 7e1c3e366d22aa3");
//   //     const data = new FormData();
//   //     data.append("image", file);
//   //     xhr.send(data);
//   //     xhr.addEventListener("load", () => {
//   //       const response = JSON.parse(xhr.responseText);
//   //       resolve(response);
//   //     });
//   //     xhr.addEventListener("error", () => {
//   //       const error = JSON.parse(xhr.responseText);
//   //       reject(error);
//   //     });
//   //   });
//   // };

//   onEditorStateChange = (editorState) => {
//     this.setState({
//       editorState,
//       desc: draftToHtml(convertToRaw(editorState.getCurrentContent())),
//     });
//   };

//   submitHandler = (e) => {
//     e.preventDefault();

//     axiosConfig
//       .post("/term-condition/addTerm", this.state)
//       .then((response) => {
//         console.log(response);
//         this.props.history.push(
//           "/app/pagesetup/termscondition/termConditionList"
//         );
//         // alert("Privacy Policy Added Successfully !");
//         swal("Good job!", "You clicked the button!", "success");
//       })
//       .catch((error) => {
//         console.log(error);
//       });

//     // this.state.editorState.getCurrentContent().getPlainText();
//   };

//   render() {
//     return (
//       <Card>
//         <Row className="m-2">
//           <Col>
//             <h1 className="float-left">
//               Add Term And Condition
//             </h1>
//           </Col>
//           <Col>
//           <Route
//                 render={({ history }) => (
//                   <Button
//                   color="danger"
//                     className=" btn btn-success float-right"
//                     onClick={() =>
//                       history.push(
//                         "/app/pagesetup/termscondition/termConditionList"
//                       )
//                     }
//                   >
//                     Back
//                   </Button>
//                 )}
//               />
//           </Col>
//         </Row>
//         <CardBody>
//           <Form onSubmit={this.submitHandler}>
// <Col lg="12" md="12" sm="12" className="mb-2">
//   <Label > Description</Label>

//   <br />

//   {/* <Editor
//     wrapperClassName="demo-wrapper"
//     editorClassName="demo-editor"
//     onEditorStateChange={this.onEditorStateChange}
//     toolbar={{
//       inline: { inDropdown: true },
//       list: { inDropdown: true },
//       textAlign: { inDropdown: true },
//       link: { inDropdown: true },
//       history: { inDropdown: true },
//       image: {
//         uploadCallback: this.uploadImageCallBack,
//         previewImage: true,
//         alt: { present: true, mandatory: true },
//       },
//     }}
//   /> */}
// </Col>
//             <Button color="primary"> Submit</Button>
//           </Form>
//         </CardBody>
//       </Card>
//     );
//   }
// }
// export default AddTermsCondition;


// import React from "react";
// import { Card, CardBody, Col, Row, Form, Button, Label, Input } from "reactstrap";
// import axiosConfig from "../../../../axiosConfig";
// import swal from "sweetalert";
// import { Route } from "react-router-dom";

// class AddTermsCondition extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       description: "", // Plain text description
//     };
//   }

//   changeHandler = (e) => {
//     this.setState({ [e.target.name]: e.target.value });
//   };

//   submitHandler = (e) => {
//     e.preventDefault();

//     const { description } = this.state;
//     axiosConfig
//       .post("/term-condition/addTerm", { description, type: "term-condition" })
//       .then((response) => {
//         console.log(response);
//         swal("Success!", "Term and Condition added successfully!", "success");
//         this.props.history.push(
//           "/app/pagesetup/termscondition/termConditionList"
//         );
//       })
//       .catch((error) => {
//         console.error("Error adding term and condition:", error);
//       });
//   };

//   render() {
//     return (
//       <Card>
//         <Row className="m-2">
//           <Col>
//             <h1 className="float-left">Add Terms and Conditions</h1>
//           </Col>
//           <Col>
//             <Route
//               render={({ history }) => (
//                 <Button
//                   color="danger"
//                   className="btn btn-success float-right"
//                   onClick={() =>
//                     history.push(
//                       "/app/pagesetup/termscondition/termConditionList"
//                     )
//                   }
//                 >
//                   Back
//                 </Button>
//               )}
//             />
//           </Col>
//         </Row>
//         <CardBody>
//           <Form onSubmit={this.submitHandler}>
//             <Col lg="12" md="12" sm="12" className="mb-2">
//               <Label for="description">Description</Label>
//               <Input
//                 type="textarea"
//                 name="description"
//                 id="description"
//                 placeholder="Enter the terms and conditions"
//                 value={this.state.description}
//                 onChange={this.changeHandler}
//                 required
//               />
//             </Col>
//             <Button color="primary" type="submit">
//               Submit
//             </Button>
//           </Form>
//         </CardBody>
//       </Card>
//     );
//   }
// }

// export default AddTermsCondition;


import React, { useState } from "react";
import { Card, CardBody, Col, Row, Form, Button, Label, Input } from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";
import { useHistory } from "react-router-dom";
import { EditorState, convertToRaw } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import draftToHtml from "draftjs-to-html";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import "../../../../assets/scss/plugins/extensions/editor.scss";

const AddTermsCondition = () => {
  const [description, setDescription] = useState(""); // State for description
  const history = useHistory();
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  const handleChange = (e) => {
    setDescription(e.target.value);
  };
  const onEditorStateChange = (editorState) => {
    setEditorState(editorState);
    setDescription(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    axiosConfig
      .post("/term-condition/addTerm", { description, type: "term-condition" })
      .then((response) => {
        console.log(response);
        swal("Success!", "Term and Condition added successfully!", "success");
        history.push("/app/pagesetup/termscondition/termConditionList");
      })
      .catch((error) => {
        console.error("Error adding term and condition:", error);
      });
  };

  return (
    <Card>
      <Row className="m-2">
        <Col>
          <h1 className="float-left">Add Terms and Conditions</h1>
        </Col>
        <Col>
          <Button
            color="danger"
            className="btn btn-success float-right"
            onClick={() =>
              history.push("/app/pagesetup/termscondition/termConditionList")
            }
          >
            Back
          </Button>
        </Col>
      </Row>
      <CardBody>
        <Form onSubmit={handleSubmit}>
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
          <Button color="primary" type="submit">
            Submit
          </Button>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddTermsCondition;
