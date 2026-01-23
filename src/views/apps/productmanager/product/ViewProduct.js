// // import React from "react";
// // import {
// //   Card,
// //   CardBody,
// //   Row,
// //   Col,
// //   Button,
// //   Breadcrumb,
// //   Media,
// //   BreadcrumbItem,
// // } from "reactstrap";
// // import { history } from "../../../../history";
// // import "../../../../assets/scss/pages/app-ecommerce-shop.scss";
// // import "../../../../assets/scss/pages/users.scss";
// // // import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";
// // import ReactHtmlParser from "react-html-parser";
// // import axiosConfig from "../../../../axiosConfig";
// // // import axios from "axios";
// // class ViewProduct extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {
// //       data: {},
// //     };
// //   }

// //   componentDidMount() {
// //     let { id } = this.props.match.params;
// //     axiosConfig
// //       .get(`/pharma-category/view-category-by-id/${id}`)

// //       .then((response) => {
// //         //console.log(response.data);
// //         console.log(response.data.data);
// //         this.setState({ data: response.data.Category });
// //       })
// //       .catch((error) => {
// //         console.log(error.response);
// //       });
// //   }

// //   render() {
// //     return (
// //       <React.Fragment>
// //         <div>
// //           {/* <Breadcrumbs
// //             breadCrumbTitle="Customer"
// //             breadCrumbParent="Home"
// //             breadCrumbActive="View Customer "
// //           /> */}
// //           <Row>
// //             <Col sm="12">
// //               <div>
// //                 <Breadcrumb listTag="div">
// //                   <BreadcrumbItem href="/analyticsDashboard" tag="a">
// //                     Product Detail
// //                   </BreadcrumbItem>
// //                   <BreadcrumbItem
// //                     href="/app/productmanager/product/productList"
// //                     tag="a"
// //                   >
// //                     Product Management
// //                   </BreadcrumbItem>
// //                   <BreadcrumbItem active>Product Detail</BreadcrumbItem>
// //                 </Breadcrumb>
// //               </div>
// //             </Col>
// //           </Row>
// //           <Card className="overflow-hidden app-ecommerce-details">
// //             <Row className="m-2">
// //               <Col>
// //                 <h1 col-sm-6 className="float-left">
// //                   View Product
// //                 </h1>
// //               </Col>
// //               <Col>
// //                 <Button
// //                   className=" btn btn-danger float-right"
// //                   onClick={() =>
// //                     history.push("/app/productmanager/product/productList")
// //                   }
// //                 >
// //                   Back
// //                 </Button>
// //               </Col>
// //             </Row>
// //             <CardBody className="pb-0">
// //               <Row className="ml-4">
// //                 <Col sm="9" md="12" lg="12">
// //                   <div className="users-page-view-table">
// //                     <Row className="ml-4">
// //                       <Col sm="9" md="12" lg="12">
// //                         <Row className="mb-5 mt-2">
// //                           {/* <Col md="6" sm="12" className="mb-4">
// //                             <h4>Title</h4>
// //                             <h6 className=""> {this.state.data.title}</h6>
// //                           </Col>
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <h4>Product Name</h4>
// //                             <h6 className=""> {this.state.data.productname}</h6>
// //                           </Col>
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <h4>price </h4>
// //                             <h6 className=""> {this.state.data.price}</h6>
// //                           </Col> */}
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <h4>Category Name </h4>
// //                             <h6 className="">
// //                               {" "}
// //                               {this.state.data.categoryName}
// //                             </h6>
// //                           </Col>

// //                           <Col md="6" sm="12" className="mb-4">
// //                             <h4>Description</h4>
// //                             <h6 className="">
// //                               {" "}
// //                               {ReactHtmlParser(this.state.data.desc)}
// //                             </h6>
// //                           </Col>
// //                           <Col className="pl-0" sm="12" lg="6">
// //                             <h4>Image</h4>
// //                             <Media className="d-sm-flex d-block">
// //                               <Media className="mt-md-1 mt-0" left>
// //                                 {this.state.data?.image?.map((i) => (
// //                                   <img
// //                                     className="border-black m-0"
// //                                     src={i}
// //                                     alt="user avatar"
// //                                     height="100"
// //                                   />
// //                                 ))}
// //                               </Media>
// //                               <Media body></Media>
// //                             </Media>
// //                           </Col>
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <h4>Status</h4>
// //                             <h6 className=""> {this.state.data.status}</h6>
// //                           </Col>
// //                         </Row>
// //                       </Col>
// //                     </Row>
// //                   </div>
// //                 </Col>
// //               </Row>
// //             </CardBody>
// //           </Card>
// //         </div>
// //       </React.Fragment>
// //     );
// //   }
// // }

