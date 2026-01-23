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
//   Badge,
// } from "reactstrap";
// import axiosConfig from "../../../axiosConfig";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import { baseURLImage } from "../../../constant";
// import swal from "sweetalert";

// class DoctorList extends React.Component {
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
//         width: 100,
//         filter: true,
//         // checkboxSelection: true,
//         // headerCheckboxSelectionFilteredOnly: true,
//         // headerCheckboxSelection: true,
//       },

//       {
//         headerName: "Image",
//         field: "image",
//         filter: false,
//         width: 150,
//         setColumnVisible: false,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <img
//                 src={`${baseURLImage}/${params.data.image}`}
//                 alt=""
//                 width="40"
//                 height="40"
//               />
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Full Name",
//         field: "fullname",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params?.data?.fullname}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Email ID",
//         field: "email	",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params?.data?.email}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Phone Number",
//         field: "mobileNumber",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params?.data?.mobileNumber}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Schedule",
//         field: "doctorAvailableTime",
//         filter: true,
//         width: 300,
//         cellRendererFramework: (params) => {
//           const scheduleData = params?.data?.doctorAvailableTime;
//           console.log("first0", scheduleData)

//           if (!scheduleData || scheduleData.length === 0) {
//             return <span>No Schedule Available</span>;
//           }

//           return (
//             <div>
//               {scheduleData.map((dayObject, index) => {
//                 const [day, details] = Object.entries(dayObject)[1]; // Correctly access the first key-value pair
//                 console.log("Day:", day); // Debugging log
//                 console.log("Details:", details); // Debugging log
//                 if (Array.isArray(details?.slots[0]) && details.slots[0].length > 0) {
//                   // Slots are an array
//                   return (
//                     <div key={index}>
//                       <strong>{day}:</strong>
//                       <ul>
//                         {details.slots.map((slot, slotIndex) =>{
//                         return (
//                           <li key={slotIndex}>{slot}</li>
//                         )})}
//                       </ul>
//                     </div>
//                   );
//                 } else {
//                   // Slots are not an array or empty
//                   return (
//                     <div key={index}>
//                       <strong>{day}:</strong> <span>{details.slots || "No Slots Available"}</span>
//                     </div>
//                   );
//                 }
//               })
//               }
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Consulting",
//         field: "consulting",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params?.data?.consulting}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Physical Visit Fees",
//         field: "personalVisitFee",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params?.data?.personalVisitFee}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Date",
//         field: "date",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params?.data?.date}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Status",
//         field: "status",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <Badge style={{ color: "Black", backgroundColor: "yellow" }}>
//                 <span>{params?.data?.status}</span>
//               </Badge>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Actions",
//         field: "sortorder",
//         width: 150,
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
//                       history.push(`/userList/viewdoctor/${params.data._id}`)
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
//                       history.push(`/userList/EditDoctor/${params.data._id}`)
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

//   async componentDidMount() {
//     await axiosConfig.get(`/doctorPanel/viewAll`).then((response) => {
//       let rowData = response.data.data;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   async runthisfunction(id) {
//     swal(
//       `Sure You Want To Delete It`,
//       "Delete Or Cancel",

//       {
//         buttons: {
//           cancel: "Cancel",
//           catch: { text: "Delete ", value: "delete" },
//         },
//       }
//     ).then((value) => {
//       switch (value) {
//         case "delete":
//           axiosConfig.delete(`/doctorPanel/deleteDoctor/${id}`).then(
//             (response) => {
//               this.componentDidMount();
//               console.log(response);
//             },
//             (error) => {
//               console.log(error);
//             }
//           );
//           break;
//         default:
//           break;
//       }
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
//             breadCrumbTitle="User List"
//             breadCrumbParent="Doctor"
//             // breadCrumbActive=" Users List"
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                       Doctor's List
//                     </h1>
//                   </Col>
//                   {/* <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           onClick={() => history.push("/app/user/addUser")}
//                         >
//                           Add User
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
//                                 (this.state.getPageSize - 1)}{" "}
//                               -{" "}
//                               {this.state.rowData.length -
//                                 this.state.currenPageSize *
//                                 this.state.getPageSize >
//                                 0
//                                 ? this.state.currenPageSize *
//                                 this.state.getPageSize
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
// export default DoctorList;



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
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Dropdown,
// } from "reactstrap";
// import axiosConfig from "../../../axiosConfig";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Trash2, ChevronDown } from "react-feather";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import { baseURLImage } from "../../../constant";
// import swal from "sweetalert";

