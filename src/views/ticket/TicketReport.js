// import React, { useState, useEffect } from "react";
// import {
//   Card, CardBody, Input, Row, Col, Button, Table, Spinner, Badge, FormGroup, Label
// } from "reactstrap";
// import { Search, Download, RefreshCw } from "react-feather";
// import axiosConfig from "../../axiosConfig";

// const TicketReport = () => {
//   const [loading, setLoading] = useState(false);
//   const [rowData, setRowData] = useState([]); // Original data from API
//   const [filteredData, setFilteredData] = useState([]); // Displayed data

//   // Filter States
//   const [searchTerm, setSearchTerm] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   useEffect(() => {
//     fetchReportData();
//   }, []);

//   // API Call (Endpoint badal dena agar alag ho)
//   const fetchReportData = async () => {
//     setLoading(true);
//     try {
//       // Filhaal generic endpoint use kiya hai
//       const response = await axiosConfig.get("/ticket/getall-reports"); 
//       const data = response.data.data || [];
//       setRowData(data);
//       setFilteredData(data);
//     } catch (error) {
//       console.error("Error fetching report:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- FRONTEND FILTER LOGIC ---
//   useEffect(() => {
//     let updatedList = rowData;

//     // 1. Global Search Filter
//     if (searchTerm) {
//       updatedList = updatedList.filter((item) => {
//         return (
//           item.ticketId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           item.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           item.userType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           item.status?.toLowerCase().includes(searchTerm.toLowerCase())
//         );
//       });
//     }

//     // 2. Start Date Filter (Create Date par)
//     if (startDate) {
//       updatedList = updatedList.filter((item) => {
//         const itemDate = new Date(item.createdAt).toISOString().split("T")[0];
//         return itemDate >= startDate;
//       });
//     }

//     // 3. End Date Filter (Close Date ya Create Date par)
//     if (endDate) {
//       updatedList = updatedList.filter((item) => {
//         const itemDate = new Date(item.closeDate || item.createdAt).toISOString().split("T")[0];
//         return itemDate <= endDate;
//       });
//     }

//     setFilteredData(updatedList);
//   }, [searchTerm, startDate, endDate, rowData]);

//   // --- EXPORT TO CSV FUNCTION ---
//   const exportToCSV = () => {
//     const headers = ["S.No,Ticket ID,User Type,User Name,Create Date,Close Date,Status\n"];
//     const rows = filteredData.map((item, index) => {
//       return `${index + 1},${item.ticketId},${item.userType},${item.userName},${item.createdAt?.split("T")[0]},${item.closeDate?.split("T")[0] || "N/A"},${item.status}`;
//     });

