// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Card, CardBody, Input, Row, Col, Button, Table, Modal,
// // //   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// // // } from "reactstrap";
// // // import { Eye, Edit, Trash2, Search, Download, X } from "react-feather";
// // // import axiosConfig from "../../axiosConfig";
// // // import Swal from "sweetalert2";
// // // import * as XLSX from "xlsx";

// // // const TicketSubCategory = () => {
// // //   const [rowData, setRowData] = useState([]);
// // //   const [filteredData, setFilteredData] = useState([]);
// // //   const [parentCategories, setParentCategories] = useState([]); // Category dropdown ke liye
// // //   const [searchTerm, setSearchTerm] = useState("");
// // //   const [loading, setLoading] = useState(false);

// // //   const [modalAdd, setModalAdd] = useState(false);
// // //   const [modalEdit, setModalEdit] = useState(false);
// // //   const [modalView, setModalView] = useState(false);

// // //   // Parameter keys as per your table: AdminTicketCategoryId, adminTicketSubCategory, note
// // //   const [newSubCategory, setNewSubCategory] = useState({
// // //     AdminTicketCategoryId: "",
// // //     adminTicketSubCategory: "",
// // //     note: ""
// // //   });

// // //   const [editSubCategory, setEditSubCategory] = useState({
// // //     id: "",
// // //     adminTicketSubCategory: "",
// // //     note: ""
// // //   });

// // //   const [selectedItem, setSelectedItem] = useState(null);

// // //   useEffect(() => {
// // //     fetchSubCategories();
// // //     fetchParentCategories();
// // //   }, []);

// // //   // PARENT CATEGORY FETCH (Dropdown ke liye)
// // //   const fetchParentCategories = async () => {
// // //     try {
// // //       const res = await axiosConfig.get("/ticket-category/getall");
// // //       setParentCategories(res.data.data || []);
// // //     } catch (e) { console.error("Parent Category Fetch Error", e); }
// // //   };

// // //   // 1. GET ALL API: /ticket-subcategory/getall
// // //   const fetchSubCategories = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const response = await axiosConfig.get("/ticket-subcategory/getall");
// // //       const data = response.data.data || [];
// // //       setRowData(data);
// // //       setFilteredData(data);
// // //     } catch (error) {
// // //       console.error("Fetch Error:", error);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // 2. CREATE API: /ticket-category/create
// // //   const handleAddSubmit = async (e) => {
// // //     e.preventDefault();
// // //     console.log("Create Payload:", newSubCategory); // Debugging ke liye
// // //     try {
// // //       const res = await axiosConfig.post("/ticket-category/create", newSubCategory);
// // //       Swal.fire("Success!", "SubCategory Created Successfully!", "success");
// // //       setNewSubCategory({ AdminTicketCategoryId: "", adminTicketSubCategory: "", note: "" });
// // //       setModalAdd(false);
// // //       fetchSubCategories();
// // //     } catch (error) {
// // //       console.error("Create Error Detail:", error.response?.data);
// // //       Swal.fire("Error!", error.response?.data?.message || "Failed to create subcategory.", "error");
// // //     }
// // //   };

// // //   // 3. GET BY ID: /ticket-subcategory/getById/:id
// // //   const handleViewClick = async (id) => {
// // //     try {
// // //       const response = await axiosConfig.get(`/ticket-subcategory/getById/${id}`);
// // //       setSelectedItem(response.data.data);
// // //       setModalView(true);
// // //     } catch (error) {
// // //       Swal.fire("Error!", "Could not fetch details", "error");
// // //     }
// // //   };

// // //   // 4. UPDATE API: /ticket-subcategory/update/:id
// // //   const handleEditClick = (item) => {
// // //     setEditSubCategory({
// // //       id: item._id,
// // //       adminTicketSubCategory: item.adminTicketSubCategory,
// // //       note: item.note
// // //     });
// // //     setModalEdit(true);
// // //   };

// // //   const handleEditSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const payload = {
// // //       adminTicketSubCategory: editSubCategory.adminTicketSubCategory,
// // //       note: editSubCategory.note
// // //     };
// // //     try {
// // //       await axiosConfig.put(`/ticket-subcategory/update/${editSubCategory.id}`, payload);
// // //       Swal.fire("Updated!", "SubCategory Updated Successfully!", "success");
// // //       setModalEdit(false);
// // //       fetchSubCategories();
// // //     } catch (error) {
// // //       Swal.fire("Error!", "Update Failed!", "error");
// // //     }
// // //   };

// // //   // 5. DELETE API: /ticket-subcategory/delete/:id
// // //   const handleDelete = (id) => {
// // //     Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You won't be able to revert this!",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#d33",
// // //       confirmButtonText: "Yes, delete it!"
// // //     }).then(async (result) => {
// // //       if (result.isConfirmed) {
// // //         try {
// // //           await axiosConfig.delete(`/ticket-subcategory/delete/${id}`);
// // //           Swal.fire("Deleted!", "SubCategory has been deleted.", "success");
// // //           fetchSubCategories();
// // //         } catch (error) {
// // //           Swal.fire("Error!", "Delete Failed", "error");
// // //         }
// // //       }
// // //     });
// // //   };

