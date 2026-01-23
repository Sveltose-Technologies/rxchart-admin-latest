import React from "react"
import { Card, CardHeader, CardTitle, CardBody, Progress } from "reactstrap"
import { ArrowUp, ArrowDown } from "react-feather"

class BrowserStats extends React.Component {
  render() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Appointement Statistics</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="d-flex justify-content-between mb-25">
            <div className="browser-info">
              <p className="mb-25">Call History</p>
              <h4>73%</h4>
            </div>
            <div className="stastics-info text-right">
              <span>
                800 <ArrowUp size={15} className="text-success" />
              </span>
              <span className="text-muted d-block">13:16</span>
            </div>
          </div>
          <Progress className="mb-2" value="73" />
          <div className="d-flex justify-content-between mb-25">
            <div className="browser-info">
              <p className="mb-25">Chat History</p>
              <h4>8%</h4>
            </div>
            <div className="stastics-info text-right">
              <span>
                -200 <ArrowDown size={15} className="text-danger" />
              </span>
              <span className="text-muted d-block">13:16</span>
            </div>
          </div>
          <Progress className="mb-2" value="8" />

          <div className="d-flex justify-content-between mb-25">
            <div className="browser-info">
              <p className="mb-25">VideoCall History</p>
              <h4>19%</h4>
            </div>
            <div className="stastics-info text-right">
              <span>
                100 <ArrowUp size={15} className="text-success" />
              </span>
              <span className="text-muted d-block">13:16</span>
            </div>
          </div>
          <Progress className="mb-2" value="19" />

          <div className="d-flex justify-content-between mb-25">
            <div className="browser-info">
              <p className="mb-25">Physical Visit History</p>
              <h4>27%</h4>
            </div>
            <div className="stastics-info text-right">
              <span>
                -450 <ArrowDown size={15} className="text-danger" />
              </span>
              <span className="text-muted d-block">13:16</span>
            </div>
          </div>
          <Progress className="mb-2" value="27" />
        </CardBody>
      </Card>
    )
  }
}
export default BrowserStats


// import React, { useState, useEffect } from "react";
// import { Card, CardHeader, CardTitle, CardBody, Progress } from "reactstrap";
// import { ArrowUp, ArrowDown } from "react-feather";
// import axiosConfig from "../../../../../src/axiosConfig";

// const BrowserStats = () => {
//   const [stats, setStats] = useState({
//     callHistory: { percentage: 0, count: 0, direction: "up" },
//     chatHistory: { percentage: 0, count: 0, direction: "down" },
//     videoCallHistory: { percentage: 0, count: 0, direction: "up" },
//     physicalVisitHistory: { percentage: 0, count: 0, direction: "down" },
//   });

//   // Function to fetch Call History data
//   const fetchCallHistory = async () => {
//     try {
//       const response = await axiosConfig.get("/api/call-history"); // Replace with actual endpoint
//       setStats((prevStats) => ({
//         ...prevStats,
//         callHistory: {
//           percentage: response.data.percentage || 0,
//           count: response.data.count || 0,
//           direction: response.data.direction || "up",
//         },
//       }));
//     } catch (error) {
//       console.error("Error fetching Call History:", error);
//     }
//   };

//   // Function to fetch Chat History data
//   const fetchChatHistory = async () => {
//     try {
//       const response = await axiosConfig.get("/patientPanel-chatHistory/view"); // Replace with actual endpoint
//       setStats((prevStats) => ({
//         ...prevStats,
//         chatHistory: {
//           percentage: response.data.percentage || 0,
//           count: response.data?.chatHistory.count || 0,
//           direction: response.data?.chatHistory.direction || "down",
//         },
//       }));
//     } catch (error) {
//       console.error("Error fetching Chat History:", error);
//     }
//   };

