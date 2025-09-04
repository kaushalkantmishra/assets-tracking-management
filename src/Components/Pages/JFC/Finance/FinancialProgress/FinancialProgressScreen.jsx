import React, { useEffect, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FinancialProgressTable from "./FinancialProgressTable";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import toast from "react-hot-toast";
import LoaderApi from "@/Components/Common/Loaders/LoaderApi";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SudaFundReleasedTable from "./SudaFundReleasedTable";
import TotalProgressTable from "./TotalProgressTable";
// import { Parser } from "json2csv";
import { Parser } from "json2csv/dist/json2csv.umd.js";
import { ConstructionOutlined } from "@mui/icons-material";
import PhysicalProgressTable from "./PhysicalProgressTable";
import FinancialProgressTableReport from "./FinancialProgressTableReport";
import FinancialReportTable from "./FinancialReportTable";
import { MdKeyboardArrowRight } from "react-icons/md";
import Papa from "papaparse";
import * as XLSX from 'xlsx';
import FinProgressEditModal from "@/Components/Common/Modal/FinProgressEditModal";

// Flatten function for nested JSON objects
const flattenObject = (obj, prefix = "") =>
  Object.keys(obj).reduce((acc, key) => {
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === "object" && obj[key] !== null) {
      Object.assign(acc, flattenObject(obj[key], newKey));
    } else {
      acc[newKey] = obj[key];
    }
    return acc;
  }, {});