// // //   const handleSearch = (e) => {
// // //     const value = e.target.value.toLowerCase();
// // //     setSearchTerm(value);
// // //     const filtered = rowData.filter((item) =>
// // //       item.adminTicketSubCategory?.toLowerCase().includes(value) ||
// // //       item.note?.toLowerCase().includes(value)
// // //     );
// // //     setFilteredData(filtered);
// // //   };

// // //   const clearSearch = () => {
// // //     setSearchTerm("");
// // //     setFilteredData(rowData);
// // //   };

// // //   const exportToExcel = () => {
// // //     const dataToExport = filteredData.map((item, index) => ({
// // //       "S.No": index + 1,
// // //       "SubCategory Name": item.adminTicketSubCategory || "N/A",
// // //       "Note": item.note || "N/A",
// // //     }));
// // //     const worksheet = XLSX.utils.json_to_sheet(dataToExport);
// // //     const workbook = XLSX.utils.book_new();
// // //     XLSX.utils.book_append_sheet(workbook, worksheet, "SubCategories");
// // //     XLSX.writeFile(workbook, "Ticket_SubCategory_List.xlsx");
// // //   };

// // //   return (
// // //     <div className="container-fluid mt-3">
// // //       <Row className="mb-3">
// // //         <Col sm="12" className="d-flex justify-content-between align-items-center">
// // //           <h3 className="text-primary fw-bold">Ticket SubCategory</h3>
// // //           <div>
// // //             <Button color="success" outline className="mr-2" onClick={exportToExcel}>
// // //               <Download size={15} /> Export Excel
// // //             </Button>
// // //             <Button color="primary" onClick={() => setModalAdd(true)}>+ Create SubCategory</Button>
// // //           </div>
// // //         </Col>
// // //       </Row>

// // //       <Card className="shadow-sm">
// // //         <CardBody>
// // //           <Row className="mb-4">
// // //             <Col md="5">
// // //               <Label className="font-weight-bold" style={{ fontSize: '12px', color: '#5e5873', textTransform: 'uppercase' }}>Filter SubCategories</Label>
// // //               <div className="d-flex align-items-center" style={{ backgroundColor: 'white', border: '1px solid black', borderRadius: '8px', padding: '5px 15px' }}>
// // //                 <Search size={16} className="text-muted mr-2" />
// // //                 <Input type="text" placeholder="Search SubCategory or Note..." className="border-0 shadow-none bg-transparent" value={searchTerm} onChange={handleSearch} />
// // //                 {searchTerm && <X size={18} className="text-muted cursor-pointer" onClick={clearSearch} />}
// // //               </div>
// // //             </Col>
// // //           </Row>

// // //           <div className="table-responsive">
// // //             <Table hover className="text-center align-middle">
// // //               <thead className="thead-light">
// // //                 <tr><th>S.No</th><th>SubCategory Name</th><th>Note</th><th>Actions</th></tr>
// // //               </thead>
// // //               <tbody>
// // //                 {loading ? (
// // //                   <tr><td colSpan="4"><Spinner color="primary" /></td></tr>
// // //                 ) : filteredData.length > 0 ? (
// // //                   filteredData.map((item, index) => (
// // //                     <tr key={item._id}>
// // //                       <td>{index + 1}</td>
// // //                       <td>{item.adminTicketSubCategory}</td>
// // //                       <td>{item.note || "-"}</td>
// // //                       <td>
// // //                         <Button color="flat-info" className="p-0 mr-2" onClick={() => handleViewClick(item._id)}><Eye size={18} className="text-info" /></Button>
// // //                         <Button color="flat-primary" className="p-0 mr-2" onClick={() => handleEditClick(item)}><Edit size={18} className="text-primary" /></Button>
// // //                         <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}><Trash2 size={18} className="text-danger" /></Button>
// // //                       </td>
// // //                     </tr>
// // //                   ))
// // //                 ) : (
// // //                   <tr><td colSpan="4">No Data Found</td></tr>
// // //                 )}
// // //               </tbody>
// // //             </Table>
// // //           </div>
// // //         </CardBody>
// // //       </Card>

// // //       {/* CREATE MODAL */}
// // //       <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
// // //         <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add New SubCategory</ModalHeader>
// // //         <Form onSubmit={handleAddSubmit}>
// // //           <ModalBody>
// // //             <FormGroup>
// // //                 <Label>Select Parent Category</Label>
// // //                 <Input required type="select" value={newSubCategory.AdminTicketCategoryId} onChange={(e) => setNewSubCategory({...newSubCategory, AdminTicketCategoryId: e.target.value})}>
// // //                     <option value="">--Select Parent Category--</option>
// // //                     {parentCategories.map(cat => <option key={cat._id} value={cat._id}>{cat.ticketCategory}</option>)}
// // //                 </Input>
// // //             </FormGroup>
// // //             <FormGroup>
// // //                 <Label>SubCategory Name</Label>
// // //                 <Input required type="text" placeholder="Enter SubCategory Name" value={newSubCategory.adminTicketSubCategory} onChange={(e) => setNewSubCategory({...newSubCategory, adminTicketSubCategory: e.target.value})} />
// // //             </FormGroup>
// // //             <FormGroup>
// // //                 <Label>Note</Label>
// // //                 <Input type="textarea" placeholder="Enter Note" value={newSubCategory.note} onChange={(e) => setNewSubCategory({...newSubCategory, note: e.target.value})} />
// // //             </FormGroup>
// // //           </ModalBody>
// // //           <ModalFooter><Button color="primary" type="submit">Save SubCategory</Button></ModalFooter>
// // //         </Form>
// // //       </Modal>

