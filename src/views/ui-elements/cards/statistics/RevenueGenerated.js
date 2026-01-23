import React, { useEffect, useState } from "react";
import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
import { CreditCard } from "react-feather";
import axiosConfig from "../../../../../src/axiosConfig"
import { revenueGeneratedSeries, revenueGenerated } from "./StatisticsData";
import { useHistory } from "react-router-dom";

const RevenueGenerated = () => {
  const [data,setData] = useState({
    userCount : 0
  })
  const history = useHistory()
  const fetchDashboardData = async()=>{
    try {
      const response = await axiosConfig.get(`/doctorPanel/viewAll`)
      setData({userCount:response?.data.data.length ||0})
    } catch (error) {
      
    }
  }
  useEffect(()=>{
    fetchDashboardData();
  },[])

  const handleCardClick = ()=>{
    history.push("/userList/doctorList")
  }
  return (
    <div onClick={handleCardClick} style={{cursor:"pointer"}}>
      <StatisticsCard
      icon={<CreditCard className="success" size={22} />}
      iconBg="success"
      stat={data.userCount}
      statTitle="Total Doctor"
      options={revenueGenerated}
      series={revenueGeneratedSeries}
      type="area"
    />
    </div>
  );
};

export default RevenueGenerated;