const FinancialProgressScreen = () => {
  const [filteredData, setFilterData] = useState("ulb wise");

  const [newCityData, setNewCityData] = useState("");
  const [newYearData, setNewYearData] = useState("");
  const [newGrantData, setNewGrantData] = useState("");
  const [newSectorData, setNewSectorData] = useState("");

  const [financeDataExport, setFinancDataExport] = useState([]);
  const [fundDataExport, setFundDataExport] = useState([]);
  const [financeData, setFinancData] = useState();
  const [schemeData, setSchemeData] = useState([]);
  const [financeTotData, setFinancTotData] = useState();
  const [sudaFinancTotData, setSudaFinancTotData] = useState();
  const [loading, setLoading] = useState(false);
  const [grantOptions, setGrantOptions] = useState([]);
  const [sectorDisabled, setSectorDisabled] = useState(false);
  const {
    api_getFinancialSummary,
    api_getFundsSummary,
    api_getFinancialSummaryExport,
    api_getPhysicalProgressExport,
    api_getFinancialProgressExport,
    api_viewSchemeAll,
  } = ProjectApiList();
  const navigate = useNavigate();

  const { page } = useParams();
  const { state } = useLocation();

  var userDetails = localStorage.getItem("userDetails");
  var userDetailsObj = JSON.parse(userDetails);
  var ulbName = userDetailsObj.ulb;

  const validationSchema = Yup.object().shape({
    // city_type: Yup.string().required("Please select City Type"),
    // grant_type: Yup.string().required("Please select Grant Type"),
    // sector: Yup.string().required("Please select Sector"),
    // financial_year: Yup.string().required("Please select Financial Year"),
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const cityType = watch("city_type");
  const grantType = watch("grant_type");

  useEffect(() => {
    if (cityType === "million plus") {
      setGrantOptions(["Tied", "Ambient"]);
    } else if (cityType === "non million") {
      setGrantOptions(["Tied", "Untied"]);
    } else {
      setGrantOptions(["Tied", "Ambient", "Untied"]);
    }
  }, [cityType]);

  useEffect(() => {
    if (grantType === "ambient") {
      setSectorDisabled(true);
    } else {
      setSectorDisabled(false);
    }
  }, [grantType]);

  const onSubmit = (data) => {
    getFinanceData(data);
  };

  const getFinanceData = (finData) => {
    let api;

    page == "fund-released"
      ? (api = api_getFundsSummary)
      : (api = api_getFinancialSummary);

    setLoading(true);
    AxiosInterceptors.get(
      `${api}?city_type=${finData?.city_type || newCityData || ""}&grant_type=${finData?.grant_type || newGrantData || ""
      }&fund_type=${finData?.grant_type || newGrantData || ""}&sector=${finData?.sector || newSectorData || ""
      }&financial_year=${finData?.financial_year || newYearData || ""}`,
      ApiHeader()
    )
      .then(function (response) {
        setLoading(false);
        const flattenedData = response?.data?.data.map((item) =>
          flattenObject(item)
        );
        setFundDataExport(flattenedData);
        setFinancData(response?.data?.data);
        setFinancTotData(response?.data?.totals);
        setSudaFinancTotData(response?.data?.totals);
      })
      .catch(function (error) {
        setLoading(false);
        toast.error("Something went wrong");
      });
  };

  const getFinanceExportDataOld = (finData) => {
    let api;

    page == "mis-summary"
      ? (api = api_getFinancialSummaryExport)
      : page == "physical-progress"
        ? (api = api_getPhysicalProgressExport)
        : page == "financial-progress"
          ? (api = api_getFinancialProgressExport)
          : (api = api_getFinancialSummaryExport);

    setLoading(true);
    AxiosInterceptors.get(
      `${api}?city_type=${finData?.city_type || newCityData || ""}&grant_type=${finData?.grant_type || newGrantData || ""
      }&fund_type=${finData?.grant_type || newGrantData || ""}&sector=${finData?.sector || newSectorData || ""
      }&financial_year=${finData?.financial_year || newYearData || ""}`,
      ApiHeader()
    )
      .then(function (response) {
        setLoading(false);
        const flattenedData = response?.data?.data.map((item) =>
          flattenObject(item)
        );
        setFinancDataExport(flattenedData);
      })
      .catch(function (error) {
        setLoading(false);
        toast.error("Something went wrong");
      });
  };



  // Export data ---------------------------------------------------------

  const exportDataCSV = (finData) => {
    // let api = api_getFinancialSummary;
    let api;

    if (page == "fund-released") {
      api = api_getFundsSummary;
    } else if (page == "report-summary") {
      api = api_viewSchemeAll;
    } else {
      api = api_getFinancialSummary;
    }

    AxiosInterceptors.get(
      `${api}?city_type=${finData?.city_type || newCityData || ""}&grant_type=${finData?.grant_type || newGrantData || ""
      }&fund_type=${finData?.grant_type || newGrantData || ""}&sector=${finData?.sector || newSectorData || ""
      }&financial_year=${finData?.financial_year || newYearData || ""}&ulb_name=${state?.UlbName}`,
      ApiHeader()
    )
      .then(function (response) {
        const dataToMap = response?.data?.data;
        if (!dataToMap || !Array.isArray(dataToMap)) {
          throw new Error("No valid data available to export");
        }

        let csvData;

        if (page == "mis-summary") {
          csvData = dataToMap.map((row, index) => [
            index + 1,
            row?.ulb_name,
            row?.fund_release_to_ulbs,
            row?.approved_schemes,
            row?.amount,
            row?.project_completed,
            row?.work_in_progress,
            row?.number_of_tender_floated,
            row?.tender_not_floated,
            row?.expenditure,
            row?.balance_amount,
            row?.financial_progress_in_percentage,
          ]);

          csvData.unshift([
            "Total",
            "",
            financeTotData?.overall?.totalFundReleaseToULBs,
            financeTotData?.overall?.totalApprovedSchemes,
            financeTotData?.overall?.totalAmount,
            financeTotData?.overall?.totalProjectCompleted,
            financeTotData?.overall?.totalWorkInProgress,
            financeTotData?.overall?.totalNumberOfTenderFloated,
            financeTotData?.overall?.totalTenderNotFloated,
            financeTotData?.overall?.totalExpenditure,
            financeTotData?.overall?.totalBalanceAmount,
            financeTotData?.overall?.totalFinancialProgress,
          ]);

          csvData.unshift([
            "S.No",
            "Name of ULB",
            "Fund Allotted",
            "Approved Schemes (Nos.)",
            "Amount",
            "Completed Schemes(Nos)",
            "Work in Progress",
            "Tender Floated",
            "Tender Not Floated",
            "Expenditure",
            "Balance Amount",
            "Financial Progress(in %)",
          ]);

          csvData.unshift([
            "",
            "",
            "",
            "Approve Scheme by HLMC",
            "Approve Scheme by HLMC",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Financial Progress",
            "Financial Progress",
            "Financial Progress",
          ]);

        } else if (page == "physical-progress") {
          csvData = dataToMap.map((row, index) => [
            index + 1,
            row?.ulb_name,
            row?.approved_schemes,
            row?.amount,
            row?.project_completed,
            row?.work_in_progress,
            row?.number_of_tender_floated,
            row?.tender_not_floated,
          ]);

          csvData.unshift([
            "Total",
            "",
            financeTotData?.overall?.totalApprovedSchemes,
            financeTotData?.overall?.totalAmount,
            financeTotData?.overall?.totalProjectCompleted,
            financeTotData?.overall?.totalWorkInProgress,
            financeTotData?.overall?.totalNumberOfTenderFloated,
            financeTotData?.overall?.totalTenderNotFloated,
          ]);

          csvData.unshift([
            "S.No",
            "Name of ULB",
            "Approved Schemes (Nos.)",
            "Amount",
            "Completed Schemes(Nos)",
            "Work in Progress",
            "Tender Floated",
            "Tender Not Floated",
          ]);

          csvData.unshift([
            "",
            "",
            "Approve Scheme by HLMC",
            "Approve Scheme by HLMC",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
          ]);


        } else if (page == "financial-progress") {
          csvData = dataToMap.map((row, index) => [
            index + 1,
            row?.ulb_name,
            row?.fund_release_to_ulbs,
            row?.expenditure,
            row?.balance_amount,
            row?.financial_progress_in_percentage,
          ]);

          csvData.unshift([
            "Total",
            "",
            financeTotData?.overall?.totalFundReleaseToULBs,
            financeTotData?.overall?.totalExpenditure,
            financeTotData?.overall?.totalBalanceAmount,
            financeTotData?.overall?.totalFinancialProgress,
          ]);

          csvData.unshift([
            "S.No",
            "Name of ULB",
            "Fund Allotted",
            "Expenditure",
            "Balance Amount",
            "Financial Progress(in %)",
          ]);

          csvData.unshift([
            "",
            "",
            "",
            "Financial Progress",
            "Financial Progress",
            "Financial Progress",
          ]);
        } else if (page == "report-summary") {

          csvData = dataToMap.map((row, index) => [
            index + 1,
            row?.scheme_id,
            row?.scheme_name,
            row?.date_of_approval,
            row?.project_cost,
            row?.project_completion_status,
            row?.work_in_progress,
            row?.project_completion_status_in_percentage,
            row?.tender_floated,
            row?.tender_floated == "yes" ? "no" : "yes",
            row?.financial_progress,
            row?.balance_amount,
            row?.financial_progress_in_percentage,
          ]);

          csvData.unshift([
            "S.No",
            "Scheme Id",
            "Schame Name",
            "Date Of Approval By HLMC",
            "Approve Project Cost",
            "Project Complited Status",
            "Work In Progress",
            "Project Completion(%)",
            "Tender Floated",
            "Tender Not Floated",
            "Financial Progress",
            "Balance Amount",
            "Financial Progress(in %)",
          ]);

          csvData.unshift([
            "",
            "",
            "",
            "Approve Scheme by HLMC",
            "Approve Scheme by HLMC",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Physical Progress",
            "Financial Progress",
            "Financial Progress",
            "Financial Progress",
          ]);
        } else if (page == "fund-released") {
          csvData = dataToMap.map((row, index) => {
            // Extract dates from the fund_release object
            const dates = [
              row?.fund_release?.date_of_release_first,
              row?.fund_release?.date_of_release_second,
              row?.fund_release?.date_of_release_third,
              row?.fund_release?.date_of_release_interest,
              row?.fund_release?.date_of_release_incentive,
            ];

            // Filter out null or undefined dates, convert to Date objects, and find the latest
            const validDates = dates.filter(date => date).map(date => new Date(date));
            const latestDate = validDates.length
              ? validDates.reduce((latest, current) => (current > latest ? current : latest), new Date(0))
                .toISOString()
                .split("T")[0]
              : "";

            return [
              index + 1,
              row?.ulb?.ulb_name,
              row?.city_type,
              row?.fund_type,
              row?.financial_year,
              row?.fund_release?.first_instalment,
              row?.fund_release?.second_instalment,
              row?.fund_release?.third_instalment,
              row?.fund_release?.interest_amount,
              row?.fund_release?.incentive,
              row?.fund_release?.total_fund_released,
              latestDate, // Include the latest date here
            ];
          });

          csvData.unshift([
            "Total",
            "",
            "",
            "",
            "",
            sudaFinancTotData?.totalFirstInstalment,
            sudaFinancTotData?.totalSecondInstalment,
            sudaFinancTotData?.totalThirdInstalment,
            sudaFinancTotData?.totalInterestAmount,
            sudaFinancTotData?.totalIncentive,
            sudaFinancTotData?.totalFundReleased,
          ]);

          csvData.unshift([
            "S.No",
            "Name of ULB",
            "City Type",
            "Fund Type",
            "Financial Year",
            "First Installment",
            "Second Installment",
            "Third Installment",
            "Intrest Amount",
            "Incentive",
            "Total Fund Released",
            "Date",
          ]);

          csvData.unshift([
            "",
            "",
            "",
            "",
            "",
            "Fund Release",
            "Fund Release",
            "Fund Release",
            "Fund Release",
            "Fund Release",
            "Fund Release",
          ]);
        }

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);

        link.setAttribute("href", url);
        link.setAttribute("download", "assets_data.csv");
        link.style.visibility = "hidden";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch(function (error) {
        console.log(error);
        toast.error("Something went wrong", error);
      });
  };


  const exportDataXLSX = (finData) => {
    let api;

    if (page === "fund-released") {
      api = api_getFundsSummary;
    } else if (page === "report-summary") {
      api = api_viewSchemeAll;
    } else {
      api = api_getFinancialSummary;
    }

    AxiosInterceptors.get(
      `${api}?city_type=${finData?.city_type || newCityData || ""}&grant_type=${finData?.grant_type || newGrantData || ""
      }&fund_type=${finData?.grant_type || newGrantData || ""}&sector=${finData?.sector || newSectorData || ""
      }&financial_year=${finData?.financial_year || newYearData || ""}&ulb_name=${state?.UlbName}`,
      ApiHeader()
    )
      .then(function (response) {
        const dataToMap = response?.data?.data;
        if (!dataToMap || !Array.isArray(dataToMap)) {
          throw new Error("No valid data available to export");
        }

        let excelData;

        if (page === "mis-summary") {
          excelData = [
            [
              "",
              "",
              "",
              "Approve Scheme by HLMC",
              "Approve Scheme by HLMC",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Financial Progress",
              "Financial Progress",
              "Financial Progress",
            ],
            [
              "S.No",
              "Name of ULB",
              "Fund Allotted",
              "Approved Schemes (Nos.)",
              "Amount",
              "Completed Schemes(Nos)",
              "Work in Progress",
              "Tender Floated",
              "Tender Not Floated",
              "Expenditure",
              "Balance Amount",
              "Financial Progress(in %)",
            ],
            [
              "Total",
              "",
              financeTotData?.overall?.totalFundReleaseToULBs,
              financeTotData?.overall?.totalApprovedSchemes,
              financeTotData?.overall?.totalAmount,
              financeTotData?.overall?.totalProjectCompleted,
              financeTotData?.overall?.totalWorkInProgress,
              financeTotData?.overall?.totalNumberOfTenderFloated,
              financeTotData?.overall?.totalTenderNotFloated,
              financeTotData?.overall?.totalExpenditure,
              financeTotData?.overall?.totalBalanceAmount,
              financeTotData?.overall?.totalFinancialProgress,
            ],
            ...dataToMap.map((row, index) => [
              index + 1,
              row?.ulb_name,
              row?.fund_release_to_ulbs,
              row?.approved_schemes,
              row?.amount,
              row?.project_completed,
              row?.work_in_progress,
              row?.number_of_tender_floated,
              row?.tender_not_floated,
              row?.expenditure,
              row?.balance_amount,
              row?.financial_progress_in_percentage,
            ]),
          ];

        } else if (page == "physical-progress") {
          excelData = [
            [
              "",
              "",
              "Approve Scheme by HLMC",
              "Approve Scheme by HLMC",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
            ],
            [
              "S.No",
              "Name of ULB",
              "Approved Schemes (Nos.)",
              "Amount",
              "Completed Schemes(Nos)",
              "Work in Progress",
              "Tender Floated",
              "Tender Not Floated",
            ],
            [
              "Total",
              "",
              financeTotData?.overall?.totalApprovedSchemes,
              financeTotData?.overall?.totalAmount,
              financeTotData?.overall?.totalProjectCompleted,
              financeTotData?.overall?.totalWorkInProgress,
              financeTotData?.overall?.totalNumberOfTenderFloated,
              financeTotData?.overall?.totalTenderNotFloated,
            ],
            ...dataToMap.map((row, index) => [
              index + 1,
              row?.ulb_name,
              row?.approved_schemes,
              row?.amount,
              row?.project_completed,
              row?.work_in_progress,
              row?.number_of_tender_floated,
              row?.tender_not_floated,
            ]),
          ];
        } else if (page == "financial-progress") {
          excelData = [
            [
              "",
              "",
              "",
              "Financial Progress",
              "Financial Progress",
              "Financial Progress",
            ],
            [
              "S.No",
              "Name of ULB",
              "Fund Allotted",
              "Expenditure",
              "Balance Amount",
              "Financial Progress(in %)",
            ],
            [
              "Total",
              "",
              financeTotData?.overall?.totalFundReleaseToULBs,
              financeTotData?.overall?.totalExpenditure,
              financeTotData?.overall?.totalBalanceAmount,
              financeTotData?.overall?.totalFinancialProgress,
            ],
            ...dataToMap.map((row, index) => [
              index + 1,
              row?.ulb_name,
              row?.fund_release_to_ulbs,
              row?.expenditure,
              row?.balance_amount,
              row?.financial_progress_in_percentage,
            ]),
          ];
        } else if (page == "report-summary") {
          excelData = [
            [
              "",
              "",
              "",
              "Approve Scheme by HLMC",
              "Approve Scheme by HLMC",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Physical Progress",
              "Financial Progress",
              "Financial Progress",
              "Financial Progress",
            ],
            [
              "S.No",
              "Scheme Id",
              "Schame Name",
              "Date Of Approval By HLMC",
              "Approve Project Cost",
              "Project Complited Status",
              "Work In Progress",
              "Project Completion(%)",
              "Tender Floated",
              "Tender Not Floated",
              "Financial Progress",
              "Balance Amount",
              "Financial Progress(in %)",
            ],
            ...dataToMap.map((row, index) => [
              index + 1,
              row?.scheme_id,
              row?.scheme_name,
              row?.date_of_approval,
              row?.project_cost,
              row?.project_completion_status,
              row?.work_in_progress,
              row?.project_completion_status_in_percentage,
              row?.tender_floated,
              row?.tender_floated == "yes" ? "no" : "yes",
              row?.financial_progress,
              row?.balance_amount,
              row?.financial_progress_in_percentage,
            ]),
          ];
        } else if (page == "fund-released") {

          excelData = [
            [
              "",
              "",
              "",
              "",
              "",
              "Fund Release",
              "Fund Release",
              "Fund Release",
              "Fund Release",
              "Fund Release",
              "Fund Release",
            ],
            [
              "S.No",
              "Name of ULB",
              "City Type",
              "Fund Type",
              "Financial Year",
              "First Installment",
              "Second Installment",
              "Third Installment",
              "Interest Amount",
              "Incentive",
              "Total Fund Released",
              "Last fund release date of the FY",
            ],

            [
              "Total",
              "",
              "",
              "",
              "",
              sudaFinancTotData?.totalFirstInstalment,
              sudaFinancTotData?.totalSecondInstalment,
              sudaFinancTotData?.totalThirdInstalment,
              sudaFinancTotData?.totalInterestAmount,
              sudaFinancTotData?.totalIncentive,
              sudaFinancTotData?.totalFundReleased,
            ],

          ];
          
          const groupedData = {};
          dataToMap.forEach((row) => {
            const key = `${row?.ulb?.ulb_name}-${row?.city_type}-${row?.fund_type}`;
            if (!groupedData[key]) {
              groupedData[key] = [];
            }
            groupedData[key].push(row);
          });

          Object.keys(groupedData).forEach((key, index) => {
            const [ulbName, cityType, fundType] = key.split("-");
            const rows = groupedData[key];

            // Add a grouped header row
            excelData.push([index + 1, ulbName, cityType, fundType, "", "", "", "", "", "", "", ""]);

            // Add financial year rows
            rows.forEach((row) => {
              const dates = [
                row?.fund_release?.date_of_release_first,
                row?.fund_release?.date_of_release_second,
                row?.fund_release?.date_of_release_third,
                row?.fund_release?.date_of_release_interest,
                row?.fund_release?.date_of_release_incentive,
              ];

              const validDates = dates.filter((date) => date).map((date) => new Date(date));
              const latestDate = validDates.length
                ? validDates.reduce((latest, current) => (current > latest ? current : latest), new Date(0))
                  .toISOString()
                  .split("T")[0]
                : "";

              excelData.push([
                "",
                "",
                "",
                "",
                row?.financial_year,
                row?.fund_release?.first_instalment,
                row?.fund_release?.second_instalment,
                row?.fund_release?.third_instalment,
                row?.fund_release?.interest_amount,
                row?.fund_release?.incentive,
                row?.fund_release?.total_fund_released,
                latestDate,
              ]);
            });
          });


        }

        // Create a new worksheet and workbook
        const worksheet = XLSX.utils.aoa_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        // Export to Excel file
        XLSX.writeFile(workbook, "assets_data.xlsx");
      })
      .catch(function (error) {
        console.log(error);
        toast.error("Something went wrong", error);
      });
  };


  // Export data ---------------------------------------------------------

  const getSchemeDetails = () => {
    AxiosInterceptors.get(
      `${api_viewSchemeAll}?ulb_name=${state?.UlbName}`,
      ApiHeader()
    )
      .then(function (response) {
        setSchemeData(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  page != "report-summary" &&
    useEffect(() => {
      // getFinanceExportDataOld();
      getFinanceData();
    }, [newCityData, newYearData, newGrantData, newSectorData]);

  useEffect(() => {
    getSchemeDetails();
  }, []);




  return (
    <>
      {loading && <LoaderApi />}
      <div className={`${loading ? "blur-[2px]" : ""}`}>
        {page == "report-summary" ? (
          <div className="">
            <h1 className="text-4xl">
              Finance Management System (
              {page == "eo"
                ? ulbName && ulbName.split(" ")[0]
                : state?.UlbName && state?.UlbName.split(" ")[0]}
              )
            </h1>
            <h1 className="text-sm flex text-gray-500">
              E-Governance <MdKeyboardArrowRight className="text-xl" />{" "}
              Department MIS report Summary
            </h1>
          </div>
        ) : (
          <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
            <img src={bin} alt="" className="h-8" />
            <h2>
              {page == "fund-released"
                ? "SUDA Fund Released Report"
                : "Summary Report"}
            </h2>
          </div>
        )}

        {page == "mis-summary" && (
          <div className="mt-5">
            <select
              className="border border-gray-300 text-blue-600 text-sm rounded focus:ring-blue-500 focus:border-blue-500 block w-40 p-2 shadow-md"
              onClick={(e) => setFilterData(e.target.value)}
            >
              <option value="ulb wise">ULB wise data</option>
              <option value="total data">Total Data</option>
            </select>
          </div>
        )}

        {page != "report-summary" && (
          <div className="mt-5 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md">
            <div className="">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex justify-between items-end">
                  <div className="flex gap-5">
                    <div className="">
                      <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                        City Type
                      </label>
                      <select
                        className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-40 p-2 shadow-md"
                        {...register("city_type", {
                          onChange: (e) => {
                            const newcityType = e.target.value;
                            setNewCityData(newcityType);
                          },
                        })}
                      >
                        <option value="">Select</option>
                        <option value="million plus">
                          Million Plus Cities
                        </option>
                        <option value="non million">Non Million Cities</option>
                      </select>
                      {errors.city_type && (
                        <span className="text-red-500 text-xs">
                          {errors.city_type.message}
                        </span>
                      )}
                    </div>

                    {filteredData != "total data" && (
                      <>
                        <div className="">
                          <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                            {page != "fund-released"
                              ? "Grant Type"
                              : "Fund Type"}
                          </label>
                          <select
                            className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-40 p-2 shadow-md"
                            {...register("grant_type", {
                              onChange: (e) => {
                                const newgrantType = e.target.value;
                                setNewGrantData(newgrantType);
                              },
                            })}
                          >
                            <option value="">Select</option>
                            {grantOptions.map((data, index) => (
                              <option key={index} value={data.toLowerCase()}>
                                {data}
                              </option>
                            ))}
                          </select>
                          {errors.grant_type && (
                            <span className="text-red-500 text-xs">
                              {errors.grant_type.message}
                            </span>
                          )}
                        </div>

                        {page != "fund-released" && (
                          <div className="">
                            <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                              Sector
                            </label>
                            <select
                              className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-40 p-2 shadow-md"
                              {...register("sector", {
                                onChange: (e) => {
                                  const newSectorType = e.target.value;
                                  setNewSectorData(newSectorType);
                                },
                              })}
                              disabled={sectorDisabled}
                            >
                              <option value="">Select</option>
                              <option value="water">Water Supply</option>
                              <option value="sanitation">Sanitation</option>
                              <option value="swm">SWM</option>
                              <option value="rejuvenation">Rejuvenation</option>
                              <option value="others">others</option>
                            </select>
                            {errors.sector && (
                              <span className="text-red-500 text-xs">
                                {errors.sector.message}
                              </span>
                            )}
                          </div>
                        )}
                      </>
                    )}
                    <div className="">
                      <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                        Financial Year
                      </label>
                      <select
                        className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-40 p-2 shadow-md"
                        {...register("financial_year", {
                          onChange: (e) => {
                            const newYear = e.target.value;
                            setNewYearData(newYear);
                          },
                        })}
                      >
                        <option value="">Select</option>
                        <option value="2020-2021">2020 - 2021</option>
                        <option value="2021-2022">2021 - 2022</option>
                        <option value="2022-2023">2022 - 2023</option>
                        <option value="2023-2024">2023 - 2024</option>
                        <option value="2024-2025">2024 - 2025</option>
                        <option value="2025-2026">2025 - 2026</option>
                      </select>
                      {errors.financial_year && (
                        <span className="text-red-500 text-xs">
                          {errors.financial_year.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-2 space-x-5 flex">
                    {/* <button
                    className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                    type="submit"
                  >
                    Submit
                  </button> */}
                    <button
                      className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                      onClick={() => reset()}
                      type="button"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {page == "report-summary" && filteredData == "ulb wise" && (
          <div className="h-full">
            {schemeData?.length >= 0 ? (
              <FinancialReportTable
                schemeData={schemeData}
                financeDataExport={financeDataExport}
                exportDataCSV={exportDataCSV}
                exportDataXLSX={exportDataXLSX}
                cityType={watch("city_type")}
                grantType={watch("grant_type")}
                sector={watch("sector")}
                financialYear={watch("financial_year")}
                getSchemeDetails={getSchemeDetails}
              />
            ) : (
              <div className="h-60">
                <div
                  className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                  role="alert"
                >
                  <span className="block sm:inline">
                    Sorry! No data Available
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {page == "mis-summary" && filteredData == "ulb wise" && (
          <div className="h-full">
            {financeData?.length >= 0 ? (
              <FinancialProgressTable
                financeData={financeData}
                financeTotData={financeTotData}
                financeDataExport={financeDataExport}
                exportDataCSV={exportDataCSV}
                exportDataXLSX={exportDataXLSX}
                cityType={watch("city_type")}
                grantType={watch("grant_type")}
                sector={watch("sector")}
                financialYear={watch("financial_year")}
              />
            ) : (
              <div className="h-60">
                <div
                  className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                  role="alert"
                >
                  <span className="block sm:inline">
                    Sorry! No data Available
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {page == "physical-progress" && filteredData == "ulb wise" && (
          <div className="h-full">
            {financeData?.length >= 0 ? (
              <PhysicalProgressTable
                financeData={financeData}
                financeTotData={financeTotData}
                financeDataExport={financeDataExport}
                exportDataCSV={exportDataCSV}
                exportDataXLSX={exportDataXLSX}
                cityType={watch("city_type")}
                grantType={watch("grant_type")}
                sector={watch("sector")}
                financialYear={watch("financial_year")}
              />
            ) : (
              <div className="h-60">
                <div
                  className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                  role="alert"
                >
                  <span className="block sm:inline">
                    Sorry! No data Available
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {page == "financial-progress" && filteredData == "ulb wise" && (
          <div className="h-full">
            {financeData?.length >= 0 ? (
              <FinancialProgressTableReport
                financeData={financeData}
                financeTotData={financeTotData}
                financeDataExport={financeDataExport}
                exportDataCSV={exportDataCSV}
                exportDataXLSX={exportDataXLSX}
                cityType={watch("city_type")}
                grantType={watch("grant_type")}
                sector={watch("sector")}
                financialYear={watch("financial_year")}
              />
            ) : (
              <div className="h-60">
                <div
                  className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                  role="alert"
                >
                  <span className="block sm:inline">
                    Sorry! No data Available
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {page == "fund-released" && filteredData == "ulb wise" && (
          <div className="h-full">
            {financeData?.length >= 0 ? (
              <SudaFundReleasedTable
                financeData={financeData}
                sudaFinancTotData={sudaFinancTotData}
                fundDataExport={fundDataExport}
                exportDataCSV={exportDataCSV}
                exportDataXLSX={exportDataXLSX}
                cityType={watch("city_type")}
                grantType={watch("grant_type")}
                sector={watch("sector")}
                financialYear={watch("financial_year")}
              />
            ) : (
              <div className="h-60">
                <div
                  className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                  role="alert"
                >
                  <span className="block sm:inline">
                    Sorry! No data Available
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {cityType != "" && (
          <>
            {page == "mis-summary" && filteredData == "total data" && (
              <div className="h-full">
                {financeData?.length >= 0 ? (
                  <TotalProgressTable
                    financeData={financeData}
                    financeTotData={financeTotData}
                    cityType={watch("city_type")}
                    grantType={watch("grant_type")}
                    sector={watch("sector")}
                    financialYear={watch("financial_year")}
                  />
                ) : (
                  <div className="h-60">
                    <div
                      className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 rounded relative text-center mt-10"
                      role="alert"
                    >
                      <span className="block sm:inline">
                        Sorry! No data Available
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        <div className="mt-10 flex justify-start">
          <button
            className="bg-primary hover:bg-[#302888] text-white px-8 py-1 rounded"
            onClick={() => navigate(-1)}
            type="button"
          >
            Back
          </button>
        </div>
      </div>
    </>
  );
};

export default FinancialProgressScreen;
