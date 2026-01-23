// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Card, CardBody, Input, Row, Col, Button, Table, Modal,
// // //   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// // // } from "reactstrap";
// // // import { Eye, Edit, Trash2, Search, Download } from "react-feather";
// // // import axiosConfig from "../../axiosConfig";
// // // import Swal from "sweetalert2";

// // // // React 16 + jspdf 2.3.1 ke liye sahi imports
// // // import { jsPDF } from "jspdf";
// // // import "jspdf-autotable";

// // // const TicketCategory = () => {
// // //   const [rowData, setRowData] = useState([]);
// // //   const [filteredData, setFilteredData] = useState([]);
// // //   const [searchTerm, setSearchTerm] = useState("");
// // //   const [loading, setLoading] = useState(false);

// // //   const [modalAdd, setModalAdd] = useState(false);
// // //   const [modalView, setModalView] = useState(false);
// // //   const [modalEdit, setModalEdit] = useState(false);
  
// // //   const [newCategory, setNewCategory] = useState({ ticketCategory: "", note: "" });
// // //   const [editCategory, setEditCategory] = useState({ id: "", ticketCategory: "", note: "" });
// // //   const [selectedItem, setSelectedItem] = useState(null);

// // //   useEffect(() => {
// // //     fetchTicketCategories();
// // //   }, []);

// // //   const fetchTicketCategories = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const response = await axiosConfig.get("/ticket-category/getall");
// // //       const data = response.data.data || [];
// // //       setRowData(data);
// // //       setFilteredData(data);
// // //     } catch (error) {
// // //       console.error("GET ALL Error:", error);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // --- PDF EXPORT FUNCTION (Compatible with version 2.3.1) ---
// // //   const exportToPDF = () => {
// // //     const doc = new jsPDF();
// // //     const tableColumn = ["S.No", "Category Name", "Note"];
// // //     const tableRows = filteredData.map((item, index) => [
// // //       index + 1,
// // //       item.ticketCategory || "N/A",
// // //       item.note || "N/A",
// // //     ]);

// // //     // doc.autoTable use karna hai (import ke karan)
// // //     doc.autoTable({
// // //       head: [tableColumn],
// // //       body: tableRows,
// // //       startY: 20,
// // //       theme: 'grid',
// // //       headStyles: { fillColor: [0, 123, 255] }
// // //     });

// // //     doc.text("Ticket Category Report", 14, 15);
// // //     doc.save("Ticket_Category_List.pdf");
// // //   };

// // //   const toggleAdd = () => setModalAdd(!modalAdd);
// // //   const toggleView = () => setModalView(!modalView);
// // //   const toggleEdit = () => setModalEdit(!modalEdit);

// // //   const handleAddSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       await axiosConfig.post("/ticket-category/create-ticket-category", newCategory);
// // //       setNewCategory({ ticketCategory: "", note: "" });
// // //       toggleAdd();
// // //       fetchTicketCategories();
// // //       Swal.fire("Success!", "Category Created Successfully!", "success");
// // //     } catch (error) {
// // //       Swal.fire("Error!", "Failed to create category.", "error");
// // //     }
// // //   };

// // //   const handleEditClick = (item) => {
// // //     setEditCategory({
// // //       id: item._id,
// // //       ticketCategory: item.ticketCategory,
// // //       note: item.note
// // //     });
// // //     toggleEdit();
// // //   };

// // //   const handleEditSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       await axiosConfig.put(`/ticket-category/update/${editCategory.id}`, {
// // //         ticketCategory: editCategory.ticketCategory,
// // //         note: editCategory.note
// // //       });
// // //       toggleEdit();
// // //       fetchTicketCategories();
// // //       Swal.fire("Updated!", "Category Updated Successfully!", "success");
// // //     } catch (error) {
// // //       Swal.fire("Error!", "Update Failed!", "error");
// // //     }
// // //   };

// // //   const handleDelete = (id) => {
// // //     Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to delete this category?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonText: "Yes, delete it!",
// // //     }).then(async (result) => {
// // //       if (result.value) {
// // //         try {
// // //           await axiosConfig.delete(`/ticket-category/delete/${id}`);
// // //           Swal.fire("Deleted!", "Category has been deleted.", "success");
// // //           fetchTicketCategories();
// // //         } catch (error) {
// // //           Swal.fire("Error!", "Delete Failed", "error");
// // //         }
// // //       }
// // //     });
// // //   };

// // //   const handleViewDetails = async (id) => {
// // //     try {
// // //       const response = await axiosConfig.get(`/ticket-category/getById/${id}`);
// // //       setSelectedItem(response.data.data);
// // //       toggleView();
// // //     } catch (error) {
// // //       Swal.fire("Error!", "Could not fetch details", "error");
// // //     }
// // //   };

