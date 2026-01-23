// // import React from "react";
// // import {
// //   Card,
// //   CardBody,
// //   Input,
// //   Row,
// //   Col,
// //   Button,
// //   UncontrolledDropdown,
// //   DropdownMenu,
// //   DropdownItem,
// //   DropdownToggle,
// //   Badge,
// // } from "reactstrap";
// // import { baseURLImage } from "../../../constant";
// // import axiosConfig from "../../../axiosConfig";
// // import { ContextLayout } from "../../../utility/context/Layout";
// // import { AgGridReact } from "ag-grid-react";
// // import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// // import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// // import "../../../assets/scss/pages/users.scss";
// // import { Route } from "react-router-dom";
// // import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// // import SwitchEvent from "../../forms/form-elements/switch/SwitchEvent";
// // import swal from "sweetalert";

// // class UserList extends React.Component {
// //   state = {
// //     rowData: [],
// //     paginationPageSize: 20,
// //     currenPageSize: "",
// //     getPageSize: "",
// //     defaultColDef: {
// //       sortable: true,
// //       editable: true,
// //       resizable: true,
// //       suppressMenu: true,
// //     },
// //     columnDefs: [
// //       {
// //         headerName: "S.No",
// //         valueGetter: "node.rowIndex + 1",
// //         field: "node.rowIndex + 1",
// //         width: 100,
// //         filter: true,
// //         // checkboxSelection: true,
// //         // headerCheckboxSelectionFilteredOnly: true,
// //         // headerCheckboxSelection: true,
// //       },
// //       {
// //         headerName: "Image",
// //         field: "image",
// //         filter: false,
// //         width: 150,
// //         setColumnVisible: false,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               {params.data?.image ? (
// //                 <>
// //                   <div>
// //                     <img
// //                       width={100}
// //                       height={50}
// //                       src={`${baseURLImage}/${params.data?.image}`}
// //                     />{" "}
// //                   </div>
// //                 </>
// //               ) : (
// //                 <span>No Image found</span>
// //               )}
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Full Name",
// //         field: "fullname",
// //         filter: true,
// //         width: 150,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{params.data.fullname}</span>
// //             </div>
// //           );
// //         },
// //       },

// //       {
// //         headerName: "Email ID",
// //         field: "email	",
// //         filter: true,
// //         width: 250,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="d-flex align-items-center cursor-pointer">
// //               <span>{params.data.email}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Phone Number",
// //         field: "mobileNumber",
// //         filter: true,
// //         width: 180,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="d-flex align-items-center cursor-pointer">
// //               <span>{params.data.mobileNumber}</span>
// //             </div>
// //           );
// //         },
// //       },

// //       {
// //         headerName: "Date",
// //         field: "date",
// //         filter: true,
// //         width: 130,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{params?.data?.date}</span>
// //             </div>
// //           );
// //         },
// //       },

// //       {
// //         headerName: "Status",
// //         field: "dateofregister",
// //         filter: true,
// //         width: 150,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <Badge style={{ color: "Black", backgroundColor: "yellow" }}>
// //                 <span>Active</span>
// //               </Badge>
// //             </div>
// //           );
// //         },
// //       },

// //       {
// //         headerName: "Actions",
// //         field: "sortorder",
// //         width: 150,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="actions cursor-pointer">
// //               <Route
// //                 render={({ history }) => (
// //                   <Eye
// //                     className="mr-50"
// //                     size="25px"
// //                     color="green"
// //                     onClick={() =>
// //                       history.push(`/app/user/ViewPatient/${params.data._id}`)
// //                     }
// //                   />
// //                 )}
// //               />
// //               <Route
// //                 render={({ history }) => (
// //                   <Edit
// //                     className="mr-50"
// //                     size="25px"
// //                     color="blue"
// //                     onClick={() =>
// //                       history.push(`/app/user/editPatient/${params.data._id}`)
// //                     }
// //                   />
// //                 )}
// //               />
// //               <Trash2
// //                 className="mr-50"
// //                 size="25px"
// //                 color="red"
// //                 onClick={() => {
// //                   this.runthisfunction(params.data._id);
// //                 }}
// //               />
// //             </div>
// //           );
// //         },
// //       },
// //     ],
// //   };
// //   async componentDidMount() {
// //     await axiosConfig.get(`/admin/patient-list`).then((response) => {
// //       let rowData = response.data?.Patient;
// //       this.setState({ rowData });
// //     });
// //   }

// //   async runthisfunction(id) {
// //     swal(
// //       `Sure You Want To Delete It`,
// //       "Delete Or Cancel",

