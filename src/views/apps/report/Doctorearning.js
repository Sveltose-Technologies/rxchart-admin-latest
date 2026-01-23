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

// class DoctorearningList extends React.Component {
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
//         headerName: "Doctor Name",
//         field: "fullname",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data?.astroId?.fullname}</span>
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
//               <span>{params.data?._id}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: " Requested Amount",
//         field: "payout_amt",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.reqsted_amt}</span>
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
//               <span>{params.data?.astroId?.ownamount}</span>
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
//               <span>{params.data?.astroId?.mobile}</span>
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
//       .get(`/admin/dltPayoutlist/${id}`)
//       .then((res) => {
//         console.log(res);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   async componentDidMount() {
//     // let { id } = this.props.match.params;
//     await axiosConfig.get(`/docWithReq/docWithView`).then((response) => {
//       let rowData = response.data.Requests;
//       console.log(rowData);
//       this.setState({rowData});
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
//                       Doctor Earning List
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
// export default DoctorearningList;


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
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Trash2, ChevronDown } from "react-feather";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import axiosConfig from "../../../axiosConfig";

// class DoctorearningList extends React.Component {
//   state = {
//     rowData: [],
//     paginationPageSize: 20,
//     currenPageSize: 1,
//     getPageSize: 20,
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
//         width: 80,
//       },
//       {
//         headerName: "Doctor Name",
//         field: "fullname",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => (
//           <div className="d-flex align-items-center cursor-pointer">
//             <span>{params.data?.doctorId?.fullname}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Transaction ID",
//         field: "transactionId",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => (
//           <div>
//             <span>{params.data?._id}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Requested Amount",
//         field: "reqsted_amt",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => (
//           <div>
//             <span>{params.data?.amount}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Total Earning",
//         field: "astroId.ownamount",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => (
//           <div>
//             <span>{params.data?.doctorId?.walletBalance}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Mobile No.",
//         field: "astroId.mobile",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => (
//           <div>
//             <span>{params.data?.doctorId?.mobileNumber}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Requested Date",
//         field: "updatedAt",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => (
//           <div>
//             <span>{params.data?.updatedAt?.split("T")[0]}</span>
//           </div>
//         ),
//       },
//       {
//         headerName: "Status",
//         field: "status",
//         filter: true,
//         width: 160,
//         cellRendererFramework: (params) => (
//           <div>
//             {params.data?.status === "Pending" ? (
//               <Button style={{ color: "black" }} color="warning" size="sm">
//                 Pending
//               </Button>
//             ) : params.data?.status === "approved" ? (
//               <Button color="success" size="sm">
//                 <b>Approved</b>
//               </Button>
//             ) : (
//               <Button color="danger" size="sm">
//                 <b>Cancel</b>
//               </Button>
//             )}
//           </div>
//         ),
//       },
//       {
//         headerName: "Action",
//         width: 120,
//         cellRendererFramework: (params) => (
//           <div className="actions cursor-pointer">
//             <Eye
//               className="mr-50"
//               size="25px"
//               color="green"
//               onClick={() =>
//                 this.props.history.push(
//                   ``
//                 )
//               }
//             />
//             <Trash2
//               className="mr-50"
//               size="25px"
//               color="red"
//               onClick={() => this.handleDelete(params.data._id)}
//             />
//           </div>
//         ),
//       },
//     ],
//   };

//   componentDidMount() {
//     this.fetchData();
//   }

//   fetchData = async () => {
//     try {
//       const response = await axiosConfig.get(`/docWithReq/docWithView`);
//       this.setState({ rowData: response.data?.data });
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//   };

//   handleDelete = async (id) => {
//     try {
//       await axiosConfig.get(`/admin/dltPayoutlist/${id}`);
//       const updatedRowData = this.state.rowData.filter((row) => row._id !== id);
//       this.setState({ rowData: updatedRowData });
//     } catch (error) {
//       console.error("Error deleting record:", error);
//     }
//   };

//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//   };

//   updateSearchQuery = (val) => {
//     this.gridApi.setQuickFilter(val);
//   };

//   filterSize = (val) => {
//     if (this.gridApi) {
//       this.gridApi.paginationSetPageSize(Number(val));
//       this.setState({ getPageSize: val });
//     }
//   };

//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;
//     return (
//       <Row className="app-user-list">
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1 className="float-left">Doctor Earning List</h1>
//               </Col>
//             </Row>
//             <CardBody>
//               <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                 <div className="d-flex flex-wrap justify-content-between align-items-center">
//                   <UncontrolledDropdown className="p-1 ag-dropdown">
//                     <DropdownToggle tag="div">
//                       {`${this.state.currenPageSize} - ${
//                         rowData.length
//                       } of ${rowData.length}`}
//                       <ChevronDown className="ml-50" size={15} />
//                     </DropdownToggle>
//                     <DropdownMenu right>
//                       {[20, 50, 100].map((size) => (
//                         <DropdownItem
//                           key={size}
//                           tag="div"
//                           onClick={() => this.filterSize(size)}
//                         >
//                           {size}
//                         </DropdownItem>
//                       ))}
//                     </DropdownMenu>
//                   </UncontrolledDropdown>
//                   <Input
//                     placeholder="Search..."
//                     onChange={(e) => this.updateSearchQuery(e.target.value)}
//                   />
//                   <Button.Ripple
//                     color="primary"
//                     onClick={() => this.gridApi.exportDataAsCsv()}
//                   >
//                     Export as CSV
//                   </Button.Ripple>
//                 </div>
//                 <AgGridReact
//                   gridOptions={{}}
//                   rowSelection="multiple"
//                   defaultColDef={defaultColDef}
//                   columnDefs={columnDefs}
//                   rowData={rowData}
//                   onGridReady={this.onGridReady}
//                   pagination={true}
//                   paginationPageSize={this.state.paginationPageSize}
//                   animateRows={true}
//                 />
//               </div>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     );
//   }
// }

