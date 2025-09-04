

import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import { indianAmount } from "@/Components/Common/PowerupFunctions";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useReactToPrint } from "react-to-print";
import { CSVLink } from "react-csv";
import ExportToExcel from "@/Components/Common/ExcelDowload/ExportToExcel";
import SudaFundEditModal from "@/Components/Common/Modal/SudaFundEditModal";


const groupAndSortData = (data) => {
  // Create a map to group data by ULB name and fund type
  const groupedData = {};

  data.forEach((item) => {
    const key = `${item.ulb.ulb_name}-${item.fund_type}`;
    if (!groupedData[key]) {
      groupedData[key] = [];
    }
    groupedData[key].push(item);
  });

  // Sort each group by financial year
  Object.keys(groupedData).forEach((key) => {
    groupedData[key].sort((a, b) => {
      const yearA = parseInt(a.financial_year.split('-')[0]);
      const yearB = parseInt(b.financial_year.split('-')[0]);
      return yearA - yearB;
    });
  });

  return groupedData;
};


const SudaFundReleasedTable = (props) => {
  
  const groupedData = groupAndSortData(props?.financeData || []);


  const inputStyle = "border-none  rounded leading-5 px-2 py-1 h-8";

  const [customIndex, setCustomIndex] = useState();
  const [ulbNo, setUlbNo] = useState();

  const { api_postFinancialSummaryUpdate } = ProjectApiList()



  const componentRef = useRef();




  // const handlePrint = useReactToPrint({
  //   content: () => componentRef.current,
  //   pageStyle: `@media print {
  //     @page {
  //       size: 1500mm 1500mm;
  //       margin: 2;
  //     }
  //   }`,
  // });

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    pageStyle: `
      @media print {
        @page {
          size: 1000mm 1500mm;
          margin: 25mm;
        }
        
        /* Custom table styling */
        table {
          width: 50%;
          margin: 0;
          padding: 0;
          border-collapse: collapse; /* Removes space between cells */
        }
        
        /* Reducing padding inside table cells */
        th, td {
          padding: 0px; /* Adjust as needed */
          margin: 0;
        }
        
        /* Optional: Font size adjustments for better fit */
        th, td {
          font-size: 12px; /* Adjust as needed */
        }
      }
    `,
  });

  const findLatestDate = (dates) =>
    dates.filter(Boolean).sort((a, b) => new Date(b) - new Date(a))[0];


  const getGrantOptions = () => {
    if (props.cityType === "million plus") {
      return ["Tied", "Ambient"];
    } else if (props.cityType === "non million") {
      return ["Tied", "Untied"];
    }
    return [];
  };
  const handleGrantTypeChange = (event, index) => {
    if (!props.cityType) {
      event.preventDefault();
      toast.error("Select City Type before Grant Type.");
    }
  };

  const getDynamicTitle = () => {
    // Check if any filters are applied
    const cityTypeText =
      props.cityType === "million plus"
        ? "Million Plus Cities"
        : props.cityType === "non million"
          ? "Non-Million Cities"
          : "";
    const grantTypeText = props.grantType
      ? `(${props.grantType.charAt(0).toUpperCase() + props.grantType.slice(1)
      } Grants)`
      : "";
    const sectorText = props.sector ? `(${props.sector})` : "";
    const financialYearText = props.financialYear
      ? `(${props.financialYear} Financial Year)`
      : "";

    // If no filters are selected, return default title
    if (
      !props.cityType &&
      !props.grantType &&
      !props.sector &&
      !props.financialYear
    ) {
      return "ULB Wise SUDA Fund Released Report";
    }

    // Return title with filters if selected
    return `ULB Wise SUDA Fund Released Report (${cityTypeText}) ${grantTypeText}  ${sectorText} ${financialYearText}`.trim();
  };

  return (
    <>
      {props?.financeData?.length == 0 ? (
        <div
          className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-10 mt-10 rounded relative text-center"
          role="alert"
        >
          <strong className="font-bold">Sorry! </strong>
          <span className="block sm:inline">
            No Data Availavble on this Input, Please Try another input.
          </span>
          <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
        </div>
      ) : (
        <>
          <div className="text-lg pl-7 pt-4 pb-4 text-center bg-[#00B050] text-white rounded-md space-x-3 mt-10 flex justify-between pr-10">
            <div className="">
              <h2 className="">{getDynamicTitle()}</h2>
            </div>
            <div className="space-x-2 flex">
              <button
                onClick={handlePrint}
                className="bg-white  text-black hover:text-white px-5 py-1 rounded hover:bg-[#227447] text-sm"
              >
                Pdf
              </button>
              {/* <CSVLink
                data={props?.fundDataExport}
                className="bg-white  text-black hover:text-white px-5 py-1.5 rounded hover:bg-[#227447] text-sm"
              >
                CSV
              </CSVLink> */}
              <button
                className="bg-white  text-black hover:text-white px-5 py-1 rounded hover:bg-[#227447] text-sm"
                onClick={() => props?.exportDataCSV()}
              >
                CSV
              </button>
              <button
                className="bg-white  text-black hover:text-white px-5 py-1 rounded hover:bg-[#227447] text-sm"
                onClick={() => props?.exportDataXLSX()}
              >
                Excel
              </button>
              {/* <ExportToExcel data={props?.fundDataExport} /> */}
            </div>
          </div>

          {/* table */}
          <div className="mt-5" ref={componentRef}>
            <div className="relative overflow-x-auto">
              <form

              >
                <table className="w-full text-sm rtl:text-right text-gray-500 border-collapse border border-slate-500 text-center">
                  <thead className="text-xs text-white bg-[#00B050] ">
                    <tr>
                      <th
                        scope="col"
                        colSpan="5"
                        className="px-6 py-3 border border-slate-600"
                      ></th>

                      <th
                        scope="col"
                        colSpan="8"
                        className="px-6 py-3 border border-slate-600 text-center text-lg"
                      >
                        Fund Release
                      </th>
                    </tr>

                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-2 border border-slate-600"
                      >
                        S.No
                      </th>
                      <th
                        scope="col"
                        className="px-28 border border-slate-600 whitespace-nowrap"
                      >
                        Name of ULB
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        City Type
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Fund Type
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Financial Year
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        First Installment
                      </th>

                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600 page-break"
                      >
                        Second Installment
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Third Installment
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Intrest Amount
                      </th>
                      <th className="px-6 py-2 border border-slate-600">Incentive</th>
                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Total Fund Released

                      </th>

                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Last fund release date of the FY
                      </th>

                      <th
                        scope="col"
                        className="px-6 py-2  border border-slate-600"
                      >
                        Action
                      </th>
                    </tr>
                  </thead>


                  <tbody className="border-separate border-spacing-[5rem]">

                    <tr className=" border-b bg-gray-500 text-white ">
                      <td className="px-6 py-2  border border-slate-600  text-white">
                        Total
                      </td>
                      <td className=" border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalFirstInstalment)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalSecondInstalment)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalThirdInstalment)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalInterestAmount)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalIncentive)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.sudaFinancTotData?.totalFundReleased)}</td>
                      <td className="px-6 py-2  border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600"></td>

                    </tr>

                    {/* Grouped Data Rows */}
                    {Object.entries(groupedData).map(([key, records], groupIndex) => {
                      const [ulbName, fundType] = key.split('-');


                      return (
                        <React.Fragment key={key}>
                          {records.map((record, index) => {
                            const latestDate = findLatestDate([
                              record?.fund_release?.date_of_release_first,
                              record?.fund_release?.date_of_release_second,
                              record?.fund_release?.date_of_release_third,
                              record?.fund_release?.date_of_release_interest,
                              record?.fund_release?.date_of_release_incentive,
                            ]);

                            // console.log("sdda", index);
                            return (
                              <tr key={`${key}-${index}`} className="bg-white border-b">

                                {index === 0 && (
                                  <>
                                    <td className="px-6 py-2 border border-slate-600" rowSpan={records.length} >
                                      {groupIndex + 1}
                                    </td>
                                    <td className="border border-slate-600" rowSpan={records.length}>
                                      {ulbName}
                                    </td>
                                    <td className="px-6 py-2 border border-slate-600 capitalize" rowSpan={records.length}>
                                      {record.city_type}
                                    </td>
                                    <td className="px-6 py-2 border border-slate-600 capitalize" rowSpan={records.length}>
                                      {fundType}
                                    </td>
                                  </>
                                )}
                                {index !== 0 && <></>}
                                <td className="px-6 py-2 border border-slate-600">{record.financial_year}</td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.first_instalment}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.second_instalment}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.third_instalment}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.interest_amount}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.incentive}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {record?.fund_release?.total_fund_released}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  {latestDate?.split('T')[0]}
                                </td>
                                <td className="px-6 py-2 border border-slate-600">
                                  <SudaFundEditModal
                                    id={record.id}
                                    ulb_id={record.ulb_id}
                                    ulbName={record?.ulb?.ulb_name}
                                    cityType={record.city_type}
                                    fundType={record.fund_type}
                                    financialYear={record.financial_year}
                                    initialData={{
                                      firstInstallment: record?.fund_release?.first_instalment,
                                      secondInstallment: record?.fund_release?.second_instalment,
                                      thirdInstallment: record?.fund_release?.third_instalment,
                                      interestAmount: record?.fund_release?.interest_amount,
                                      incentive: record?.fund_release?.incentive,
                                    }}
                                  />
                                </td>
                              </tr>
                            );
                          })}
                          {/* Separator row */}
                          <tr>
                            <td colSpan="13" className="h-1 bg-gray-200"></td>
                          </tr>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SudaFundReleasedTable;