// //       {
// //         buttons: {
// //           cancel: "Cancel",
// //           catch: { text: "Delete ", value: "delete" },
// //         },
// //       }
// //     ).then((value) => {
// //       switch (value) {
// //         case "delete":
// //           axiosConfig.delete(`/patient/patient-delete/${id}`).then(
// //             (response) => {
// //               this.componentDidMount();
// //               console.log(response);
// //             },
// //             (error) => {
// //               console.log(error);
// //             }
// //           );
// //           break;
// //         default:
// //           break;
// //       }
// //     });
// //   }
// //   onGridReady = (params) => {
// //     this.gridApi = params.api;
// //     this.gridColumnApi = params.columnApi;
// //     this.setState({
// //       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
// //       getPageSize: this.gridApi.paginationGetPageSize(),
// //       totalPages: this.gridApi.paginationGetTotalPages(),
// //     });
// //   };
// //   updateSearchQuery = (val) => {
// //     this.gridApi.setQuickFilter(val);
// //   };
// //   filterSize = (val) => {
// //     if (this.gridApi) {
// //       this.gridApi.paginationSetPageSize(Number(val));
// //       this.setState({
// //         currenPageSize: val,
// //         getPageSize: val,
// //       });
// //     }
// //   };
// //   render() {
// //     const { rowData, columnDefs, defaultColDef } = this.state;
// //     return (
// //       console.log(rowData),
// //       (
// //         <div>
// //           {/* <Breadcrumbs
// //             breadCrumbTitle="User List"
// //             breadCrumbParent="Patient"
// //             // breadCrumbActive=" Users List"
// //           /> */}

// //           <Row className="app-user-list">
// //             <Col sm="12"></Col>
// //             <Col sm="12">
// //               <Card>
// //                 <Row className="m-2">
// //                   <Col>
// //                     <h1 sm="6" className="float-left">
// //                       Patients List
// //                     </h1>
// //                   </Col>
// //                   {/* <Col>
// //                     <Route
// //                       render={({ history }) => (
// //                         <Button
// //                           className=" btn btn-success float-right"
// //                           onClick={() => history.push("/app/user/addUser")}
// //                         >
// //                           Add User
// //                         </Button>
// //                       )}
// //                     />
// //                   </Col> */}
// //                 </Row>
// //                 <CardBody>
// //                   {this.state.rowData === null ? null : (
// //                     <div className="ag-theme-material w-100 my-2 ag-grid-table">
// //                       <div className="d-flex flex-wrap justify-content-between align-items-center">
// //                         <div className="mb-1">
// //                           <UncontrolledDropdown className="p-1 ag-dropdown">
// //                             <DropdownToggle tag="div">
// //                               {this.gridApi
// //                                 ? this.state.currenPageSize
// //                                 : "" * this.state.getPageSize -
// //                                   (this.state.getPageSize - 1)}{" "}
// //                               -{" "}
// //                               {this.state.rowData.length -
// //                                 this.state.currenPageSize *
// //                                   this.state.getPageSize >
// //                               0
// //                                 ? this.state.currenPageSize *
// //                                   this.state.getPageSize
// //                                 : this.state.rowData.length}{" "}
// //                               of {this.state.rowData.length}
// //                               <ChevronDown className="ml-50" size={15} />
// //                             </DropdownToggle>
// //                             <DropdownMenu right>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(20)}
// //                               >
// //                                 20
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(50)}
// //                               >
// //                                 50
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(100)}
// //                               >
// //                                 100
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(134)}
// //                               >
// //                                 134
// //                               </DropdownItem>
// //                             </DropdownMenu>
// //                           </UncontrolledDropdown>
// //                         </div>
// //                         <div className="d-flex flex-wrap justify-content-between mb-1">
// //                           <div className="table-input mr-1">
// //                             <Input
// //                               placeholder="search..."
// //                               onChange={(e) =>
// //                                 this.updateSearchQuery(e.target.value)
// //                               }
// //                               value={this.state.value}
// //                             />
// //                           </div>
// //                           <div className="export-btn">
// //                             <Button.Ripple
// //                               color="primary"
// //                               onClick={() => this.gridApi.exportDataAsCsv()}
// //                             >
// //                               Export as CSV
// //                             </Button.Ripple>
// //                           </div>
// //                         </div>
// //                       </div>
// //                       <ContextLayout.Consumer>
// //                         {(context) => (
// //                           <AgGridReact
// //                             gridOptions={{}}
// //                             rowSelection="multiple"
// //                             defaultColDef={defaultColDef}
// //                             columnDefs={columnDefs}
// //                             rowData={rowData}
// //                             onGridReady={this.onGridReady}
// //                             colResizeDefault={"shift"}
// //                             animateRows={true}
// //                             floatingFilter={false}
// //                             pagination={true}
// //                             paginationPageSize={this.state.paginationPageSize}
// //                             pivotPanelShow="always"
// //                             enableRtl={context.state.direction === "rtl"}
// //                           />
// //                         )}
// //                       </ContextLayout.Consumer>
// //                     </div>
// //                   )}
// //                 </CardBody>
// //               </Card>
// //             </Col>
// //           </Row>
// //         </div>
// //       )
// //     );
// //   }
// // }
// // export default UserList;




