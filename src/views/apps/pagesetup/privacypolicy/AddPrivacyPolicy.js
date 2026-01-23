import React, { useState } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Form,
  Label,
  Button,
} from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";
import { useHistory } from "react-router-dom";
import { EditorState, convertToRaw } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import draftToHtml from "draftjs-to-html";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import "../../../../assets/scss/plugins/extensions/editor.scss";

const AddPrivacyPolicy = () => {
  const [description, setDescription] = useState("");
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const history = useHistory();

  const onEditorStateChange = (editorState) => {
    setEditorState(editorState);
    setDescription(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    axiosConfig
      .post(`/term-condition/addTerm`, { description, type: "privacypolicy" })
      .then(() => {
        swal("Success!", "Privacy Policy added successfully!", "success");
        history.push("/app/pagesetup/privacypolicy/privacyPolicyList");
      })
      .catch((error) => {
        console.error("Error submitting:", error);
      });
  };

  return (
    <div>
      <Row>
        <Col sm="12">
          <h1>Add Privacy Policy</h1>
        </Col>
      </Row>
      <Card>
        <Row className="m-2">
          <Col>
            <h3>Add Privacy Policy</h3>
          </Col>
          <Col>
            <Button
              color="danger"
              onClick={() =>
                history.push("/app/pagesetup/privacypolicy/privacyPolicyList")
              }
            >
              Back
            </Button>
          </Col>
        </Row>
        <CardBody>
          <Form onSubmit={submitHandler}>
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
              Add
            </Button>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default AddPrivacyPolicy;