//     const csvContent = "data:text/csv;charset=utf-8," + headers + rows.join("\n");
//     const encodedUri = encodeURI(csvContent);
//     const link = document.createElement("a");
//     link.setAttribute("href", encodedUri);
//     link.setAttribute("download", "Ticket_Report.csv");
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const resetFilters = () => {
//     setSearchTerm("");
//     setStartDate("");
//     setEndDate("");
//   };

//   return (
//     <div className="container-fluid mt-3">
//       <Row className="mb-3 align-items-center">
//         <Col md="6">
//           <h3 className="text-primary fw-bold">Ticket Report</h3>
//         </Col>
//         <Col md="6" className="text-right">
//           <Button color="success" onClick={exportToCSV} className="mr-2">
//             <Download size={15} /> Export CSV
//           </Button>
//           <Button color="secondary" outline onClick={resetFilters}>
//             <RefreshCw size={15} /> Reset
//           </Button>
//         </Col>
//       </Row>

//       <Card className="mb-4">
//         <CardBody>
//           <Row>
//             {/* Global Search - White background, Black border */}
//             <Col md="4">
//               <FormGroup>
//                 <Label>Global Search</Label>
//                 <div className="d-flex align-items-center px-2" 
//                      style={{ backgroundColor: 'white', border: '1px solid black', borderRadius: '5px' }}>
//                   <Search size={18} className="text-muted" />
//                   <Input
//                     type="text"
//                     placeholder="Search ID, Name, Status..."
//                     className="border-0 shadow-none"
//                     style={{ backgroundColor: 'transparent' }}
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                 </div>
//               </FormGroup>
//             </Col>

//             {/* Start Date */}
//             <Col md="3">
//               <FormGroup>
//                 <Label>Start Date (Create)</Label>
//                 <Input 
//                   type="date" 
//                   value={startDate} 
//                   onChange={(e) => setStartDate(e.target.value)} 
//                   style={{ border: '1px solid black' }}
//                 />
//               </FormGroup>
//             </Col>

//             {/* End Date */}
//             <Col md="3">
//               <FormGroup>
//                 <Label>End Date (Close)</Label>
//                 <Input 
//                   type="date" 
//                   value={endDate} 
//                   onChange={(e) => setEndDate(e.target.value)} 
//                   style={{ border: '1px solid black' }}
//                 />
//               </FormGroup>
//             </Col>
//           </Row>
//         </CardBody>
//       </Card>

//       <Card>
//         <CardBody>
//           <div className="table-responsive">
//             <Table hover striped className="text-center align-middle">
//               <thead className="thead-dark">
//                 <tr>
//                   <th>S.No</th>
//                   <th>Ticket ID</th>
//                   <th>User Type</th>
//                   <th>User Name</th>
//                   <th>Create Date</th>
//                   <th>Close Date</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loading ? (
//                   <tr><td colSpan="7"><Spinner color="primary" /></td></tr>
//                 ) : filteredData.length > 0 ? (
//                   filteredData.map((item, index) => (
//                     <tr key={item._id}>
//                       <td>{index + 1}</td>
//                       <td><strong>{item.ticketId}</strong></td>
//                       <td>{item.userType}</td>
//                       <td>{item.userName}</td>
//                       <td>{item.createdAt?.split("T")[0]}</td>
//                       <td>{item.closeDate ? item.closeDate.split("T")[0] : "-"}</td>
//                       <td>
//                         <Badge color={item.status === "Complete" ? "success" : "warning"}>
//                           {item.status}
//                         </Badge>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr><td colSpan="7">No records found.</td></tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </CardBody>
//       </Card>
//     </div>
//   );
// };

// export default TicketReport;

import React, { useState, useEffect } from "react";
import {
  Card, CardBody, Input, Row, Col, Button, Table, Spinner, Badge, FormGroup, Label
} from "reactstrap";
import { Search, Download, RefreshCw, X } from "react-feather";
import axiosConfig from "../../axiosConfig";

const TicketReport = () => {
  const [loading, setLoading] = useState(false);
  const [rowData, setRowData] = useState([]); 
  const [filteredData, setFilteredData] = useState([]); 

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchReportData();
  }, []);

  // 1. Fetch Data API
  const fetchReportData = async () => {
    setLoading(true);
    try {
      const response = await axiosConfig.get("/ticket/getall-reports"); 
      const data = response.data.data || [];
      setRowData(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. SEARCH & DATE FILTER LOGIC (Global Search)
  useEffect(() => {
    let updatedList = rowData;

    // Global Search: Search in ID, Name, Type, and Status
    if (searchTerm) {
      updatedList = updatedList.filter((item) => {
        return (
          (item.ticketId && item.ticketId.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (item.userName && item.userName.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (item.userType && item.userType.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (item.status && item.status.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      });
    }

    // Start Date Filter
    if (startDate) {
      updatedList = updatedList.filter((item) => {
        const itemDate = new Date(item.createdAt).toISOString().split("T")[0];
        return itemDate >= startDate;
      });
    }

    // End Date Filter
    if (endDate) {
      updatedList = updatedList.filter((item) => {
        const itemDate = new Date(item.closeDate || item.createdAt).toISOString().split("T")[0];
        return itemDate <= endDate;
      });
    }

    setFilteredData(updatedList);
  }, [searchTerm, startDate, endDate, rowData]);

  // 3. Export to CSV
  const exportToCSV = () => {
    const headers = ["S.No,Ticket ID,User Type,User Name,Create Date,Close Date,Status\n"];
    const rows = filteredData.map((item, index) => {
      return `${index + 1},${item.ticketId},${item.userType},${item.userName},${item.createdAt?.split("T")[0]},${item.closeDate?.split("T")[0] || "N/A"},${item.status}`;
    });

    const csvContent = "data:text/csv;charset=utf-8," + headers + rows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Ticket_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="container-fluid mt-3">
      {/* Header */}
      <Row className="mb-3 align-items-center">
        <Col md="6">
          <h3 className="text-primary fw-bold">Ticket Report</h3>
        </Col>
        <Col md="6" className="text-right d-flex justify-content-end">
          <Button color="success" onClick={exportToCSV} className="mr-2 d-flex align-items-center">
            <Download size={15} className="mr-1" /> Export CSV
          </Button>
          <Button color="secondary" outline onClick={resetFilters} className="d-flex align-items-center">
            <RefreshCw size={15} className="mr-1" /> Reset
          </Button>
        </Col>
      </Row>

      {/* Filters Section */}
      <Card className="mb-4 shadow-sm border-0">
        <CardBody>
          <Row>
            {/* Improved Global Search */}
            <Col md="4">
              <FormGroup>
                <Label className="font-weight-bold">Search Anything</Label>
                <div className="d-flex align-items-center px-2" 
                     style={{ backgroundColor: 'white', border: '1px solid black', borderRadius: '8px', height: '40px' }}>
                  <Search size={18} className="text-muted mr-2" />
                  <Input
                    type="text"
                    placeholder="Search ID, Name, Status..."
                    className="border-0 shadow-none bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && <X size={16} className="text-muted cursor-pointer" onClick={() => setSearchTerm("")} />}
                </div>
              </FormGroup>
            </Col>

            <Col md="3">
              <FormGroup>
                <Label className="font-weight-bold">Start Date</Label>
                <Input 
                  type="date" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)} 
                  style={{ border: '1px solid black', borderRadius: '8px' }}
                />
              </FormGroup>
            </Col>

            <Col md="3">
              <FormGroup>
                <Label className="font-weight-bold">End Date</Label>
                <Input 
                  type="date" 
                  value={endDate} 
                  onChange={(e) => setEndDate(e.target.value)} 
                  style={{ border: '1px solid black', borderRadius: '8px' }}
                />
              </FormGroup>
            </Col>
          </Row>
        </CardBody>
      </Card>

      {/* Table Section - Category Style */}
      <Card className="shadow-sm">
        <CardBody>
          <div className="table-responsive">
            <Table hover className="text-center align-middle">
              <thead className="thead-light"> {/* Yeh line Ticket Category jaisa banati hai */}
                <tr>
                  <th>S.No</th>
                  <th>Ticket ID</th>
                  <th>User Type</th>
                  <th>User Name</th>
                  <th>Create Date</th>
                  <th>Close Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7"><Spinner color="primary" /></td></tr>
                ) : filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td><strong>{item.ticketId}</strong></td>
                      <td>{item.userType}</td>
                      <td>{item.userName}</td>
                      <td>{item.createdAt?.split("T")[0]}</td>
                      <td>{item.closeDate ? item.closeDate.split("T")[0] : "-"}</td>
                      <td>
                        <Badge pill color={item.status === "Complete" ? "light-success" : "light-warning"}>
                          {item.status}
                        </Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="py-4 text-muted">No records found matching your filters.</td></tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default TicketReport;