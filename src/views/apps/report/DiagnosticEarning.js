// import React from "react";
// import {
//   Card,
//   CardBody,
//   Input,
//   Row,
//   Col,
//   Button,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// // import axiosConfig from "../../../axiosConfig";
// import axios from "axios";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// import axiosConfig from "../../../axiosConfig";

// class DiagoearningList extends React.Component {
//   state = {
//     rowData: [],
//     paginationPageSize: 20,
//     currenPageSize: "",
//     getPageSize: "",
//     defaultColDef: {
//       sortable: true,
//       editable: true,
//       resizable: true,
//       suppressMenu: true,
//     },
//     columnDefs: [
//       {
//         headerName: "S.No",
//         valueGetter: "node.rowIndex + 1",
//         field: "node.rowIndex + 1",
//         width: 80,
//         filter: true,
//         // checkboxSelection: true,
//         // headerCheckboxSelectionFilteredOnly: true,
//         // headerCheckboxSelection: true,
//       },
//       {
//         headerName: "Diagnostic Name",
//         field: "fullname",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data?.diagnosticId.name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Transaction ID",
//         field: "transactionId",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.diagnosticId._id}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: " Advance Amount",
//         field: "payout_amt",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.advanceAmount}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Total Earning",
//         field: "reason",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.diagnosticId?.earning}</span>
//             </div>
//           );
//         },
//       },


//       {
//         headerName: "Mobile No.",
//         field: "mobile",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data?.diagnosticId?.mobileNumber}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Requested Date",
//         field: "reason",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.updatedAt.split("T")[0]}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Status",
//         field: "status",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => {
//           console.log(params.data);
//           return (
//             <div>
//               {params.data?.status === "Pending" ? (
//                 <>
//                   <Button style={{ color: "black" }} color="warning" size="sm">
//                     Pending
//                   </Button>
//                 </>
//               ) : (
//                 <>
//                   {params.data.status === "Approved" ? (
//                     <>
//                       <Button color="success" size="sm">
//                         <b>Approved</b>
//                       </Button>
//                     </>
//                   ) : (
//                     <>
//                       <Button color="danger" size="sm">
//                         <b>Cancel</b>
//                       </Button>
//                     </>
//                   )}
//                 </>
//               )}
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Action",
//         field: "sortorder",
//         width: 120,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="actions cursor-pointer">
//               <Route
//                 render={({ history }) => (
//                   <Eye
//                     className="mr-50"
//                     size="25px"
//                     color="green"
//                     onClick={() =>
//                       history.push(
//                         `/app/userride/viewUserRide/${params.data._id}`
//                       )
//                     }
//                   />
//                 )}
//               />
//               {/* <Route
//                 render={({ history }) => (
//                   <Edit
//                     className="mr-50"
//                     size="25px"
//                     color="blue"
//                     onClick={() =>
//                       history.push(
//                         `/app/report/editpayout/${params?.data?._id}`
//                       )
//                     }
//                   />
//                 )}
//               /> */}
//               <Trash2
//                 className="mr-50"
//                 size="25px"
//                 color="red"
//                 onClick={() => {
//                   let selectedData = this.gridApi.getSelectedRows();
//                   this.runthisfunction(params.data._id);
//                   this.gridApi.updateRowData({ remove: selectedData });
//                 }}
//               />
//             </div>
//           );
//         },
//       },
//     ],
//   };
//   runthisfunction = (id) => {
//     axiosConfig
//       .delete(`/diagnosticEarning/delete-earning/${id}`)
//       .then((res) => {
//         console.log(res);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   async componentDidMount() {
//     // let { id } = this.props.match.params;

