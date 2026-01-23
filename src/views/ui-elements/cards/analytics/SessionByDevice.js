// import React from "react"
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardBody,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle
// } from "reactstrap"
// import Chart from "react-apexcharts"
// import {
//   Monitor,
//   ArrowUp,
//   Smartphone,
//   Tablet,
//   ArrowDown,
//   ChevronDown
// } from "react-feather"

// class SessionByDevice extends React.Component {
//   state = {
//     options: {
//       chart: {
//         toolbar: {
//           show: false
//         }
//       },
//       dataLabels: {
//         enabled: false
//       },
//       legend: { show: false },
//       comparedResult: [2, -3, 8],
//       labels: ["Desktop", "Mobile", "Tablet"],
//       stroke: { width: 0 },
//       colors: [this.props.primary, this.props.warning, this.props.danger],
//       fill: {
//         type: "gradient",
//         gradient: {
//           gradientToColors: [
//             this.props.primaryLight,
//             this.props.warningLight,
//             this.props.dangerLight
//           ]
//         }
//       }
//     },
//     series: [58.6, 34.9, 6.5]
//   }
//   render() {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle>Diagnostics Report</CardTitle>
//           <UncontrolledDropdown>
//             <DropdownToggle tag="small" className="text-bold-500 cursor-pointer">
//               Last 7 days <ChevronDown size={10} />
//             </DropdownToggle>
//             <DropdownMenu right>
//               <DropdownItem>Last 28 days</DropdownItem>
//               <DropdownItem>Last Month</DropdownItem>
//               <DropdownItem>Last Year</DropdownItem>
//             </DropdownMenu>
//           </UncontrolledDropdown>
//         </CardHeader>
//         <CardBody className="pt-0">
//           <Chart
//             options={this.state.options}
//             series={this.state.series}
//             type="donut"
//             height={290}
//           />
//           <div className="chart-info d-flex justify-content-between mb-1 mt-2">
//             <div className="series-info d-flex align-items-center">
//               <Monitor size="18" className="primary" />
//               <span className="text-bold-600 mx-50">Complete</span>
//               <span className="align-middle"> - 58.6%</span>
//             </div>
//             <div className="series-result">
//               <span className="align-middle">2%</span>
//               <ArrowUp size="15" className="success" />
//             </div>
//           </div>
//           <div className="chart-info d-flex justify-content-between mb-1 mt-1">
//             <div className="series-info d-flex align-items-center">
//               <Smartphone size="18" className="warning" />
//               <span className="text-bold-600 mx-50">Pending</span>
//               <span className="align-middle"> - 34.9%</span>
//             </div>
//             <div className="series-result">
//               <span className="align-middle">8%</span>
//               <ArrowUp size="15" className="success" />
//             </div>
//           </div>
//           <div className="chart-info d-flex justify-content-between mt-1">
//             <div className="series-info d-flex align-items-center">
//               <Tablet size="18" className="danger" />
//               <span className="text-bold-600 mx-50">Cancelled</span>
//               <span className="align-middle"> - 6.5%</span>
//             </div>
//             <div className="series-result">
//               <span className="align-middle">-5%</span>
//               <ArrowDown size="15" className="danger" />
//             </div>
//           </div>
//         </CardBody>
//       </Card>
//     )
//   }
// }
// export default SessionByDevice



// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardBody,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle
// } from "reactstrap";
// import Chart from "react-apexcharts";
// import axiosConfig from "../../../../../src/axiosConfig"
// import {
//   Monitor,
//   ArrowUp,
//   Smartphone,
//   Tablet,
//   ArrowDown,
//   ChevronDown
// } from "react-feather";
// import axios from "axios"; // Make sure to install axios

// const SessionByDevice = (props) => {
//   const [data, setData] = useState({ complete: 0, pending: 0, cancelled: 0 });
//   const [loading, setLoading] = useState(false);
  
//   const [options] = useState({
//     chart: {
//       toolbar: {
//         show: false
//       }
//     },
//     dataLabels: {
//       enabled: false
//     },
//     legend: { show: false },
//     labels: ["Desktop", "Mobile", "Tablet"],
//     stroke: { width: 0 },
//     colors: [props.primary, props.warning, props.danger],
//     fill: {
//       type: "gradient",
//       gradient: {
//         gradientToColors: [
//           props.primaryLight,
//           props.warningLight,
//           props.dangerLight
//         ]
//       }
//     }
//   });

//   const [series, setSeries] = useState([0, 0, 0]);

//   useEffect(() => {
//     // Fetch data on component mount
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const response = await axiosConfig.get("/diagnostic/diagnostic-viewAll"); // Replace with your actual API URL
//         const sessionData = response.data?.Diagnostic;

//         // Example data structure, adapt as per your response
//         const totalSessions = sessionData.length;

//         // Filter and calculate the percentages
//         const complete = (sessionData.filter(session => session.status === "completed").length / totalSessions) * 100;
//         const pending = (sessionData.filter(session => session.status === "pending").length / totalSessions) * 100;
//         const cancelled = (sessionData.filter(session => session.status === "cancelled").length / totalSessions) * 100;

//         setData({ complete, pending, cancelled });

