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
  Badge,
} from "reactstrap";
import { Edit, Search, Download, X } from "react-feather";
import axiosConfig from "../../axiosConfig";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";

const TicketHistory = () => {
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(false);

  const [modalEdit, setModalEdit] = useState(false);
  const [editData, setEditData] = useState({
    historyId: "",
    ticketObjectId: "",
    status: "",
    reply: "",
    ticketId: "",
    userName: "",
    ticketTitle: "",
    description: "",
    priority: "",
    userType: "",
  });

  useEffect(() => {
    fetchTicketHistory();
  }, []);

  /* ================= FETCH ================= */
  const fetchTicketHistory = async () => {
    setLoading(true);
    try {
      const res = await axiosConfig.get("/admin-ticket-history/getall");
      const apiData = res?.data?.data || [];

      const mapped = apiData.map((item) => ({
        historyId: item._id,
        ticketObjectId: item.ticketId?._id,
        ticketId: item.ticketId?._id,
        ticketTitle: item.ticketId?.ticketTitle,
        description: item.ticketId?.description,
        priority: item.ticketId?.priority,
        status: item.ticketId?.status,
        createdAt: item.ticketId?.createdAt,
        reply: item.reply,
        userType: item.ticketModel === "PatientTicket" ? "Patient" : "User",
        userName: item.ticketId?.concernName || "N/A",
      }));

      setRowData(mapped);
      setFilteredData(mapped);
    } catch {
      Swal.fire("Error", "Failed to fetch ticket history", "error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTER LOGIC ================= */
  const applyFilters = (search, from, to) => {
    let data = [...rowData];

    if (search) {
      data = data.filter(
        (i) =>
          i.ticketId?.toLowerCase().includes(search) ||
          i.userName?.toLowerCase().includes(search) ||
          i.ticketTitle?.toLowerCase().includes(search),
      );
    }

    if (from || to) {
      const fromTime = from ? new Date(from).setHours(0, 0, 0, 0) : null;
      const toTime = to ? new Date(to).setHours(23, 59, 59, 999) : null;

      data = data.filter((i) => {
        const time = new Date(i.createdAt).getTime();
        if (fromTime && toTime) return time >= fromTime && time <= toTime;
        if (fromTime) return time >= fromTime;
        if (toTime) return time <= toTime;
        return true;
      });
    }

    setFilteredData(data);
  };

  const handleSearch = (e) => {
    const val = e.target.value.toLowerCase();
    setSearchTerm(val);
    applyFilters(val, fromDate, toDate);
  };

  const handleDateChange = (type, value) => {
    if (type === "from") setFromDate(value);
    if (type === "to") setToDate(value);

    applyFilters(
      searchTerm,
      type === "from" ? value : fromDate,
      type === "to" ? value : toDate,
    );
  };

  /* ================= STATUS BADGE ================= */
  const getStatusBadge = (status) => {
    const map = {
      Open: { color: "success" },
      Pending: { color: "warning" },
      Close: { color: "danger" },
      Reject: { color: "#ff9f43" },
    };

    const s = map[status] || { color: "secondary" };

    return (
      <Badge
        style={{
          backgroundColor: s.color.startsWith("#") ? s.color : undefined,
          width: "90px",
          padding: "6px",
          borderRadius: "20px",
          fontSize: "12px",
        }}
        color={!s.color.startsWith("#") ? s.color : undefined}
      >
        {status}
      </Badge>
    );
  };

  /* ================= EXPORT ================= */
  const exportToExcel = () => {
    const data = filteredData.map((i, idx) => ({
      "S.No": idx + 1,
      "Ticket ID": i.ticketId,
      User: i.userName,
      Type: i.userType,
      Date: i.createdAt?.split("T")[0],
      Title: i.ticketTitle,
      Status: i.status,
      Priority: i.priority,
      Reply: i.reply || "-",
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ticket History");
    XLSX.writeFile(wb, "Ticket_History.xlsx");
  };

  /* ================= EDIT ================= */
  const toggleEdit = () => setModalEdit(!modalEdit);

  const handleEditClick = (item) => {
    setEditData(item);
    toggleEdit();
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      await axiosConfig.put(
        `/ticket/update-status/${editData.ticketObjectId}`,
        {
          status: editData.status,
          reply: editData.reply,
        },
      );
      Swal.fire("Success", "Ticket updated", "success");
      toggleEdit();
      fetchTicketHistory();
    } catch {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  return (
    <div className="container-fluid mt-3">
      <Row className="mb-3">
        <Col className="d-flex justify-content-between">
          <h3 className="text-primary fw-bold">Ticket History</h3>
          <Button outline color="success" onClick={exportToExcel}>
            <Download size={15} /> Export
          </Button>
        </Col>
      </Row>

      <Card>
        <CardBody>
          {/* SEARCH + DATE FILTER */}
          <Row className="mb-4 align-items-end">
            <Col md="4">
              <Label
                className="text-uppercase fw-bold"
                style={{ fontSize: "11px" }}
              >
                Search
              </Label>
              <div
                className="d-flex align-items-center px-2"
                style={{
                  height: "38px",
                  border: "1px solid #d8d6de",
                  borderRadius: "8px",
                }}
              >
                <Search size={14} className="text-muted me-1" />
                <Input
                  placeholder="Ticket / User / Title"
                  className="border-0 shadow-none p-0"
                  style={{ fontSize: "13px" }}
                  value={searchTerm}
                  onChange={handleSearch}
                />
                {searchTerm && (
                  <X
                    size={14}
                    className="cursor-pointer"
                    onClick={() => {
                      setSearchTerm("");
                      applyFilters("", fromDate, toDate);
                    }}
                  />
                )}
              </div>
            </Col>

            <Col md="3">
              <Label
                className="text-uppercase fw-bold"
                style={{ fontSize: "11px" }}
              >
                From Date
              </Label>
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => handleDateChange("from", e.target.value)}
                style={{ height: "38px", fontSize: "13px" }}
              />
            </Col>

            <Col md="3">
              <Label
                className="text-uppercase fw-bold"
                style={{ fontSize: "11px" }}
              >
                To Date
              </Label>
              <Input
                type="date"
                value={toDate}
                onChange={(e) => handleDateChange("to", e.target.value)}
                style={{ height: "38px", fontSize: "13px" }}
              />
            </Col>

            <Col md="2">
              <Button
                outline
                color="secondary"
                className="w-100"
                style={{ height: "38px" }}
                onClick={() => {
                  setSearchTerm("");
                  setFromDate("");
                  setToDate("");
                  setFilteredData(rowData);
                }}
              >
                Clear
              </Button>
            </Col>
          </Row>

          {/* TABLE */}
          <Table responsive hover className="text-center">
            <thead>
              <tr>
                <th>#</th>
                <th>Ticket ID</th>
                <th>User</th>
                <th>Date</th>
                <th>Title</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Reply</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9">
                    <Spinner />
                  </td>
                </tr>
              ) : (
                filteredData.map((i, idx) => (
                  <tr key={i.historyId}>
                    <td>{idx + 1}</td>
                    <td>{i.ticketId}</td>
                    <td>{i.userName}</td>
                    <td>{i.createdAt?.split("T")[0]}</td>
                    <td>{i.ticketTitle}</td>
                    <td>{getStatusBadge(i.status)}</td>
                    <td>{i.priority}</td>
                    <td>{i.reply || "-"}</td>
                    <td>
                      <Button color="link" onClick={() => handleEditClick(i)}>
                        <Edit size={16} />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </CardBody>
      </Card>

      {/* EDIT MODAL */}
      <Modal isOpen={modalEdit} toggle={toggleEdit} centered size="lg">
        <ModalHeader toggle={toggleEdit}>Update Ticket</ModalHeader>
        <Form onSubmit={handleStatusUpdate}>
          <ModalBody>
            <p>
              <strong>{editData.ticketTitle}</strong>
            </p>
            <p>{editData.description}</p>

            <FormGroup>
              <Label>Status</Label>
              <Input
                type="select"
                value={editData.status}
                onChange={(e) =>
                  setEditData({ ...editData, status: e.target.value })
                }
              >
                <option>Open</option>
                <option>Pending</option>
                <option>Close</option>
                <option>Reject</option>
              </Input>
            </FormGroup>

            <FormGroup>
              <Label>Admin Reply</Label>
              <Input
                type="textarea"
                rows="4"
                value={editData.reply}
                onChange={(e) =>
                  setEditData({ ...editData, reply: e.target.value })
                }
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" block>
              Update
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </div>
  );
};

export default TicketHistory;
