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
// import axiosConfig from "../../../../axiosConfig";
// import ReactHtmlParser from "react-html-parser";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";

// class Medicinelist extends React.Component {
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

//       // {
//       //   headerName: "Image",
//       //   field: "image",
//       //   filter: false,
//       //   width: 120,
//       //   setColumnVisible: false,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="d-flex align-items-center cursor-pointer">
//       //         {params.data.image.map((i) => (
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
//         headerName: "Medicine Name",
//         field: "medicinename",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.medicinename}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Medicine Type",
//         field: "medicinetype",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data?.medicinetype}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Medicine Price",
//         field: "price",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.price}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Medicine Detail",
//         field: "medicinedetails",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.medicinedetails}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Unit",
//         field: "unit",
//         filter: true,
//         width: 100,
//         cellRendererFramework: (params) => {
//           console.log(params);
//           return (
//             <div>
//               <span>{params.data?.unit}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Expiry Date",
//         field: "expiredate",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           console.log(params);
//           return (
//             <div>
//               <span>{params.data?.expiredate}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   headerName: "Medicine Detail",
//       //   field: "purchasedate",
//       //   filter: true,
//       //   width: 160,
//       //   cellRendererFramework: (params) => {
//       //     console.log(params);
//       //     return (
//       //       <div>
//       //         <span>{params.data?.limit}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Status",
//         field: "status",
//         filter: true,
//         width: 100,
//         cellRendererFramework: (params) => {
//           return params.value === "Active" ? (
//             <div className="badge badge-pill badge-success">
//               {params.data.status}
//             </div>
//           ) : params.value === "Deactive" ? (
//             <div className="badge badge-pill badge-warning">
//               {params.data.status}
//             </div>
//           ) : null;
//         },
//       },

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
//                         `/PharmaManagement/Medicine/ViewMedicine/${params.data._id}`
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
//                         `/PharmaManagement/Medicine/EditMedicine/${params.data._id}`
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
//   async componentDidMount() {
//     await axiosConfig.get("/medicine/fetchall").then((response) => {
//       let rowData = response.data.data;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axiosConfig.delete(`/medicine/deletebyid/${id}`).then(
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
//             breadCrumbTitle="Pharma Management"
//             breadCrumbParent="Medicine List"
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                       Medicine List
//                     </h1>
//                   </Col>
//                   <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           onClick={() =>
//                             history.push("/product/addmedicineform")
//                           }
//                         >
//                           Add
//                         </Button>
//                       )}
//                     />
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
// export default Medicinelist;


import React from "react";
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
import axiosConfig from "../../../../axiosConfig";
import ReactHtmlParser from "react-html-parser";
import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import { Route } from "react-router-dom";

