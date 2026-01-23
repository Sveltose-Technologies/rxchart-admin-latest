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
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import { ContextLayout } from "../../../../utility/context/Layout";

// class Pharmacategorylist extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       rowData: [],
//       paginationPageSize: 20,
//       currenPageSize: "",
//       getPageSize: "",
//       defaultColDef: {
//         sortable: true,
//         editable: true,
//         resizable: true,
//         suppressMenu: true,
//       },
//       columnDefs: [
//         {
//           headerName: "S.No",
//           valueGetter: "node.rowIndex + 1",
//           width: 100,
//           filter: true,
//         },
//         {
//           headerName: "Image",
//           field: "image",
//           filter: false,
//           width: 200,
//           cellRendererFramework: (params) => {
//             const imageSrc = params.data.image; // Directly get the image field
        
//             return (
//               <div className="d-flex align-items-center cursor-pointer">
//                 <img
//                   className="rounded-circle mr-3"
//                   src={`https://node.yahuplus.in/Images/${imageSrc}`}
//                   alt="Category"
//                   height="40"
//                   width="40"
//                 />
//               </div>
//             );
//           },
//         },
//         {
//           headerName: "Category Name",
//           field: "categoryName",
//           filter: true,
//           width: 200,
//           cellRendererFramework: (params) => {
//             return <span>{params.data?.categoryName || "N/A"}</span>;
//           },
//         },
//         {
//           headerName: "Status",
//           field: "status",
//           filter: true,
//           width: 150,
//           cellRendererFramework: (params) => {
//             return params.value === "Active" ? (
//               <div className="badge badge-pill badge-success">
//                 {params.data.status}
//               </div>
//             ) : (
//               <div className="badge badge-pill badge-warning">
//                 {params.data.status}
//               </div>
//             );
//           },
//         },
//         {
//           headerName: "Action",
//           field: "actions",
//           width: 250,
//           cellRendererFramework: (params) => {
//             return (
//               <div className="actions cursor-pointer">
//                 <Route
//                   render={({ history }) => (
//                     <Eye
//                       className="mr-50"
//                       size="25px"
//                       color="green"
//                       onClick={() =>
//                         history.push(
//                           `/app/productmanager/product/viewProduct/${params.data._id}`
//                         )
//                       }
//                     />
//                   )}
//                 />
//                 {/* <Route
//                   render={({ history }) => (
//                     <Edit
//                       className="mr-50"
//                       size="25px"
//                       color="blue"
//                       onClick={() =>
//                         history.push(
//                           `/app/productmanager/product/editProduct/${params.data._id}`
//                         )
//                       }
//                     />
//                   )}
//                 /> */}
//                 <Trash2
//                   className="mr-50"
//                   size="25px"
//                   color="red"
//                   onClick={() => {
//                     this.handleDelete(params.data._id);
//                   }}
//                 />
//               </div>
//             );
//           },
//         },
//       ],
//     };
//   }

//   async componentDidMount() {
//     try {
//       const response = await axiosConfig.get(`/pharma-category/view-category`);
//       this.setState({ rowData: response.data.Category });
//     } catch (error) {
//       console.error("Error fetching category data:", error);
//     }
//   }

//   handleDelete = async (id) => {
//     try {
//       await axiosConfig.delete(`/pharma-category/delete-category/${id}`);
//       const updatedRowData = this.state.rowData.filter((row) => row._id !== id);
//       this.setState({ rowData: updatedRowData });
//     } catch (error) {
//       console.error("Error deleting category:", error);
//     }
//   };

//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//     this.setState({
//       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
//       getPageSize: this.gridApi.paginationGetPageSize(),
//     });
//   };

//   updateSearchQuery = (val) => {
//     this.gridApi.setQuickFilter(val);
//   };

//   filterSize = (val) => {
//     this.gridApi.paginationSetPageSize(Number(val));
//     this.setState({ paginationPageSize: val });
//   };

//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;

//     return (
//       <div>
//         <Row className="app-user-list">
//           <Col sm="12">
//             <Card>
//               <Row className="m-2">
//                 <Col>
//                   <h1 className="float-left">Category List</h1>
//                 </Col>
//                 <Col>
//                   <Route
//                     render={({ history }) => (
//                       <Button
//                         className="btn btn-success float-right"
//                         onClick={() => history.push("/product/addpharmacategory")}
//                       >
//                         Add
//                       </Button>
//                     )}
//                   />
//                 </Col>
//               </Row>
//               <CardBody>
//                 {rowData && (
//                   <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                     <div className="d-flex flex-wrap justify-content-between align-items-center">
//                       <div className="mb-1">
//                         <UncontrolledDropdown className="p-1 ag-dropdown">
//                           <DropdownToggle tag="div">
//                             {`${this.state.currenPageSize} - ${rowData.length} of ${rowData.length}`}
//                             <ChevronDown className="ml-50" size={15} />
//                           </DropdownToggle>
//                           <DropdownMenu right>
//                             {[20, 50, 100, 150].map((size) => (
//                               <DropdownItem
//                                 tag="div"
//                                 key={size}
//                                 onClick={() => this.filterSize(size)}
//                               >
//                                 {size}
//                               </DropdownItem>
//                             ))}
//                           </DropdownMenu>
//                         </UncontrolledDropdown>
//                       </div>
//                       <div className="d-flex flex-wrap justify-content-between mb-1">
//                         <Input
//                           placeholder="Search..."
//                           onChange={(e) =>
//                             this.updateSearchQuery(e.target.value)
//                           }
//                         />
//                         <Button
//                           color="primary"
//                           onClick={() => this.gridApi.exportDataAsCsv()}
//                         >
//                           Export as CSV
//                         </Button>
//                       </div>
//                     </div>
//                     <ContextLayout.Consumer>
//                       {(context) => (
//                         <AgGridReact
//                           gridOptions={{}}
//                           rowSelection="multiple"
//                           defaultColDef={defaultColDef}
//                           columnDefs={columnDefs}
//                           rowData={rowData}
//                           onGridReady={this.onGridReady}
//                           pagination={true}
//                           paginationPageSize={this.state.paginationPageSize}
//                           enableRtl={context.state.direction === "rtl"}
//                         />
//                       )}
//                     </ContextLayout.Consumer>
//                   </div>
//                 )}
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     );
//   }
// }

