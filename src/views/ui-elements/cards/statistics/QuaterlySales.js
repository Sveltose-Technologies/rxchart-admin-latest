import React, { useEffect, useState } from "react";
import StatisticsCard from "../../../../components/@vuexy/statisticsCard/StatisticsCard";
import { ShoppingCart } from "react-feather";
import axiosConfig from "../../../../../src/axiosConfig"
import { quaterlySales, quaterlySalesSeries } from "./StatisticsData";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const QuaterlySales = () => {
  const [data, setData] = useState({
    userCount: 0
  })
  const history = useHistory()
  const fetchDashboardData = async () => {
    try {
      const response = await axiosConfig.get(`/pharma/pharma-viewAll`)
      setData({ userCount: response?.data.Pharma.length || 0 })

    } catch (error) {
      console.log(error);

    }
  }
  useEffect(() => {
    fetchDashboardData();
  }, [])

  const handleCardClick = () => {
    history.push("/userList/pharma-list")
  }
  return (
    <div onClick={handleCardClick} style={{ cursor: "pointer" }}>
      <StatisticsCard
        icon={<ShoppingCart className="danger" size={22} />}
        iconBg="danger"
        stat={data.userCount}
        statTitle="Pharma"
        options={quaterlySales}
        series={quaterlySalesSeries}
        type="area"
      />
    </div>
  );
};

export default QuaterlySales;
