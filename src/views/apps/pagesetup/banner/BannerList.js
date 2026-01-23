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
// // } from "reactstrap";
// // import axiosConfig from "../../../../axiosConfig";
// // import { ContextLayout } from "../../../../utility/context/Layout";
// // import { AgGridReact } from "ag-grid-react";
// // import {   Edit, Trash2, ChevronDown } from "react-feather";
// // //import classnames from "classnames";
// // // import { history } from "../../../../history";
// // import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// // import "../../../../assets/scss/pages/users.scss";
// // import { Route } from "react-router-dom";
// // class BannerList extends React.Component {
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
// //         // filter: true,
// //         // checkboxSelection: true,
// //         // headerCheckboxSelectionFilteredOnly: true,
// //         // headerCheckboxSelection: true,
// //       },
// //       {
// //         headerName: "Banner Image",
// //         field: "banner_img",
// //         filter: false,
// //         width: 170,
// //         setColumnVisible: false,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="d-flex align-items-center cursor-pointer">
// //               {params.data.banner_img.map((i) => (
// //                 <img
// //                   className=" rounded-circle  mr-3"
// //                   src={i}
// //                   alt="user avatar"
// //                   height="40"
// //                   width="40"
// //                 />
// //               ))}
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Title",
// //         field: "banner_title",
// //         filter: true,
// //         width: 150,
// //         // pinned: window.innerWidth > 992 ? "left" : false,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="d-flex align-items-center cursor-pointer">
// //               <span>{params.data.title}</span>
// //             </div>
// //           );
// //         },
// //       },


// //       // {
// //       //   headerName: "Banner Image",
// //       //   field: "banner_img",
// //       //   filter: false,
// //       //   width: 200,
// //       //   setColumnVisible: false,
// //       //   cellRendererFramework: (params) => {
// //       //     return (
// //       //       <div className="d-flex align-items-center cursor-pointer">
// //       //         {params.data.banner_img.map((i) => (
// //       //           <img
// //       //             className=" rounded-circle  mr-3"
// //       //             src={i}
// //       //             alt="user avatar"
// //       //             height="40"
// //       //             width="40"
// //       //           />
// //       //         ))}
// //       //       </div>
// //       //     );
// //       //   },
// //       // },

// //       {
// //         headerName: "Banner Route",
// //         field: "root",
// //         filter: false,
// //         width: 150,
// //         setColumnVisible: false,
// //         cellRendererFramework: (params) => {
// //           return <span>{params.data.root}</span>;
// //         },
// //       },
// //       {
// //         headerName: "Status",
// //         field: "status",
// //         // filter: true,
// //         width: 130,
// //         cellRendererFramework: (params) => {
// //           return params.value === "Active" ? (
// //             <div className="badge badge-pill badge-success">
// //               {params.data.status}
// //             </div>
// //           ) : params.value === "Deactive" ? (
// //             <div className="badge badge-pill badge-warning">
// //               {params.data.status}
// //             </div>
// //           ) : null;
// //         },
// //       },
// //       {
// //         headerName: "Date",
// //         field: "dateofregister",
// //         filter: true,
// //         width: 150,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{params.data.createdAt}</span>
// //             </div>
// //           );
// //         },
// //       },

// //       {
// //         headerName: "Actions",
// //         field: "sortorder",
// //         width: 200,
// //         // pinned: window.innerWidth > 992 ? "right" : false,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="actions cursor-pointer">
// //               <Route
// //                 render={({ history }) => (
// //                   <Edit
// //                     className="mr-50"
// //                     size="25px"
// //                     color="blue"
// //                     onClick={() =>
// //                       history.push(
// //                         `/app/pagesetup/banner/EditBanner/${params.data._id}`
// //                       )
// //                     }
// //                   />
// //                 )}
// //               />

// //               <Trash2
// //                 className="mr-50"
// //                 size="25px"
// //                 color="red"
// //                 onClick={() => {
// //                   let selectedData = this.gridApi.getSelectedRows();
// //                   this.runthisfunction(params.data._id);
// //                   this.gridApi.updateRowData({ remove: selectedData });
// //                 }}
// //               />
// //             </div>
// //           );
// //         },
// //       },
// //     ],
// //   };

