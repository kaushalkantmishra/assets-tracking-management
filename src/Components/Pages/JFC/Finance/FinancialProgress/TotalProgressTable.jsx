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

const   TotalProgressTable = (props) => {
  const inputStyle = "border-none  rounded leading-5 px-2 py-1 h-8";
  const roWStyle = "px-6 py-2  border border-slate-600";
  const tableRoWStyle = " border-b bg-white ";

  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    pageStyle: `@media print {
      @page {
        size: 1500mm 1500mm;
        margin: 2;
      }
    }`,
  });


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
              <h2 className="">Physical and Financial Progress Report</h2>
            </div>
            
          </div>

          {/* table */}

          <div className="mt-5" ref={componentRef}>
            <div className="relative overflow-x-auto">
              <form
                
              >
                <table className="w-full text-sm rtl:text-right text-gray-500 border-collapse border border-slate-500 text-center  ">
                  <thead className="text-xs text-white bg-[#00B050] ">
                    
                  <tr>
                      {/* <th scope="col" className="px-6 border border-slate-600">
                      </th> */}
                      <th
                        scope="col"
                        colspan="2"
                        className="px-28 py-4 border border-slate-600 whitespace-nowrap"
                      >
                      </th>
                      
                      <th scope="col" colspan="2" className="px-6 py-4  border border-slate-600">
                       Approved by HLMC 
                      </th>
                     
                      <th scope="col" colspan="5" className="px-6 py-4  border border-slate-600">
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
                        Grant Type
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

                      <th scope="col" className="px-6  border border-slate-600">
                        Project Not Started Yet
                      </th>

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
                    
                    {(props?.cityType == "million plus" ||
                      props?.cityType == "non million") && (
                      <tr className={tableRoWStyle}>
                        <td className={`${roWStyle} font-bold text-black`}>Tied</td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.tied?.totalFundReleaseToULBs
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalApprovedSchemes}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.tied?.totalAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalProjectCompleted}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalWorkInProgress}
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.tied
                              ?.totalNumberOfTenderFloated
                          }
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalTenderNotFloated}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalProjectNotStarted}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.tied?.totalExpenditure
                          )}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.tied?.totalBalanceAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.tied?.totalFinancialProgress}
                          { props?.financeTotData?.untied
                              ?.totalFinancialProgress&& <>{ props?.financeTotData?.untied
                                ?.totalFinancialProgress}%</>}
                        </td>
                      </tr>
                    )}

                    {props?.cityType == "non million" && (
                      <tr className={tableRoWStyle}>
                        <td className={`${roWStyle} font-bold text-black`}>Untied</td>
                        {/* <td className=" border border-slate-600"></td> */}
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.untied
                              ?.totalFundReleaseToULBs
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.untied?.totalApprovedSchemes}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.untied?.totalAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.untied?.totalProjectCompleted}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.untied?.totalWorkInProgress}
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.untied
                              ?.totalNumberOfTenderFloated
                          }
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.untied?.totalTenderNotFloated}
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.untied
                              ?.totalProjectNotStarted
                          }
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.untied?.totalExpenditure
                          )}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.untied?.totalBalanceAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                          {/* {
                            props?.financeTotData?.untied
                              ?.totalFinancialProgress
                          } */}
                           { props?.financeTotData?.untied
                              ?.totalFinancialProgress&& <>{ props?.financeTotData?.untied
                                ?.totalFinancialProgress}%</>}
                        </td>
                      </tr>
                    )}

                    {props?.cityType == "million plus" && (
                      <tr className={tableRoWStyle}>
                        <td className={`${roWStyle} font-bold text-black`}>Ambient</td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.ambient
                              ?.totalFundReleaseToULBs
                          )}
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.ambient?.totalApprovedSchemes}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.ambient?.totalAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.ambient
                              ?.totalProjectCompleted
                          }
                        </td>
                        <td className={roWStyle}>
                          {props?.financeTotData?.ambient?.totalWorkInProgress}
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.ambient
                              ?.totalNumberOfTenderFloated
                          }
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.ambient
                              ?.totalTenderNotFloated
                          }
                        </td>
                        <td className={roWStyle}>
                          {
                            props?.financeTotData?.ambient
                              ?.totalProjectNotStarted
                          }
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.ambient?.totalExpenditure
                          )}
                        </td>
                        <td className={roWStyle}>
                          {indianAmount(
                            props?.financeTotData?.ambient?.totalBalanceAmount
                          )}
                        </td>
                        <td className={roWStyle}>
                         
                          { props?.financeTotData?.ambient
                              ?.totalFinancialProgress && <>{ props?.financeTotData?.ambient
                                ?.totalFinancialProgress}%</>}
                        </td>
                      </tr>
                    )}

                    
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

export default TotalProgressTable;
