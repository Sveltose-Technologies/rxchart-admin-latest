// import React from "react"
// import { Card, CardHeader, CardTitle, CardBody } from "reactstrap"
// import Chart from "react-apexcharts"
// import { HelpCircle } from "react-feather"

// class GoalOverview extends React.Component {
//   state = {
//     options: {
//       chart: {
//         sparkline: {
//           enabled: true
//         },
//         dropShadow: {
//           enabled: true,
//           blur: 3,
//           left: 1,
//           top: 1,
//           opacity: 0.1
//         }
//       },
//       colors: [this.props.success],
//       plotOptions: {
//         radialBar: {
//           size: 110,
//           startAngle: -140,
//           endAngle: 150,
//           hollow: {
//             size: "77%"
//           },
//           track: {
//             background: this.props.strokeColor,
//             strokeWidth: "50%"
//           },
//           dataLabels: {
//             name: {
//               show: false
//             },
//             value: {
//               offsetY: 18,
//               color: this.props.strokeColor,
//               fontSize: "4rem"
//             }
//           }
//         }
//       },
//       fill: {
//         type: "gradient",
//         gradient: {
//           shade: "dark",
//           type: "horizontal",
//           shadeIntensity: 0.5,
//           gradientToColors: ["#00b5b5"],
//           inverseColors: true,
//           opacityFrom: 1,
//           opacityTo: 1,
//           stops: [0, 100]
//         }
//       },
//       stroke: {
//         lineCap: "round"
//       }
//     },
//     series: [83]
//   }
//   render() {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle>Appointement Overview</CardTitle>
//           <HelpCircle size={20} className="cursor-pointer text-muted" />
//         </CardHeader>
//         <CardBody>
//           <Chart
//             options={this.state.options}
//             series={this.state.series}
//             type="radialBar"
//             height={260}
//           />
//         </CardBody>
//         <div className="d-flex mt-2">
//           <div className="completed border-top border-right text-center w-50 py-1">
//             <p className="mb-50">Completed</p>
//             <p className="font-large-1 text-bold-600 mb-50">786,617</p>
//           </div>
//           <div className="in-progress border-top border-right text-center w-50 py-1">
//             <p className="mb-50">In Progress</p>
//             <p className="font-large-1 text-bold-600 mb-50">13,561</p>
//           </div>
//         </div>
//       </Card>
//     )
//   }
// }
// export default GoalOverview


import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";
import Chart from "react-apexcharts";
import axiosConfig from "../../../../../src/axiosConfig"
import { HelpCircle } from "react-feather";
import axios from "axios"; // Import axios for API calls

const GoalOverview = (props) => {
  // State for API data
  const [data, setData] = useState({
    completed: 0,
    inProgress: 0,
  });

  // Chart configuration
  const [chartOptions] = useState({
    chart: {
      sparkline: {
        enabled: true,
      },
      dropShadow: {
        enabled: true,
        blur: 3,
        left: 1,
        top: 1,
        opacity: 0.1,
      },
    },
    colors: [props.success], // Prop passed for color
    plotOptions: {
      radialBar: {
        size: 110,
        startAngle: -140,
        endAngle: 150,
        hollow: {
          size: "77%",
        },
        track: {
          background: props.strokeColor,
          strokeWidth: "50%",
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            offsetY: 18,
            color: props.strokeColor,
            fontSize: "4rem",
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#00b5b5"],
        inverseColors: true,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    stroke: {
      lineCap: "round",
    },
  });

  const [series, setSeries] = useState([0]); // Initial radial bar series data

  // Fetch data from API and filter
  const fetchData = async () => {
    try {
      const response = await axiosConfig.get("/patientPanel-appointment/view"); 

      // Assuming the API returns an array of appointment data
      const appointments = response.data?.Appointment;

      // Filter appointments into completed and in progress
      const completed = appointments.filter(
        (item) => item.status === "Complete"
      ).length;

      const inProgress = appointments.filter(
        (item) => item.status === "Pending"
      ).length;

      // Set state with filtered data
      setData({
        completed,
        inProgress,
      });

      // Update radial bar series with completed percentage
      const total = completed + inProgress;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      setSeries([percentage]);
    } catch (error) {
      console.error("Error fetching appointment data:", error);
    }
  };

  // useEffect to call fetchData on component mount
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment Overview</CardTitle>
        <HelpCircle size={20} className="cursor-pointer text-muted" />
      </CardHeader>
      <CardBody>
        {/* Radial Chart */}
        <Chart options={chartOptions} series={series} type="radialBar" height={260} />
      </CardBody>

      {/* Summary Section */}
      <div className="d-flex mt-2">
        {/* Completed */}
        <div className="completed border-top border-right text-center w-50 py-1">
          <p className="mb-50">Completed</p>
          <p className="font-large-1 text-bold-600 mb-50">{data.completed}</p>
        </div>
        {/* In Progress */}
        <div className="in-progress border-top text-center w-50 py-1">
          <p className="mb-50">In Progress</p>
          <p className="font-large-1 text-bold-600 mb-50">{data.inProgress}</p>
        </div>
      </div>
    </Card>
  );
};

export default GoalOverview;