// //   async componentDidMount() {
// //     await axiosConfig
// //       .get("/banner/viewAll", {
// //         // headers: {
// //         //   "auth-adtoken": localStorage.getItem("auth-adtoken"),
// //         // },
// //       })
// //       .then((response) => {
// //         const rowData = response.data.banner;
// //         console.log(rowData);
// //         this.setState(rowData);
// //       });
// //   }
// //   async runthisfunction(id) {
// //     console.log(id);
// //     await axiosConfig.get(`admin/delbanner/${id}`).then(
// //       (response) => {
// //         console.log(response);
// //       },
// //       (error) => {
// //         console.log(error);
// //       }
// //     );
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
// //       console.log({rowData}),
// //       (
// //         <Row className="app-user-list">
// //           <Col sm="12"></Col>
// //           <Col sm="12">
// //             <Card>
// //               <Row className="m-2">
// //                 <Col>
// //                   <h1 sm="6" className="float-left">
// //                     Banner List
// //                   </h1>
// //                 </Col>
// //                 <Col>
// //                   <Route
// //                     render={({ history }) => (
// //                       <Button
// //                         className="btn btn-success float-right"
// //                         onClick={() =>
// //                           history.push("/app/pagesetup/banner/addBanner")
// //                         }
// //                       >
// //                         Add BAnner
// //                       </Button>
// //                     )}
// //                   />
// //                 </Col>
// //               </Row>
// //               <CardBody>
// //                 {this.state.rowData === null ? null : (
// //                   <div className="ag-theme-material w-100 my-2 ag-grid-table">
// //                     <div className="d-flex flex-wrap justify-content-between align-items-center">
// //                       <div className="mb-1">
// //                         <UncontrolledDropdown className="p-1 ag-dropdown">
// //                           <DropdownToggle tag="div">
// //                             {this.gridApi
// //                               ? this.state.currenPageSize
// //                               : "" * this.state.getPageSize -
// //                                 (this.state.getPageSize - 1)}{" "}
// //                             -{" "}
// //                             {this.state.rowData.length -
// //                               this.state.currenPageSize *
// //                                 this.state.getPageSize >
// //                             0
// //                               ? this.state.currenPageSize *
// //                                 this.state.getPageSize
// //                               : this.state.rowData.length}{" "}
// //                             of {this.state.rowData.length}
// //                             <ChevronDown className="ml-50" size={15} />
// //                           </DropdownToggle>
// //                           <DropdownMenu right>
// //                             <DropdownItem
// //                               tag="div"
// //                               onClick={() => this.filterSize(20)}
// //                             >
// //                               20
// //                             </DropdownItem>
// //                             <DropdownItem
// //                               tag="div"
// //                               onClick={() => this.filterSize(50)}
// //                             >
// //                               50
// //                             </DropdownItem>
// //                             <DropdownItem
// //                               tag="div"
// //                               onClick={() => this.filterSize(100)}
// //                             >
// //                               100
// //                             </DropdownItem>
// //                             <DropdownItem
// //                               tag="div"
// //                               onClick={() => this.filterSize(134)}
// //                             >
// //                               134
// //                             </DropdownItem>
// //                           </DropdownMenu>
// //                         </UncontrolledDropdown>
// //                       </div>
// //                       <div className="d-flex flex-wrap justify-content-between mb-1">
// //                         <div className="table-input mr-1">
// //                           <Input
// //                             placeholder="search..."
// //                             onChange={(e) =>
// //                               this.updateSearchQuery(e.target.value)
// //                             }
// //                             value={this.state.value}
// //                           />
// //                         </div>
// //                         <div className="export-btn">
// //                           <Button.Ripple
// //                             color="primary"
// //                             onClick={() => this.gridApi.exportDataAsCsv()}
// //                           >
// //                             Export as CSV
// //                           </Button.Ripple>
// //                         </div>
// //                       </div>
// //                     </div>
// //                     <ContextLayout.Consumer>
// //                       {(context) => (
// //                         <AgGridReact
// //                           gridOptions={{}}
// //                           rowSelection="multiple"
// //                           defaultColDef={defaultColDef}
// //                           columnDefs={columnDefs}
// //                           rowData={rowData}
// //                           onGridReady={this.onGridReady}
// //                           colResizeDefault={"shift"}
// //                           animateRows={true}
// //                           floatingFilter={false}
// //                           pagination={true}
// //                           paginationPageSize={this.state.paginationPageSize}
// //                           pivotPanelShow="always"
// //                           enableRtl={context.state.direction === "rtl"}
// //                         />
// //                       )}
// //                     </ContextLayout.Consumer>
// //                   </div>
// //                 )}
// //               </CardBody>
// //             </Card>
// //           </Col>
// //         </Row>
// //       )
// //     );
// //   }
// // }
// // export default BannerList;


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
// } from "reactstrap";
// import axiosConfig from "../../../../axiosConfig";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Edit, Trash2, ChevronDown } from "react-feather";
// import { useHistory } from "react-router-dom";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";

