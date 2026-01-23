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
// import axiosConfig from "../../../../../axiosConfig";

// import { ContextLayout } from "../../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";


// class testcategorylist extends React.Component {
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
//       //   headerName: "Product Name",
//       //   field: "productname",
//       //   filter: true,
//       //   width: 200,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.productname}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Image",
//         field: "image",
//         filter: false,
//         width: 120,
//         setColumnVisible: false,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               {params.data.image.map((i) => (
//                 <img
//                   className=" rounded-circle  mr-3"
//                   src={i}
//                   alt="user avatar"
//                   height="40"
//                   width="40"
//                 />
//               ))}
//             </div>
//           );
//         },
//       },

//       {
//         headerName: "Category Name",
//         field: "name",
//         filter: true,
//         width: 200,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data.category?.name}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   headerName: " Price",
//       //   field: "price",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.price}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//     //   {
//     //     headerName: "Description",
//     //     field: "desc",
//     //     filter: true,
//     //     width: 200,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div>
//     //           <span>{ReactHtmlParser(params.data.desc)}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },
//     //   {
//     //     headerName: "Limit",
//     //     field: "limit",
//     //     filter: true,
//     //     width: 180,
//     //     cellRendererFramework: (params) => {
//     //       console.log(params);
//     //       return (
//     //         <div>
//     //           <span>{params.data?.limit}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },

//       // {
//       //   headerName: "Status",
//       //   field: "status",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return params.value === "Active" ? (
//       //       <div className="badge badge-pill badge-success">
//       //         {params.data.status}
//       //       </div>
//       //     ) : params.value === "Deactive" ? (
//       //       <div className="badge badge-pill badge-warning">
//       //         {params.data.status}
//       //       </div>
//       //     ) : null;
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
//                         `/app/productmanager/product/viewProduct/${params.data._id}`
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
//                         `/app/productmanager/product/editProduct/${params.data._id}`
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

//     await axiosConfig.get(`/category/view-category`).then((response) => {
//       let rowData = response.data.data;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axiosConfig.get(`/admin/delproduct/${id}`).then(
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
//             breadCrumbTitle="Diagnostic Management"
//             breadCrumbParent="Test-Category List"
//           /> */}

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                    Test Category List
//                     </h1>
//                   </Col>
//                   <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           onClick={() =>
//                             history.push(
//                               "/diagnosticmanagement/diagnosticCategoryadd"
//                             )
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
// export default testcategorylist;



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
import axiosConfig from "../../../../../../src/axiosConfig";
import { ContextLayout } from "../../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import "../../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../../assets/scss/pages/users.scss";
import { useHistory } from "react-router-dom";

const TestCategoryList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState(1);
  const [getPageSize, setGetPageSize] = useState(20);
  const [gridApi, setGridApi] = useState(null);
  const history = useHistory();

  const defaultColDef = {
    sortable: true,
    editable: false,
    resizable: true,
    suppressMenu: true,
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
      width: 120,
      cellRendererFramework: (params) => (
        <div className="d-flex align-items-center cursor-pointer">
          {Array.isArray(params.data.image) ? (
            params.data.image.map((i, index) => (
              <img
                key={index}
                className="rounded-circle mr-3"
                src={i}
                alt="user avatar"
                height="40"
                width="40"
              />
            ))
          ) : (
            <img
              className="rounded-circle"
              src={params.data?.image}
              alt="user avatar"
              height="40"
              width="40"
            />
          )}
        </div>
      ),
    },
    {
      headerName: "Category Name",
      field: "category.name",
      filter: true,
      width: 200,
      cellRendererFramework: (params) => {
        return (
          <div>
            <span>{params.data?.categoryName}</span>
          </div>
        );
      },
    },
    {
      headerName: "Status",
      field:"status",
      width:150,
      cellRendererFramework:(params)=>{
        return(
          <div>
            <span>{params.data.status}</span>
          </div>
        )
      }
    },
    {
      headerName: "Action",
      field: "actions",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() =>
              history.push(`/app/productmanager/product/ViewPharmaCatList/${params.data._id}`)
            }
          />
          {/* <Edit
            className="mr-50"
            size="25px"
            color="blue"
            onClick={() =>
              history.push(`/app/productmanager/product/editProduct/${params.data._id}`)
            }
          /> */}
          <Trash2
            className="mr-50"
            size="25px"
            color="red"
            onClick={() => deleteCategory(params.data._id)}
          />
        </div>
      ),
    },
  ];

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axiosConfig.get(`/category/view-category`);
      setRowData(response.data.Category);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }, []);

  const deleteCategory = async (id) => {
    try {
      await axiosConfig.delete(`/diagnostic/deleteCategory/${id}`);
      setRowData((prevData) => prevData.filter((row) => row._id !== id));
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const onGridReady = (params) => {
    setGridApi(params.api);
    setCurrenPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    if (gridApi) gridApi.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi) {
      gridApi.paginationSetPageSize(Number(val));
      setPaginationPageSize(val);
    }
  };

  return (
    <div>
      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Test Category List</h1>
              </Col>
              <Col>
                <Button
                  className="btn btn-success float-right"
                  onClick={() =>
                    history.push("/diagnosticmanagement/diagnosticCategoryadd")
                  }
                >
                  Add
                </Button>
              </Col>
            </Row>
            <CardBody>
              {rowData.length > 0 ? (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {currenPageSize * paginationPageSize -
                            (paginationPageSize - 1)}{" "}
                          -{" "}
                          {rowData.length - currenPageSize * paginationPageSize > 0
                            ? currenPageSize * paginationPageSize
                            : rowData.length}{" "}
                          of {rowData.length}
                          <ChevronDown className="ml-50" size={15} />
                        </DropdownToggle>
                        <DropdownMenu right>
                          {[20, 50, 100].map((size) => (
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
                      <Input
                        placeholder="Search..."
                        onChange={(e) => updateSearchQuery(e.target.value)}
                      />
                      <Button.Ripple
                        color="primary"
                        onClick={() => gridApi.exportDataAsCsv()}
                      >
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
                        pagination={true}
                        paginationPageSize={paginationPageSize}
                        enableRtl={context.state.direction === "rtl"}
                      />
                    )}
                  </ContextLayout.Consumer>
                </div>
              ) : (
                <p>Loading...</p>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TestCategoryList;

