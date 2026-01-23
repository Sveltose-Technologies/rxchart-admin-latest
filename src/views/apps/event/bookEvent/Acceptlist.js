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
// // import ReactHtmlParser from "react-html-parser";

// import axiosConfig from "../../../../axiosConfig";
// // import axios from "axios";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// // import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// class Acceptlist extends React.Component {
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
//       // {
//       //   headerName: "S.No",
//       //   valueGetter: "node.rowIndex + 1",
//       //   field: "node.rowIndex + 1",
//       //   width: 100,
//       //   filter: true,
//       // },

//       {
//         headerName: "S.No",
//         valueGetter: "node.rowIndex + 1",
//         field: "node.rowIndex + 1",
//         width: 100,
//         filter: true,
//       },

//       // {
//       //   headerName: "Image",
//       //   field: "poojaimg",
//       //   filter: false,
//       //   width: 120,
//       //   setColumnVisible: false,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="d-flex align-items-center cursor-pointer">
//       //         {params.data.poojaimg.map((i) => (
//       //           <img
//       //             className=" rounded-circle  mr-3"
//       //             src={i}
//       //             alt="user avatar"
//       //             height="40"
//       //             width="40"
//       //           />
//       //         ))}
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Appointments Type",
//         field: "customername",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//           <span>{params.data?.appointmentType}</span>
//           </div>
//           );
//         },
//       },
//       {
//         headerName: "Doctor Name",
//         field: "customername",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.doctorName}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Patient Name",
//         field: "customername",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//                 <span>{params.data?.patientName}</span>
//             </div>
//           );
//         },
//       },


//       {
//         headerName: "Phone No.",
//         field: "customername",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Date & Time",
//         field: "pooja_price",
//         filter: true,
//         width: 120,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Amount",
//         field: "desc",
//         filter: true,
//         width: 120,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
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
//             <div className="d-flex align-items-center cursor-pointer">
//             </div>
//           );
//         },
//       },


//       // {
//       //   headerName: "Status",
//       //   field: "city",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.city}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Location  ",
//       //   field: "location",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.location}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Current Location  ",
//       //   field: "fullfill_location",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.fullfill_location}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Benefits  ",
//       //   field: "benefits",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.benefits}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Duration  ",
//       //   field: "duration",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.duration}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Time Slot  ",
//       //   field: "time_slots",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.time_slots}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Live Streaming",
//       //   field: "liveStreaming",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return params.data.liveStreaming === true ? (
//       //       <div className="badge badge-pill badge-success">
//       //         <span>{"Available"}</span>
//       //       </div>
//       //     ) : (
//       //       <div className="badge badge-pill badge-warning">
//       //         <span>{"Unavailable"}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Action",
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
//                       history.push(
//                         `/acceptlist/viewacceptlist/${params.data._id}`
//                       )
//                     }
//                   />
//                 )}
//               />
//               <Route
//                 render={({ history }) => (
//                   <Edit
//                     className="mr-50"
//                     size="25px"
//                     color="blue"
//                     onClick={() =>
//                       history.push(
//                         `/acceptlist/editacceptlist/${params.data._id}`
//                       )
//                     }
//                   />
//                 )}
//               />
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
//     // let { id } = this.props.match.params;

//     await axiosConfig.get(`/patientPanel-appointment/view`).then((response) => {
//       let rowData = response.data.data;
//       const appointment = rowData.filter((item)=>
//         item.status === "Accept"
//     )
//     console.log(appointment);
//       console.log(rowData);
//       this.setState({ appointment });
//     });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axiosConfig.get(`/admin/admin_dlt_event/${id}`).then(
//       (response) => {
//         console.log(response);
//       },
//       (error) => {
//         console.log(error);
//       }
//     );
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
//             breadCrumbTitle="Appointments"
//             breadCrumbParent="Home"
//             breadCrumbActive="Accepted List"
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                     Accepted List
//                     </h1>
//                   </Col>
//                   <Col>
//                     {/* <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                         //   onClick={() =>
//                         //     history.push("/app/event/bookEvent/addBookEvent")
//                         //   }
//                         >
//                           Add
//                         </Button>
//                       )}
//                     /> */}
//                   </Col>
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
// export default Acceptlist;