// // export default ViewProduct;


// // import React, { useState, useEffect } from "react";
// // import {
// //   Card,
// //   CardBody,
// //   Row,
// //   Col,
// //   Button,
// //   Breadcrumb,
// //   Media,
// //   BreadcrumbItem,
// // } from "reactstrap";
// // import { useHistory, useParams } from "react-router-dom";
// // import "../../../../assets/scss/pages/app-ecommerce-shop.scss";
// // import "../../../../assets/scss/pages/users.scss";
// // import ReactHtmlParser from "react-html-parser";
// // import axiosConfig from "../../../../axiosConfig";

// // const ViewProduct = () => {
// //   const history = useHistory();
// //   const { id } = useParams();
// //   const [data, setData] = useState({});

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const response = await axiosConfig.get(
// //           `/pharma-category/view-category-by-id/${id}`
// //         );
// //         setData(response.data.Category);
// //       } catch (error) {
// //         console.error(error.response);
// //       }
// //     };

// //     fetchData();
// //   }, [id]);

// //   return (
// //     <React.Fragment>
// //       <div>
// //         <Row>
// //           <Col sm="12">
// //             <div>
// //               <Breadcrumb listTag="div">
// //                 <BreadcrumbItem href="/analyticsDashboard" tag="a">
// //                   Product Detail
// //                 </BreadcrumbItem>
// //                 <BreadcrumbItem
// //                   href="/app/productmanager/product/productList"
// //                   tag="a"
// //                 >
// //                   Product Management
// //                 </BreadcrumbItem>
// //                 <BreadcrumbItem active>Product Detail</BreadcrumbItem>
// //               </Breadcrumb>
// //             </div>
// //           </Col>
// //         </Row>
// //         <Card className="overflow-hidden app-ecommerce-details">
// //           <Row className="m-2">
// //             <Col>
// //               <h1 col-sm-6 className="float-left">
// //                 View Product
// //               </h1>
// //             </Col>
// //             <Col>
// //               <Button
// //                 className=" btn btn-danger float-right"
// //                 onClick={() =>
// //                   history.push("/PharmaManagement/category-list")
// //                 }
// //               >
// //                 Back
// //               </Button>
// //             </Col>
// //           </Row>
// //           <CardBody className="pb-0">
// //             <Row className="ml-4">
// //               <Col sm="9" md="12" lg="12">
// //                 <div className="users-page-view-table">
// //                   <Row className="ml-4">
// //                     <Col sm="9" md="12" lg="12">
// //                       <Row className="mb-5 mt-2">
// //                         <Row className='mt-1'>
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <span>Category Name </span>
// //                           </Col>
// //                           <Col>
// //                             <span>{data.categoryName}</span>
// //                           </Col>
// //                         </Row>

// //                         <Row className='mt-1'>
// //                           <Col md="6" sm="12" className="mb-4">
// //                             <span>Status</span>
// //                           </Col>
// //                           <Col>
// //                             <span>{data.status}</span>
// //                           </Col>
// //                         </Row>
// //                         <Row>
// //                           <Col className="pl-0" sm="12" lg="6">
// //                             <h4>Image</h4>
// //                             <Media className="d-sm-flex d-block">
// //                               <Media className="mt-md-1 mt-0" left>
// //                                 {data?.image?.map((i, index) => (
// //                                   <img
// //                                     key={index}
// //                                     className="border-black m-0"
// //                                     src={i}
// //                                     alt="product"
// //                                     height="100"
// //                                   />
// //                                 ))}
// //                               </Media>
// //                             </Media>
// //                           </Col>
// //                         </Row>
// //                       </Row>
// //                     </Col>
// //                   </Row>
// //                 </div>
// //               </Col>
// //             </Row>
// //           </CardBody>
// //         </Card>
// //       </div>
// //     </React.Fragment>
// //   );
// // };

// // export default ViewProduct;


// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardBody,
//   Row,
//   Col,
//   Button,
//   Breadcrumb,
//   Media,
//   BreadcrumbItem,
// } from "reactstrap";
// import { useHistory, useParams } from "react-router-dom";
// import "../../../../assets/scss/pages/app-ecommerce-shop.scss";
// import "../../../../assets/scss/pages/users.scss";
// import ReactHtmlParser from "react-html-parser";
// import axiosConfig from "../../../../axiosConfig";

// const ViewProduct = () => {
//   const history = useHistory();
//   const { id } = useParams();
//   const [data, setData] = useState({});

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axiosConfig.get(
//           `/pharma-category/view-category-by-id/${id}`
//         );
//         setData(response.data.Category);
//       } catch (error) {
//         console.error(error.response);
//       }
//     };

//     fetchData();
//   }, [id]);

//   return (
//     <React.Fragment>
//       <div>
//         <Row>
//           <Col sm="12">
//             <div>
//               <Breadcrumb listTag="div">
//                 <BreadcrumbItem href="/analyticsDashboard" tag="a">
//                   Product Detail
//                 </BreadcrumbItem>
//                 <BreadcrumbItem
//                   href="/app/productmanager/product/productList"
//                   tag="a"
//                 >
//                   Product Management
//                 </BreadcrumbItem>
//                 <BreadcrumbItem active>Product Detail</BreadcrumbItem>
//               </Breadcrumb>
//             </div>
//           </Col>
//         </Row>
//         <Card className="overflow-hidden app-ecommerce-details">
//           <Row className="m-2">
//             <Col>
//               <h1 col-sm-6 className="float-left">
//                 View Product
//               </h1>
//             </Col>
//             <Col>
//               <Button
//                 className=" btn btn-danger float-right"
//                 onClick={() =>
//                   history.push("/PharmaManagement/category-list")
//                 }
//               >
//                 Back
//               </Button>
//             </Col>
//           </Row>
//           <CardBody className="pb-0">
//             <Row className="ml-4">
//               <Col sm="12">
//                 <div className="users-page-view-table">
//                   <Row className="mt-2">
//                     <Col md="4" sm="6">
//                       <h6>Category Name:</h6>
//                     </Col>
//                     <Col md="8" sm="6">
//                       <span>{data.categoryName || "N/A"}</span>
//                     </Col>
//                   </Row>
//                   <Row className="mt-2">
//                     <Col md="4" sm="6">
//                       <h6>Status:</h6>
//                     </Col>
//                     <Col md="8" sm="6">
//                       <span>{data.status || "N/A"}</span>
//                     </Col>
//                   </Row>

//                   <Row className="mt-2">
//                     <Col md="4" sm="6">
//                       <h6>Image:</h6>
//                     </Col>
//                     <Col sm="12" md="4" lg="4" className="my-1">
//                       {data?.image ? (
//                         <>
//                           <img
//                             width={80}
//                             height={50}
//                             src={`https://node.yahuplus.in/Images/${data?.image}`}
//                           />
//                         </>
//                       ) : (
//                         <span>No Image </span>
//                       )}
//                     </Col>
//                   </Row>
//                 </div>
//               </Col>
//             </Row>
//           </CardBody>
//         </Card>
//       </div>
//     </React.Fragment>
//   );
// };

// export default ViewProduct;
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
import { useHistory, useParams } from "react-router-dom";
import "../../../../assets/scss/pages/app-ecommerce-shop.scss";
import "../../../../assets/scss/pages/users.scss";
import ReactHtmlParser from "react-html-parser";
import axiosConfig from "../../../../axiosConfig";

const ViewProduct = () => {
  const history = useHistory();
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosConfig.get(
          `/pharma-category/view-category-by-id/${id}`
        );
        setData(response.data.Category);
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
                <BreadcrumbItem
                  href="/app/productmanager/product/productList"
                  tag="a"
                >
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
                View Product
              </h1>
            </Col>
            <Col>
              <Button
                className=" btn btn-danger float-right"
                onClick={() =>
                  history.push("/PharmaManagement/category-list")
                }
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
                      <h6>Category Name:</h6>
                    </Col>
                    <Col md="8" sm="6">
                      <span>{data.categoryName || "N/A"}</span>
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

                  <Row className="mt-2">
                    <Col md="4" sm="6">
                      <h6>Image:</h6>
                    </Col>
                    <Col sm="12" md="4" lg="4" className="my-1">
                      {data?.image ? (
                        <>
                          <img
                            width={80}
                            height={50}
                            style={{ objectFit: "cover", borderRadius: "4px" }}
                            /* Ab yeh axiosConfig.defaults.baseURL ka use karega */
                            src={`${axiosConfig.defaults.baseURL}Images/${data?.image}`}
                            alt="Category"
                            onError={(e) => {
                              e.target.src = "https://via.placeholder.com/80x50?text=No+Image";
                            }}
                          />
                        </>
                      ) : (
                        <span>No Image </span>
                      )}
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

export default ViewProduct;