// const BannerList = () => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize] = useState(20);
//   const [currentPageSize, setCurrentPageSize] = useState(20);
//   const [defaultColDef] = useState({
//     sortable: true,
//     editable: true,
//     resizable: true,
//     suppressMenu: true,
//   });

//   const history = useHistory();
//   const gridApiRef = useRef(null);

//   const columnDefs = [
//     {
//       headerName: "S.No",
//       valueGetter: "node.rowIndex + 1",
//       field: "node.rowIndex + 1",
//       width: 100,
//     },
//     {
//       headerName: "Banner Image",
//       field: "banner_img",
//       filter: false,
//       width: 170,
//       cellRendererFramework: (params) => (
//         <div className="d-flex align-items-center cursor-pointer">
//           <img
//             className="rounded-circle mr-3"
//             src={`https://node.yahuplus.in/Images/${params.data?.image}`}
//             alt="banner"
//             height="40"
//             width="40"
//           />
//         </div>
//       ),
//     },
    
//     {
//       headerName: "Title",
//       field: "banner_title",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div className="d-flex align-items-center cursor-pointer">
//           <span>{params.data.title}</span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Banner Route",
//       field: "root",
//       filter: false,
//       width: 150,
//       cellRendererFramework: (params) => <span>{params.data.hyperlink}</span>,
//     },
//     // {
//     //   headerName: "Status",
//     //   field: "status",
//     //   width: 130,
//     //   cellRendererFramework: (params) =>(
//     //     <span>{params.data.status}</span>
//     //   )
        
    
//     // },
//     {
//       headerName: "Date",
//       field: "dateofregister",
//       filter: true,
//       width: 150,
//       cellRendererFramework: (params) => (
//         <div>
//           <span>{params.data.createdAt.split("T")[0]}</span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Actions",
//       field: "sortorder",
//       width: 200,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Edit
//             className="mr-50"
//             size="25px"
//             color="blue"
//             onClick={() =>
//               history.push(`/app/pagesetup/banner/EditBanner/${params.data._id}`)
//             }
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

//   useEffect(() => {
//     const fetchBanners = async () => {
//       try {
//         const response = await axiosConfig.get("/banner/viewAll");
//         setRowData(response.data?.banner);
//       } catch (error) {
//         console.error("Error fetching banners:", error);
//       }
//     };
//     fetchBanners();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       await axiosConfig.delete(`/banner/delete/${id}`);
//       alert("data Deleted")
//       setRowData((prevData) => prevData.filter((item) => item._id !== id));
//     } catch (error) {
//       console.error("Error deleting banner:", error);
//     }
//   };

//   const onGridReady = (params) => {
//     gridApiRef.current = params.api;
//     setCurrentPageSize(params.api.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     gridApiRef.current.setQuickFilter(val);
//   };

//   const filterSize = (val) => {
//     if (gridApiRef.current) {
//       gridApiRef.current.paginationSetPageSize(Number(val));
//       setCurrentPageSize(val);
//     }
//   };

//   return (
//     <Row className="app-user-list">
//       <Col sm="12">
//         <Card>
//           <Row className="m-2">
//             <Col>
//               <h1 className="float-left">Banner List</h1>
//             </Col>
//             <Col>
//               <Button
//                 className="btn btn-success float-right"
//                 onClick={() => history.push("/app/pagesetup/banner/addBanner")}
//               >
//                 Add Banner
//               </Button>
//             </Col>
//           </Row>
//           <CardBody>
//             {rowData.length > 0 && (
//               <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                 <div className="d-flex flex-wrap justify-content-between align-items-center">
//                   <UncontrolledDropdown className="p-1 ag-dropdown">
//                     <DropdownToggle tag="div">
//                       {currentPageSize} of {rowData.length}
//                       <ChevronDown className="ml-50" size={15} />
//                     </DropdownToggle>
//                     <DropdownMenu right>
//                       {[20, 50, 100].map((size) => (
//                         <DropdownItem key={size} onClick={() => filterSize(size)}>
//                           {size}
//                         </DropdownItem>
//                       ))}
//                     </DropdownMenu>
//                   </UncontrolledDropdown>
//                   <Input
//                     placeholder="search..."
//                     onChange={(e) => updateSearchQuery(e.target.value)}
//                   />
//                   <Button.Ripple
//                     color="primary"
//                     onClick={() => gridApiRef.current.exportDataAsCsv()}
//                   >
//                     Export as CSV
//                   </Button.Ripple>
//                 </div>
//                 <ContextLayout.Consumer>
//                   {(context) => (
//                     <AgGridReact
//                       gridOptions={{}}
//                       rowSelection="multiple"
//                       defaultColDef={defaultColDef}
//                       columnDefs={columnDefs}
//                       rowData={rowData}
//                       onGridReady={onGridReady}
//                       colResizeDefault={"shift"}
//                       animateRows={true}
//                       floatingFilter={false}
//                       pagination={true}
//                       paginationPageSize={paginationPageSize}
//                       pivotPanelShow="always"
//                       enableRtl={context.state.direction === "rtl"}
//                     />
//                   )}
//                 </ContextLayout.Consumer>
//               </div>
//             )}
//           </CardBody>
//         </Card>
//       </Col>
//     </Row>
//   );
// };

