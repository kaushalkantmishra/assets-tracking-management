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
import FinProgressEditModal from "@/Components/Common/Modal/FinProgressEditModal";

const FinancialReportTable = (props) => {
  const { api_editReportSummary } = ProjectApiList();

  const [customIndex, setCustomIndex] = useState();
  const [ulbNo, setUlbNo] = useState();
  const [editModal, setEditModal] = useState(false);
  const [shemeId, setSchemeId] = useState("");
  const [currentScheme, setCurrentScheme] = useState("");
  const [shemeName, setSchemeName] = useState("");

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

  // console.log(props?.schemeData);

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
      return "Department MIS report Summary";
    }
    return `Department MIS report Summary (${cityTypeText}) ${grantTypeText}  ${sectorText} ${financialYearText}`.trim();
  };

  const postEditScheme = () => {
    let payload = {
      scheme_id: shemeId,
      scheme_name: shemeName,
    };

    AxiosInterceptors.post(`${api_editReportSummary}`, payload, ApiHeader())
      .then(function (response) {
        console.log(response?.data?.status);
        if (response?.data?.status == "success") {
          toast.success(`Suda scheme Updated successfully : ${shemeId}`);
          setEditModal(false);
          props?.getSchemeDetails()
        } else {
          toast.error("Error while Updating the Scheme Details");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
        console.log("errorrr.... ", error);
      });
  };

  if (editModal) {
    return (
      <>
        <FinProgressEditModal
          setEditModal={setEditModal}
          shemeId={shemeId}
          currentScheme={currentScheme}
          setSchemeName={setSchemeName}
          postEditScheme={postEditScheme}
        />
      </>
    );
  }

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
                data={props?.schemeData}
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
              {/* <ExportToExcel data={props?.schemeData} /> */}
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
                        colspan="5"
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
                        className="px-5 border border-slate-600 whitespace-nowrap"
                      >
                        Scheme Id
                      </th>
                      <th
                        scope="col"
                        className="px-40  border border-slate-600"
                      >
                        Schame Name
                      </th>
                      <th
                        scope="col"
                        className="px-10  border border-slate-600"
                      >
                        Date Of Approval By HLMc
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Approve Project Cost
                      </th>
                      {/* <th scope="col" className="px-6  border border-slate-600">
                        Sector
                      </th> */}

                      <th
                        scope="col"
                        className="px-6  border border-slate-600 page-break"
                      >
                        Project Complited Status
                      </th>
                      <th
                        scope="col"
                        className="px-6  border border-slate-600 page-break"
                      >
                        Work In Progress
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Project Completion(%)
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Tender Floated
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Tender Not Floated
                      </th>

                      <th scope="col" className="px-6  border border-slate-600">
                        Financial Progress
                      </th>

                      {/* <th
                        scope="col"
                        className="px-6  border border-slate-600 page-break"
                      >
                        Financial Progress(%)
                      </th> */}
                      <th scope="col" className="px-6  border border-slate-600">
                        Balance Amount
                      </th>
                      <th scope="col" className="px-6  border border-slate-600">
                        Financial Progress(in %)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="border-separate border-spacing-[5rem]">
                    {/* <tr className=" border-b bg-gray-500 text-white ">
                      <td className="px-6 py-2  border border-slate-600  text-white">
                        Total
                      </td>
                      <td className=" border border-slate-600"></td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.financeTotData?.overall?.totalFundReleaseToULBs)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalApprovedSchemes)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.financeTotData?.overall?.totalAmount)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalProjectCompleted)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalWorkInProgress)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalNumberOfTenderFloated)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalTenderNotFloated)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalProjectNotStarted)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.financeTotData?.overall?.totalExpenditure)}</td>
                      <td className="px-6 py-2  border border-slate-600">{indianAmount(props?.financeTotData?.overall?.totalBalanceAmount)}</td>
                      <td className="px-6 py-2  border border-slate-600">{(props?.financeTotData?.overall?.totalFinancialProgress.toFixed(3))}%</td>
                    </tr> */}
                    {props?.schemeData?.map((data, index) => (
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
                          {data?.scheme_id}
                        </td>
                        <td
                          className="px-6 py-2  border border-slate-600 capitalize cursor-pointer"
                          onClick={() => {
                            setEditModal(true);
                            setSchemeId(data?.scheme_id);   
                            setCurrentScheme(data?.scheme_name);   
                          }}
                        >
                          {data?.scheme_name}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.date_of_approval.split("T")[0]}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {indianAmount(data?.project_cost)}
                        </td>
                        {/* <td className="px-6 py-2  border border-slate-600">
                          {data?.sector}
                        </td> */}
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.project_completion_status == "no"
                            ? "N"
                            : data?.project_completion_status == "yes"
                            ? "Y"
                            : ""}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.work_in_progress == "no"
                            ? "N"
                            : data?.work_in_progress == "yes"
                            ? "Y"
                            : ""}
                        </td>
                        <td className="px-6 py-2  border border-slate-600 whitespace-nowrap">
                          {data?.project_completion_status_in_percentage && (
                            <>
                              {data?.project_completion_status_in_percentage}%
                            </>
                          )}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.tender_floated == "yes"
                            ? "Y"
                            : data?.tender_floated == "no"
                            ? "N"
                            : ""}
                        </td>
                        <td className="px-6 py-2  border border-slate-600">
                          {data?.tender_floated == "yes"
                            ? "N"
                            : data?.tender_floated == "no"
                            ? "Y"
                            : ""}
                        </td>
                        <td className="px-6  border border-slate-600 whitespace-nowrap">
                          {data?.financial_progress
                            ? indianAmount(data?.financial_progress)
                            : ""}
                        </td>
                        <td className="px-6  border border-slate-600 whitespace-nowrap">
                          {data?.financial_progress &&
                            data?.project_cost &&
                            indianAmount(
                              data?.project_cost - data?.financial_progress
                            )}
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

export default FinancialReportTable;
