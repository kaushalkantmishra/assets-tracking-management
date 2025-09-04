import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import React, { useEffect, useRef, useState } from "react";

import { MdKeyboardArrowRight } from "react-icons/md";
import toast from "react-hot-toast";
import { useLocation, useParams } from "react-router-dom";
import ReportSummaryList from "./ReportSummaryList";
import { indianAmount } from "@/Components/Common/PowerupFunctions";
import { useReactToPrint } from "react-to-print";
import ExportToExcel from "@/Components/Common/ExcelDowload/ExportToExcel";
import { CSVLink } from "react-csv";

const ReportSummary = () => {
  const {
    api_postSchemeInfo,
    api_getFinancialSummaryUpdated,
    api_viewSchemeAll,
  } = ProjectApiList();

  const [schemeList, setSchemeList] = useState("");
  const [schemeList2, setSchemeList2] = useState("");
  const [schemeData, setSchemeData] = useState([]);
  const [yearData, setYearData] = useState("");
  const [allocatedFund, setAllocatedFund] = useState("");

  // console.log(allocatedFund,"allocatedFund")


  const { state } = useLocation();

  const { page } = useParams();

  var userDetails = localStorage.getItem("userDetails");
  var userDetailsObj = JSON.parse(userDetails);
  var ulbName = userDetailsObj.ulb;

  var ulbId = localStorage.getItem("ulbId");

  const getSchemeDetails = (yearData) => {
    AxiosInterceptors.get(`${api_viewSchemeAll}?ulb_name=${state?.UlbName}`, ApiHeader())
      .then(function (response) {
        setSchemeData(response?.data?.data);
        setSchemeList2(response?.data?.pagination?.totalResult);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getSchemeInfo = (yearData) => {
    AxiosInterceptors.get(
      `${api_postSchemeInfo}?grant_type=${state}&ulb=${ulbName}&financial_year=${yearData}`,
      ApiHeader()
    )
      .then(function (response) {
        setSchemeData(response?.data?.data);
        setSchemeList(response?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getUlbAllocatedInfo = () => {
    AxiosInterceptors.get(
      `${api_getFinancialSummaryUpdated}?ulb_name=${ulbName}&ulb_id=${ulbId}&financial_year=${yearData}&fund_type=${state}`,
      ApiHeader()
    )
      .then(function (response) {
        setAllocatedFund(response?.data?.totals);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  useEffect(() => {

   page == 'eo' && getSchemeInfo(yearData);
   page == 'eo' && getUlbAllocatedInfo();
   page == 'sd' && getSchemeDetails();

  }, [yearData]);

  // print
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <>
      <div className="">
        <h1 className="text-4xl">
          Finance Management System ({page == 'eo' ? ulbName && ulbName.split(" ")[0] : state?.UlbName && state?.UlbName.split(" ")[0]})
        </h1>
        <h1 className="text-sm flex text-gray-500">
          E-Governance <MdKeyboardArrowRight className="text-xl" /> Department
          MIS report Summary
        </h1>
      </div>
      <div className="pl-7 pt-4 pb-4 flex justify-between bg-[#4338ca] text-white rounded-md space-x-3 w-full mt-10">
        <div className="flex justify-between items-center space-x-24">
          <div className="">
            <h1>
              <span className="text-sm">Schemes </span> <br />
              {page == 'eo'? schemeList?.pagination?.totalResult : schemeList2}
            </h1>
          </div>

          <div className="flex space-x-5">
          {page == 'eo' &&
          <>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs">First Inst. </span>
                {indianAmount(allocatedFund?.totalFirstInstalment)}
              </h1>
            </div>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs">Second Inst. </span>
                {indianAmount(allocatedFund?.totalSecondInstalment)}
              </h1>
            </div>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs">Third Inst. </span>
                {indianAmount(allocatedFund?.totalThirdInstalment)}
              </h1>
            </div>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs"> Intrest Amt. </span>
                {indianAmount(allocatedFund?.totalInterestAmount)}
              </h1>
            </div>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs"> Incentive Amt. </span>
                {indianAmount(allocatedFund?.totalIncentive)}
              </h1>
            </div>
            <div className="">
              <h1 className="flex flex-col">
                <span className="text-xs"> Total Fund </span>
                {indianAmount(allocatedFund?.totalFundReleased)}
              </h1>
            </div>
            </>
          }
          </div>
        </div>

        <div className="flex justify-end items-center gap-5">
          {page == 'eo' &&
          <form className="max-w-sm ">
            <select
              id=""
              className="border border-gray-300 text-black text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5 shadow-md"
              onChange={(e) => setYearData(e.target.value)}
            >
              <option value="">FY</option>
              <option value="2020-2021">2020 - 2021</option>
              <option value="2021-2022">2021 - 2022</option>
              <option value="2022-2023">2022 - 2023</option>
              <option value="2023-2024">2023 - 2024</option>
              <option value="2024-2025">2024 - 2025</option>
              <option value="2025-2026">2025 - 2026</option>
            </select>
          </form>}
        </div>

        <div className="flex justify-between gap-5 pr-10">
          <div className="space-x-2 flex items-center">
            <div className="">
              <button
                onClick={handlePrint}
                className="bg-white  text-black hover:text-white px-5 py-1.5 rounded  hover:bg-[#227447] text-sm"
              >
                Pdf
              </button>
            </div>
            <div className="">
              <CSVLink
                data={schemeData}
                className="bg-white  text-black hover:text-white px-5 py-2 rounded  hover:bg-[#227447] text-sm"
              >
                CSV
              </CSVLink>
            </div>
            <div className="">
              <ExportToExcel data={schemeData} />
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <ReportSummaryList
          api={ page == 'sd' ? api_viewSchemeAll : api_postSchemeInfo }
          grantType={state}
          yearData={yearData}
          handlePrint={handlePrint}
          componentRef={componentRef}
          ulb_name={state?.UlbName}
          page={page}
        />
      </div>
    </>
  );
};

export default ReportSummary;
