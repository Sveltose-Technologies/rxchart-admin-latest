import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Button,
  Breadcrumb,
  Media,
  BreadcrumbItem,
} from "reactstrap";
import { useHistory, useParams } from "react-router-dom";
import "../../../../../assets/scss/pages/app-ecommerce-shop.scss";
import "../../../../../assets/scss/pages/users.scss";
import ReactHtmlParser from "react-html-parser";
import axiosConfig from "../../../../../axiosConfig";

const ViewPharmaCatList = () => {
  const history = useHistory();
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosConfig.get(
          `/test/view-test-by-id/${id}`
        );
        setData(response.data.Test);
      } catch (error) {
        console.error(error.response);
      }
    };

    fetchData();
  }, [id]);

  return (
    <React.Fragment>
      <div>
        <Row>
          <Col sm="12">
            <div>
              <Breadcrumb listTag="div">
                <BreadcrumbItem href="/analyticsDashboard" tag="a">
                  Product Detail
                </BreadcrumbItem>
                <BreadcrumbItem href="/app/productmanager/category/diagnosticmanagement/ViewTestList" tag="a">
                  Product Management
                </BreadcrumbItem>
                <BreadcrumbItem active>Product Detail</BreadcrumbItem>
              </Breadcrumb>
            </div>
          </Col>
        </Row>
        <Card className="overflow-hidden app-ecommerce-details">
          <Row className="m-2">
            <Col>
              <h1 col-sm-6 className="float-left">
                View Test List
              </h1>
            </Col>
            <Col>
              <Button
                className=" btn btn-danger float-right"
                onClick={() => history.push("/diagnosticmanagement/testlist")}
              >
                Back
              </Button>
            </Col>
          </Row>
          <CardBody className="pb-0">
            <Row className="ml-4">
              <Col sm="12">
                <div className="users-page-view-table">
                <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Choose Category:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.category || "N/A"}</span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Test Name:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.testName || "N/A"}</span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Price:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.price || "N/A"}</span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Status:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.status || "N/A"}</span>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </div>
    </React.Fragment>
  );
};

export default ViewPharmaCatList;