// export default DoctorearningList;





import React, { useState, useEffect, useCallback, useRef } from "react";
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
import { AgGridReact } from "ag-grid-react";
import { Eye, Trash2, ChevronDown } from "react-feather";
import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../assets/scss/pages/users.scss";
import axiosConfig from "../../../axiosConfig";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { ContextLayout } from "../../../utility/context/Layout";

const DoctorearningList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currentPageSize, setCurrentPageSize] = useState("");
  const [totalPages, setTotalPages] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const gridApiRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [status, setStatus] = useState(null)  // New state to hold the selected status
  const history = useHistory();

  const defaultColDef = {
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  };
  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      width: 80,
      filter: true,
    },
    {
      headerName: "Doctor Name",
      field: "fullname",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => (
        <div className="d-flex align-items-center cursor-pointer">
          <span>{params.data?.doctorId?.fullname}</span>
        </div>
      ),
    },
    {
      headerName: "Transaction ID",
      field: "transactionId",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data?._id}</span>
        </div>
      ),
    },
    {
      headerName: "Requested Amount",
      field: "reqsted_amt",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data?.amount}</span>
        </div>
      ),
    },
    {
      headerName: "Total Earning",
      field: "astroId.ownamount",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data?.doctorId?.walletBalance}</span>
        </div>
      ),
    },
    {
      headerName: "Mobile No.",
      field: "astroId.mobile",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data?.doctorId?.mobileNumber}</span>
        </div>
      ),
    },
    {
      headerName: "Requested Date",
      field: "updatedAt",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data?.updatedAt?.split("T")[0]}</span>
        </div>
      ),
    },
    {
      headerName: "Status",
      field: "status",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => (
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
      ),
    },
    {
      headerName: "Action",
      width: 120,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() => handleViewDetails(params.data)} // Open modal on Eye click
          />
          <Trash2
            className="mr-50"
            size="25px"
            color="red"
            onClick={() => handleDelete(params.data._id)}
          />
        </div>
      ),
    },
  ];

  const fetchData = useCallback(async () => {
    try {
      const response = await axiosConfig.get(`/docWithReq/docWithView`);
      setRowData(response.data?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    try {
      await axiosConfig.get(`/docWithReq/docWithDelete/${id}`);
      const updatedRowData = rowData.filter((row) => row._id !== id);
      setRowData(updatedRowData);
    } catch (error) {
      console.error("Error deleting record:", error);
    }
  };

  const handleViewDetails = async (data) => {
    try {
      setModalData(data);
      setStatus(data.status);  // Set initial status from modalData
      setModalOpen(true); // Open modal when eye icon is clicked
      const response = await axiosConfig.get(`/docWithReq/docWithView`)
      setRowData(response.data.data)
    } catch (error) {
      console.error("Error fetching doctor details:", error);
    }
  };

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  const handleSubmit = () => {
    if (modalData) {
      console.log("Submitting data for:", modalData);
      // Example: API request to submit/update status
      axiosConfig
        .post(`/admin/withDraw-req`, { requestId: modalData._id, action: status })
        .then((response) => {
          console.log("Status updated successfully:", response);
          toggleModal();  // Close the modal after submission
        })
        .catch((error) => {
          console.error("Error submitting data:", error);
        });
    }
  };

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
    setTotalPages(params.api.paginationGetTotalPages());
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
    <>
      <Row className="app-user-list">
        <Col sm="12"></Col>
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Doctor Earning List</h1>
              </Col>
            </Row>
            <CardBody>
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
                          <DropdownItem key={size} tag="div" onClick={() => filterSize(size)}>
                            {size}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                  <div className="d-flex flex-wrap justify-content-between mb-1">
                    <Input placeholder="Search..." onChange={(e) => updateSearchQuery(e.target.value)} />
                    <Button.Ripple color="primary" onClick={() => this.gridApi.exportDataAsCsv()}>
                      Export as CSV
                    </Button.Ripple>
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
            </CardBody>
          </Card>
        </Col>
      </Row>
      <div>
        {/* Modal for Viewing Details */}
        <Modal isOpen={modalOpen} toggle={toggleModal}>
          <ModalHeader toggle={toggleModal}>Doctor Details</ModalHeader>
          <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
            {modalData ? (
              <div>
                <h4>FullName: {modalData.doctorId.fullname}</h4>
                <p>Transaction ID: {modalData._id}</p>
                <p>Requested Amount: {modalData.amount}</p>
                <p>Total Earning: {modalData.doctorId.walletBalance}</p>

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
        </Modal>
      </div>

    </>
  );
};

export default DoctorearningList;