//     await axiosConfig.get(`/diagnosticEarning/view-earning`).then((response) => {
//       let rowData = response.data.diagnosticEarning;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//     this.setState({
//       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
//       getPageSize: this.gridApi.paginationGetPageSize(),
//       totalPages: this.gridApi.paginationGetTotalPages(),
//     });
//   };
//   updateSearchQuery = (val) => {
//     this.gridApi.setQuickFilter(val);
//   };
//   filterSize = (val) => {
//     if (this.gridApi) {
//       this.gridApi.paginationSetPageSize(Number(val));
//       this.setState({
//         currenPageSize: val,
//         getPageSize: val,
//       });
//     }
//   };
//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;
//     return (
//       console.log(rowData),
//       (
//         <div>
//           {/* <Breadcrumbs
//             breadCrumbTitle="Finance Management "
//             breadCrumbParent="Doctor Earning"
//             // breadCrumbActive="Payout List "
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                       Diagnostic Earning List
//                     </h1>
//                   </Col>
//                   {/* <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           onClick={() => history.push("/app/report/payoutadd")}
//                         >
//                           Add
//                         </Button>
//                       )}
//                     />
//                   </Col> */}
//                 </Row>
//                 <CardBody>
//                   {this.state.rowData === null ? null : (
//                     <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                       <div className="d-flex flex-wrap justify-content-between align-items-center">
//                         <div className="mb-1">
//                           <UncontrolledDropdown className="p-1 ag-dropdown">
//                             <DropdownToggle tag="div">
//                               {this.gridApi
//                                 ? this.state.currenPageSize
//                                 : "" * this.state.getPageSize -
//                                   (this.state.getPageSize - 1)}{" "}
//                               -{" "}
//                               {this.state.rowData.length -
//                                 this.state.currenPageSize *
//                                   this.state.getPageSize >
//                               0
//                                 ? this.state.currenPageSize *
//                                   this.state.getPageSize
//                                 : this.state.rowData.length}{" "}
//                               of {this.state.rowData.length}
//                               <ChevronDown className="ml-50" size={15} />
//                             </DropdownToggle>
//                             <DropdownMenu right>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(20)}
//                               >
//                                 20
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(50)}
//                               >
//                                 50
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(100)}
//                               >
//                                 100
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(134)}
//                               >
//                                 134
//                               </DropdownItem>
//                             </DropdownMenu>
//                           </UncontrolledDropdown>
//                         </div>
//                         <div className="d-flex flex-wrap justify-content-between mb-1">
//                           <div className="table-input mr-1">
//                             <Input
//                               placeholder="search..."
//                               onChange={(e) =>
//                                 this.updateSearchQuery(e.target.value)
//                               }
//                               value={this.state.value}
//                             />
//                           </div>
//                           <div className="export-btn">
//                             <Button.Ripple
//                               color="primary"
//                               onClick={() => this.gridApi.exportDataAsCsv()}
//                             >
//                               Export as CSV
//                             </Button.Ripple>
//                           </div>
//                         </div>
//                       </div>
//                       <ContextLayout.Consumer>
//                         {(context) => (
//                           <AgGridReact
//                             gridOptions={{}}
//                             rowSelection="multiple"
//                             defaultColDef={defaultColDef}
//                             columnDefs={columnDefs}
//                             rowData={rowData}
//                             onGridReady={this.onGridReady}
//                             colResizeDefault={"shift"}
//                             animateRows={true}
//                             floatingFilter={false}
//                             pagination={true}
//                             paginationPageSize={this.state.paginationPageSize}
//                             pivotPanelShow="always"
//                             enableRtl={context.state.direction === "rtl"}
//                           />
//                         )}
//                       </ContextLayout.Consumer>
//                     </div>
//                   )}
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>
//         </div>
//       )
//     );
//   }
// }
// export default DiagoearningList;




import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Card,
  CardBody,
  Input,
  Row,
  Col,
  Button,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import axios from "axios";
import { ContextLayout } from "../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Trash2, ChevronDown } from "react-feather";
import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../assets/scss/pages/users.scss";
import { Route } from "react-router-dom";
import axiosConfig from "../../../axiosConfig";