// import React, { useState, useEffect, useRef } from "react";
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
//   Badge,
// } from "reactstrap";
// import { baseURLImage } from "../../../constant";
// import axiosConfig from "../../../axiosConfig";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { useHistory } from "react-router-dom";
// import swal from "sweetalert";

// const UserList = () => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize, setPaginationPageSize] = useState(20);
//   const [currenPageSize, setCurrenPageSize] = useState("");
//   const [getPageSize, setGetPageSize] = useState("");
//   const gridApiRef = useRef(null);
//   const history = useHistory();

//   const defaultColDef = {
//     sortable: true,
//     editable: true,
//     resizable: true,
//     suppressMenu: true,
//   };

//   const columnDefs = [
//     {
//       headerName: "S.No",
//       valueGetter: "node.rowIndex + 1",
//       field: "node.rowIndex + 1",
//       width: 100,
//       filter: true,
//     },
//     {
//       headerName: "Image",
//       field: "image",
//       filter: false,
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div>
//           {params.data?.image ? (
//             <img
//               width={100}
//               height={50}
//               src={`${baseURLImage}/${params.data?.image}`}
//               alt="Patient"
//             />
//           ) : (
//             <span>No Image found</span>
//           )}
//         </div>
//       ),
//     },
//     {
//       headerName: "Full Name",
//       field: "fullname",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => <span>{params.data.fullname}</span>,
//     },
//     {
//       headerName: "Email ID",
//       field: "email",
//       filter: true,
//       width: 250,
//       cellRendererFramework: (params) => <span>{params.data.email}</span>,
//     },
//     {
//       headerName: "Phone Number",
//       field: "mobileNumber",
//       filter: true,
//       width: 180,
//       cellRendererFramework: (params) => <span>{params.data.mobileNumber}</span>,
//     },
//     {
//       headerName: "Date",
//       field: "date",
//       filter: true,
//       width: 130,
//       cellRendererFramework: (params) => {
//         if (params?.data?.createdAt) {
//           const dateParts = params.data.createdAt.split("T")[0].split("-");
//           // Format: YYYY-MM-DD
//           return <span>{`${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`}</span>;
//         }
//         return <span>Invalid Date</span>;
//       }
//     },
    
//     {
//       headerName: "Status",
//       field: "dateofregister",
//       filter: true,
//       width: 150,
//       cellRendererFramework: () => (
//         <Badge style={{ color: "Black", backgroundColor: "yellow" }}>
//           Active
//         </Badge>
//       ),
//     },
//     {
//       headerName: "Actions",
//       field: "sortorder",
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Eye
//             className="mr-50"
//             size="25px"
//             color="green"
//             onClick={() =>
//               history.push(`/app/user/ViewPatient/${params.data._id}`)
//             }
//           />
//           {/* <Edit
//             className="mr-50"
//             size="25px"
//             color="blue"
//             onClick={() =>
//               history.push(`/app/user/editPatient/${params.data._id}`)
//             }
//           /> */}
//           <Trash2
//             className="mr-50"
//             size="25px"
//             color="red"
//             onClick={() => runthisfunction(params.data._id)}
//           />
//         </div>
//       ),
//     },
//   ];

//   useEffect(() => {
//     const fetchPatients = async () => {
//       try {
//         const response = await axiosConfig.get(`/admin/patient-list`);
//         setRowData(response.data?.Patient || []);
//       } catch (error) {
//         console.error("Error fetching patient data:", error);
//       }
//     };

//     fetchPatients();
//   }, []);

