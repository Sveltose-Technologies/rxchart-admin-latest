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
import { AgGridReact } from "ag-grid-react";
import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
import { useHistory } from "react-router-dom";
import axiosConfig from "../../../../axiosConfig";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";

const Pendinglist = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currentPageSize, setCurrentPageSize] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const gridApi = useRef(null);
  const gridColumnApi = useRef(null);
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
      field: "node.rowIndex + 1",
      width: 100,
      filter: true,
    },
    {
      headerName: "Appointments Type",
      field: "customername",
      filter: true,
      width: 180,
      cellRendererFramework: (params) =>{ 
        return(
        <div>
          <span>{params.data?.appointmentType}</span>
        </div>
      )
    }},
    {
      headerName: "Doctor Name",
      field: "customername",
      filter: true,
      width: 180,
      cellRendererFramework: (params) =>{ 
        return(
          <div>
          <span>{params.data?.doctorId?.fullname}</span>

          </div>
        ); 
    }},
    {
      headerName: "Patient Name",
      field: "customername",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => {
        return(
            <div>
            <span>{params.data?.patientId?.fullname}</span>
        </div>
          )
      }
    },
    {
      headerName: "Phone No.",
      field: "customername",
      filter: true,
      width: 150,
      cellRendererFramework: (params) =>{
        return(
          <div>
            <span>{params.data?.patientId?.mobileNumber}</span>
          </div>
        )
      } 
    },
    {
      headerName: "Date",
      field: "pooja_price",
      filter: true,
      width: 120,
      cellRendererFramework: (params) => {
        return(
          <div>
             <span>{params.data?.date}</span>
          </div>
        );
      }
    },
    // {
    //   headerName: "Amount",
    //   field: "desc",
    //   filter: true,
    //   width: 120,
    //   cellRendererFramework: () => <div></div>,
    // },
    {
      headerName: "Time",
      field: "time",
      filter: true,
      width: 150,
      cellRendererFramework: (params) =>{
        return(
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
            onClick={() =>
              history.push(`/pendinglist/viewpendinglist/${params.data._id}`)
            }
          />
          {/* <Edit
            className="mr-50"
            size="25px"
            color="blue"
            onClick={() =>
              history.push(`/pendinglist/editpendinglist/${params.data._id}`)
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
    const fetchPendingList = async () => {
      try {
        const response = await axiosConfig.get(`/patientPanel-appointment/view`);
        const pendingList = response.data.Appointment
        .filter(
          (item) => item.status === "Pending"
        );
        setRowData(pendingList);
      } catch (error) {
        console.error("Error fetching pending list", error);
      }
    };

    fetchPendingList();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axiosConfig.delete(`/patientPanel-appointment/remove/${id}`);
      setRowData((prevData) =>
        prevData.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Error deleting item", error);
    }
  };

  const onGridReady = (params) => {
    gridApi.current = params.api;
    gridColumnApi.current = params.columnApi;

    setCurrentPageSize(gridApi.current.paginationGetCurrentPage() + 1);
    setGetPageSize(gridApi.current.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApi.current.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi.current) {
      gridApi.current.paginationSetPageSize(Number(val));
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
                  Pending List
                </h1>
              </Col>
            </Row>
            <CardBody>
              {rowData.length === 0 ? null : (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {gridApi.current
                            ? currentPageSize
                            : "" * getPageSize -
                              (getPageSize - 1)}{" "}
                          -{" "}
                          {rowData.length -
                            currentPageSize * getPageSize >
                          0
                            ? currentPageSize * getPageSize
                            : rowData.length}{" "}
                          of {rowData.length}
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
                          onChange={(e) =>
                            updateSearchQuery(e.target.value)
                          }
                        />
                      </div>
                      <div className="export-btn">
                        <Button.Ripple
                          color="primary"
                          onClick={() =>
                            gridApi.current.exportDataAsCsv()
                          }
                        >
                          Export as CSV
                        </Button.Ripple>
                      </div>
                    </div>
                  </div>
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
                  />
                </div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Pendinglist;
