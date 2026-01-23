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
// import axiosConfig from "../../../axiosConfig";
// import axios from "axios";
// import { ContextLayout } from "../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// // import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";

// class ChatInTakeList extends React.Component {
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
//         headerName: "Name",
//         field: "firstname",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.firstname}</span>
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Email",
//         field: "email	",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data.userid?.email}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Mobile No.",
//         field: "mobile",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.userid?.mobile}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Gender",
//         field: "gender",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.gender}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "DOB",
//         field: "dob",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.dob}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Time",
//         field: "date_of_time",
//         filter: true,
//         width: 120,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.date_of_time}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   headerName: "Birth Place",
//       //   field: "birthPlace",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.birthPlace}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Birth Place",
//       //   field: "birthPlace",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.birthPlace}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Marital Status",
//       //   field: "marital_status",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.marital_status}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Occupation",
//       //   field: "occupation",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.occupation}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Topic Of concern ",
//       //   field: "topic_of_cnsrn",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.topic_of_cnsrn}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Your Topic Of concern ",
//       //   field: "entertopic_of_cnsrn",
//       //   filter: true,
//       //   width: 120,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.entertopic_of_cnsrn}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       //   {
//       //     headerName: "Status",
//       //     field: "approvedstatus",
//       //     filter: true,
//       //     width: 100,
//       //     cellRendererFramework: (params) => {
//       //       return params.value === "true" ? (
//       //         <div className="badge badge-pill badge-success">
//       //           {params.data.approvedstatus}
//       //         </div>
//       //       ) : params.value === "false" ? (
//       //         <div className="badge badge-pill badge-warning">
//       //           {params.data.approvedstatus}
//       //         </div>
//       //       ) : null;
//       //     },
//       //   },

//       //   {
//       //     headerName: "Status",
//       //     field: "status",
//       //     filter: true,
//       //     width: 100,
//       //     cellRendererFramework: (params) => {
//       //       return params.value === "Online" ? (
//       //         <div className="badge badge-pill badge-success">
//       //           {params.data.status}
//       //         </div>
//       //       ) : params.value === "Offline" ? (
//       //         <div className="badge badge-pill badge-warning">
//       //           {params.data.status}
//       //         </div>
//       //       ) : null;
//       //     },
//       //   },
//       {
//         headerName: "Action",
//         field: "sortorder",
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="actions cursor-pointer">
//                <Route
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
//                <Route
//                 render={({ history }) => (
//                   <Edit
//                     className="mr-50"
//                     size="25px"
//                     color="blue"
//                     onClick={() =>
//                       history.push(
//                         `/app/astrology/editAstrologer/${params.data._id}`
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
//     let { id } = this.props.match.params;

//     await axios
//       .get(`http://3.108.185.7:4000/user/view_onecust/${id}`)
//       .then((response) => {
//         let rowData = response.data.data;
//         console.log(rowData);
//         this.setState({ rowData });
//       });

//     await axiosConfig.get("/admin/get_chat_intake").then((response) => {
//       let rowData = response.data.data;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axiosConfig.get(`/admin/dlt_ChatIntek/${id}`).then(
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
//             breadCrumbTitle="Conversion In Take List"
//             breadCrumbParent="Home"
//             breadCrumbActive=" Conversion In Take List "
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                       Conversion in Take List
//                     </h1>
//                   </Col>
//                   {/* <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           onClick={() =>
//                             history.push("/app/astrology/addAstrologer")
//                           }
//                         >
//                           Add Doctor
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
// export default ChatInTakeList;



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
} from "reactstrap";
import axios from "axios";
import axiosConfig from "../../../../src/axiosConfig"
import { ContextLayout } from "../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import { useHistory, useParams } from "react-router-dom";
import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../assets/scss/pages/users.scss";

const ChatInTakeList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currentPageSize, setCurrentPageSize] = useState("");
  const [totalPages, setTotalPages] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const [gridApi, setGridApi] = useState(null);
  const history = useHistory();
  const { id } = useParams();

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
      field: "node.rowIndex + 1",
      width: 100,
      filter: true,
    },
    {
      headerName: "Name",
      field: "firstname",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.name}</span>,
    },
    {
      headerName: "Email",
      field: "email",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.email}</span>,
    },
    {
      headerName: "Mobile No.",
      field: "mobile",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.mobileNumber}</span>,
    },
    {
      headerName: "Gender",
      field: "gender",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.gender}</span>,
    },
    {
      headerName: "DOB",
      field: "dob",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.dob}</span>,
    },
    {
      headerName: "Time",
      field: "date_of_time",
      filter: true,
      width: 120,
      cellRendererFramework: (params) => <span>{params.data.time}</span>,
    },
    {
      headerName: "Action",
      field: "sortorder",
      width: 150,
      cellRendererFramework: (params) => (

        <div className="actions cursor-pointer">
          {/* <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() => history.push(`/appmanagement/Conversion-list/${params.data._id}`)}
          /> */}
          {/* <Edit
            className="mr-50"
            size="25px"
            color="blue"
            onClick={() =>
              history.push(`/app/astrology/editAstrologer/${params.data._id}`)
            }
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosConfig.get(`/conversion-takeList/view`);
        setRowData(response.data?.conversionList || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [id]);

  const handleDelete = async (id) => {
    try {
      await axiosConfig.delete(`/conversion-takeList/remove/${id}`);
      setRowData((prevData) => prevData.filter((item) => item._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const onGridReady = (params) => {
    setGridApi(params.api);
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
    setTotalPages(params.api.paginationGetTotalPages());
  };

  const updateSearchQuery = (val) => {
    gridApi.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi) {
      gridApi.paginationSetPageSize(Number(val));
      setPaginationPageSize(val);
      setCurrentPageSize(val);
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
                <h1 sm="6" className="float-left">
                  Conversion in Take List
                </h1>
              </Col>
            </Row>
            <CardBody>
              {rowData && (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {gridApi
                            ? currentPageSize * getPageSize - (getPageSize - 1)
                            : ""}{" "}
                          - {rowData.length} of {rowData.length}
                          <ChevronDown className="ml-50" size={15} />
                        </DropdownToggle>
                        <DropdownMenu right>
                          {[20, 50, 100, 134].map((size) => (
                            <DropdownItem key={size} onClick={() => filterSize(size)}>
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
                          onClick={() => gridApi.exportDataAsCsv()}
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

export default ChatInTakeList;