//   const runthisfunction = async (id) => {
//     swal("Sure You Want To Delete It", "Delete Or Cancel", {
//       buttons: {
//         cancel: "Cancel",
//         catch: { text: "Delete ", value: "delete" },
//       },
//     }).then((value) => {
//       if (value === "delete") {
//         axiosConfig
//           .delete(`/patient/patient-delete/${id}`)
//           .then(() => {
//             setRowData((prevData) => prevData.filter((item) => item._id !== id));
//           })
//           .catch((error) => console.error("Error deleting patient:", error));
//       }
//     });
//   };

//   const onGridReady = (params) => {
//     gridApiRef.current = params.api;
//     setCurrenPageSize(params.api.paginationGetCurrentPage() + 1);
//     setGetPageSize(params.api.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     gridApiRef.current.setQuickFilter(val);
//   };

//   const filterSize = (val) => {
//     if (gridApiRef.current) {
//       gridApiRef.current.paginationSetPageSize(Number(val));
//       setPaginationPageSize(val);
//     }
//   };

//   return (
//     <div>
//       <Row className="app-user-list">
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1 sm="6" className="float-left">
//                   Patients List
//                 </h1>
//               </Col>
//             </Row>
//             <CardBody>
//               {rowData.length > 0 && (
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <div className="d-flex flex-wrap justify-content-between align-items-center">
//                     <div className="mb-1">
//                       <UncontrolledDropdown className="p-1 ag-dropdown">
//                         <DropdownToggle tag="div">
//                           {currenPageSize * getPageSize -
//                             (getPageSize - 1)}{" "}
//                           -{" "}
//                           {Math.min(currenPageSize * getPageSize, rowData.length)}{" "}
//                           of {rowData.length}
//                           <ChevronDown className="ml-50" size={15} />
//                         </DropdownToggle>
//                         <DropdownMenu right>
//                           {[20, 50, 100, 134].map((size) => (
//                             <DropdownItem
//                               key={size}
//                               tag="div"
//                               onClick={() => filterSize(size)}
//                             >
//                               {size}
//                             </DropdownItem>
//                           ))}
//                         </DropdownMenu>
//                       </UncontrolledDropdown>
//                     </div>
//                     <div className="d-flex flex-wrap justify-content-between mb-1">
//                       <div className="table-input mr-1">
//                         <Input
//                           placeholder="search..."
//                           onChange={(e) => updateSearchQuery(e.target.value)}
//                         />
//                       </div>
//                       <div className="export-btn">
//                         <Button.Ripple
//                           color="primary"
//                           onClick={() => gridApiRef.current.exportDataAsCsv()}
//                         >
//                           Export as CSV
//                         </Button.Ripple>
//                       </div>
//                     </div>
//                   </div>
//                   <ContextLayout.Consumer>
//                     {(context) => (
//                       <AgGridReact
//                         gridOptions={{}}
//                         rowSelection="multiple"
//                         defaultColDef={defaultColDef}
//                         columnDefs={columnDefs}
//                         rowData={rowData}
//                         onGridReady={onGridReady}
//                         colResizeDefault={"shift"}
//                         animateRows={true}
//                         floatingFilter={false}
//                         pagination={true}
//                         paginationPageSize={paginationPageSize}
//                         pivotPanelShow="always"
//                         enableRtl={context.state.direction === "rtl"}
//                       />
//                     )}
//                   </ContextLayout.Consumer>
//                 </div>
//               )}
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default UserList;
import React, { useState, useEffect, useRef } from "react";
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
  Spinner
} from "reactstrap";
import { baseURLImage } from "../../../constant"; // Importing from your constants
import axiosConfig from "../../../axiosConfig";
import { ContextLayout } from "../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Trash2, ChevronDown } from "react-feather";
import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../assets/scss/pages/users.scss";
import { useHistory } from "react-router-dom";
import swal from "sweetalert";
import Switch from "react-switch";