//   // Function to fetch Video Call History data
//   const fetchVideoCallHistory = async () => {
//     try {
//       const response = await axiosConfig.get("/patientPanel-callHistory/view"); // Replace with actual endpoint
//       setStats((prevStats) => ({
//         ...prevStats,
//         videoCallHistory: {
//           percentage: response.data.percentage || 0,
//           count: response.data.count || 0,
//           direction: response.data.direction || "up",
//         },
//       }));
//     } catch (error) {
//       console.error("Error fetching Video Call History:", error);
//     }
//   };

//   // Function to fetch Physical Visit History data
//   const fetchPhysicalVisitHistory = async () => {
//     try {
//       const response = await axiosConfig.get("/api/physical-visit-history"); // Replace with actual endpoint
//       setStats((prevStats) => ({
//         ...prevStats,
//         physicalVisitHistory: {
//           percentage: response.data.percentage || 0,
//           count: response.data.count || 0,
//           direction: response.data.direction || "down",
//         },
//       }));
//     } catch (error) {
//       console.error("Error fetching Physical Visit History:", error);
//     }
//   };

//   // Fetch all stats on component mount
//   useEffect(() => {
//     fetchCallHistory();
//     fetchChatHistory();
//     fetchVideoCallHistory();
//     fetchPhysicalVisitHistory();
//   }, []);

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Appointment Statistics</CardTitle>
//       </CardHeader>
//       <CardBody>
//         {/* Call History */}
//         <div className="d-flex justify-content-between mb-25">
//           <div className="browser-info">
//             <p className="mb-25">Call History</p>
//             <h4>{stats.callHistory.percentage}%</h4>
//           </div>
//           <div className="stastics-info text-right">
//             <span>
//               {stats.callHistory.count}{" "}
//               {stats.callHistory.direction === "up" ? (
//                 <ArrowUp size={15} className="text-success" />
//               ) : (
//                 <ArrowDown size={15} className="text-danger" />
//               )}
//             </span>
//           </div>
//         </div>
//         <Progress className="mb-2" value={stats.callHistory.percentage} />

//         {/* Chat History */}
//         <div className="d-flex justify-content-between mb-25">
//           <div className="browser-info">
//             <p className="mb-25">Chat History</p>
//             <h4>{stats.chatHistory.percentage}%</h4>
//           </div>
//           <div className="stastics-info text-right">
//             <span>
//               {stats.chatHistory.count}{" "}
//               {stats.chatHistory.direction === "up" ? (
//                 <ArrowUp size={15} className="text-success" />
//               ) : (
//                 <ArrowDown size={15} className="text-danger" />
//               )}
//             </span>
//           </div>
//         </div>
//         <Progress className="mb-2" value={stats.chatHistory.percentage} />

//         {/* Video Call History */}
//         <div className="d-flex justify-content-between mb-25">
//           <div className="browser-info">
//             <p className="mb-25">VideoCall History</p>
//             <h4>{stats.videoCallHistory.percentage}%</h4>
//           </div>
//           <div className="stastics-info text-right">
//             <span>
//               {stats.videoCallHistory.count}{" "}
//               {stats.videoCallHistory.direction === "up" ? (
//                 <ArrowUp size={15} className="text-success" />
//               ) : (
//                 <ArrowDown size={15} className="text-danger" />
//               )}
//             </span>
//           </div>
//         </div>
//         <Progress className="mb-2" value={stats.videoCallHistory.percentage} />

//         {/* Physical Visit History */}
//         <div className="d-flex justify-content-between mb-25">
//           <div className="browser-info">
//             <p className="mb-25">Physical Visit History</p>
//             <h4>{stats.physicalVisitHistory.percentage}%</h4>
//           </div>
//           <div className="stastics-info text-right">
//             <span>
//               {stats.physicalVisitHistory.count}{" "}
//               {stats.physicalVisitHistory.direction === "up" ? (
//                 <ArrowUp size={15} className="text-success" />
//               ) : (
//                 <ArrowDown size={15} className="text-danger" />
//               )}
//             </span>
//           </div>
//         </div>
//         <Progress
//           className="mb-2"
//           value={stats.physicalVisitHistory.percentage}
//         />
//       </CardBody>
//     </Card>
//   );
// };

// export default BrowserStats;
