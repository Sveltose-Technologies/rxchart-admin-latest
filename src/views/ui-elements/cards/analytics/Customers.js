// import React from "react"
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardBody,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
//   ListGroup,
//   ListGroupItem
// } from "reactstrap"
// import { ChevronDown } from "react-feather"
// import Chart from "react-apexcharts"

// class Productorders extends React.Component {
//   state = {
//     options: {
//       chart: {
//         dropShadow: {
//           enabled: false,
//           blur: 5,
//           left: 1,
//           top: 1,
//           opacity: 0.2
//         },
//         toolbar: {
//           show: false
//         }
//       },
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
//       },
//       dataLabels: {
//         enabled: false
//       },
//       legend: { show: false },
//       stroke: {
//         width: 5
//       },
//       labels: ["New", "Returning", "Referrals"]
//     },
//     series: [690, 258, 149]
//   }
//   render() {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle>Pharma Reports</CardTitle>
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
//             type="pie"
//             height={290}          />
//         </CardBody>
//         <ListGroup flush>
//           <ListGroupItem className="d-flex justify-content-between">
//             <div className="item-info">
//               <div
//                 className="bg-primary"
//                 style={{
//                   height: "10px",
//                   width: "10px",
//                   borderRadius: "50%",
//                   display: "inline-block",
//                   margin: "0 5px"
//                 }}
//               />
//               <span className="text-bold-600">New</span>
//             </div>
//             <div className="product-result">
//               <span>690</span>
//             </div>
//           </ListGroupItem>
//           <ListGroupItem className="d-flex justify-content-between">
//             <div className="item-info">
//               <div
//                 className="bg-warning"
//                 style={{
//                   height: "10px",
//                   width: "10px",
//                   borderRadius: "50%",
//                   display: "inline-block",
//                   margin: "0 5px"
//                 }}
//               />
//               <span className="text-bold-600">Returning</span>
//             </div>
//             <div className="product-result">
//               <span>258</span>
//             </div>
//           </ListGroupItem>
//           <ListGroupItem className="d-flex justify-content-between">
//             <div className="item-info">
//               <div
//                 className="bg-danger"
//                 style={{
//                   height: "10px",
//                   width: "10px",
//                   borderRadius: "50%",
//                   display: "inline-block",
//                   margin: "0 5px"
//                 }}
//               />
//               <span className="text-bold-600">Referrals</span>
//             </div>
//             <div className="product-result">
//               <span>149</span>
//             </div>
//           </ListGroupItem>
//         </ListGroup>
//       </Card>
//     )
//   }
// }
// export default Productorders


import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  ListGroup,
  ListGroupItem,
} from "reactstrap";
import { ChevronDown } from "react-feather";
import Chart from "react-apexcharts";
import axios from "axios"; // Import axios for API calls

const Productorders = ({ primary, warning, danger, primaryLight, warningLight, dangerLight }) => {
  const [options, setOptions] = useState({
    chart: {
      dropShadow: {
        enabled: false,
        blur: 5,
        left: 1,
        top: 1,
        opacity: 0.2,
      },
      toolbar: {
        show: false,
      },
    },
    colors: [primary, warning, danger],
    fill: {
      type: "gradient",
      gradient: {
        gradientToColors: [primaryLight, warningLight, dangerLight],
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: { show: false },
    stroke: {
      width: 5,
    },
    labels: ["New", "Returning", "Referrals"],
  });

  const [series, setSeries] = useState([]); // Series data for the chart
  const [data, setData] = useState([]); // Data for the ListGroup

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://api.example.com/orders-data");
        const apiData = response.data;

        // Update the series and list data
        setSeries([apiData.new, apiData.returning, apiData.referrals]);
        setData([
          { label: "New", value: apiData.new, color: "bg-primary" },
          { label: "Returning", value: apiData.returning, color: "bg-warning" },
          { label: "Referrals", value: apiData.referrals, color: "bg-danger" },
        ]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs only once on component mount

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pharma Reports</CardTitle>
        <UncontrolledDropdown>
          <DropdownToggle tag="small" className="text-bold-500 cursor-pointer">
            Last 7 days <ChevronDown size={10} />
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem>Last 28 days</DropdownItem>
            <DropdownItem>Last Month</DropdownItem>
            <DropdownItem>Last Year</DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </CardHeader>
      <CardBody className="pt-0">
        <Chart options={options} series={series} type="pie" height={290} />
      </CardBody>
      <ListGroup flush>
        {data.map((item, index) => (
          <ListGroupItem key={index} className="d-flex justify-content-between">
            <div className="item-info">
              <div
                className={item.color}
                style={{
                  height: "10px",
                  width: "10px",
                  borderRadius: "50%",
                  display: "inline-block",
                  margin: "0 5px",
                }}
              />
              <span className="text-bold-600">{item.label}</span>
            </div>
            <div className="product-result">
              <span>{item.value}</span>
            </div>
          </ListGroupItem>
        ))}
      </ListGroup>
    </Card>
  );
};

export default Productorders;

