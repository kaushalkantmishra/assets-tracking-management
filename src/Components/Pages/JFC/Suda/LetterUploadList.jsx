import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
// import Modal from "react-modal";
import * as yup from "yup";
import moment from "moment";

import ProjectApiList from "@/Components/api/ProjectApiList";
import BarLoader from "@/Components/Common/Loaders/BarLoader";
import ThemeStyle from "@/Components/Common/ThemeStyle";
import { RotatingLines } from "react-loader-spinner";
import { useNavigate, useParams } from "react-router-dom";
import ListTableParent from "@/Components/Common/ListTable2/ListTableParent";
import ImgModal from "@/Components/Common/Modal/ImgModal";

function DdHandoverList(props) {
  const navigate = useNavigate();
  const { module } = useParams();
  // ══════════════════════════════║🔰 Custom style 🔰║═══════════════════════════════════

  const { labelStyle, headingStyle, titleStyle, addButtonColor } = ThemeStyle();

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
      Header: "Letter Id",
      accessor: "id",
      Cell: ({ cell }) => <div className="pr-2">{cell.row.values.id}</div>,
    },
    {
      Header: "Ulb ",
      accessor: "ULB",
      Cell: ({ cell }) => (
        <div className="pr-2">
          {cell.row.values.ULB == null ? "All Ulb" : cell.row.values.ULB}
        </div>
      ),
    },
    {
      Header: "Letter No",
      accessor: "order_number",
      Cell: ({ cell }) => (
        <div className="pr-2">{cell.row.values.order_number}</div>
      ),
    },
    {
      Header: "Letter",
      accessor: "letter_url",
      Cell: ({ cell }) => (
        <div className="pr-2">
          <ImgModal imageUrl={cell.row.values.letter_url} />
        </div>
      ),
    },
    {
      Header: "Subject",
      accessor: "subject",
      Cell: ({ cell }) => (
        <div className="pr-2">{cell.row.values.subject}</div>
      ),
    },
    {
      Header: "Date",
      accessor: "created_at",
      Cell: ({ cell }) => (
        <div className="pr-2">{cell.row.values.created_at.split("T")[0]}</div>
      ),
    },

    {
      Header: "Action",
      accessor: "action",
      Cell: ({ cell }) => (
        <>
          <button
            className="bg-[#4338CA] text-white px-2 py-1 rounded hover:bg-[#373081]"
            onClick={() => {
              props?.sendLetter(cell.row.values.id, cell.row.values.ulb_id);
            }}
          >
            Send
          </button>

          <button
            className="bg-[#cd2c2c] text-white px-2 py-1 rounded hover:bg-[#872727] ml-3"
            onClick={() => {
              props?.deleteLetter(cell.row.values.id);
            }}
          >
            Delete
          </button>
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
      Header: "Letter Id",
      accessor: "id",
      Cell: ({ cell }) => <div className="pr-2">{cell.row.values.id}</div>,
    },
    {
      Header: "Ulb",
      accessor: "ULB",
      Cell: ({ cell }) => (
        <div className="pr-2">
          {cell.row.values.ULB == null ? "All Ulb" : cell.row.values.ULB}
        </div>
      ),
    },
    {
      Header: "Letter No",
      accessor: "order_number",
      Cell: ({ cell }) => (
        <div className="pr-2">{cell.row.values.order_number}</div>
      ),
    },
    {
      Header: "Letter",
      accessor: "letter_url",
      Cell: ({ cell }) => (
        <div className="pr-2">
          <ImgModal imageUrl={cell.row.values.letter_url} />
        </div>
      ),
    },
    {
      Header: "Date",
      accessor: "created_at",
      Cell: ({ cell }) => (
        <div className="pr-2">{cell.row.values.created_at.split("T")[0]}</div>
      ),
    },
  ];

  const fetchResouceList = (data) => {
    console.log(data, "payload data for searchin water");
    setRequestBody(data);
    setchangeData((prev) => prev + 1);
  };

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
        return "SRIN";
      case "outbox":
        return "SROUT";
      default:
        return "SRIN";
    }
  };

  return (
    <>
      {loader && <BarLoader />}
      <div className="container mx-auto p-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 w-full">
          <div className="col-span-12">
            <>
              <ListTableParent
                table={tableSelector(props?.page)}
                page={props?.page}
                api={props.api}
                columns={props?.page == "true" ? COLUMNS : COLUMNS2}
                requestBody={requestBody} // sending body
                changeData={changeData} // send action for new payload
                showDiv={true}
                reload={props?.reload}
              />
            </>
          </div>
        </div>
      </div>
    </>
  );
}

export default DdHandoverList;
