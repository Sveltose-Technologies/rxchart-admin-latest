// import React, { useState, useEffect } from "react";
// import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
// import { Users } from "react-feather";
// import axiosConfig from "../../../../../src/axiosConfig";
// import { subscribersGained, subscribersGainedSeries } from "./StatisticsData";

// const SubscriberGained = () => {
//   const [data, setData] = useState({
//     userCount: 0
//   });

//   // Fetch dashboard data when the component mounts
//   const fetchDashboardData = async () => { 
//     try {
//       const response = await axiosConfig.get(
//         `/patient/patient-showAll`
//       );
//       setData({ userCount: response?.data.Patient.length || 0 });
      
//     } catch (error) {
//       console.error("Error fetching user count:", error);
//     }
//   };

//   // Trigger fetchDashboardData when the component mounts
//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   return (
//     <StatisticsCard
//       icon={<Users className="primary" size={22} />}
//       stat={data.userCount}
//       statTitle="Total Patient"
//       options={subscribersGained}
//       series={subscribersGainedSeries}
//       type="area"
//     />
//   );
// };

// export default SubscriberGained;



// import React, { useState, useEffect } from "react";
// import { Modal, ModalHeader, ModalBody, Table } from "reactstrap";
// import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
// import { Users } from "react-feather";
// import axiosConfig from "../../../../../src/axiosConfig";
// import { subscribersGained, subscribersGainedSeries } from "./StatisticsData";

// const SubscriberGained = () => {
//   const [data, setData] = useState({
//     userCount: 0,
//     patientList: [], // Stores the list of patients
//   });
//   const [modalOpen, setModalOpen] = useState(false); // Modal toggle state

//   // Fetch dashboard data when the component mounts
//   const fetchDashboardData = async () => {
//     try {
//       const response = await axiosConfig.get(`/patient/patient-showAll`);
//       setData({
//         userCount: response?.data.Patient.length || 0,
//         patientList: response?.data.Patient || [],
//       });
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//     }
//   };

//   // Trigger fetchDashboardData when the component mounts
//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   // Toggle modal
//   const toggleModal = () => setModalOpen(!modalOpen);

//   return (
//     <>
//       {/* Statistics Card */}
//       <div onClick={toggleModal} style={{ cursor: "pointer" }}>
//         <StatisticsCard
//           icon={<Users className="primary" size={22} />}
//           stat={data.userCount}
//           statTitle="Total Patient"
//           options={subscribersGained}
//           series={subscribersGainedSeries}
//           type="area"
//         />
//       </div>

//       {/* Modal for displaying patient list */}
//       <Modal isOpen={modalOpen} toggle={toggleModal} size="lg">
//         <ModalHeader toggle={toggleModal}>Patient List</ModalHeader>
//         <ModalBody>
//           {data.patientList.length > 0 ? (
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.patientList.map((patient, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{patient.fullname}</td>
//                     <td>{patient.email}</td>
//                     <td>{patient.mobileNumber}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           ) : (
//             <p>No patients available.</p>
//           )}
//         </ModalBody>
//       </Modal>
//     </>
//   );
// };

// export default SubscriberGained;



import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
import { Users } from "react-feather";
import axiosConfig from "../../../../../src/axiosConfig";
import { subscribersGained, subscribersGainedSeries } from "./StatisticsData";
import { useHistory } from "react-router-dom";

const SubscriberGained = () => {
  const [userCount, setUserCount] = useState(0); // Stores user count
  const history = useHistory();

  // Fetch dashboard data when the component mounts
  const fetchDashboardData = async () => {
    try {
      const response = await axiosConfig.get(`/patient/patient-showAll`);
      setUserCount(response?.data.Patient.length || 0);
    } catch (error) {
      console.error("Error fetching user count:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Navigate to the patient list page
  const handleCardClick = () => {
    history.push("/userList/patient-list");
  };

  return (
    <div onClick={handleCardClick} style={{ cursor: "pointer" }}>
      <StatisticsCard
        icon={<Users className="primary" size={22} />}
        stat={userCount}
        statTitle="Total Patient"
        options={subscribersGained}
        series={subscribersGainedSeries}
        type="area"
      />
    </div>
  );
};

export default SubscriberGained;