// export default Pharmacategorylist;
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
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import { Route } from "react-router-dom";
import { ContextLayout } from "../../../../utility/context/Layout";

class Pharmacategorylist extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      rowData: [],
      paginationPageSize: 20,
      currenPageSize: "",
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
          width: 100,
          filter: true,
        },
        {
          headerName: "Image",
          field: "image",
          filter: false,
          width: 200,
          cellRendererFramework: (params) => {
            const imageSrc = params.data.image; 
        
            return (
              <div className="d-flex align-items-center cursor-pointer">
                <img
                  className="rounded-circle mr-3"
                  /* Ab yeh axiosConfig ke baseURL ka use karega */
                  src={`${axiosConfig.defaults.baseURL}Images/${imageSrc}`}
                  alt="Category"
                  height="40"
                  width="40"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/40"; // Image na milne par placeholder
                  }}
                />
              </div>
            );
          },
        },
        {
          headerName: "Category Name",
          field: "categoryName",
          filter: true,
          width: 200,
          cellRendererFramework: (params) => {
            return <span>{params.data?.categoryName || "N/A"}</span>;
          },
        },
        {
          headerName: "Status",
          field: "status",
          filter: true,
          width: 150,
          cellRendererFramework: (params) => {
            return params.value === "Active" ? (
              <div className="badge badge-pill badge-success">
                {params.data.status}
              </div>
            ) : (
              <div className="badge badge-pill badge-warning">
                {params.data.status}
              </div>
            );
          },
        },
        {
          headerName: "Action",
          field: "actions",
          width: 250,
          cellRendererFramework: (params) => {
            return (
              <div className="actions cursor-pointer">
                <Route
                  render={({ history }) => (
                    <Eye
                      className="mr-50"
                      size="25px"
                      color="green"
                      onClick={() =>
                        history.push(
                          `/app/productmanager/product/viewProduct/${params.data._id}`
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
                    this.handleDelete(params.data._id);
                  }}
                />
              </div>
            );
          },
        },
      ],
    };
  }

  async componentDidMount() {
    try {
      const response = await axiosConfig.get(`/pharma-category/view-category`);
      this.setState({ rowData: response.data.Category });
    } catch (error) {
      console.error("Error fetching category data:", error);
    }
  }

  handleDelete = async (id) => {
    try {
      await axiosConfig.delete(`/pharma-category/delete-category/${id}`);
      const updatedRowData = this.state.rowData.filter((row) => row._id !== id);
      this.setState({ rowData: updatedRowData });
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  onGridReady = (params) => {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.setState({
      currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
      getPageSize: this.gridApi.paginationGetPageSize(),
    });
  };

  updateSearchQuery = (val) => {
    this.gridApi.setQuickFilter(val);
  };

  filterSize = (val) => {
    this.gridApi.paginationSetPageSize(Number(val));
    this.setState({ paginationPageSize: val });
  };

  render() {
    const { rowData, columnDefs, defaultColDef } = this.state;

    return (
      <div>
        <Row className="app-user-list">
          <Col sm="12">
            <Card>
              <Row className="m-2">
                <Col>
                  <h1 className="float-left">Category List</h1>
                </Col>
                <Col>
                  <Route
                    render={({ history }) => (
                      <Button
                        className="btn btn-success float-right"
                        onClick={() => history.push("/product/addpharmacategory")}
                      >
                        Add
                      </Button>
                    )}
                  />
                </Col>
              </Row>
              <CardBody>
                {rowData && (
                  <div className="ag-theme-material w-100 my-2 ag-grid-table">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                      <div className="mb-1">
                        <UncontrolledDropdown className="p-1 ag-dropdown">
                          <DropdownToggle tag="div">
                            {`${this.state.currenPageSize} - ${rowData.length} of ${rowData.length}`}
                            <ChevronDown className="ml-50" size={15} />
                          </DropdownToggle>
                          <DropdownMenu right>
                            {[20, 50, 100, 150].map((size) => (
                              <DropdownItem
                                tag="div"
                                key={size}
                                onClick={() => this.filterSize(size)}
                              >
                                {size}
                              </DropdownItem>
                            ))}
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </div>
                      <div className="d-flex flex-wrap justify-content-between mb-1">
                        <Input
                          placeholder="Search..."
                          onChange={(e) =>
                            this.updateSearchQuery(e.target.value)
                          }
                        />
                        <Button
                          color="primary"
                          onClick={() => this.gridApi.exportDataAsCsv()}
                        >
                          Export as CSV
                        </Button>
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
                          pagination={true}
                          paginationPageSize={this.state.paginationPageSize}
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

export default Pharmacategorylist;