import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  CustomInput,
} from "reactstrap";
import { useHistory } from "react-router-dom";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";

const AddMedicineForm = () => {
  const [data, setData] = useState({
    medicinetype: "",
    medicinename: "",
    unit: "",
    medicinedetails: "",
    price: "",
    expiredate: "",
    image: null,
    status: "",
  });

  const history = useHistory();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleImageChange = (e) => {
    const imageFile = e.target.files[0];
    setData({ ...data, image: imageFile });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("medicinetype", data.medicinetype);
    formData.append("medicinename", data.medicinename);
    formData.append("unit", data.unit);
    formData.append("medicinedetails", data.medicinedetails);
    formData.append("price", data.price);
    formData.append("expiredate", data.expiredate)
    formData.append("status", data.status);

    // if (data.image) {
    //   formData.append("image", data.image);
    // }

    // Make the API call to submit the form data
    axiosConfig
      .post(`/medicine/add`, formData)
      .then((response) => {
        swal("Product Added Successfully");
        history.push("/PharmaManagement/Medicine-list"); // Redirect after success
      })
      .catch((error) => {
        console.error("Error adding medicine:", error);
        swal("Error", "Failed to add product", "error");
      });
  };

  return (
    <Card>
      <CardHeader>
        <h1>Add Medicine</h1>
        <Button
          onClick={() => history.goBack()}
          className="btn btn-danger float-right"
        >
          Back
        </Button>
      </CardHeader>
      <CardBody>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col lg="6" md="6" sm="12">
              <Label for="medicineType">Medicine Type:</Label>
              <FormGroup>
                <Input
                  type="text"
                  name="medicinetype"
                  id="medicinetype"
                  value={data.medicinetype}
                  onChange={handleInputChange}
                  placeholder="Enter medicine type"
                  required
                />
              </FormGroup>
            </Col>

            <Col lg="6" md="6" sm="12">
              <Label for="medicineName">Medicine Name:</Label>
              <FormGroup>
                <Input
                  type="text"
                  name="medicinename"
                  id="medicinename"
                  value={data.medicinename}
                  onChange={handleInputChange}
                  placeholder="Enter medicine name"
                  required
                />
              </FormGroup>
            </Col>
            <Col lg="6" md="6" sm="12">
              <FormGroup>
                <Label for="unit">Unit:</Label>
                <Input
                  type="text"
                  name="unit"
                  id="unit"
                  value={data.unit}
                  onChange={handleInputChange}
                  placeholder="Enter unit"
                  required
                />
              </FormGroup>
            </Col>
            <Col lg="6" md="6" sm="12">
              <Label for="expiredate">Expire Date:</Label>
              <FormGroup>
                <Input
                  type="date"
                  name="expiredate"
                  id="expiredate"
                  value={data.expiredate}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
            </Col>
            <Col lg="6" md="6" sm="12">
              <FormGroup>
                <Label for="medicineDetails">Medicine Details:</Label>
                <Input
                  type="textarea"
                  name="medicinedetails"
                  id="medicinedetails"
                  value={data.medicinedetails}
                  onChange={handleInputChange}
                  placeholder="Enter medicine details"
                  required
                />
              </FormGroup>
            </Col>
            <Col lg="6" md="6" sm="12">
              <FormGroup>
                <Label for="price">Price:</Label>
                <Input
                  type="number"
                  name="price"
                  id="price"
                  value={data.price}
                  onChange={handleInputChange}
                  placeholder="Enter price"
                  required
                />
              </FormGroup>
              <Col>
                <Row>
                  <Label for="status" sm={2}>
                    Status:
                  </Label>
                  <CustomInput
                    type="radio"
                    className="mt-1"
                    id="Active"
                    name="status"
                    label="Active"
                    value="Active"
                    checked={data.status === "Active"}
                    onChange={handleInputChange}
                  />

                  <CustomInput
                    type="radio"
                    className="mt-1"
                    id="Inactive"
                    name="status"
                    label="Inactive"
                    value="Inactive"
                    checked={data.status === "Inactive"}
                    onChange={handleInputChange}
                  />
                </Row>
              </Col>
            </Col>
            {/* <Col lg="6" md="6" sm="12">
              <FormGroup>
                <Label for="image">Image:</Label>
                <Input
                  type="file"
                  name="image"
                  id="image"
                  onChange={handleImageChange}
                  accept="image/*"
                />
              </FormGroup>
            </Col> */}

            <Col>
              <Button color="primary" type="submit">
                Submit
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddMedicineForm;