// // //   const handleSearch = (e) => {
// // //     const value = e.target.value.toLowerCase();
// // //     setSearchTerm(value);
// // //     const filtered = rowData.filter((item) =>
// // //       item.ticketCategory?.toLowerCase().includes(value) ||
// // //       item.note?.toLowerCase().includes(value)
// // //     );
// // //     setFilteredData(filtered);
// // //   };

// // //   return (
// // //     <div className="container-fluid mt-3">
// // //       <Row className="mb-3">
// // //         <Col sm="12" className="d-flex justify-content-between align-items-center">
// // //           <h3 className="text-primary fw-bold">Ticket Category</h3>
// // //           <div>
// // //             <Button color="danger" outline className="mr-1" onClick={exportToPDF}>
// // //               <Download size={15} /> Download PDF
// // //             </Button>
// // //             <Button color="primary" onClick={toggleAdd}>+ Create Category</Button>
// // //           </div>
// // //         </Col>
// // //       </Row>

// // //       <Card>
// // //         <CardBody>
// // //           <Row className="mb-3">
// // //             <Col md="4">
// // //               <div className="d-flex align-items-center border rounded px-2 bg-light">
// // //                 <Search size={18} className="text-muted" />
// // //                 <Input
// // //                   type="text"
// // //                   placeholder="Search..."
// // //                   className="border-0 bg-transparent shadow-none"
// // //                   value={searchTerm}
// // //                   onChange={handleSearch}
// // //                 />
// // //               </div>
// // //             </Col>
// // //           </Row>

// // //           <div className="table-responsive">
// // //             <Table hover className="text-center align-middle">
// // //               <thead className="thead-light">
// // //                 <tr>
// // //                   <th>S.No</th>
// // //                   <th>Category Name</th>
// // //                   <th>Note</th>
// // //                   <th>Actions</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {loading ? (
// // //                   <tr><td colSpan="4"><Spinner color="primary" /></td></tr>
// // //                 ) : filteredData.map((item, index) => (
// // //                     <tr key={item._id}>
// // //                       <td>{index + 1}</td>
// // //                       <td>{item.ticketCategory}</td>
// // //                       <td>{item.note || "-"}</td>
// // //                       <td>
// // //                         <Button color="flat-info" className="p-0 mr-1" onClick={() => handleViewDetails(item._id)}><Eye size={18} /></Button>
// // //                         <Button color="flat-primary" className="p-0 mr-1" onClick={() => handleEditClick(item)}><Edit size={18} /></Button>
// // //                         <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}><Trash2 size={18} /></Button>
// // //                       </td>
// // //                     </tr>
// // //                 ))}
// // //               </tbody>
// // //             </Table>
// // //           </div>
// // //         </CardBody>
// // //       </Card>

// // //       {/* Modals same as before... */}
// // //       <Modal isOpen={modalAdd} toggle={toggleAdd} centered>
// // //         <ModalHeader toggle={toggleAdd}>Add Category</ModalHeader>
// // //         <Form onSubmit={handleAddSubmit}>
// // //           <ModalBody>
// // //             <FormGroup><Label>Name</Label><Input required value={newCategory.ticketCategory} onChange={(e) => setNewCategory({...newCategory, ticketCategory: e.target.value})} /></FormGroup>
// // //             <FormGroup><Label>Note</Label><Input type="textarea" value={newCategory.note} onChange={(e) => setNewCategory({...newCategory, note: e.target.value})} /></FormGroup>
// // //           </ModalBody>
// // //           <ModalFooter><Button color="primary" type="submit">Save</Button></ModalFooter>
// // //         </Form>
// // //       </Modal>

// // //       <Modal isOpen={modalEdit} toggle={toggleEdit} centered>
// // //         <ModalHeader toggle={toggleEdit}>Edit Category</ModalHeader>
// // //         <Form onSubmit={handleEditSubmit}>
// // //           <ModalBody>
// // //             <FormGroup><Label>Name</Label><Input required value={editCategory.ticketCategory} onChange={(e) => setEditCategory({...editCategory, ticketCategory: e.target.value})} /></FormGroup>
// // //             <FormGroup><Label>Note</Label><Input type="textarea" value={editCategory.note} onChange={(e) => setEditCategory({...editCategory, note: e.target.value})} /></FormGroup>
// // //           </ModalBody>
// // //           <ModalFooter><Button color="success" type="submit">Update</Button></ModalFooter>
// // //         </Form>
// // //       </Modal>

// // //       <Modal isOpen={modalView} toggle={toggleView} centered>
// // //         <ModalHeader toggle={toggleView}>Details</ModalHeader>
// // //         <ModalBody>
// // //           {selectedItem && (
// // //             <div>
// // //               <p><strong>Name:</strong> {selectedItem.ticketCategory}</p>
// // //               <p><strong>Note:</strong> {selectedItem.note}</p>
// // //             </div>
// // //           )}
// // //         </ModalBody>
// // //       </Modal>
// // //     </div>
// // //   );
// // // };

// // // export default TicketCategory;
// // import React, { useState, useEffect } from "react";
// // import {
// //   Card, CardBody, Input, Row, Col, Button, Table, Modal,
// //   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// // } from "reactstrap";
// // import { Eye, Edit, Trash2, Search, Download, X } from "react-feather"; // Added X icon
// // import axiosConfig from "../../axiosConfig";
// // import Swal from "sweetalert2";
// // import { jsPDF } from "jspdf";
// // import "jspdf-autotable";

// // const TicketCategory = () => {
// //   const [rowData, setRowData] = useState([]);
// //   const [filteredData, setFilteredData] = useState([]);
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   // Modals state
// //   const [modalAdd, setModalAdd] = useState(false);
// //   const [modalEdit, setModalEdit] = useState(false);
// //   const [modalView, setModalView] = useState(false);

// //   // Form states
// //   const [newCategory, setNewCategory] = useState({ ticketCategory: "", note: "" });
// //   const [editCategory, setEditCategory] = useState({ id: "", ticketCategory: "", note: "" });
// //   const [selectedItem, setSelectedItem] = useState(null);

// //   useEffect(() => {
// //     fetchTicketCategories();
// //   }, []);

// //   // 1. GET ALL API
// //   const fetchTicketCategories = async () => {
// //     setLoading(true);
// //     try {
// //       const response = await axiosConfig.get("/ticket-category/getall");
// //       const data = response.data.data || [];
// //       setRowData(data);
// //       setFilteredData(data);
// //     } catch (error) {
// //       console.error("Fetch Error:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // 2. CREATE API
// //   const handleAddSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await axiosConfig.post("/ticket-category/create-ticket-category", newCategory);
// //       Swal.fire("Success!", "Category Created Successfully!", "success");
// //       setNewCategory({ ticketCategory: "", note: "" });
// //       setModalAdd(false);
// //       fetchTicketCategories();
// //     } catch (error) {
// //       Swal.fire("Error!", "Failed to create category.", "error");
// //     }
// //   };

// //   // 3. GET BY ID (View)
// //   const handleViewClick = async (id) => {
// //     try {
// //       const response = await axiosConfig.get(`/ticket-category/getById/${id}`);
// //       setSelectedItem(response.data.data);
// //       setModalView(true);
// //     } catch (error) {
// //       Swal.fire("Error!", "Could not fetch details", "error");
// //     }
// //   };

// //   // 4. UPDATE API
// //   const handleEditClick = (item) => {
// //     setEditCategory({
// //       id: item._id,
// //       ticketCategory: item.ticketCategory,
// //       note: item.note
// //     });
// //     setModalEdit(true);
// //   };

// //   const handleEditSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await axiosConfig.put(`/ticket-category/update/${editCategory.id}`, {
// //         ticketCategory: editCategory.ticketCategory,
// //         note: editCategory.note
// //       });
// //       Swal.fire("Updated!", "Category Updated Successfully!", "success");
// //       setModalEdit(false);
// //       fetchTicketCategories();
// //     } catch (error) {
// //       Swal.fire("Error!", "Update Failed!", "error");
// //     }
// //   };

// //   // 5. DELETE API
// //   const handleDelete = (id) => {
// //     Swal.fire({
// //       title: "Are you sure?",
// //       text: "You won't be able to revert this!",
// //       icon: "warning",
// //       showCancelButton: true,
// //       confirmButtonColor: "#3085d6",
// //       cancelButtonColor: "#d33",
// //       confirmButtonText: "Yes, delete it!"
// //     }).then(async (result) => {
// //       if (result.isConfirmed) {
// //         try {
// //           await axiosConfig.delete(`/ticket-category/delete/${id}`);
// //           Swal.fire("Deleted!", "Category has been deleted.", "success");
// //           fetchTicketCategories();
// //         } catch (error) {
// //           Swal.fire("Error!", "Delete Failed", "error");
// //         }
// //       }
// //     });
// //   };

// //   // --- Search Logic ---
// //   const handleSearch = (e) => {
// //     const value = e.target.value.toLowerCase();
// //     setSearchTerm(value);
// //     const filtered = rowData.filter((item) =>
// //       item.ticketCategory?.toLowerCase().includes(value) ||
// //       item.note?.toLowerCase().includes(value)
// //     );
// //     setFilteredData(filtered);
// //   };

// //   const clearSearch = () => {
// //     setSearchTerm("");
// //     setFilteredData(rowData);
// //   };

// //   // PDF Export
// //   const exportToPDF = () => {
// //     const doc = new jsPDF();
// //     const tableColumn = ["S.No", "Category Name", "Note"];
// //     const tableRows = filteredData.map((item, index) => [
// //       index + 1,
// //       item.ticketCategory || "N/A",
// //       item.note || "N/A",
// //     ]);

// //     doc.text("Ticket Category List", 14, 15);
// //     doc.autoTable({
// //       head: [tableColumn],
// //       body: tableRows,
// //       startY: 20,
// //     });
// //     doc.save("Ticket_Categories.pdf");
// //   };

// //   return (
// //     <div className="container-fluid mt-3">
// //       {/* Header Section */}
// //       <Row className="mb-3">
// //         <Col sm="12" className="d-flex justify-content-between align-items-center">
// //           <h3 className="text-primary fw-bold">Ticket Category</h3>
// //           <div>
// //             <Button color="danger" outline className="mr-2" onClick={exportToPDF}>
// //               <Download size={15} /> Export PDF
// //             </Button>
// //             <Button color="primary" onClick={() => setModalAdd(true)}>+ Create Category</Button>
// //           </div>
// //         </Col>
// //       </Row>

// //       <Card className="shadow-sm">
// //         <CardBody>
// //           {/* --- IMPROVED SEARCH BAR --- */}
// //           <Row className="mb-4">
// //             <Col md="5">
// //               <Label className="font-weight-bold" style={{ fontSize: '12px', color: '#5e5873', textTransform: 'uppercase' }}>
// //                 Filter Categories
// //               </Label>
// //               <div className="d-flex align-items-center" 
// //                    style={{ 
// //                      backgroundColor: 'white', 
// //                      border: '1px solid black', 
// //                      borderRadius: '8px', 
// //                      padding: '5px 15px',
// //                      boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
// //                    }}>
// //                 <Search size={16} className="text-muted mr-2" />
// //                 <Input
// //                   type="text"
// //                   placeholder="Search Category Name or Note..."
// //                   className="border-0 shadow-none bg-transparent"
// //                   style={{ height: '35px', fontSize: '14px' }}
// //                   value={searchTerm}
// //                   onChange={handleSearch}
// //                 />
// //                 {searchTerm && (
// //                   <X 
// //                     size={18} 
// //                     className="text-muted" 
// //                     onClick={clearSearch} 
// //                     style={{ cursor: 'pointer' }}
// //                   />
// //                 )}
// //               </div>
// //             </Col>
// //           </Row>

// //           {/* Table remains exactly as before */}
// //           <div className="table-responsive">
// //             <Table hover className="text-center align-middle">
// //               <thead className="thead-light">
// //                 <tr>
// //                   <th>S.No</th>
// //                   <th>Category Name</th>
// //                   <th>Note</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {loading ? (
// //                   <tr><td colSpan="4"><Spinner color="primary" /></td></tr>
// //                 ) : filteredData.length > 0 ? (
// //                   filteredData.map((item, index) => (
// //                     <tr key={item._id}>
// //                       <td>{index + 1}</td>
// //                       <td>{item.ticketCategory}</td>
// //                       <td>{item.note || "-"}</td>
// //                       <td>
// //                         <Button color="flat-info" className="p-0 mr-2" onClick={() => handleViewClick(item._id)}>
// //                           <Eye size={18} className="text-info" />
// //                         </Button>
// //                         <Button color="flat-primary" className="p-0 mr-2" onClick={() => handleEditClick(item)}>
// //                           <Edit size={18} className="text-primary" />
// //                         </Button>
// //                         <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}>
// //                           <Trash2 size={18} className="text-danger" />
// //                         </Button>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 ) : (
// //                   <tr><td colSpan="4">No Data Found</td></tr>
// //                 )}
// //               </tbody>
// //             </Table>
// //           </div>
// //         </CardBody>
// //       </Card>

// //       {/* --- MODALS (Same as before) --- */}
// //       <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
// //         <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add New Category</ModalHeader>
// //         <Form onSubmit={handleAddSubmit}>
// //           <ModalBody>
// //             <FormGroup>
// //               <Label>Category Name</Label>
// //               <Input required type="text" placeholder="Enter Category Name" value={newCategory.ticketCategory} onChange={(e) => setNewCategory({...newCategory, ticketCategory: e.target.value})} />
// //             </FormGroup>
// //             <FormGroup>
// //               <Label>Note</Label>
// //               <Input type="textarea" placeholder="Enter Note" value={newCategory.note} onChange={(e) => setNewCategory({...newCategory, note: e.target.value})} />
// //             </FormGroup>
// //           </ModalBody>
// //           <ModalFooter><Button color="primary" type="submit">Save Category</Button></ModalFooter>
// //         </Form>
// //       </Modal>

// //       <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
// //         <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit Category</ModalHeader>
// //         <Form onSubmit={handleEditSubmit}>
// //           <ModalBody>
// //             <FormGroup>
// //               <Label>Category Name</Label>
// //               <Input required value={editCategory.ticketCategory} onChange={(e) => setEditCategory({...editCategory, ticketCategory: e.target.value})} />
// //             </FormGroup>
// //             <FormGroup>
// //               <Label>Note</Label>
// //               <Input type="textarea" value={editCategory.note} onChange={(e) => setEditCategory({...editCategory, note: e.target.value})} />
// //             </FormGroup>
// //           </ModalBody>
// //           <ModalFooter><Button color="success" type="submit">Update Category</Button></ModalFooter>
// //         </Form>
// //       </Modal>

// //       <Modal isOpen={modalView} toggle={() => setModalView(!modalView)} centered>
// //         <ModalHeader toggle={() => setModalView(!modalView)}>Category Details</ModalHeader>
// //         <ModalBody>
// //           {selectedItem && (
// //             <div className="p-2">
// //               <p><strong>Category Name:</strong> {selectedItem.ticketCategory}</p>
// //               <p><strong>Note:</strong> {selectedItem.note || "No note available"}</p>
// //             </div>
// //           )}
// //         </ModalBody>
// //       </Modal>
// //     </div>
// //   );
// // };

// // export default TicketCategory;

// import React, { useState, useEffect } from "react";
// import {
//   Card, CardBody, Input, Row, Col, Button, Table, Modal,
//   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// } from "reactstrap";
// import { Eye, Edit, Trash2, Search, Download, X } from "react-feather";
// import axiosConfig from "../../axiosConfig";
// import Swal from "sweetalert2";
// import * as XLSX from "xlsx"; // PDF ki jagah XLSX import kiya

// const TicketCategory = () => {
//   const [rowData, setRowData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Modals state
//   const [modalAdd, setModalAdd] = useState(false);
//   const [modalEdit, setModalEdit] = useState(false);
//   const [modalView, setModalView] = useState(false);

//   // Form states
//   const [newCategory, setNewCategory] = useState({ ticketCategory: "", note: "" });
//   const [editCategory, setEditCategory] = useState({ id: "", ticketCategory: "", note: "" });
//   const [selectedItem, setSelectedItem] = useState(null);

//   useEffect(() => {
//     fetchTicketCategories();
//   }, []);

//   // 1. GET ALL API
//   const fetchTicketCategories = async () => {
//     setLoading(true);
//     try {
//       const response = await axiosConfig.get("/ticket-category/getall");
//       const data = response.data.data || [];
//       setRowData(data);
//       setFilteredData(data);
//     } catch (error) {
//       console.error("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 2. CREATE API
//   const handleAddSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axiosConfig.post("/ticket-category/create-ticket-category", newCategory);
//       Swal.fire("Success!", "Category Created Successfully!", "success");
//       setNewCategory({ ticketCategory: "", note: "" });
//       setModalAdd(false);
//       fetchTicketCategories();
//     } catch (error) {
//       Swal.fire("Error!", "Failed to create category.", "error");
//     }
//   };

//   // 3. GET BY ID (View)
//   const handleViewClick = async (id) => {
//     try {
//       const response = await axiosConfig.get(`/ticket-category/getById/${id}`);
//       setSelectedItem(response.data.data);
//       setModalView(true);
//     } catch (error) {
//       Swal.fire("Error!", "Could not fetch details", "error");
//     }
//   };

//   // 4. UPDATE API
//   const handleEditClick = (item) => {
//     setEditCategory({
//       id: item._id,
//       ticketCategory: item.ticketCategory,
//       note: item.note
//     });
//     setModalEdit(true);
//   };

//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axiosConfig.put(`/ticket-category/update/${editCategory.id}`, {
//         ticketCategory: editCategory.ticketCategory,
//         note: editCategory.note
//       });
//       Swal.fire("Updated!", "Category Updated Successfully!", "success");
//       setModalEdit(false);
//       fetchTicketCategories();
//     } catch (error) {
//       Swal.fire("Error!", "Update Failed!", "error");
//     }
//   };

//   // 5. DELETE API
//   const handleDelete = (id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!"
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await axiosConfig.delete(`/ticket-category/delete/${id}`);
//           Swal.fire("Deleted!", "Category has been deleted.", "success");
//           fetchTicketCategories();
//         } catch (error) {
//           Swal.fire("Error!", "Delete Failed", "error");
//         }
//       }
//     });
//   };

//   // --- Search Logic ---
//   const handleSearch = (e) => {
//     const value = e.target.value.toLowerCase();
//     setSearchTerm(value);
//     const filtered = rowData.filter((item) =>
//       item.ticketCategory?.toLowerCase().includes(value) ||
//       item.note?.toLowerCase().includes(value)
//     );
//     setFilteredData(filtered);
//   };

//   const clearSearch = () => {
//     setSearchTerm("");
//     setFilteredData(rowData);
//   };

//   // --- EXCEL Export Logic (Sari fields jo create/edit mein hain) ---
//   const exportToExcel = () => {
//     const dataToExport = filteredData.map((item, index) => ({
//       "S.No": index + 1,
//       "Category Name": item.ticketCategory || "N/A",
//       "Note": item.note || "N/A",
//     }));

//     const worksheet = XLSX.utils.json_to_sheet(dataToExport);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Ticket Categories");
//     XLSX.writeFile(workbook, "Ticket_Category_List.xlsx");
//   };

//   return (
//     <div className="container-fluid mt-3">
//       {/* Header Section */}
//       <Row className="mb-3">
//         <Col sm="12" className="d-flex justify-content-between align-items-center">
//           <h3 className="text-primary fw-bold">Ticket Category</h3>
//           <div>
//             {/* UI same rakha hai, bas color success (Green) kiya excel ke liye */}
//             <Button color="success" outline className="mr-2" onClick={exportToExcel}>
//               <Download size={15} /> Export CSV
//             </Button>
//             <Button color="primary" onClick={() => setModalAdd(true)}>+ Create Category</Button>
//           </div>
//         </Col>
//       </Row>

//       <Card className="shadow-sm">
//         <CardBody>
//           {/* --- SEARCH BAR --- */}
//           <Row className="mb-4">
//             <Col md="5">
//               <Label className="font-weight-bold" style={{ fontSize: '12px', color: '#5e5873', textTransform: 'uppercase' }}>
//                 Filter Categories
//               </Label>
//               <div className="d-flex align-items-center" 
//                    style={{ 
//                      backgroundColor: 'white', 
//                      border: '1px solid black', 
//                      borderRadius: '8px', 
//                      padding: '5px 15px',
//                      boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
//                    }}>
//                 <Search size={16} className="text-muted mr-2" />
//                 <Input
//                   type="text"
//                   placeholder="Search Category Name or Note..."
//                   className="border-0 shadow-none bg-transparent"
//                   style={{ height: '35px', fontSize: '14px' }}
//                   value={searchTerm}
//                   onChange={handleSearch}
//                 />
//                 {searchTerm && (
//                   <X 
//                     size={18} 
//                     className="text-muted" 
//                     onClick={clearSearch} 
//                     style={{ cursor: 'pointer' }}
//                   />
//                 )}
//               </div>
//             </Col>
//           </Row>

//           <div className="table-responsive">
//             <Table hover className="text-center align-middle">
//               <thead className="thead-light">
//                 <tr>
//                   <th>S.No</th>
//                   <th>Category Name</th>
//                   <th>Note</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loading ? (
//                   <tr><td colSpan="4"><Spinner color="primary" /></td></tr>
//                 ) : filteredData.length > 0 ? (
//                   filteredData.map((item, index) => (
//                     <tr key={item._id}>
//                       <td>{index + 1}</td>
//                       <td>{item.ticketCategory}</td>
//                       <td>{item.note || "-"}</td>
//                       <td>
//                         <Button color="flat-info" className="p-0 mr-2" onClick={() => handleViewClick(item._id)}>
//                           <Eye size={18} className="text-info" />
//                         </Button>
//                         <Button color="flat-primary" className="p-0 mr-2" onClick={() => handleEditClick(item)}>
//                           <Edit size={18} className="text-primary" />
//                         </Button>
//                         <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}>
//                           <Trash2 size={18} className="text-danger" />
//                         </Button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr><td colSpan="4">No Data Found</td></tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </CardBody>
//       </Card>

//       {/* --- MODALS --- */}
//       <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
//         <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add New Category</ModalHeader>
//         <Form onSubmit={handleAddSubmit}>
//           <ModalBody>
//             <FormGroup>
//               <Label>Category Name</Label>
//               <Input required type="text" placeholder="Enter Category Name" value={newCategory.ticketCategory} onChange={(e) => setNewCategory({...newCategory, ticketCategory: e.target.value})} />
//             </FormGroup>
//             <FormGroup>
//               <Label>Note</Label>
//               <Input type="textarea" placeholder="Enter Note" value={newCategory.note} onChange={(e) => setNewCategory({...newCategory, note: e.target.value})} />
//             </FormGroup>
//           </ModalBody>
//           <ModalFooter><Button color="primary" type="submit">Save Category</Button></ModalFooter>
//         </Form>
//       </Modal>

//       <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
//         <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit Category</ModalHeader>
//         <Form onSubmit={handleEditSubmit}>
//           <ModalBody>
//             <FormGroup>
//               <Label>Category Name</Label>
//               <Input required value={editCategory.ticketCategory} onChange={(e) => setEditCategory({...editCategory, ticketCategory: e.target.value})} />
//             </FormGroup>
//             <FormGroup>
//               <Label>Note</Label>
//               <Input type="textarea" value={editCategory.note} onChange={(e) => setEditCategory({...editCategory, note: e.target.value})} />
//             </FormGroup>
//           </ModalBody>
//           <ModalFooter><Button color="success" type="submit">Update Category</Button></ModalFooter>
//         </Form>
//       </Modal>

//       <Modal isOpen={modalView} toggle={() => setModalView(!modalView)} centered>
//         <ModalHeader toggle={() => setModalView(!modalView)}>Category Details</ModalHeader>
//         <ModalBody>
//           {selectedItem && (
//             <div className="p-2">
//               <p><strong>Category Name:</strong> {selectedItem.ticketCategory}</p>
//               <p><strong>Note:</strong> {selectedItem.note || "No note available"}</p>
//             </div>
//           )}
//         </ModalBody>
//       </Modal>
//     </div>
//   );
// };

// export default TicketCategory;


import React, { useState, useEffect } from "react";
import {
  Card, CardBody, Input, Row, Col, Button, Table, Modal,
  ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
} from "reactstrap";
import { Eye, Edit, Trash2, Search, Download, X } from "react-feather";
import axiosConfig from "../../axiosConfig";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";

const TicketCategory = () => {
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const [modalAdd, setModalAdd] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalView, setModalView] = useState(false);

  const [newCategory, setNewCategory] = useState({ ticketCategory: "", note: "" });
  const [editCategory, setEditCategory] = useState({ id: "", ticketCategory: "", note: "" });
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchTicketCategories();
  }, []);

  // 1. GET ALL API
  const fetchTicketCategories = async () => {
    setLoading(true);
    try {
      const response = await axiosConfig.get("/ticket-category/getall");
      const data = response.data.data || [];
      console.log("GET ALL CATEGORIES RESPONSE:", response.data);
      setRowData(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. CREATE API
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    console.log("CREATE CATEGORY PAYLOAD:", newCategory);
    try {
      const res = await axiosConfig.post("/ticket-category/create", newCategory);
      console.log("CREATE CATEGORY RESPONSE:", res.data);
      Swal.fire("Success!", "Category Created Successfully!", "success");
      setNewCategory({ ticketCategory: "", note: "" });
      setModalAdd(false);
      fetchTicketCategories();
    } catch (error) {
      Swal.fire("Error!", "Failed to create category.", "error");
    }
  };

  // 3. GET BY ID (View)
  const handleViewClick = async (id) => {
    console.log("GET BY ID PARAMETER (ID):", id);
    try {
      const response = await axiosConfig.get(`/ticket-category/getById/${id}`);
      console.log("GET BY ID RESPONSE DATA:", response.data);
      setSelectedItem(response.data.data);
      setModalView(true);
    } catch (error) {
      Swal.fire("Error!", "Could not fetch details", "error");
    }
  };

  // 4. UPDATE API
  const handleEditClick = (item) => {
    setEditCategory({
      id: item._id,
      ticketCategory: item.ticketCategory,
      note: item.note
    });
    setModalEdit(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ticketCategory: editCategory.ticketCategory,
      note: editCategory.note
    };
    console.log("UPDATE CATEGORY ID:", editCategory.id);
    console.log("UPDATE CATEGORY PAYLOAD:", payload);
    try {
      const res = await axiosConfig.put(`/ticket-category/update/${editCategory.id}`, payload);
      console.log("UPDATE CATEGORY RESPONSE:", res.data);
      Swal.fire("Updated!", "Category Updated Successfully!", "success");
      setModalEdit(false);
      fetchTicketCategories();
    } catch (error) {
      Swal.fire("Error!", "Update Failed!", "error");
    }
  };

  // 5. DELETE API
  const handleDelete = (id) => {
    console.log("DELETE CATEGORY PARAMETER (ID):", id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosConfig.delete(`/ticket-category/delete/${id}`);
          console.log("DELETE CATEGORY RESPONSE:", res.data);
          Swal.fire("Deleted!", "Category has been deleted.", "success");
          fetchTicketCategories();
        } catch (error) {
          Swal.fire("Error!", "Delete Failed", "error");
        }
      }
    });
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = rowData.filter((item) =>
      item.ticketCategory?.toLowerCase().includes(value) ||
      item.note?.toLowerCase().includes(value)
    );
    setFilteredData(filtered);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredData(rowData);
  };

  const exportToExcel = () => {
    const dataToExport = filteredData.map((item, index) => ({
      "S.No": index + 1,
      "Category Name": item.ticketCategory || "N/A",
      "Note": item.note || "N/A",
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Ticket Categories");
    XLSX.writeFile(workbook, "Ticket_Category_List.xlsx");
  };

  return (
    <div className="container-fluid mt-3">
      <Row className="mb-3">
        <Col sm="12" className="d-flex justify-content-between align-items-center">
          <h3 className="text-primary fw-bold">Ticket Category</h3>
          <div>
            <Button color="success" outline className="mr-2" onClick={exportToExcel}>
              <Download size={15} /> Export CSV
            </Button>
            <Button color="primary" onClick={() => setModalAdd(true)}>+ Create Category</Button>
          </div>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <CardBody>
          <Row className="mb-4">
            <Col md="5">
              <Label className="font-weight-bold" style={{ fontSize: '12px', color: '#5e5873', textTransform: 'uppercase' }}>Filter Categories</Label>
              <div className="d-flex align-items-center" style={{ backgroundColor: 'white', border: '1px solid black', borderRadius: '8px', padding: '5px 15px' }}>
                <Search size={16} className="text-muted mr-2" />
                <Input type="text" placeholder="Search Category Name or Note..." className="border-0 shadow-none bg-transparent" value={searchTerm} onChange={handleSearch} />
                {searchTerm && <X size={18} className="text-muted cursor-pointer" onClick={clearSearch} />}
              </div>
            </Col>
          </Row>

          <div className="table-responsive">
            <Table hover className="text-center align-middle">
              <thead className="thead-light">
                <tr><th>S.No</th><th>Category Name</th><th>Note</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="4"><Spinner color="primary" /></td></tr>
                ) : filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>{item.ticketCategory}</td>
                      <td>{item.note || "-"}</td>
                      <td>
                        <Button color="flat-info" className="p-0 mr-2" onClick={() => handleViewClick(item._id)}><Eye size={18} className="text-info" /></Button>
                        <Button color="flat-primary" className="p-0 mr-2" onClick={() => handleEditClick(item)}><Edit size={18} className="text-primary" /></Button>
                        <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}><Trash2 size={18} className="text-danger" /></Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="4">No Data Found</td></tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
        <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add New Category</ModalHeader>
        <Form onSubmit={handleAddSubmit}>
          <ModalBody>
            <FormGroup><Label>Category Name</Label><Input required type="text" placeholder="Enter Category Name" value={newCategory.ticketCategory} onChange={(e) => setNewCategory({...newCategory, ticketCategory: e.target.value})} /></FormGroup>
            <FormGroup><Label>Note</Label><Input type="textarea" placeholder="Enter Note" value={newCategory.note} onChange={(e) => setNewCategory({...newCategory, note: e.target.value})} /></FormGroup>
          </ModalBody>
          <ModalFooter><Button color="primary" type="submit">Save Category</Button></ModalFooter>
        </Form>
      </Modal>

      <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
        <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit Category</ModalHeader>
        <Form onSubmit={handleEditSubmit}>
          <ModalBody>
            <FormGroup><Label>Category Name</Label><Input required value={editCategory.ticketCategory} onChange={(e) => setEditCategory({...editCategory, ticketCategory: e.target.value})} /></FormGroup>
            <FormGroup><Label>Note</Label><Input type="textarea" value={editCategory.note} onChange={(e) => setEditCategory({...editCategory, note: e.target.value})} /></FormGroup>
          </ModalBody>
          <ModalFooter><Button color="success" type="submit">Update Category</Button></ModalFooter>
        </Form>
      </Modal>

      <Modal isOpen={modalView} toggle={() => setModalView(!modalView)} centered>
        <ModalHeader toggle={() => setModalView(!modalView)}>Category Details</ModalHeader>
        <ModalBody>
          {selectedItem && (
            <div className="p-2">
              <p><strong>Category Name:</strong> {selectedItem.ticketCategory}</p>
              <p><strong>Note:</strong> {selectedItem.note || "No note available"}</p>
            </div>
          )}
        </ModalBody>
      </Modal>
    </div>
  );
};

export default TicketCategory;