// // //       {/* EDIT MODAL */}
// // //       <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
// // //         <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit SubCategory</ModalHeader>
// // //         <Form onSubmit={handleEditSubmit}>
// // //           <ModalBody>
// // //             <FormGroup>
// // //                 <Label>SubCategory Name</Label>
// // //                 <Input required value={editSubCategory.adminTicketSubCategory} onChange={(e) => setEditSubCategory({...editSubCategory, adminTicketSubCategory: e.target.value})} />
// // //             </FormGroup>
// // //             <FormGroup>
// // //                 <Label>Note</Label>
// // //                 <Input type="textarea" value={editSubCategory.note} onChange={(e) => setEditSubCategory({...editSubCategory, note: e.target.value})} />
// // //             </FormGroup>
// // //           </ModalBody>
// // //           <ModalFooter><Button color="success" type="submit">Update SubCategory</Button></ModalFooter>
// // //         </Form>
// // //       </Modal>

// // //       {/* VIEW MODAL */}
// // //       <Modal isOpen={modalView} toggle={() => setModalView(!modalView)} centered>
// // //         <ModalHeader toggle={() => setModalView(!modalView)}>SubCategory Details</ModalHeader>
// // //         <ModalBody>
// // //           {selectedItem && (
// // //             <div className="p-2">
// // //               <p><strong>SubCategory Name:</strong> {selectedItem.adminTicketSubCategory}</p>
// // //               <p><strong>Parent Category ID:</strong> {selectedItem.AdminTicketCategoryId || "N/A"}</p>
// // //               <p><strong>Note:</strong> {selectedItem.note || "No note available"}</p>
// // //             </div>
// // //           )}
// // //         </ModalBody>
// // //       </Modal>
// // //     </div>
// // //   );
// // // };

// // // export default TicketSubCategory;

// // import React, { useState, useEffect } from "react";
// // import {
// //   Card, CardBody, Input, Row, Col, Button, Table, Modal,
// //   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// // } from "reactstrap";
// // import { Eye, Edit, Trash2, Search, Download, X } from "react-feather";
// // import axiosConfig from "../../axiosConfig";
// // import Swal from "sweetalert2";
// // import * as XLSX from "xlsx";

// // const TicketSubCategory = () => {
// //   const [rowData, setRowData] = useState([]);
// //   const [filteredData, setFilteredData] = useState([]);
// //   const [parentCategories, setParentCategories] = useState([]);
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const [modalAdd, setModalAdd] = useState(false);
// //   const [modalEdit, setModalEdit] = useState(false);
// //   const [modalView, setModalView] = useState(false);

// //   const [newSubCategory, setNewSubCategory] = useState({
// //     AdminTicketCategoryId: "",
// //     adminTicketSubCategory: "", // UI state ke liye
// //     note: ""
// //   });

// //   const [editSubCategory, setEditSubCategory] = useState({
// //     id: "",
// //     adminTicketSubCategory: "",
// //     note: ""
// //   });

// //   const [selectedItem, setSelectedItem] = useState(null);

// //   useEffect(() => {
// //     fetchSubCategories();
// //     fetchParentCategories();
// //   }, []);

// //   const fetchParentCategories = async () => {
// //     try {
// //       const res = await axiosConfig.get("/ticket-category/getall");
// //       setParentCategories(res.data.data || []);
// //     } catch (e) { console.error("Parent Cat Error", e); }
// //   };

// //   const fetchSubCategories = async () => {
// //     setLoading(true);
// //     try {
// //       const response = await axiosConfig.get("/ticket-subcategory/getall");
// //       setRowData(response.data.data || []);
// //       setFilteredData(response.data.data || []);
// //     } catch (error) { console.error("Fetch Error:", error); }
// //     finally { setLoading(false); }
// //   };

// //   // 1. CREATE API FIX
// //   const handleAddSubmit = async (e) => {
// //     e.preventDefault();

// //     // Backend validation "ticketCategory is required" ke liye hum key change kar rahe hain
// //     const payload = {
// //         AdminTicketCategoryId: newSubCategory.AdminTicketCategoryId,
// //         adminTicketSubCategory: newSubCategory.adminTicketSubCategory,
// //         ticketCategory: newSubCategory.adminTicketSubCategory, // Added this for backend validation
// //         note: newSubCategory.note
// //     };

