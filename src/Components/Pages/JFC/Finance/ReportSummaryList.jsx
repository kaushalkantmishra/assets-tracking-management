import React, { useState } from "react";
import BarLoader from "@/Components/Common/Loaders/BarLoader";
import { useNavigate } from "react-router-dom";
import ListTableParent from "@/Components/Common/ListTable2/ListTableParent";
import { indianAmount } from "@/Components/Common/PowerUps/PowerupFunctions";
import { AiFillEdit } from "react-icons/ai";
import { IoEyeSharp } from "react-icons/io5";
import { indianDate, nullToNA } from "@/Components/Common/PowerupFunctions";

function ReportSummaryList(props) {
  const navigate = useNavigate();

  // ══════════════════════════════║🔰Usestate🔰║═══════════════════════════════════

  const [changeData, setchangeData] = useState(0);
  const [requestBody, setRequestBody] = useState(null);
  const [isLoading, setisLoading] = useState(false);
  const [loader, setloader] = useState(false);

  // ══════════════════════════════║🔰Columns🔰║═══════════════════════════════════
  const COLUMNS = [
    {
      Header: "#",
      Cell: ({ row }) => <div className="pr-2">{row.index + 1}</div>,
    },
    {
      Header: "Scheme Id",
      accessor: "scheme_id",
      Cell: ({ cell }) => (
        <div className="pr-2 w-24 capitalize">
          {nullToNA(cell.row.values.scheme_id)}
        </div>
      ),
    },
    {
      Header: "Scheme Name",
      accessor: "scheme_name",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.scheme_name)}
        </div>
      ),
    },
    {
      Header: "Date of Approval by HLMC",
      accessor: "date_of_approval",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(indianDate(cell.row.values.date_of_approval))}
        </div>
      ),
    },
    {
      Header: "Approve Project Cost",
      accessor: "approved_project_cost",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(indianAmount(cell.row.values.approved_project_cost))}
        </div>
      ),
    },
    {
      Header: "Sector",
      accessor: "sector",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.sector)}
        </div>
      ),
    },
    {
      Header: "Project Completion Status",
      accessor: "project_completion_status",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.project_completion_status)}
        </div>
      ),
    },

    {
      Header: "Project Completion (%)",
      accessor: "project_completion_status_in_percentage",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {cell.row.values.project_completion_status_in_percentage
            ? `${nullToNA(
                cell.row.values.project_completion_status_in_percentage
              )}%`
            : "NA"}
        </div>
      ),
    },
    {
      Header: "Tender Floated",
      accessor: "tender_floated",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.tender_floated)}
        </div>
      ),
    },
    {
      Header: "Financial Progress",
      accessor: "financial_progress",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {cell.row.values.financial_progress == null
            ? nullToNA(cell.row.values.financial_progress)
            : nullToNA(indianAmount(cell.row.values.financial_progress))}
        </div>
      ),
    },
    {
      Header: "Financial Progress (%)",
      accessor: "financial_progress_in_percentage",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {cell.row.values.financial_progress_in_percentage
            ? `${nullToNA(cell.row.values.financial_progress_in_percentage)}%`
            : "NA"}
        </div>
      ),
    },
    {
      Header: "Action",
      accessor: "id",
      Cell: ({ cell }) => (
        <>
          <div className="flex justify-center items-center gap-2  text-gray-500">
            {cell.row.values.project_completion_status_in_percentage < 100 && (
              <div
                className="text-2xl hover:text-blue-500 cursor-pointer"
                onClick={() =>
                  navigate(`/fin-grant-form/edit`, {
                    state: {
                      scheme_id: cell.row.values.scheme_id,
                      grantType: props?.grantType,
                    },
                  })
                }
              >
                <AiFillEdit />
              </div>
            )}
            <div
              className="text-2xl hover:text-blue-500 cursor-pointer"
              onClick={() =>
                navigate(`/fin-grant-form/view`, {
                  state: {
                    scheme_id: cell.row.values.scheme_id,
                    grantType: props?.grantType,
                  },
                })
              }
            >
              <IoEyeSharp />
            </div>
          </div>
        </>
      ),
    },
  ];

  const COLUMNS2 = [
    {
      Header: "#",
      Cell: ({ row }) => <div className="pr-2">{row.index + 1}</div>,
    },
    {
      Header: "Scheme Id",
      accessor: "scheme_id",
      Cell: ({ cell }) => (
        <div className="pr-2 w-24 capitalize">
          {nullToNA(cell.row.values.scheme_id)}
        </div>
      ),
    },
    {
      Header: "Scheme Name",
      accessor: "scheme_name",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.scheme_name)}
        </div>
      ),
    },
    {
      Header: "Date of Approval by HLMC",
      accessor: "date_of_approval",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(indianDate(cell.row.values.date_of_approval))}
        </div>
      ),
    },
    {
      Header: "Approve Project Cost",
      accessor: "approved_project_cost",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(indianAmount(cell.row.values.approved_project_cost))}
        </div>
      ),
    },
    {
      Header: "Sector",
      accessor: "sector",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.sector)}
        </div>
      ),
    },
    {
      Header: "Project Completion Status",
      accessor: "project_completion_status",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.project_completion_status)}
        </div>
      ),
    },

    {
      Header: "Project Completion (%)",
      accessor: "project_completion_status_in_percentage",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.project_completion_status_in_percentage)}
        </div>
      ),
    },
    {
      Header: "Tender Floated",
      accessor: "tender_floated",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.tender_floated)}
        </div>
      ),
    },
    {
      Header: "Financial Progress",
      accessor: "financial_progress",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {cell.row.values.financial_progress == null
            ? nullToNA(cell.row.values.financial_progress)
            : nullToNA(indianAmount(cell.row.values.financial_progress))}
        </div>
      ),
    },
    {
      Header: "Financial Progress (%)",
      accessor: "financial_progress_in_percentage",
      Cell: ({ cell }) => (
        <div className="pr-2 capitalize">
          {nullToNA(cell.row.values.financial_progress_in_percentage)}
        </div>
      ),
    },
    // {
    //   Header: "Action",
    //   accessor: "id",
    //   Cell: ({ cell }) => (

    //     <>
    //       <div className="flex justify-center items-center gap-2  text-gray-500">
    //         {cell.row.values.project_completion_status_in_percentage < 100 &&
    //         <div
    //           className="text-2xl hover:text-blue-500 cursor-pointer"
    //           onClick={() =>
    //             navigate(`/fin-grant-form/edit`, {
    //               state: {
    //                 scheme_id: cell.row.values.scheme_id,
    //                 grantType: props?.grantType,
    //               },
    //             })
    //           }
    //         >
    //           <AiFillEdit />
    //         </div>}
    //         <div
    //           className="text-2xl hover:text-blue-500 cursor-pointer"
    //           onClick={() =>
    //             navigate(`/fin-grant-form/view`, {
    //               state: {
    //                 scheme_id: cell.row.values.scheme_id,
    //                 grantType: props?.grantType,
    //               },
    //             })
    //           }
    //         >
    //           <IoEyeSharp />
    //         </div>
    //       </div>
    //     </>
    //   ),
    // },
  ];

  // ══════════════════════════════║🔰Loader🔰║═══════════════════════════════════
  if (isLoading) {
    return (
      <>
        <BarLoader />
        <div className="min-h-screen"></div>
      </>
    );
  }

  const tableSelector = (page) => {
    switch (page) {
      case "inbox":
        return "DAIN";
      case "outbox":
        return "DAOUT";
      default:
        return "DAIN";
    }
  };

  return (
    <>
      {loader && <BarLoader />}

      <div className="">
        <div className="">
          <div className="flex justify-between"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 ">
          <div className="col-span-12">
            <>
              <ListTableParent
                table={tableSelector(props?.page)}
                api={props?.api}
                columns={props?.page == "eo" ? COLUMNS : COLUMNS2}
                requestBody={requestBody} // sending body
                changeData={changeData} // send action for new payload
                grantType={props?.grantType}
                yearData={props?.yearData}
                handlePrint={props?.handlePrint}
                componentRef={props?.componentRef}
                ulb_name={props?.ulb_name}
              />
            </>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReportSummaryList;