// const DoctorList = () => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize, setPaginationPageSize] = useState(20);
//   const [currenPageSize, setCurrenPageSize] = useState("");
//   const [getPageSize, setGetPageSize] = useState("");
//   const [defaultColDef] = useState({
//     sortable: true,
//     editable: true,
//     resizable: true,
//     suppressMenu: true,
//   });
//   const [modal, setModal] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [scheduleData, setScheduleData] = useState([]);

//   const [selectedDaySlots, setSelectedDaySlots] = useState([]);
//   const [selectedDay, setSelectedDay] = useState("");

//   const gridApi = useRef(null);
//   const gridColumnApi = useRef(null);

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
//       setColumnVisible: false,
//       cellRendererFramework: (params) => (
//         <div>
//           <img
//             src={`${baseURLImage}/${params.data.image}`}
//             alt=""
//             width="40"
//             height="40"
//           />
//         </div>
//       ),
//     },
//     {
//       headerName: "Full Name",
//       field: "fullname",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => <span>{params?.data?.fullname}</span>,
//     },
//     {
//       headerName: "Email ID",
//       field: "email",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => <span>{params?.data?.email}</span>,
//     },
//     {
//       headerName: "Phone Number",
//       field: "mobileNumber",
//       filter: true,
//       width: 180,
//       cellRendererFramework: (params) => <span>{params?.data?.mobileNumber}</span>,
//     },
//     // {
//     //   headerName: "Schedule",
//     //   field: "doctorAvailableTime",
//     //   filter: true,
//     //   width: 300,
//     //   cellRendererFramework: (params) => {
//     //     const scheduleData = params?.data?.doctorAvailableTime;
//     //     if (!scheduleData || scheduleData.length === 0) {
//     //       return <span>No Schedule Available</span>;
//     //     }

//     //     return (
//     //       <div>
//     //         {scheduleData.map((dayObject, index) => {
//     //           const [day, details] = Object.entries(dayObject)[1];
//     //           if (Array.isArray(details?.slots[0]) && details.slots[0].length > 0) {
//     //             return (
//     //               <div key={index}>
//     //                 <strong>{day}:</strong>
//     //                 <ul>
//     //                   {details.slots.map((slot, slotIndex) => (
//     //                     <li key={slotIndex}>{slot}</li>
//     //                   ))}
//     //                 </ul>
//     //               </div>
//     //             );
//     //           } else {
//     //             return (
//     //               <div key={index}>
//     //                 <strong>{day}:</strong> <span>{details.slots || "No Slots Available"}</span>
//     //               </div>
//     //             );
//     //           }
//     //         })}
//     //       </div>
//     //     );
//     //   },
//     // },
//     // {
//     //   headerName: "Schedule",
//     //   field: "doctorAvailableTime",
//     //   filter: true,
//     //   width: 200,
//     //   cellRendererFramework: (params) => {
//     //     const scheduleData = params?.data?.doctorAvailableTime;
//     //     if (!scheduleData || scheduleData.length === 0) {
//     //       return <span>No Schedule Available</span>;
//     //     }

//     //     return (
//     //       <div>
//     //         {scheduleData.map((dayObject, index) => {
//     //           // Each dayObject contains a single day and its available slots
//     //           const [day, details] = Object.entries(dayObject)[0];  // Get the day and details
//     //           console.log("firstday",day)
//     //           return (
//     //             <div key={index} style={{ cursor: "pointer" }} onClick={() => handleDayClick(day, details.slots)}>
//     //               <strong>{day}</strong>
//     //               <ul>
//     //                 {Array.isArray(details?.slots) && details.slots.length > 0 ? (
//     //                   details.slots.map((slot, slotIndex) => (
//     //                     <li key={slotIndex}>{slot}</li>
//     //                   ))
//     //                 ) : (
//     //                   <li>No Slots Available</li>
//     //                 )}
//     //               </ul>
//     //             </div>
//     //           );
//     //         })}
//     //       </div>
//     //     );
//     //   },
//     // },