// //     try {
// //       // Endpoint changed to /ticket-subcategory/create as per standard naming
// //       const res = await axiosConfig.post("/ticket-subcategory/create", payload);
// //       Swal.fire("Success!", "SubCategory Created!", "success");
// //       setModalAdd(false);
// //       setNewSubCategory({ AdminTicketCategoryId: "", adminTicketSubCategory: "", note: "" });
// //       fetchSubCategories();
// //     } catch (error) {
// //       // Agar /ticket-subcategory/create nahi chala toh fallback to /ticket-category/create
// //       try {
// //           await axiosConfig.post("/ticket-category/create", payload);
// //           Swal.fire("Success!", "SubCategory Created!", "success");
// //           setModalAdd(false);
// //           fetchSubCategories();
// //       } catch (err) {
// //           Swal.fire("Error!", err.response?.data?.message || "Failed to create", "error");
// //       }
// //     }
// //   };

// //   // 2. UPDATE API
// //   const handleEditSubmit = async (e) => {
// //     e.preventDefault();
// //     const payload = {
// //       adminTicketSubCategory: editSubCategory.adminTicketSubCategory,
// //       note: editSubCategory.note
// //     };
// //     try {
// //       await axiosConfig.put(`/ticket-subcategory/update/${editSubCategory.id}`, payload);
// //       Swal.fire("Updated!", "Success", "success");
// //       setModalEdit(false);
// //       fetchSubCategories();
// //     } catch (error) { Swal.fire("Error!", "Update Failed", "error"); }
// //   };

// //   // 3. DELETE API
// //   const handleDelete = (id) => {
// //     Swal.fire({
// //       title: "Delete?",
// //       icon: "warning",
// //       showCancelButton: true,
// //       confirmButtonText: "Yes"
// //     }).then(async (result) => {
// //       if (result.isConfirmed) {
// //         try {
// //           await axiosConfig.delete(`/ticket-subcategory/delete/${id}`);
// //           Swal.fire("Deleted!", "Success", "success");
// //           fetchSubCategories();
// //         } catch (error) { Swal.fire("Error!", "Delete Failed", "error"); }
// //       }
// //     });
// //   };

// //   const handleSearch = (e) => {
// //     const value = e.target.value.toLowerCase();
// //     setSearchTerm(value);
// //     setFilteredData(rowData.filter(item =>
// //       item.adminTicketSubCategory?.toLowerCase().includes(value)
// //     ));
// //   };

// //   return (
// //     <div className="container-fluid mt-3">
// //       <Row className="mb-3">
// //         <Col sm="12" className="d-flex justify-content-between">
// //           <h3 className="text-primary fw-bold">Ticket SubCategory</h3>
// //           <Button color="primary" onClick={() => setModalAdd(true)}>+ Create SubCategory</Button>
// //         </Col>
// //       </Row>

// //       <Card className="shadow-sm">
// //         <CardBody>
// //           <Row className="mb-4">
// //             <Col md="5">
// //               <div className="d-flex align-items-center" style={{ border: '1px solid black', borderRadius: '8px', padding: '5px 15px' }}>
// //                 <Search size={16} className="mr-2" />
// //                 <Input type="text" placeholder="Search..." className="border-0" value={searchTerm} onChange={handleSearch} />
// //               </div>
// //             </Col>
// //           </Row>

// //           <Table hover className="text-center">
// //             <thead>
// //               <tr><th>S.No</th><th>SubCategory Name</th><th>Note</th><th>Actions</th></tr>
// //             </thead>
// //             <tbody>
// //               {loading ? <tr><td colSpan="4"><Spinner /></td></tr> :
// //                 filteredData.map((item, index) => (
// //                   <tr key={item._id}>
// //                     <td>{index + 1}</td>
// //                     <td>{item.adminTicketSubCategory}</td>
// //                     <td>{item.note || "-"}</td>
// //                     <td>
// //                       <Edit size={18} className="text-primary mr-2 cursor-pointer" onClick={() => handleEditClick(item)} />
// //                       <Trash2 size={18} className="text-danger cursor-pointer" onClick={() => handleDelete(item._id)} />
// //                     </td>
// //                   </tr>
// //                 ))
// //               }
// //             </tbody>
// //           </Table>
// //         </CardBody>
// //       </Card>

// //       {/* CREATE MODAL */}
// //       <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
// //         <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add SubCategory</ModalHeader>
// //         <Form onSubmit={handleAddSubmit}>
// //           <ModalBody>
// //             <FormGroup>
// //                 <Label>Parent Category</Label>
// //                 <Input required type="select" value={newSubCategory.AdminTicketCategoryId} onChange={(e) => setNewSubCategory({...newSubCategory, AdminTicketCategoryId: e.target.value})}>
// //                     <option value="">--Select--</option>
// //                     {parentCategories.map(cat => <option key={cat._id} value={cat._id}>{cat.ticketCategory}</option>)}
// //                 </Input>
// //             </FormGroup>
// //             <FormGroup>
// //                 <Label>SubCategory Name</Label>
// //                 <Input required type="text" value={newSubCategory.adminTicketSubCategory} onChange={(e) => setNewSubCategory({...newSubCategory, adminTicketSubCategory: e.target.value})} />
// //             </FormGroup>
// //             <FormGroup>
// //                 <Label>Note</Label>
// //                 <Input type="textarea" value={newSubCategory.note} onChange={(e) => setNewSubCategory({...newSubCategory, note: e.target.value})} />
// //             </FormGroup>
// //           </ModalBody>
// //           <ModalFooter><Button color="primary" type="submit">Save</Button></ModalFooter>
// //         </Form>
// //       </Modal>