import React, { useState, useEffect, useCallback } from "react";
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
} from "reactstrap";
import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import { useHistory } from "react-router-dom";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import axiosConfig from "../../../../axiosConfig";

const Acceptlist = () => {
  const [rowData, setRowData] = useState([]);
  const [appointment, setAppointment] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrentPageSize] = useState("");
  const [getPageSize, setPageSize] = useState("");
  const defaultColDef = {
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  };
  const [gridApi, setGridApi] = useState(null);
  const [gridColumnApi, setGridColumnApi] = useState(null);

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      field: "node.rowIndex + 1",
      width: 100,
      filter: true,
    },
    {
      headerName: "Appointments Type",
      field: "appointmentType",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => <span>{params.data?.appointmentType}</span>

    },
    {
      headerName: "Doctor Name",
      field: "doctorName",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => <span>{params.data?.doctorId?.fullname}</span>,
    },
    {
      headerName: "Patient Name",
      field: "patientName",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => <span>{params.data?.patientId?.fullname}</span>,
    },
    {
      headerName: "Phone No.",
      field: "phoneNo",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data?.patientId?.mobileNumber}</span>
    },
    {
      headerName: "Date",
      field: "dateTime",
      filter: true,
      width: 120,
      cellRendererFramework: (params) => {
        return (
          <div>
            <span>{params.data?.date}</span>
          </div>
        );
      }
    },
    // {
    //   headerName: "Amount",
    //   field: "amount",
    //   filter: true,
    //   width: 120,
    // },
    {
      headerName: "Time",
      field: "status",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => {
        return (
          <div>
            <span>{params.data?.time}</span>
          </div>
        );
      }
    },
    {
      headerName: "Action",
      field: "sortorder",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() => history.push(`/acceptlist/viewacceptlist/${params.data._id}`)}
          />
          {/* <Edit
            className="mr-50"
            size="25px"
            color="blue"
            onClick={() => history.push(`/acceptlist/editacceptlist/${params.data._id}`)}
          /> */}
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

  const history = useHistory();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axiosConfig.get(`/patientPanel-appointment/view`);
        const filteredAppointments = response.data.Appointment.filter(
          (item) => item.status === "Accept"
        );
        setRowData(filteredAppointments);
        setAppointment(filteredAppointments);
      } catch (error) {
        console.error("Error fetching appointments", error);
      }
    };

    fetchAppointments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axiosConfig.delete(`/patientPanel-appointment/remove/${id}`);
      const updatedRowData = rowData.filter((item) => item._id !== id);
      setRowData(updatedRowData);
    } catch (error) {
      console.error("Error deleting appointment", error);
    }
  };

  const onGridReady = (params) => {
    setGridApi(params.api);
    setGridColumnApi(params.columnApi);
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setPageSize(params.api.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApi.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi) {
      gridApi.paginationSetPageSize(Number(val));
      setCurrentPageSize(val);
      setPageSize(val);
    }
  };

  return (
    <div>
      <Row className="app-user-list">
        <Col sm="12"></Col>
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Accepted List</h1>
              </Col>
            </Row>
            <CardBody>
              {rowData.length === 0 ? null : (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {`${currenPageSize} - ${rowData.length - currenPageSize * getPageSize > 0
                              ? currenPageSize * getPageSize
                              : rowData.length
                            } of ${rowData.length}`}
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
                      <div className="table-input mr-1">
                        <Input
                          placeholder="search..."
                          onChange={(e) => updateSearchQuery(e.target.value)}
                        />
                      </div>
                      <div className="export-btn">
                        <Button.Ripple color="primary" onClick={() => gridApi.exportDataAsCsv()}>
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
    </div>
  );
};

export default Acceptlist;