//     {
//       headerName: "Schedule",
//       field: "doctorAvailableTime",
//       filter: true,
//       width: 200,
//       cellRendererFramework: (params) => {
//         const scheduleData = params?.data?.doctorAvailableTime;

//         if (!scheduleData || scheduleData.length === 0) {
//           return <span>No Schedule Available</span>;
//         }

//         return (
//           <div
//             style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
//             onClick={() => handleDayClick(scheduleData)}
//           >
//             View Schedule
//           </div>
//         );
//       },
//     },

//     // {
//     //   headerName: "Consulting",
//     //   field: "consulting",
//     //   filter: true,
//     //   width: 150,
//     //   cellRendererFramework: (params) => <span>{params?.data?.consulting}</span>,
//     // },
//     // {
//     //   headerName: "Physical Visit Fees",
//     //   field: "personalVisitFee",
//     //   filter: true,
//     //   width: 150,
//     //   cellRendererFramework: (params) => <span>{params?.data?.personalVisitFee}</span>,
//     // },
//     // {
//     //   headerName: "Date",
//     //   field: "date",
//     //   filter: true,
//     //   width: 150,
//     //   cellRendererFramework: (params) => <span>{params?.data?.date}</span>,
//     // },
//     {
//       headerName: "Status",
//       field: "status",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => (
//         <Badge style={{ color: "Black", backgroundColor: "yellow" }}>
//           <span>{params?.data?.status}</span>
//         </Badge>
//       ),
//     },
//     {
//       headerName: "Actions",
//       field: "sortorder",
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Route
//             render={({ history }) => (
//               <Eye
//                 className="mr-50"
//                 size="25px"
//                 color="green"
//                 onClick={() =>
//                   history.push(`/userList/viewdoctor/${params.data._id}`)
//                 }
//               />
//             )}
//           />
//           <Trash2
//             className="mr-50"
//             size="25px"
//             color="red"
//             onClick={() => {
//               let selectedData = gridApi.current.getSelectedRows();
//               runthisfunction(params.data._id);
//               gridApi.current.updateRowData({ remove: selectedData });
//             }}
//           />
//         </div>
//       ),
//     },
//   ];
//   const handleDayClick = (day, slots,schedule) => {
//     setSelectedDay(day);
//     setSelectedDaySlots(slots || []);
//     setModal(true); // Open the modal
//     setScheduleData(schedule);
//     setDropdownOpen(true)
//   };
//   const handleDropdownSelect = (day) => {
//     const selectedDayData = scheduleData.find((dayObject) =>
//       Object.keys(dayObject).includes(day)
//     );

//     if (selectedDayData) {
//       setSelectedDay(day);
//       setSelectedDaySlots(selectedDayData[day]?.slots || []);
//     } else {
//       setSelectedDay(day);
//       setSelectedDaySlots([]); // No slots for this day
//     }

//     setDropdownOpen(false); // Close the dropdown
//     setModal(true); // Open the modal
//   };
//   const toggleModal = () => setModal(!modal);
//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
//   const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//   const runthisfunction = (id) => {
//     swal(
//       `Sure You Want To Delete It`,
//       "Delete Or Cancel",
//       {
//         buttons: {
//           cancel: "Cancel",
//           catch: { text: "Delete ", value: "delete" },
//         },
//       }
//     ).then((value) => {
//       switch (value) {
//         case "delete":
//           axiosConfig.delete(`/doctorPanel/deleteDoctor/${id}`).then(
//             (response) => {
//               fetchDoctorData();
//               console.log(response);
//             },
//             (error) => {
//               console.log(error);
//             }
//           );
//           break;
//         default:
//           break;
//       }
//     });
//   };