class Medicinelist extends React.Component {
  state = {
    rowData: [],
    paginationPageSize: 20,
    currentPageSize: "",
    totalPages: "",
    getPageSize: "",
    defaultColDef: {
      sortable: true,
      editable: true,
      resizable: true,
      suppressMenu: true,
    },
    columnDefs: [
      {
        headerName: "S.No",
        valueGetter: "node.rowIndex + 1",
        field: "node.rowIndex + 1",
        width: 100,
        filter: true,
      },
      {
        headerName: "Medicine Name",
        field: "medicinename",
        filter: true,
        width: 180,
        cellRendererFramework: (params) => (
          <div>
            <span>{params.data?.medicinename}</span>
          </div>
        ),
      },
      {
        headerName: "Medicine Type",
        field: "medicinetype",
        filter: true,
        width: 180,
        cellRendererFramework: (params) => (
          <div className="d-flex align-items-center cursor-pointer">
            <span>{params.data?.medicinetype}</span>
          </div>
        ),
      },
      {
        headerName: "Medicine Price",
        field: "price",
        filter: true,
        width: 180,
        cellRendererFramework: (params) => (
          <div>
            <span>{params.data?.price}</span>
          </div>
        ),
      },
      {
        headerName: "Medicine Detail",
        field: "medicinedetails",
        filter: true,
        width: 180,
        cellRendererFramework: (params) => (
          <div>
            <span>{params.data.medicinedetails}</span>
          </div>
        ),
      },
      {
        headerName: "Unit",
        field: "unit",
        filter: true,
        width: 100,
        cellRendererFramework: (params) => (
          <div>
            <span>{params.data?.unit}</span>
          </div>
        ),
      },
      {
        headerName: "Expiry Date",
        field: "expiredate",
        filter: true,
        width: 150,
        cellRendererFramework: (params) => (
          <div>
            <span>{params.data?.expiredate}</span>
          </div>
        ),
      },
      {
        headerName: "Status",
        field: "status",
        filter: true,
        width: 100,
        cellRendererFramework: (params) => {
          return params.value === "Active" ? (
            <div className="badge badge-pill badge-success">
              {params.data.status}
            </div>
          ) : params.value === "Deactive" ? (
            <div className="badge badge-pill badge-warning">
              {params.data.status}
            </div>
          ) : null;
        },
      },
      {
        headerName: "Action",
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
                    history.push(
                      `/PharmaManagement/Medicine/ViewMedicine/${params.data._id}`
                    )
                  }
                />
              )}
            />
            <Trash2
              className="mr-50"
              size="25px"
              color="red"
              onClick={() => {
                this.runthisfunction(params.data._id);
              }}
            />
          </div>
        ),
      },
    ],
  };

  async componentDidMount() {
    try {
      const response = await axiosConfig.get("/medicine/fetchall");
      const rowData = response.data.data;
      this.setState({ rowData });
    } catch (error) {
      console.error(error);
    }
  }

  async runthisfunction(id) {
    try {
      await axiosConfig.delete(`/medicine/deletebyid/${id}`);
      this.setState((prevState) => ({
        rowData: prevState.rowData.filter((item) => item._id !== id),
      }));
    } catch (error) {
      console.error(error);
    }
  }

  onGridReady = (params) => {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.setState({
      currentPageSize: this.gridApi.paginationGetCurrentPage() + 1,
      getPageSize: this.gridApi.paginationGetPageSize(),
      totalPages: this.gridApi.paginationGetTotalPages(),
    });
  };

  updateSearchQuery = (val) => {
    this.gridApi.setQuickFilter(val);
  };

  filterSize = (val) => {
    if (this.gridApi) {
      this.gridApi.paginationSetPageSize(Number(val));
      this.setState({
        currentPageSize: val,
        getPageSize: val,
      });
    }
  };

  render() {
    const { rowData, columnDefs, defaultColDef } = this.state;

    return (
      <div>
        <Row className="app-user-list">
          <Col sm="12"></Col>
          <Col sm="12">
            <Card>
              <Row className="m-2">
                <Col>
                  <h1 className="float-left">Medicine List</h1>
                </Col>
                <Col>
                  <Route
                    render={({ history }) => (
                      <Button
                        className="btn btn-success float-right"
                        onClick={() =>
                          history.push("/product/addmedicineform")
                        }
                      >
                        Add
                      </Button>
                    )}
                  />
                </Col>
              </Row>
              <CardBody>
                {rowData.length > 0 && (
                  <div className="ag-theme-material w-100 my-2 ag-grid-table">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                      <div className="mb-1">
                        <UncontrolledDropdown className="p-1 ag-dropdown">
                          <DropdownToggle tag="div">
                            {this.gridApi
                              ? this.state.currentPageSize
                              : "" * this.state.getPageSize -
                                  (this.state.getPageSize - 1)}{" "}
                            -{" "}
                            {this.state.rowData.length -
                            this.state.currentPageSize *
                              this.state.getPageSize >
                            0
                              ? this.state.currentPageSize * this.state.getPageSize
                              : this.state.rowData.length}{" "}
                            of {this.state.rowData.length}
                            <ChevronDown className="ml-50" size={15} />
                          </DropdownToggle>
                          <DropdownMenu right>
                            <DropdownItem
                              tag="div"
                              onClick={() => this.filterSize(20)}
                            >
                              20
                            </DropdownItem>
                            <DropdownItem
                              tag="div"
                              onClick={() => this.filterSize(50)}
                            >
                              50
                            </DropdownItem>
                            <DropdownItem
                              tag="div"
                              onClick={() => this.filterSize(100)}
                            >
                              100
                            </DropdownItem>
                            <DropdownItem
                              tag="div"
                              onClick={() => this.filterSize(134)}
                            >
                              134
                            </DropdownItem>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </div>
                      <div className="d-flex flex-wrap justify-content-between mb-1">
                        <div className="table-input mr-1">
                          <Input
                            placeholder="search..."
                            onChange={(e) =>
                              this.updateSearchQuery(e.target.value)
                            }
                          />
                        </div>
                        <div className="export-btn">
                          <Button.Ripple
                            color="primary"
                            onClick={() => this.gridApi.exportDataAsCsv()}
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
                          onGridReady={this.onGridReady}
                          colResizeDefault={"shift"}
                          animateRows={true}
                          floatingFilter={false}
                          pagination={true}
                          paginationPageSize={this.state.paginationPageSize}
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
  }
}

export default Medicinelist;