//         // Set the series data for the chart
//         setSeries([complete, pending, cancelled]);
//       } catch (error) {
//         console.error("Error fetching data", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []); // Empty dependency array ensures the API is called only once when the component mounts

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Diagnostics Report</CardTitle>
//         <UncontrolledDropdown>
//           <DropdownToggle tag="small" className="text-bold-500 cursor-pointer">
//             Last 7 days <ChevronDown size={10} />
//           </DropdownToggle>
//           <DropdownMenu right>
//             <DropdownItem>Last 28 days</DropdownItem>
//             <DropdownItem>Last Month</DropdownItem>
//             <DropdownItem>Last Year</DropdownItem>
//           </DropdownMenu>
//         </UncontrolledDropdown>
//       </CardHeader>
//       <CardBody className="pt-0">
//         {loading ? (
//           <div>Loading...</div> // Show loading text while fetching data
//         ) : (
//           <Chart options={options} series={series} type="donut" height={290} />
//         )}
//         <div className="chart-info d-flex justify-content-between mb-1 mt-2">
//           <div className="series-info d-flex align-items-center">
//             <Monitor size="18" className="primary" />
//             <span className="text-bold-600 mx-50">Complete</span>
//             <span className="align-middle"> - {data.complete.toFixed(2)}%</span>
//           </div>
//           <div className="series-result">
//             <span className="align-middle">2%</span>
//             <ArrowUp size="15" className="success" />
//           </div>
//         </div>
//         <div className="chart-info d-flex justify-content-between mb-1 mt-1">
//           <div className="series-info d-flex align-items-center">
//             <Smartphone size="18" className="warning" />
//             <span className="text-bold-600 mx-50">Pending</span>
//             <span className="align-middle"> - {data.pending.toFixed(2)}%</span>
//           </div>
//           <div className="series-result">
//             <span className="align-middle">8%</span>
//             <ArrowUp size="15" className="success" />
//           </div>
//         </div>
//         <div className="chart-info d-flex justify-content-between mt-1">
//           <div className="series-info d-flex align-items-center">
//             <Tablet size="18" className="danger" />
//             <span className="text-bold-600 mx-50">Cancelled</span>
//             <span className="align-middle"> - {data.cancelled.toFixed(2)}%</span>
//           </div>
//           <div className="series-result">
//             <span className="align-middle">-5%</span>
//             <ArrowDown size="15" className="danger" />
//           </div>
//         </div>
//       </CardBody>
//     </Card>
//   );
// };

// export default SessionByDevice;

import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle
} from "reactstrap";
import Chart from "react-apexcharts";
import axiosConfig from "../../../../../src/axiosConfig"
import {
  Monitor,
  ArrowUp,
  Smartphone,
  Tablet,
  ArrowDown,
  ChevronDown
} from "react-feather";
import axios from "axios"; // Make sure to install axios

const SessionByDevice = (props) => {
  const [data, setData] = useState({ active: 0, inactive: 0 });
  const [loading, setLoading] = useState(false);

  const [options] = useState({
    chart: {
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: { show: false },
    labels: ["Active", "Inactive"],
    stroke: { width: 0 },
    colors: [props.primary, props.danger],
    fill: {
      type: "gradient",
      gradient: {
        gradientToColors: [props.primaryLight, props.dangerLight]
      }
    }
  });

  const [series, setSeries] = useState([0, 0]);

  useEffect(() => {
    // Fetch data on component mount
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosConfig.get("/diagnostic/diagnostic-viewAll"); // Replace with your actual API URL
        const sessionData = response.data?.Diagnostic;

        // Example data structure, adapt as per your response
        const totalSessions = sessionData.length;

        // Filter and calculate the percentages for active and inactive sessions
        const active = (sessionData.filter(session => session.status === "Active").length / totalSessions) * 100;
        const inactive = (sessionData.filter(session => session.status === "Inactive").length / totalSessions) * 100;

        setData({ active, inactive });

        // Set the series data for the chart
        setSeries([active, inactive]);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures the API is called only once when the component mounts

  return (
    <Card>
      <CardHeader>
        <CardTitle>Diagnostics Report</CardTitle>
        <UncontrolledDropdown>
          {/* <DropdownToggle tag="small" className="text-bold-500 cursor-pointer">
            Last 7 days <ChevronDown size={10} />
          </DropdownToggle> */}
          {/* <DropdownMenu right>
            <DropdownItem>Last 28 days</DropdownItem>
            <DropdownItem>Last Month</DropdownItem>
            <DropdownItem>Last Year</DropdownItem>
          </DropdownMenu> */}
        </UncontrolledDropdown>
      </CardHeader>
      <CardBody className="pt-0">
        {loading ? (
          <div>Loading...</div> // Show loading text while fetching data
        ) : (
          <Chart options={options} series={series} type="donut" height={270} />
        )}
        <div className="chart-info d-flex justify-content-between mb-1 mt-2">
          <div className="series-info d-flex align-items-center">
            <Monitor size="18" className="primary" />
            <span className="text-bold-600 mx-50">Active</span>
            <span className="align-middle"> - {data.active.toFixed(2)}%</span>
          </div>
          <div className="series-result">
            <span className="align-middle"></span>
            <ArrowUp size="15" className="success" />
          </div>
        </div>
        <div className="chart-info d-flex justify-content-between mb-1 mt-1">
          <div className="series-info d-flex align-items-center">
            <Smartphone size="18" className="danger" />
            <span className="text-bold-600 mx-50">Inactive</span>
            <span className="align-middle"> - {data.inactive.toFixed(2)}%</span>
          </div>
          <div className="series-result">
            <span className="align-middle"></span>
            <ArrowDown size="15" className="danger" />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default SessionByDevice;