//   const fetchDoctorData = async () => {
//     try {
//       const response = await axiosConfig.get(`/doctorPanel/viewAll`);
//       setRowData(response.data.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     fetchDoctorData();
//   }, []);

//   const onGridReady = (params) => {
//     gridApi.current = params.api;
//     gridColumnApi.current = params.columnApi;
//     setCurrenPageSize(gridApi.current.paginationGetCurrentPage() + 1);
//     setGetPageSize(gridApi.current.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     gridApi.current.setQuickFilter(val);
//   };

//   const filterSize = (val) => {
//     if (gridApi.current) {
//       gridApi.current.paginationSetPageSize(Number(val));
//       setCurrenPageSize(val);
//       setGetPageSize(val);
//     }
//   };

//   return (
//     <div>
//       <Row className="app-user-list">
//         <Col sm="12"></Col>
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1 sm="6" className="float-left">
//                   Doctor's List
//                 </h1>
//               </Col>
//             </Row>
//             <CardBody>
//               {rowData && rowData.length > 0 && (
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <div className="d-flex flex-wrap justify-content-between align-items-center">
//                     <div className="mb-1">
//                       <UncontrolledDropdown className="p-1 ag-dropdown">
//                         <DropdownToggle tag="div">
//                           {currenPageSize
//                             ? currenPageSize * getPageSize -
//                             (getPageSize - 1)
//                             : ""}{" "}
//                           -{" "}
//                           {rowData.length - currenPageSize * getPageSize > 0
//                             ? currenPageSize * getPageSize
//                             : rowData.length}{" "}
//                           of {rowData.length}
//                           <ChevronDown className="ml-50" size={15} />
//                         </DropdownToggle>
//                         <DropdownMenu right>
//                           <DropdownItem tag="div" onClick={() => filterSize(20)}>
//                             20
//                           </DropdownItem>
//                           <DropdownItem tag="div" onClick={() => filterSize(50)}>
//                             50
//                           </DropdownItem>
//                           <DropdownItem tag="div" onClick={() => filterSize(100)}>
//                             100
//                           </DropdownItem>
//                           <DropdownItem tag="div" onClick={() => filterSize(134)}>
//                             134
//                           </DropdownItem>
//                         </DropdownMenu>
//                       </UncontrolledDropdown>
//                     </div>
//                     <div className="d-flex flex-wrap justify-content-between mb-1">
//                       <div className="table-input mr-1">
//                         <Input
//                           placeholder="search..."
//                           onChange={(e) => updateSearchQuery(e.target.value)}
//                           value={""}
//                         />
//                       </div>
//                       <div className="export-btn">
//                         <Button.Ripple
//                           color="primary"
//                           onClick={() => gridApi.current.exportDataAsCsv()}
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

//       <Modal isOpen={modal} toggle={toggleModal}>
//         <ModalHeader toggle={toggleModal}>{selectedDay} Slots</ModalHeader>
//         <ModalBody>
//           {selectedDaySlots.length > 0 ? (
//             <ul>
//               {selectedDaySlots.map((slot, index) => (
//                 <li key={index}>{slot}</li>
//               ))}
//             </ul>
//           ) : (
//             <span>No Slots Available</span>
//           )}
//         </ModalBody>
//       </Modal>
//       <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
//         <DropdownToggle caret>Select Day</DropdownToggle>
//         <DropdownMenu>
//           {allDays.map((day) => (
//             <DropdownItem
//               key={day}
//               onClick={() => handleDropdownSelect(day)}
//             >
//               {day}
//             </DropdownItem>
//           ))}
//         </DropdownMenu>
//       </Dropdown>
//     </div>
//   );
// };

// export default DoctorList;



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
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Dropdown,
// } from "reactstrap";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Trash2, ChevronDown } from "react-feather";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import swal from "sweetalert";
// import axiosConfig from "../../../axiosConfig";
// import { baseURLImage } from "../../../constant";

