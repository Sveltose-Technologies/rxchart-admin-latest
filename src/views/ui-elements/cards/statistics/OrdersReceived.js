import React, { useEffect, useState } from "react";
import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
import { Package } from "react-feather";
import axiosConfig from "../../../../../src/axiosConfig";
import { ordersReceived, ordersReceivedSeries } from "./StatisticsData";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const OrdersReceived = () => {
  const [data, setData] = useState({
    userCount: 0, // Initial state
  });
  const history = useHistory();

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      const response = await axiosConfig.get(`/diagnostic/diagnostic-viewAll`); // Replace with the correct endpoint
      setData({ userCount: response?.data?.Diagnostic.length || 0 }); // Update state with fetched data
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // useEffect to call fetchDashboardData on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCardClick = ()=>{
    history.push("/userList/diagnostic-list")
  }
  return (
   <div onClick={handleCardClick} style={{cursor:"pointer"}}>
     <StatisticsCard
      icon={<Package className="warning" size={22} />}
      iconBg="warning"
      stat={data.userCount}
      statTitle="Diagnostics"
      options={ordersReceived}
      series={ordersReceivedSeries}
      type="area"
    />
   </div>
  );
};

export default OrdersReceived;
