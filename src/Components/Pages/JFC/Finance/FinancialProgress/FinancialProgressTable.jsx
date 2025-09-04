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

const FinancialProgressTable = (props) => {
  const inputStyle = "border-none  rounded leading-5 px-2 py-1 h-8";

  const [customIndex, setCustomIndex] = useState();
  const [ulbNo, setUlbNo] = useState();

  const componentRef = useRef();

  // const handlePrint = useReactToPrint({
  //   content: () => componentRef.current,
  //   pageStyle: `@media print {
  //     @page {
  //       size: 1000mm 1500mm;
  //       margin: 12mm;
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

  const getDynamicTitle = () => {
    const cityTypeText =
      props.cityType === "million plus"
        ? "Million Plus Cities"
        : props.cityType === "non million"
        ? "Non-Million Cities"
        : "";
    const grantTypeText = props.grantType
      ? `(${
          props.grantType.charAt(0).toUpperCase() + props.grantType.slice(1)
        } Grants)`
      : "";
    const sectorText = props.sector ? `(${props.sector})` : "";
    const financialYearText = props.financialYear
      ? `(${props.financialYear} Financial Year)`
      : "";

    if (
      !props.cityType &&
      !props.grantType &&
      !props.sector &&
      !props.financialYear
    ) {
      return "Physical and Financial Progress Report";
    }
    return `Physical and Financial Progress Report (${cityTypeText}) ${grantTypeText}  ${sectorText} ${financialYearText}`.trim();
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
                data={props?.financeDataExport}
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
              {/* <ExportToExcel data={props?.financeDataExport} /> */}
            </div>
          </div>

          {/* table */}
          <div className="mt-5" ref={componentRef}>
            <div className="relative overflow-x-auto">
              <form>
                <table className="w-full text-sm rtl:text-right text-gray-500 border-collapse border border-slate-500 text-center  ">
                  <thead className="text-xs text-white bg-[#00B050] ">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 border border-slate-600"
                      ></th>
                      <th
                        scope="col"
                        colspan="2"
                        className="px-28 py-4 border border-slate-600 whitespace-nowrap"
                      ></th>

                      <th
                        scope="col"
                        colspan="2"
                        className="px-6 py-4  border border-slate-600"
                      >
                        Approve Scheme by HLMC
                      </th>

                      <th
                        scope="col"
                        colspan="4"
                        className="px-6 py-4  border border-slate-600"
                      >
                        Physical Progress
                      </th>

                      <th
                        scope="col"
                        colspan="3"
                        className="px-6 py-4  border border-slate-600 page-break"
                      >
                        Financial Progress
                      </th>
                    </tr>

                    <tr>
                      <th scope="col" className="px-6 border border-slate-600">
                        S.No
                      </th>
                      <th
                        scope="col"
                        className="px-28 border border-slate-600 whitespace-nowrap"
                      >
                        Name of ULB
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Fund Allotted
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Approved Schemes (Nos.)
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Amount
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Completed Schemes(Nos)
                      </th>

                      <th
                        scope="col"
                        className="px-6  border border-slate-600 page-break"
                      >
                        Work in Progress
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Tender Floated
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Tender Not Floated
                      </th>

                      {/* <th scope="col" className="px-6  border border-slate-600">
                        Project Not Started Yet
                      </th> */}

                      <th
                        scope="col"
                        className="px-6  border border-slate-600 page-break"
                      >
                        Expenditure
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Balance Amount
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Financial Progress(in %)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="border-separate border-spacing-[5rem]">
                    <tr className=" border-b bg-gray-500 text-white ">
                      <td className="px-6 py-2  border border-slate-600  text-white">
                        Total
                      </td>
                      <td className=" border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600">
                        {indianAmount(
                          props?.financeTotData?.overall?.totalFundReleaseToULBs
                        )}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {props?.financeTotData?.overall?.totalApprovedSchemes}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {indianAmount(
                          props?.financeTotData?.overall?.totalAmount
                        )}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {props?.financeTotData?.overall?.totalProjectCompleted}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {props?.financeTotData?.overall?.totalWorkInProgress}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {
                          props?.financeTotData?.overall
                            ?.totalNumberOfTenderFloated
                        }
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {props?.financeTotData?.overall?.totalTenderNotFloated}
                      </td>
                      {/* <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalProjectNotStarted)}</td> */}
                      <td className="px-6 py-2  border border-slate-600">
                        {indianAmount(
                          props?.financeTotData?.overall?.totalExpenditure
                        )}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {indianAmount(
                          props?.financeTotData?.overall?.totalBalanceAmount
                        )}
                      </td>
                      <td className="px-6 py-2  border border-slate-600">
                        {props?.financeTotData?.overall?.totalFinancialProgress.toFixed(
                          3
                        )}
                        %
                      </td>
                    </tr>
                    {props?.financeData?.map((data, index) => (
                      <tr
                        key={index}
                        onClick={() => {
                          setCustomIndex(index);
                          setUlbNo(data?.ulb_id);
                        }}
                        className="bg-white border-b"
                      >
                        <td className="px-6 py-2  border border-slate-600">
                          {index + 1}
                        </td>
                        <td className=" border border-slate-600">
                          {data?.ulb_name}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {indianAmount(data?.fund_release_to_ulbs)}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.approved_schemes}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {indianAmount(data?.amount)}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.project_completed}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.work_in_progress}
                        </td>
                        <td className="px-6 py-2  border border-slate-600 whitespace-nowrap">
                          {data?.number_of_tender_floated}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.tender_not_floated}
                        </td>
                        {/* <td className="px-6  border border-slate-600 whitespace-nowrap">
                          {data?.project_not_started}
                        </td> */}

                        <td className="px-6 py-2  border border-slate-600 whitespace-nowrap">
                          {indianAmount(data?.expenditure)}
                        </td>
                        <td className="px-6 py-2  border border-slate-600 whitespace-nowrap">
                          {indianAmount(data?.balance_amount)}
                        </td>
                        <td className="px-6 py-2  border border-slate-600 whitespace-nowrap">
                          {data?.financial_progress_in_percentage && (
                            <>
                              {data?.financial_progress_in_percentage.toFixed(
                                3
                              )}
                              %
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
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

export default FinancialProgressTable;