// const DoctorList = () => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize, setPaginationPageSize] = useState(20);
//   const [currenPageSize, setCurrenPageSize] = useState("");
//   const [getPageSize, setGetPageSize] = useState("");
//   const [modal, setModal] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [scheduleData, setScheduleData] = useState([]);
//   const [selectedDaySlots, setSelectedDaySlots] = useState([]);
//   const [selectedDay, setSelectedDay] = useState("");

//   const gridApi = useRef(null);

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
//     },
//     {
//       headerName: "Image",
//       field: "image",
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div>
//           <img
//             src={`${baseURLImage}/${params.data.image}`}
//             alt=""
//             width="40"
//             height="40"
//           />
//         </div>
//       ),
//     },
//     {
//       headerName: "Full Name",
//       field: "fullname",
//       width: 150,
//       cellRendererFramework: (params) => <span>{params?.data?.fullname}</span>,
//     },
//     {
//       headerName: "Email ID",
//       field: "email",
//       width: 150,
//       cellRendererFramework: (params) => <span>{params?.data?.email}</span>,
//     },
//     {
//       headerName: "Phone Number",
//       field: "mobileNumber",
//       width: 180,
//       cellRendererFramework: (params) => <span>{params?.data?.mobileNumber}</span>,
//     },
//     {
//       headerName: "Schedule",
//       field: "doctorAvailableTime",
//       width: 200,
//       cellRendererFramework: (params) => {
//         const scheduleData = params?.data?.doctorAvailableTime;

//         if (!scheduleData || scheduleData.length === 0) {
//           return <span>No Schedule Available</span>;
//         }

//         return (
//           <div
//             style={{ cursor: "pointer", color: "blue" }}
//             onClick={() => handleDayClick(scheduleData)}
//           >
//             View Schedule
//           </div>
//         );
//       },
//     },
//     {
//       headerName: "Status",
//       field: "status",
//       width: 150,
//       cellRendererFramework: (params) => (
//         <Badge style={{ color: "Black", backgroundColor: "yellow" }}>
//           <span>{params?.data?.status}</span>
//         </Badge>
//       ),
//     },
//     {
//       headerName: "Actions",
//       field: "sortorder",
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Route
//             render={({ history }) => (
//               <Eye
//                 className="mr-50"
//                 size="25px"
//                 color="green"
//                 onClick={() =>
//                   history.push(`/userList/viewdoctor/${params.data._id}`)
//                 }
//               />
//             )}
//           />
//           <Trash2
//             className="mr-50"
//             size="25px"
//             color="red"
//             onClick={() => handleDelete(params.data._id)}
//           />
//         </div>
//       ),
//     },
//   ];

//   const handleDayClick = (schedule) => {
//     setScheduleData(schedule);
//     setModal(true);
//     setDropdownOpen(true);
//   };
//   const toggleModal = () => {
//     setModal(!modal); // Toggles the modal state
//   };
//   const handleDropdownSelect = (day) => {
//     const selectedDayData = scheduleData.find((dayObject) =>
//       Object.keys(dayObject).includes(day)
//     );

//     if (selectedDayData) {
//       setSelectedDay(day);
//       setSelectedDaySlots(selectedDayData[day]?.slots || []);
//     } else {
//       setSelectedDay(day);
//       setSelectedDaySlots([]);
//     }

//     setDropdownOpen(false);
//     setModal(true);
//   };

//   const handleDelete = (id) => {
//     swal(
//       `Are you sure you want to delete this?`,
//       {
//         buttons: {
//           cancel: "Cancel",
//           confirm: "Delete",
//         },
//       }
//     ).then((value) => {
//       if (value) {
//         axiosConfig.delete(`/doctorPanel/deleteDoctor/${id}`).then(() => {
//           fetchDoctorData();
//         });
//       }
//     });
//   };

//   const fetchDoctorData = async () => {
//     try {
//       const response = await axiosConfig.get(`/doctorPanel/viewAll`);
//       setRowData(response.data.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     fetchDoctorData();
//   }, []);

//   const onGridReady = (params) => {
//     gridApi.current = params.api;
//     setCurrenPageSize(gridApi.current.paginationGetCurrentPage() + 1);
//     setGetPageSize(gridApi.current.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     gridApi.current.setQuickFilter(val);
//   };

//   const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//   return (
//     <div>
//       <Row className="app-user-list">
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1>Doctor's List</h1>
//               </Col>
//             </Row>
//             <CardBody>
//               {rowData && rowData.length > 0 && (
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <ContextLayout.Consumer>
//                     {(context) => (
//                       <AgGridReact
//                         defaultColDef={defaultColDef}
//                         columnDefs={columnDefs}
//                         rowData={rowData}
//                         onGridReady={onGridReady}
//                         pagination={true}
//                         paginationPageSize={paginationPageSize}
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
//       <Modal isOpen={modal} toggle={toggleModal}>
//         <ModalHeader toggle={toggleModal}>Doctor's Schedule</ModalHeader>
//         <ModalBody>
//           {allDays.map((day, index) => {
//             const dayData = scheduleData.find((dayObject) =>
//               Object.keys(dayObject).includes(day)
//             );

//             return (
//               <div key={index}>
//                 <strong>{day}:</strong>
//                 <ul>
//                   {dayData && Array.isArray(dayData[day]?.slots) && dayData[day].slots.length > 0 ? (
//                     dayData[day].slots.map((slot, slotIndex) => (
//                       <li key={slotIndex}>{slot}</li>
//                     ))
//                   ) : (
//                     <li>No Slots Available</li>
//                   )}
//                 </ul>
//               </div>
//             );
//           })}
//         </ModalBody>
//       </Modal>
//       <Dropdown isOpen={dropdownOpen} toggle={() => setDropdownOpen(!dropdownOpen)}>
//         <DropdownMenu>
//           {allDays.map((day) => (
//             <DropdownItem key={day} onClick={() => handleDropdownSelect(day)}>
//               {day}
//             </DropdownItem>
//           ))}
//         </DropdownMenu>
//       </Dropdown>
//     </div>
//   );
// };

// export default DoctorList;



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
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
  Dropdown,
} from "reactstrap";
import { ContextLayout } from "../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Trash2, ChevronDown } from "react-feather";
import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../assets/scss/pages/users.scss";
import { Route } from "react-router-dom";
import swal from "sweetalert";
import axiosConfig from "../../../axiosConfig";
import { baseURLImage } from "../../../constant";

const DoctorList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const [modal, setModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scheduleData, setScheduleData] = useState([]);
  const [selectedDaySlots, setSelectedDaySlots] = useState([]);
  const [selectedDay, setSelectedDay] = useState("");

  const gridApi = useRef(null);

  const defaultColDef = {
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  };

  // --- Nayi Status Update API ---
  const handleStatusUpdate = (id) => {
    axiosConfig
      .get(`/admin/doctor-update-status/${id}`)
      .then((response) => {
        fetchDoctorData(); // Update ke baad list refresh
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      field: "node.rowIndex + 1",
      width: 100,
    },
    {
      headerName: "Image",
      field: "image",
      width: 150,
      cellRendererFramework: (params) => (
        <div>
          <img
            src={`${baseURLImage}/${params.data.image}`}
            alt=""
            width="40"
            height="40"
          />
        </div>
      ),
    },
    {
      headerName: "Full Name",
      field: "fullname",
      width: 150,
      cellRendererFramework: (params) => <span>{params?.data?.fullname}</span>,
    },
    {
      headerName: "Email ID",
      field: "email",
      width: 150,
      cellRendererFramework: (params) => <span>{params?.data?.email}</span>,
    },
    {
      headerName: "Phone Number",
      field: "mobileNumber",
      width: 180,
      cellRendererFramework: (params) => <span>{params?.data?.mobileNumber}</span>,
    },
    {
      headerName: "Schedule",
      field: "doctorAvailableTime",
      width: 200,
      cellRendererFramework: (params) => {
        const scheduleData = params?.data?.doctorAvailableTime;

        if (!scheduleData || scheduleData.length === 0) {
          return <span>No Schedule Available</span>;
        }

        return (
          <div
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => handleDayClick(scheduleData)}
          >
            View Schedule
          </div>
        );
      },
    },
    {
      headerName: "Status",
      field: "status",
      width: 150,
      cellRendererFramework: (params) => (
        <Badge 
          style={{ color: "Black", backgroundColor: "yellow", cursor: "pointer" }}
          onClick={() => handleStatusUpdate(params.data._id)} // Click to Toggle Active/Deactive
        >
          <span>{params?.data?.status || "Active"}</span>
        </Badge>
      ),
    },
    {
      headerName: "Actions",
      field: "sortorder",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Route
            render={({ history }) => (
              <Eye
                className="mr-50"
                size="25px"
                color="green"
                onClick={() =>
                  history.push(`/userList/viewdoctor/${params.data._id}`)
                }
              />
            )}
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

  const handleDayClick = (schedule) => {
    setScheduleData(schedule);
    setModal(true);
    setDropdownOpen(true);
  };
  const toggleModal = () => {
    setModal(!modal); 
  };
  const handleDropdownSelect = (day) => {
    const selectedDayData = scheduleData.find((dayObject) =>
      Object.keys(dayObject).includes(day)
    );

    if (selectedDayData) {
      setSelectedDay(day);
      setSelectedDaySlots(selectedDayData[day]?.slots || []);
    } else {
      setSelectedDay(day);
      setSelectedDaySlots([]);
    }

    setDropdownOpen(false);
    setModal(true);
  };

  const handleDelete = (id) => {
    swal(
      `Are you sure you want to delete this?`,
      {
        buttons: {
          cancel: "Cancel",
          confirm: "Delete",
        },
      }
    ).then((value) => {
      if (value) {
        axiosConfig.delete(`/doctorPanel/deleteDoctor/${id}`).then(() => {
          fetchDoctorData();
        });
      }
    });
  };

  // --- Fetch API wapas wahi rakhi hai ---
  const fetchDoctorData = async () => {
    try {
      const response = await axiosConfig.get(`/doctorPanel/viewAll`);
      setRowData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const onGridReady = (params) => {
    gridApi.current = params.api;
    setCurrenPageSize(gridApi.current.paginationGetCurrentPage() + 1);
    setGetPageSize(gridApi.current.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApi.current.setQuickFilter(val);
  };

  const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div>
      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1>Doctor's List</h1>
              </Col>
            </Row>
            <CardBody>
              {rowData && rowData.length > 0 && (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <ContextLayout.Consumer>
                    {(context) => (
                      <AgGridReact
                        defaultColDef={defaultColDef}
                        columnDefs={columnDefs}
                        rowData={rowData}
                        onGridReady={onGridReady}
                        pagination={true}
                        paginationPageSize={paginationPageSize}
                        enableRtl={context.state.direction === "rtl"}
                      />
                    )}
                  </ContextLayout.Consumer>
                </div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Doctor's Schedule</ModalHeader>
        <ModalBody>
          {allDays.map((day, index) => {
            const dayData = scheduleData.find((dayObject) =>
              Object.keys(dayObject).includes(day)
            );

            return (
              <div key={index}>
                <strong>{day}:</strong>
                <ul>
                  {dayData && Array.isArray(dayData[day]?.slots) && dayData[day].slots.length > 0 ? (
                    dayData[day].slots.map((slot, slotIndex) => (
                      <li key={slotIndex}>{slot}</li>
                    ))
                  ) : (
                    <li>No Slots Available</li>
                  )}
                </ul>
              </div>
            );
          })}
        </ModalBody>
      </Modal>
      <Dropdown isOpen={dropdownOpen} toggle={() => setDropdownOpen(!dropdownOpen)}>
        <DropdownMenu>
          {allDays.map((day) => (
            <DropdownItem key={day} onClick={() => handleDropdownSelect(day)}>
              {day}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Dropdown>
    </div>
  );
};

export default DoctorList;