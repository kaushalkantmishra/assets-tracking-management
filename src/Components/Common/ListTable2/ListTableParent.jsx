//////////////////////////////////////////////////////////////////////////////////////
//    Author - Talib Hussain
//    Version - 1.0
//    Date - 24 june 2022
//    Revision - 1
//    Project - JUIDCO
//    Component  - ListTableParent
//    DESCRIPTION - ListTableParent Component
//////////////////////////////////////////////////////////////////////////////////////
import React, { useEffect, useState, useRef } from "react";
import { usePDF } from "react-to-pdf"; // import { useQuery } from "react-query";
import ListTable from "./ListTable";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import { CSVDownload } from "react-csv";
import ShimmerEffectInline from "@/Components/Common/Loaders/ShimmerEffectInline";
import GlobalFilter from "./GlobalFilter";
import { FiFilter } from "react-icons/fi";
import SideSection from "../SearchPanel/SidebarTailwind";
import ProjectApiList from "@/Components/api/ProjectApiList";
import { FaArrowRightLong } from "react-icons/fa6";
import generatePDF from "react-to-pdf";
import ExportTableData from "../ExportTable/ExportTableData";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ListTableParent = (props) => {
  // 👉 State constants 👈
  const [perPageCount, setperPageCount] = useState(10);
  const [pageCount, setpageCount] = useState(1);
  const [currentPage, setcurrentPage] = useState(1);
  const [lastPage, setlastPage] = useState(0);
  const [totalCount, settotalCount] = useState(0);
  const [exportData, setexportData] = useState();
  const [csvStatus, setcsvStatus] = useState(false);
  const [errorState, seterrorState] = useState(false);
  const [dataList, setdataList] = useState([]);
  const [loader, setloader] = useState(false);
  const [perPageData, setPerPageData] = useState(5);
  const [pagination, setPagination] = useState({});
  const [searchFilter, setSearchFilter] = useState("");
  const [bounce, setbounce] = useState("hidden");
  const [filter, setFilter] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { api_exportcsv } = ProjectApiList();

  const { toPDF, targetRef } = usePDF({ filename: "page.pdf" });

  const searchPanelItems = [
    { name: "project_proposal_no", caption: "Project Proposal Number" },
  ];

  const navigate = useNavigate();

  //animation for open and close filter bar
  const open1 = `animate__animated animate__slideInLeft animate__faster `;
  const close1 = `w-0 sm:w-3 animate__animated animate__fadeOutLeft animate__faster transition-all delay-150`;

  // get the data from the localhost
  var userDetails = localStorage.getItem("userDetails");
  var userDetailsObj = JSON.parse(userDetails);
  var ulbName = userDetailsObj.ulb;
  let ulbId = localStorage.getItem("ulbId");

  // 👉 Function 1 👈
  const searchOldFun = (yearDate) => {
    setloader(true);
    seterrorState(false);

    if (
      props?.requestBody?.length &&
      Object.keys(props?.requestBody).length !== 0
    ) {
      typeof props.loader == "function" && props.loader(true);
    }

    const returnCategoryFilter = (fieldName, categoryFilter) => {
      if (categoryFilter?.length === 0) {
        return;
      }
      const filtered = categoryFilter.map((item) => [`${fieldName}=${item}`]);
      return filtered.join("&");
    };

    // if(!currentPage){
    //   setcurrentPage(1)
    // }

    AxiosInterceptors.get(
      `${props?.api}?take=${perPageData}&page=${currentPage}&grant_type=${props?.grantType}&ulb=${ulbName}&financial_year=${yearDate}&ulb_name=${props?.ulb_name}&inbox=${props?.page}&ulb_id=${ulbId}`,
      ApiHeader()
    )
      .then((res) => {
        if (res?.data?.status == true) {
          props?.getData && props?.allData(res?.data?.data);
          // props?.setRefNo(res?.data?.data[0].reference_no)
          setdataList(res?.data?.data);
          setPagination(res?.data?.pagination);
          settotalCount(res?.data?.pagination?.totalPage);
          setcurrentPage(res?.data?.pagination?.currentPage);
          setlastPage(res?.data?.pagination?.currentTake);
          seterrorState(false);
        } else {
          seterrorState(true);
        }
      })
      .catch((err) => toast.error("Error in fetching Details"))
      .finally(() => {
        setloader(false);
        if (
          props?.requestBody?.length &&
          Object.keys(props?.requestBody).length !== 0
        ) {
          typeof props.loader == "function" && props.loader(false);
        }
        seterrorState(false);
      });
  };

  // 👉 Function 2 👈
  const nextPageFun = () => {
    console.log(pagination?.next);
    if (pagination?.next) {
      setcurrentPage(pagination?.next);
      setPerPageData(pagination?.next);
    }
  };

  // 👉 Function 3 👈
  const prevPageFun = () => {
    // setpageCount(currentPage - 1);
    if (pagination?.previous) {
      setcurrentPage(pagination?.previous);
      setPerPageData(pagination?.previous);
    }
  };

  // 👉 Function 4 👈
  const perPageFun = (val) => {
    let checkPage = parseInt(totalCount / val);
    let checkPageRemainder = parseInt(totalCount % val);

    // console.log("total count => ", totalCount,
    // "\n Per page => ", val,
    // "\n checkPage => ", checkPage,
    // "\n check page remainder => ", checkPageRemainder)

    if (checkPageRemainder == 0) {
      checkPage < currentPage && setpageCount(checkPage);
      setperPageCount(val);
      return;
    }

    if (checkPageRemainder != 0) {
      checkPage + 1 < currentPage && setpageCount(checkPage + 1);
      setperPageCount(val);
      return;
    }

    // setperPageCount(val)
  };

  // 👉 Function 5 👈
  const firstPageFun = () => {
    setpageCount(1);
  };

  // 👉 Function 6 👈
  const lastPageFun = () => {
    setpageCount(lastPage);
  };

  // 👉 Function 7 👈
  const gotoPageFun = (val) => {
    setpageCount(val);
  };

  // 👉 Function 8 👈
  const makeExportFun = (dataList) => {
    let data = dataList?.map((elem, index) => {
      // Map over the columns for each element in dataList
      const rowData = props?.columns?.map((col, columnIndex) => {
        var value = elem[col?.accessor];

        if (col?.option && col?.option?.length > 0) {
          const matchingOption = col?.option?.find((option) =>
            option.hasOwnProperty(elem[col?.accessor])
          );

          if (matchingOption) {
            value = matchingOption[elem[col?.accessor]];
          } else {
            value = elem[col?.accessor];
          }
        }

        return (
          col?.Header.toLowerCase() != "action" && {
            [col?.Header]: col?.accessor ? value : index + 1,
          }
        );
      });

      // Combine rowData for each element into a single object
      return Object.assign({}, ...rowData);
    });

    return data;
  };

  // 👉 Function 9 👈
  const exportDataFun = () => {
    const date = new Date();
    setloader(true);
    setcsvStatus(false);
    AxiosInterceptors.post(
      api_exportcsv,
      {
        table: props?.table,
      },
      ApiHeader()
    )
      .then((res) => {
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `${
          props?.table
        }-${date.getDate()}${date.getMonth()}${date.getFullYear()}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);

        setloader(false);
      })
      .catch((err) => {
        setloader(false);
      });
  };

  // 👉 Function 10 👈
  const downloadFun = () => {
    setcsvStatus(true);
  };

  // useEffect(() => {
  //   var userDetails = localStorage.getItem("userDetails");
  //   var userDetailsObj = JSON.parse(userDetails);
  //   var ulbValue = userDetailsObj.ulb;
  //   setUlbData(ulbValue)
  // }, []);

  // 👉 Calling Function 1 on Data change 👈
  useEffect(() => {
    setloader(true);
    setpageCount(1);
    setloader(false);
  }, [currentPage, perPageData]);

  useEffect(() => {
    //adding debouncing in search query
    setloader(true);
    const getData = setTimeout(() => {
      searchOldFun(props?.yearData);
    }, 500);
    return () => clearTimeout(getData);
  }, [pageCount, perPageCount, searchFilter, props?.yearData]);

  const useFilter = () => {
    searchOldFun();
  };

  useEffect(() => {
    searchOldFun(props?.yearData);
  }, [currentPage, perPageCount]);

  useEffect(() => {
    if(props?.reload){

      searchOldFun(props?.yearData)
    }
  }, [props?.reload,props?.yearData]);

  const exportBtnStyle = `bg-green-700 text-white px-2 rounded-md flex items-center gap-1 hover:bg-green-900`;

  return (
    <>
      {/* 👉 When error occured 👈 */}
      {errorState && (
        <div
          className="bg-red-100 border border-red-400 text-red-700 pl-4 pr-16 py-3 rounded relative text-center"
          role="alert"
        >
          <strong className="font-bold">Sorry! </strong>
          <span className="block sm:inline">
            Some error occured while fetching list. Please try again later.
          </span>
          <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
        </div>
      )}

      {/* 👉 Download CSV 👈 */}
      {csvStatus && <CSVDownload data={exportData} />}

      <div className="space-y-8">
        <div className="flex w-full space-x-2">
          {/* 👉 Filter sidebar Component 👈 */}
          {isOpen && (
            <div className={`${isOpen ? open1 : close1} mt-2`}>
              <SideSection
                setIsOpen={setIsOpen}
                filter={filter}
                setFilter={setFilter}
                useFilter={useFilter}
              />
            </div>
          )}
          {/* table */}
          <div className="flex w-full">
            {/* 👉 Loader 👈 */}
            {loader && <ShimmerEffectInline />}

            {!loader && dataList?.length > 0 ? (
              <div className="mb-10 ml-2" id="printable-content">
                {/* 👉 Listtable 👈 */}

                <ListTable
                  search={props?.search}
                  currentPage={currentPage}
                  lastPage={lastPage}
                  goFirst={firstPageFun}
                  goLast={lastPageFun}
                  count1={totalCount}
                  columns={props?.columns}
                  dataList={dataList}
                  exportStatus={props?.exportStatus}
                  perPage={perPageCount}
                  perPageC={perPageFun}
                  totalCount={totalCount}
                  nextPage={nextPageFun}
                  prevPage={prevPageFun}
                  exportDataF={exportDataFun}
                  exportData={exportData}
                  gotoPage={(val) => gotoPageFun(val)}
                  perPageData={perPageData}
                  setPerPageData={setPerPageData}
                  searchFilter={searchFilter}
                  showDiv={props.showDiv}
                  setSearchFilter={setSearchFilter}
                  pagination={pagination}
                  loader={loader}
                  handlePrint={props?.handlePrint}
                  componentRef={props?.componentRef}
                />
              </div>
            ) : (
              // 👉 When no data available 👈
              <>
                {!loader && (
                  <div
                    className="bg-red-100 border w-full flex justify-center ml-2 mt-2 items-center border-red-400 text-red-700 py-10 rounded relative text-center"
                    role="alert"
                  >
                    <span className="block sm:inline">No data available.</span>
                    <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default ListTableParent;