// export default BannerList;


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
import axiosConfig from "../../../../axiosConfig";
import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Edit, Trash2, ChevronDown } from "react-feather";
import { useHistory } from "react-router-dom";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";

const BannerList = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize] = useState(20);
  const [currentPageSize, setCurrentPageSize] = useState(20);
  const [defaultColDef] = useState({
    sortable: true,
    editable: true,
    resizable: true,
    suppressMenu: true,
  });

  const history = useHistory();
  const gridApiRef = useRef(null);

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      field: "node.rowIndex + 1",
      width: 100,
    },
    {
      headerName: "Banner Image",
      field: "banner_img",
      filter: false,
      width: 170,
      cellRendererFramework: (params) => (
        <div className="d-flex align-items-center cursor-pointer">
          <img
            className="rounded-circle mr-3"
            /* axiosConfig ke baseURL ka upyog karte hue */
            src={`${axiosConfig.defaults.baseURL}Images/${params.data?.image}`}
            alt="banner"
            height="40"
            width="40"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/40"; // Fallback agar image na mile
            }}
          />
        </div>
      ),
    },
    
    {
      headerName: "Title",
      field: "banner_title",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => (
        <div className="d-flex align-items-center cursor-pointer">
          <span>{params.data.title}</span>
        </div>
      ),
    },
    {
      headerName: "Banner Route",
      field: "root",
      filter: false,
      width: 150,
      cellRendererFramework: (params) => <span>{params.data.hyperlink}</span>,
    },
    {
      headerName: "Date",
      field: "dateofregister",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => (
        <div>
          <span>{params.data.createdAt ? params.data.createdAt.split("T")[0] : "N/A"}</span>
        </div>
      ),
    },
    {
      headerName: "Actions",
      field: "sortorder",
      width: 200,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Edit
            className="mr-50"
            size="25px"
            color="blue"
            onClick={() =>
              history.push(`/app/pagesetup/banner/EditBanner/${params.data._id}`)
            }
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

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axiosConfig.get("/banner/viewAll");
        setRowData(response.data?.banner);
      } catch (error) {
        console.error("Error fetching banners:", error);
      }
    };
    fetchBanners();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axiosConfig.delete(`/banner/delete/${id}`);
      alert("Data Deleted");
      setRowData((prevData) => prevData.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Error deleting banner:", error);
    }
  };

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrentPageSize(params.api.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApiRef.current.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApiRef.current) {
      gridApiRef.current.paginationSetPageSize(Number(val));
      setCurrentPageSize(val);
    }
  };

  return (
    <Row className="app-user-list">
      <Col sm="12">
        <Card>
          <Row className="m-2">
            <Col>
              <h1 className="float-left">Banner List</h1>
            </Col>
            <Col>
              <Button
                className="btn btn-success float-right"
                onClick={() => history.push("/app/pagesetup/banner/addBanner")}
              >
                Add Banner
              </Button>
            </Col>
          </Row>
          <CardBody>
            {rowData.length > 0 && (
              <div className="ag-theme-material w-100 my-2 ag-grid-table">
                <div className="d-flex flex-wrap justify-content-between align-items-center">
                  <UncontrolledDropdown className="p-1 ag-dropdown">
                    <DropdownToggle tag="div">
                      {currentPageSize} of {rowData.length}
                      <ChevronDown className="ml-50" size={15} />
                    </DropdownToggle>
                    <DropdownMenu right>
                      {[20, 50, 100].map((size) => (
                        <DropdownItem key={size} onClick={() => filterSize(size)}>
                          {size}
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  </UncontrolledDropdown>
                  <Input
                    placeholder="search..."
                    onChange={(e) => updateSearchQuery(e.target.value)}
                  />
                  <Button.Ripple
                    color="primary"
                    onClick={() => gridApiRef.current.exportDataAsCsv()}
                  >
                    Export as CSV
                  </Button.Ripple>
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
  );
};

export default BannerList;