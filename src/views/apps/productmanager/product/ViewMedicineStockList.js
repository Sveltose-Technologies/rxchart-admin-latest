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
import "../../../../assets/scss/pages/app-ecommerce-shop.scss";
import "../../../../assets/scss/pages/users.scss";
import ReactHtmlParser from "react-html-parser";
import axiosConfig from "../../../../axiosConfig";

const ViewMedicineStockList = () => {
  const history = useHistory();
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosConfig.get(
          `/medicine/fetchbyid/${id}`
        );
        setData(response.data.data);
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
                <BreadcrumbItem href="/app/productmanager/product/ViewMedicineStockList" tag="a">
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
                View Medicine Stock List
              </h1>
            </Col>
            <Col>
              <Button
                className=" btn btn-danger float-right"
                onClick={() => history.push("/PharmaManagement/Medicin-stock-list")}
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
                      <h6>Medicine Type:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.medicinetype || "N/A"}</span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Medicine Name:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.medicinename || "N/A"}</span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Quantity:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.quantity || "N/A"}</span>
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
                      <h6>Expriry Date:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.expiredate || "N/A"}</span>
                    </Col>
                  </Row>
                  {/* <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Status:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.status || "N/A"}</span>
                    </Col>
                  </Row> */}
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </div>
    </React.Fragment>
  );
};

export default ViewMedicineStockList;