const DiagoearningList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [currentPageSize, setCurrentPageSize] = useState("");
  const [totalPages, setTotalPages] = useState("");
  const [status, setStatus] = useState(null)
  const [defaultColDef] = useState({
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  });

  const gridApiRef = useRef(null);
  const gridColumnApiRef = useRef(null);

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      field: "node.rowIndex + 1",
      width: 80,
      filter: true,
    },
    {
      headerName: "Diagnostic Name",
      field: "fullname",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => {
        return <span>{params.data?.diagnosticId.name}</span>;
      },
    },
    {
      headerName: "Transaction ID",
      field: "transactionId",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => {
        return <span>{params.data?.diagnosticId._id}</span>;
      },
    },
    {
      headerName: "Advance Amount",
      field: "payout_amt",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => {
        return <span>{params.data?.amount}</span>;
      },
    },
    {
      headerName: "Total Earning",
      field: "reason",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => {
        return <span>{params.data?.diagnosticId?.earning}</span>;
      },
    },
    {
      headerName: "Mobile No.",
      field: "mobile",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => {
        return <span>{params.data?.diagnosticId?.mobileNumber}</span>;
      },
    },
    {
      headerName: "Requested Date",
      field: "reason",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => {
        return <span>{params.data?.updatedAt.split("T")[0]}</span>;
      },
    },
    {
      headerName: "Status",
      field: "status",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => {
        return (
          <div>
            {params.data?.status === "Pending" ? (
              <Button style={{ color: "black" }} color="warning" size="sm">
                Pending
              </Button>
            ) : params.data?.status === "approved" ? (
              <Button color="success" size="sm">
                <b>Approved</b>
              </Button>
            ) : (
              <Button color="danger" size="sm">
                <b>Cancel</b>
              </Button>
            )}
          </div>
        );
      },
    },
    {
      headerName: "Action",
      field: "sortorder",
      width: 120,
      cellRendererFramework: (params) => {
        return (
          <div className="actions cursor-pointer">
            <Route
              render={({ history }) => (
                <Eye
                  className="mr-50"
                  size="25px"
                  color="green"
                  onClick={() => handleViewDetails(params.data)}
                />
              )}
            />
            <Trash2
              className="mr-50"
              size="25px"
              color="red"
              onClick={() => {
                const selectedData = gridApiRef.current.getSelectedRows();
                runthisfunction(params.data._id);
                gridApiRef.current.updateRowData({ remove: selectedData });
              }}
            />
          </div>
        );
      },
    },
  ];

  const runthisfunction = (id) => {
    axiosConfig
      .delete(`/diagnoReq/delete-req/${id}`)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchData = useCallback(async () => {
    await axiosConfig.get(`/diagnoReq/view-req`).then((response) => {
      setRowData(response.data.request);
    });
  }, []);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
    setTotalPages(params.api.paginationGetTotalPages());
  };

  const handleViewDetails = async (data) => {
    try {
      setModalData(data);
      setStatus(data.status);
      setModalOpen(true);
      const response = await axiosConfig.get(`/diagnoReq/view-req`)
      setRowData(response.data.request)
    } catch (error) {
      console.error("Error fetching doctor details:", error);
    }

  }
  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };
  const handleSubmit = () => {
    if (modalData) {
      console.log("Submitting data for:", modalData);
      // Example: API request to submit/update status
      axiosConfig
        .post(`/admin/withDraw-DiagnosticReq`, { requestId: modalData._id, action: status })
        .then((response) => {
          console.log("Status updated successfully:", response);
          toggleModal();  // Close the modal after submission
        })
        .catch((error) => {
          console.error("Error submitting data:", error);
        });
    }
  };
  const updateSearchQuery = (val) => {
    gridApiRef.current.setQuickFilter(val);
  };


  const filterSize = (val) => {
    if (gridApiRef.current) {
      gridApiRef.current.paginationSetPageSize(Number(val));
      setGetPageSize(val);
    }
  };

  return (
    <><div>
      <Row className="app-user-list">
        <Col sm="12"></Col>
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 sm="6" className="float-left">
                  Diagnostic Earning List
                </h1>
              </Col>
            </Row>
            <CardBody>
              {rowData && rowData.length > 0 ? (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {`${currentPageSize} - ${rowData.length} of ${rowData.length}`}
                          <ChevronDown className="ml-50" size={15} />
                        </DropdownToggle>
                        <DropdownMenu right>
                          {[20, 50, 100, 134].map((size) => (
                            <DropdownItem
                              key={size}
                              tag="div"
                              onClick={() => filterSize(size)}
                            >
                              {size}
                            </DropdownItem>
                          ))}
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </div>
                    <div className="d-flex flex-wrap justify-content-between mb-1">
                      <div className="table-input mr-1">
                        <Input
                          placeholder="search..."
                          onChange={(e) => updateSearchQuery(e.target.value)}
                          value={""} />
                      </div>
                      <div className="export-btn">
                        <Button.Ripple
                          color="primary"
                          onClick={() => gridApiRef.current.exportDataAsCsv()}
                        >
                          Export as CSV
                        </Button.Ripple>
                      </div>
                    </div>
                  </div>
                  <ContextLayout.Consumer>
                    {(context) => (
                      <AgGridReact
                        gridOptions={{}}
                        rowSelection="multiple"
                        defaultColDef={defaultColDef}
                        columnDefs={columnDefs}
                        rowData={rowData}
                        onGridReady={onGridReady}
                        colResizeDefault={"shift"}
                        animateRows={true}
                        floatingFilter={false}
                        pagination={true}
                        paginationPageSize={paginationPageSize}
                        pivotPanelShow="always"
                        enableRtl={context.state.direction === "rtl"} />
                    )}
                  </ContextLayout.Consumer>
                </div>
              ) : (
                <div>No data available</div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div><Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Diagnostic Details</ModalHeader>
        <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
          {modalData ? (
            <div>
              <h4>FullName: {modalData.diagnosticId.name}</h4>
              <p>Transaction ID: {modalData._id}</p>
              <p>Requested Amount: {modalData.amount}</p>
              <p>Total Earning: {modalData.diagnosticId.earning}</p>

              {/* Status Dropdown */}
              <UncontrolledDropdown className="mb-2">
                <DropdownToggle caret>
                  {status === "approved" ? "Approved" : status === "reject" ? "Reject" : "Not Approved"}
                </DropdownToggle>
                <DropdownMenu>
                  <DropdownItem onClick={() => setStatus("approved")}>Approved</DropdownItem>
                  <DropdownItem onClick={() => setStatus("reject")}>Reject</DropdownItem>
                  <DropdownItem onClick={() => setStatus("cancelled")}>Cancelled</DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>

              {/* Conditionally render based on the status */}
              {status === "approved" ? (
                <div>
                  <p style={{ color: "green" }}>This request has been approved.</p>
                </div>
              ) : status === "reject" ? (
                <div>
                  <p style={{ color: "orange" }}>This request is pending.</p>
                </div>
              ) : (
                <div>
                  <p style={{ color: "red" }}>This request is not approved yet.</p>
                </div>
              )}
            </div>
          ) : (
            <p>Loading...</p>
          )}

          <Button color="primary" onClick={handleSubmit}>Submit</Button>
        </ModalBody>
      </Modal></>
  );
};

export default DiagoearningList;