// //       {/* EDIT MODAL */}
// //       <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
// //         <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit SubCategory</ModalHeader>
// //         <Form onSubmit={handleEditSubmit}>
// //           <ModalBody>
// //             <FormGroup><Label>Name</Label><Input required value={editSubCategory.adminTicketSubCategory} onChange={(e) => setEditSubCategory({...editSubCategory, adminTicketSubCategory: e.target.value})} /></FormGroup>
// //             <FormGroup><Label>Note</Label><Input type="textarea" value={editSubCategory.note} onChange={(e) => setEditSubCategory({...editSubCategory, note: e.target.value})} /></FormGroup>
// //           </ModalBody>
// //           <ModalFooter><Button color="success" type="submit">Update</Button></ModalFooter>
// //         </Form>
// //       </Modal>
// //     </div>
// //   );
// // };

// // export default TicketSubCategory;

// import React, { useState, useEffect } from "react";
// import {
//   Card, CardBody, Input, Row, Col, Button, Table, Modal,
//   ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Spinner
// } from "reactstrap";
// import { Eye, Edit, Trash2, Search, Download, X } from "react-feather";
// import axiosConfig from "../../axiosConfig";
// import Swal from "sweetalert2";
// import * as XLSX from "xlsx";

// const TicketSubCategory = () => {
//   const [rowData, setRowData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [parentCategories, setParentCategories] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(false);

//   const [modalAdd, setModalAdd] = useState(false);
//   const [modalEdit, setModalEdit] = useState(false);
//   const [modalView, setModalView] = useState(false);

//   const [newSubCategory, setNewSubCategory] = useState({
//     AdminTicketCategoryId: "",
//     adminTicketSubCategory: "",
//     note: ""
//   });

//   const [editSubCategory, setEditSubCategory] = useState({
//     id: "",
//     adminTicketSubCategory: "",
//     note: ""
//   });

//   const [selectedItem, setSelectedItem] = useState(null);

//   useEffect(() => {
//     fetchSubCategories();
//     fetchParentCategories();
//   }, []);

//   // PARENT CATEGORY DROPDOWN KE LIYE
//   const fetchParentCategories = async () => {
//     try {
//       const res = await axiosConfig.get("/ticket-category/getall");
//       console.log("subcategory ticket",res);

//       setParentCategories(res.data.data || []);
//     } catch (e) { console.error("Error fetching parent categories", e); }
//   };

//   // 1. GET ALL SUB-CATEGORIES API
//   const fetchSubCategories = async () => {
//     setLoading(true);
//     try {
//       const response = await axiosConfig.get("/ticket-subcategory/getall");
//            console.log("subcategory ticket get all ", response);
//       const data = response.data.data || [];
//       setRowData(data);
//       setFilteredData(data);
//     } catch (error) {
//       console.error("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 2. CREATE API (Endpoint: /ticket-category/create as per your table)
//   const handleAddSubmit = async (e) => {
//     e.preventDefault();

//     // Backend validation "ticketCategory is required" ko fix karne ke liye dono bhejna padega
//     const payload = {
//         AdminTicketCategoryId: newSubCategory.AdminTicketCategoryId,
//         adminTicketSubCategory: newSubCategory.adminTicketSubCategory,
//         ticketCategory: newSubCategory.adminTicketSubCategory, // Backend is field ki maang kar raha hai
//         note: newSubCategory.note
//     };

//     try {
//       await axiosConfig.post("/ticket-category/create", payload);

//       Swal.fire("Success!", "SubCategory Created Successfully!", "success");
//       setModalAdd(false);
//       setNewSubCategory({ AdminTicketCategoryId: "", adminTicketSubCategory: "", note: "" });
//       fetchSubCategories();
//     } catch (error) {
//       Swal.fire("Error!", error.response?.data?.message || "Failed to create.", "error");
//     }
//   };

//   // 3. GET BY ID (View)
//   const handleViewClick = async (id) => {
//     try {
//       const response = await axiosConfig.get(`/ticket-subcategory/getById/${id}`);
//              console.log("subcategory ticket id ", response);

//       setSelectedItem(response.data.data);
//       setModalView(true);
//     } catch (error) {
//       Swal.fire("Error!", "Could not fetch details", "error");
//     }
//   };

//   // 4. UPDATE API
//   const handleEditClick = (item) => {
//     setEditSubCategory({
//       id: item._id,
//       adminTicketSubCategory: item.adminTicketSubCategory,
//       note: item.note
//     });
//     setModalEdit(true);
//   };

//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     const payload = {
//       adminTicketSubCategory: editSubCategory.adminTicketSubCategory,
//       note: editSubCategory.note
//     };
//     try {
//       await axiosConfig.put(`/ticket-subcategory/update/${editSubCategory.id}`, payload);
//       Swal.fire("Updated!", "SubCategory Updated Successfully!", "success");
//       setModalEdit(false);
//       fetchSubCategories();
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
//       confirmButtonText: "Yes, delete it!"
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await axiosConfig.delete(`/ticket-subcategory/delete/${id}`);
//           Swal.fire("Deleted!", "SubCategory has been deleted.", "success");
//           fetchSubCategories();
//         } catch (error) {
//           Swal.fire("Error!", "Delete Failed", "error");
//         }
//       }
//     });
//   };