const UserList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const [loading, setLoading] = useState(false);
  const gridApiRef = useRef(null);
  const history = useHistory();

  const defaultColDef = {
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  };

  // 1. Fetch Patients API
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const response = await axiosConfig.get(`/admin/patient-list`);
      console.log("FULL API RESPONSE:", response.data);
      const data = response.data?.Patient || [];
      setRowData(data);
    } catch (error) {
      console.error("Error fetching patient data:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Status Change API
  const handleStatusChange = async (data) => {
    const newStatus = data.status === "active" || data.status === "Active" ? "deactive" : "active";
    try {
      await axiosConfig.put(`/admin/patient-update-status/${data._id}`, {
        status: newStatus,
      });
      swal("Success", "Status Updated Successfully", "success");
      fetchPatients();
    } catch (error) {
      console.error(error);
      swal("Error", "Failed to update status", "error");
    }
  };

  // 3. Delete Patient API
  const runthisfunction = async (id) => {
    swal({
      title: "Sure You Want To Delete It?",
      text: "Once deleted, you will not be able to recover this data!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axiosConfig
          .delete(`/admin/patient-delete/${id}`)
          .then(() => {
            swal("Deleted!", "Patient has been deleted.", "success");
            fetchPatients();
          })
          .catch((error) => console.error("Error deleting patient:", error));
      }
    });
  };

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      width: 100,
      filter: true,
    },
    {
      headerName: "Image",
      field: "image",
      filter: false,
      width: 150,
      cellRendererFramework: (params) => {
        const imgName = params.data?.image;
        // baseURLImage variable ends with / (from your constant.js)
        const finalImgPath = imgName ? `${baseURLImage}Images/${imgName}` : null;

        return (
          <div className="d-flex align-items-center justify-content-center h-100">
            {imgName ? (
              <img
                width={80}
                height={45}
                style={{ objectFit: "cover", borderRadius: "4px", border: "1px solid #ddd" }}
                src={finalImgPath}
                alt="Patient"
                onError={(e) => {
                  console.log("IMAGE 404 ERROR AT:", finalImgPath);
                  e.target.onerror = null; 
                  e.target.src = "https://placehold.co/100x50?text=No+Image";
                }}
              />
            ) : (
              <span className="text-muted">No Image</span>
            )}
          </div>
        );
      },
    },
    {
      headerName: "Full Name",
      field: "fullname",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.fullname}</span>,
    },
    {
      headerName: "Email ID",
      field: "email",
      filter: true,
      width: 250,
      cellRendererFramework: (params) => <span>{params.data.email}</span>,
    },
    {
      headerName: "Phone Number",
      field: "mobileNumber",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => <span>{params.data.mobileNumber}</span>,
    },
    {
      headerName: "Date",
      field: "createdAt",
      filter: true,
      width: 130,
      cellRendererFramework: (params) => {
        if (params?.data?.createdAt) {
          const dateParts = params.data.createdAt.split("T")[0].split("-");
          return <span>{`${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`}</span>;
        }
        return <span>Invalid Date</span>;
      },
    },
    {
      headerName: "Status",
      field: "status",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => (
        <div className="d-flex align-items-center">
          <Switch
            onChange={() => handleStatusChange(params.data)}
            checked={params.data.status === "active" || params.data.status === "Active" || params.data.status === true}
            offColor="#ea5455"
            onColor="#28c76f"
            height={20}
            width={40}
            uncheckedIcon={false}
            checkedIcon={false}
          />
        </div>
      ),
    },
    {
      headerName: "Actions",
      field: "sortorder",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() =>
              history.push(`/app/user/ViewPatient/${params.data._id}`)
            }
          />
          <Trash2
            className="mr-50"
            size="25px"
            color="red"
            onClick={() => runthisfunction(params.data._id)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    fetchPatients();
  }, []);

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrenPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApiRef.current.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApiRef.current) {
      gridApiRef.current.paginationSetPageSize(Number(val));
      setPaginationPageSize(val);
      setGetPageSize(val);
    }
  };

  return (
    <div>
      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Patients List</h1>
              </Col>
            </Row>
            <CardBody>
              {loading ? (
                <div className="text-center p-5">
                  <Spinner color="primary" />
                  <p className="mt-1">Loading Data...</p>
                </div>
              ) : (
                rowData.length > 0 && (
                  <div className="ag-theme-material w-100 my-2 ag-grid-table">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                      <div className="mb-1">
                        <UncontrolledDropdown className="p-1 ag-dropdown">
                          <DropdownToggle tag="div">
                            {currenPageSize * getPageSize - (getPageSize - 1)} -{" "}
                            {Math.min(currenPageSize * getPageSize, rowData.length)} of {rowData.length}
                            <ChevronDown className="ml-50" size={15} />
                          </DropdownToggle>
                          <DropdownMenu right>
                            {[20, 50, 100].map((size) => (
                              <DropdownItem key={size} tag="div" onClick={() => filterSize(size)}>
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
                          />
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
                          pagination={true}
                          paginationPageSize={paginationPageSize}
                          enableRtl={context.state.direction === "rtl"}
                        />
                      )}
                    </ContextLayout.Consumer>
                  </div>
                )
              )}
              {!loading && rowData.length === 0 && (
                <div className="text-center p-5 text-muted">No Data Found</div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserList;