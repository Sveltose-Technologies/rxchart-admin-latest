import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Button,
  Breadcrumb,
  BreadcrumbItem,
} from "reactstrap";
import { useHistory, useParams, Link } from "react-router-dom";
import "../../../assets/scss/pages/app-ecommerce-shop.scss";
import "../../../assets/scss/pages/users.scss";
import axiosConfig from "../../../axiosConfig";

const ViewPharmaCatList = () => {
  const history = useHistory();
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosConfig.get(
          `/diagnoReq/view-by-req/${id}`
        );
        setData(response.data.request);
      } catch (error) {
        console.error(error?.response || error.message);
      }
    };

    fetchData();
  }, [id]);

  return (
    <React.Fragment>
      <div>
        <Row>
          <Col sm="12">
            <Breadcrumb listTag="div">
              <BreadcrumbItem tag={Link} to="/analyticsDashboard">
                Product Detail
              </BreadcrumbItem>
              <BreadcrumbItem tag={Link} to="/app/Withdraw/ViewDiagnoWithdraw">
                Product Management
              </BreadcrumbItem>
              <BreadcrumbItem active>Product Detail</BreadcrumbItem>
            </Breadcrumb>
          </Col>
        </Row>
        <Card className="overflow-hidden app-ecommerce-details">
          <Row className="m-2">
            <Col>
              <h4 col-sm-6 className="float-left">View Diagnostic Withdraw List</h4>
            </Col>
            <Col>
              <Button
                className="btn btn-danger float-right"
                onClick={() => history.push("/withdraw/Diagnostics-withdraw")}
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
                      <h6>Diagnostic Name:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.diagnosticId?.name || "N/A"}</span>
                    </Col>
                  </Row>

                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Date:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>
                        {data.dateRequested
                          ? data.dateRequested.split("T")[0]
                          : "N/A"}
                      </span>
                    </Col>
                  </Row>

                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Request Amount:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.amount || "N/A"}</span>
                    </Col>
                  </Row>

                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Amount Status:</h6>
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