//   const handleSearch = (e) => {
//     const value = e.target.value.toLowerCase();
//     setSearchTerm(value);
//     const filtered = rowData.filter((item) =>
//       item.adminTicketSubCategory?.toLowerCase().includes(value) ||
//       item.note?.toLowerCase().includes(value)
//     );
//     setFilteredData(filtered);
//   };

//   const clearSearch = () => {
//     setSearchTerm("");
//     setFilteredData(rowData);
//   };

//   return (
//     <div className="container-fluid mt-3">
//       <Row className="mb-3">
//         <Col sm="12" className="d-flex justify-content-between align-items-center">
//           <h3 className="text-primary fw-bold">Ticket SubCategory</h3>
//           <div>
//             <Button color="primary" onClick={() => setModalAdd(true)}>+ Create SubCategory</Button>
//           </div>
//         </Col>
//       </Row>

//       <Card className="shadow-sm">
//         <CardBody>
//           <Row className="mb-4">
//             <Col md="5">
//               <Label className="font-weight-bold" style={{ fontSize: '12px', color: '#5e5873', textTransform: 'uppercase' }}>Filter SubCategories</Label>
//               <div className="d-flex align-items-center" style={{ backgroundColor: 'white', border: '1px solid black', borderRadius: '8px', padding: '5px 15px' }}>
//                 <Search size={16} className="text-muted mr-2" />
//                 <Input type="text" placeholder="Search SubCategory..." className="border-0 shadow-none bg-transparent" value={searchTerm} onChange={handleSearch} />
//                 {searchTerm && <X size={18} className="text-muted cursor-pointer" onClick={clearSearch} />}
//               </div>
//             </Col>
//           </Row>

//           <div className="table-responsive">
//             <Table hover className="text-center align-middle">
//               <thead className="thead-light">
//                 <tr><th>S.No</th><th>SubCategory Name</th><th>Parent Category</th><th>Note</th><th>Actions</th></tr>
//               </thead>
//               <tbody>
//                 {loading ? (
//                   <tr><td colSpan="5"><Spinner color="primary" /></td></tr>
//                 ) : filteredData.length > 0 ? (
//                   filteredData.map((item, index) => (
//                     <tr key={item._id}>
//                       <td>{index + 1}</td>
//                       <td>{item.adminTicketSubCategory}</td>
//                       <td>{item.AdminTicketCategoryId?.ticketCategory || "N/A"}</td>
//                       <td>{item.note || "-"}</td>
//                       <td>
//                         <Button color="flat-info" className="p-0 mr-2" onClick={() => handleViewClick(item._id)}><Eye size={18} className="text-info" /></Button>
//                         <Button color="flat-primary" className="p-0 mr-2" onClick={() => handleEditClick(item)}><Edit size={18} className="text-primary" /></Button>
//                         <Button color="flat-danger" className="p-0" onClick={() => handleDelete(item._id)}><Trash2 size={18} className="text-danger" /></Button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr><td colSpan="5">No Data Found</td></tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </CardBody>
//       </Card>

//       {/* ADD MODAL */}
//       <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
//         <ModalHeader toggle={() => setModalAdd(!modalAdd)}>Add New SubCategory</ModalHeader>
//         <Form onSubmit={handleAddSubmit}>
//           <ModalBody>
//             <FormGroup>
//                 <Label>Parent Category</Label>
//                 <Input required type="select" value={newSubCategory.AdminTicketCategoryId} onChange={(e) => setNewSubCategory({...newSubCategory, AdminTicketCategoryId: e.target.value})}>
//                     <option value="">--Select Parent Category--</option>
//                     {parentCategories.map(cat => <option key={cat._id} value={cat._id}>{cat.ticketCategory}</option>)}
//                 </Input>
//             </FormGroup>
//             <FormGroup>
//                 <Label>SubCategory Name</Label>
//                 <Input required type="text" placeholder="Enter Name" value={newSubCategory.adminTicketSubCategory} onChange={(e) => setNewSubCategory({...newSubCategory, adminTicketSubCategory: e.target.value})} />
//             </FormGroup>
//             <FormGroup>
//                 <Label>Note</Label>
//                 <Input type="textarea" placeholder="Enter Note" value={newSubCategory.note} onChange={(e) => setNewSubCategory({...newSubCategory, note: e.target.value})} />
//             </FormGroup>
//           </ModalBody>
//           <ModalFooter><Button color="primary" type="submit">Save SubCategory</Button></ModalFooter>
//         </Form>
//       </Modal>

//       {/* EDIT MODAL */}
//       <Modal isOpen={modalEdit} toggle={() => setModalEdit(!modalEdit)} centered>
//         <ModalHeader toggle={() => setModalEdit(!modalEdit)}>Edit SubCategory</ModalHeader>
//         <Form onSubmit={handleEditSubmit}>
//           <ModalBody>
//             <FormGroup>
//                 <Label>SubCategory Name</Label>
//                 <Input required value={editSubCategory.adminTicketSubCategory} onChange={(e) => setEditSubCategory({...editSubCategory, adminTicketSubCategory: e.target.value})} />
//             </FormGroup>
//             <FormGroup>
//                 <Label>Note</Label>
//                 <Input type="textarea" value={editSubCategory.note} onChange={(e) => setEditSubCategory({...editSubCategory, note: e.target.value})} />
//             </FormGroup>
//           </ModalBody>
//           <ModalFooter><Button color="success" type="submit">Update SubCategory</Button></ModalFooter>
//         </Form>
//       </Modal>

//       {/* VIEW MODAL */}
//       <Modal isOpen={modalView} toggle={() => setModalView(!modalView)} centered>
//         <ModalHeader toggle={() => setModalView(!modalView)}>SubCategory Details</ModalHeader>
//         <ModalBody>
//           {selectedItem && (
//             <div className="p-2">
//               <p><strong>SubCategory Name:</strong> {selectedItem.adminTicketSubCategory}</p>
//               <p><strong>Parent Category:</strong> {selectedItem.AdminTicketCategoryId?.ticketCategory || "N/A"}</p>
//               <p><strong>Note:</strong> {selectedItem.note || "No note"}</p>
//             </div>
//           )}
//         </ModalBody>
//       </Modal>
//     </div>
//   );
// };

// export default TicketSubCategory;

import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Input,
  Row,
  Col,
  Button,
  Table,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Spinner,
} from "reactstrap";
import { Eye, Edit, Trash2, Search, X } from "react-feather";
import axiosConfig from "../../axiosConfig";
import Swal from "sweetalert2";

const TicketSubCategory = () => {
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [parentCategories, setParentCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const [modalAdd, setModalAdd] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalView, setModalView] = useState(false);

  const [newSubCategory, setNewSubCategory] = useState({
    AdminTicketCategoryId: "",
    adminTicketSubCategory: "",
    note: "",
  });

  const [editSubCategory, setEditSubCategory] = useState({
    id: "",
    adminTicketSubCategory: "",
    note: "",
    
  });

  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchSubCategories();
    fetchParentCategories();
  }, []);

  // 1. GET ALL PARENT CATEGORIES
  const fetchParentCategories = async () => {
    try {
      const res = await axiosConfig.get("/ticket-category/getall");
      console.log("Parent Categories Loaded:", res.data.data);
      setParentCategories(res.data.data || []);
    } catch (e) {
      console.error("Error fetching parent categories", e);
    }
  };

  // 2. GET ALL SUB-CATEGORIES
  const fetchSubCategories = async () => {
    setLoading(true);
    try {
      const response = await axiosConfig.get("/ticket-subcategory/getall");
      console.log("SubCategories Loaded:", response.data.data);
      const data = response.data.data || [];
      setRowData(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 3. CREATE SUB-CATEGORY
  const handleAddSubmit = async (e) => {
    e.preventDefault();

    // Payload ko SubCategory ke hisaab se rakhein
    const payload = {
      AdminTicketCategoryId: newSubCategory.AdminTicketCategoryId, // Parent ID
      adminTicketSubCategory: newSubCategory.adminTicketSubCategory, // SubCategory Name
      note: newSubCategory.note,
    };

    console.log("Sending Payload to Create SubCategory:", payload);

    try {
      // YAHAN CHANGE KIYA HAI: endpoint '/ticket-subcategory/create' hona chahiye
      const res = await axiosConfig.post("/ticket-subcategory/create", payload);

      console.log("Create Success:", res.data);
      Swal.fire("Success!", "SubCategory Created Successfully!", "success");

      setModalAdd(false);
      setNewSubCategory({
        AdminTicketCategoryId: "",
        adminTicketSubCategory: "",
        note: "",
      });

      // Data refresh karne ke liye
      fetchSubCategories();
    } catch (error) {
      console.error("Create API Error:", error.response?.data);
      Swal.fire(
        "Error!",
        error.response?.data?.message || "Failed to create sub-category.",
        "error",
      );
    }
  };
  // 4. UPDATE
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      adminTicketSubCategory: editSubCategory.adminTicketSubCategory,
      note: editSubCategory.note,
    };
    try {
      await axiosConfig.put(
        `/ticket-subcategory/update/${editSubCategory.id}`,
        payload,
      );
      Swal.fire("Updated!", "SubCategory Updated Successfully!", "success");
      setModalEdit(false);
      fetchSubCategories();
    } catch (error) {
      Swal.fire("Error!", "Update Failed!", "error");
    }
  };

  // 5. DELETE
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosConfig.delete(`/ticket-subcategory/delete/${id}`);
          Swal.fire("Deleted!", "SubCategory has been deleted.", "success");
          fetchSubCategories();
        } catch (error) {
          Swal.fire("Error!", "Delete Failed", "error");
        }
      }
    });
  };

  // HELPER: ID se Parent Category ka naam dhundne ke liye
  // Kyunki API sirf ID bhej rahi hai, humein is function ki zaroorat hai screen par naam dikhane ke liye
  const getParentCategoryName = (id) => {
    if (!id) return "N/A";
    const parent = parentCategories.find((cat) => cat._id === id);
    return parent ? parent.ticketCategory : "Loading...";
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = rowData.filter((item) =>
      item.adminTicketSubCategory?.toLowerCase().includes(value),
    );
    setFilteredData(filtered);
  };

  return (
    <div className="container-fluid mt-3">
      <Row className="mb-3">
        <Col
          sm="12"
          className="d-flex justify-content-between align-items-center"
        >
          <h3 className="text-primary fw-bold">Ticket SubCategory</h3>
          <Button color="primary" onClick={() => setModalAdd(true)}>
            + Create SubCategory
          </Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <CardBody>
          <Row className="mb-4">
            <Col md="5">
              <div
                className="d-flex align-items-center"
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "5px 15px",
                }}
              >
                <Search size={16} className="text-muted mr-2" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="border-0 shadow-none"
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </div>
            </Col>
          </Row>

          <div className="table-responsive">
            <Table hover className="text-center align-middle">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>SubCategory Name</th>
                  <th>Parent Category</th>
                  <th>Note</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5">
                      <Spinner color="primary" />
                    </td>
                  </tr>
                ) : filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>{item.adminTicketSubCategory}</td>
                      {/* FIX: Lookup Name from ID using getParentCategoryName */}
                      <td>
                        {getParentCategoryName(item.AdminTicketCategoryId)}
                      </td>
                      <td>{item.note || "-"}</td>
                      <td>
                        <Button
                          color="flat-info"
                          className="p-0 mr-2"
                          onClick={() => {
                            setSelectedItem(item);
                            setModalView(true);
                          }}
                        >
                          <Eye size={18} />
                        </Button>
                        <Button
                          color="flat-primary"
                          className="p-0 mr-2"
                          onClick={() => {
                            setEditSubCategory({
                              id: item._id,
                              adminTicketSubCategory:
                                item.adminTicketSubCategory,
                              note: item.note,
                            });
                            setModalEdit(true);
                          }}
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          color="flat-danger"
                          className="p-0"
                          onClick={() => handleDelete(item._id)}
                        >
                          <Trash2 size={18} />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No Data Found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      {/* ADD MODAL */}
      <Modal isOpen={modalAdd} toggle={() => setModalAdd(!modalAdd)} centered>
        <ModalHeader toggle={() => setModalAdd(!modalAdd)}>
          Add New SubCategory
        </ModalHeader>
        <Form onSubmit={handleAddSubmit}>
          <ModalBody>
            <FormGroup>
              <Label>Parent Category</Label>
              <Input
                required
                type="select"
                value={newSubCategory.AdminTicketCategoryId}
                onChange={(e) =>
                  setNewSubCategory({
                    ...newSubCategory,
                    AdminTicketCategoryId: e.target.value,
                  })
                }
              >
                <option value="">--Select Parent Category--</option>
                {parentCategories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.ticketCategory}
                  </option>
                ))}
              </Input>
            </FormGroup>
            <FormGroup>
              <Label>SubCategory Name</Label>
              <Input
                required
                type="text"
                value={newSubCategory.adminTicketSubCategory}
                onChange={(e) =>
                  setNewSubCategory({
                    ...newSubCategory,
                    adminTicketSubCategory: e.target.value,
                  })
                }
              />
            </FormGroup>
            <FormGroup>
              <Label>Note</Label>
              <Input
                type="textarea"
                value={newSubCategory.note}
                onChange={(e) =>
                  setNewSubCategory({ ...newSubCategory, note: e.target.value })
                }
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" type="submit">
              Save
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      {/* EDIT MODAL */}
      <Modal
        isOpen={modalEdit}
        toggle={() => setModalEdit(!modalEdit)}
        centered
      >
        <ModalHeader toggle={() => setModalEdit(!modalEdit)}>
          Edit SubCategory
        </ModalHeader>
        <Form onSubmit={handleEditSubmit}>
          <ModalBody>
            <FormGroup>
              <Label>SubCategory Name</Label>
              <Input
                required
                value={editSubCategory.adminTicketSubCategory}
                onChange={(e) =>
                  setEditSubCategory({
                    ...editSubCategory,
                    adminTicketSubCategory: e.target.value,
                  })
                }
              />
            </FormGroup>
            <FormGroup>
              <Label>Note</Label>
              <Input
                type="textarea"
                value={editSubCategory.note}
                onChange={(e) =>
                  setEditSubCategory({
                    ...editSubCategory,
                    note: e.target.value,
                  })
                }
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="success" type="submit">
              Update
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      {/* VIEW MODAL */}
      <Modal
        isOpen={modalView}
        toggle={() => setModalView(!modalView)}
        centered
      >
        <ModalHeader toggle={() => setModalView(!modalView)}>
          Details
        </ModalHeader>
        <ModalBody>
          {selectedItem && (
            <div>
              <p>
                <strong>SubCategory:</strong>{" "}
                {selectedItem.adminTicketSubCategory}
              </p>
              <p>
                <strong>Parent:</strong>{" "}
                {getParentCategoryName(selectedItem.AdminTicketCategoryId)}
              </p>
              <p>
                <strong>Note:</strong> {selectedItem.note}
              </p>
            </div>
          )}
        </ModalBody>
      </Modal>
    </div>
  );
};

export default TicketSubCategory;
