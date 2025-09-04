import React, { useEffect, useState } from "react";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import { useNavigate } from "react-router-dom";
import BarLoader from "@/Components/Common/Loaders/BarLoader";
import goldmedal from "@/Components/assets/gold-medal.svg";
import silvermedal from "@/Components/assets/silver-medal.svg";
import bronzemedal from "@/Components/assets/bronze-medal.svg";
import { IoMdArrowUp } from "react-icons/io";
import Chart from "react-apexcharts";
import { MdKeyboardArrowRight } from "react-icons/md";
import MapIndex from "./Segments/MapIndex";
import toast from "react-hot-toast";
import { indianAmount } from "@/Components/Common/PowerupFunctions";
import LoaderApi from "@/Components/Common/Loaders/LoaderApi";
import { MdOutlineRefresh } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

function MisDashboard() {
  const {
    api_getUlbs,
    api_getUlbSchemes,
    api_getMillionData,
    api_getNonMillionData,
    api_getUlbFilter,
    api_getFinancialSummary,
  } = ProjectApiList();

  const navigate = useNavigate();
  const [isLoading, setisLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [ulbData, setulbData] = useState([]);
  const [ulbSchemeData, setulbScheme] = useState([]);
  const [millionPlusData, setMillionPlusData] = useState();
  const [nonMillionPlusData, setNonMillionPlusData] = useState([]);
  const [nonMillionPlusFilterData, setNonMillionPlusFilterData] = useState();

  const [millionulbName, setMillionUlbName] = useState("");
  const [milliongrantType, setMillionGrantType] = useState("");
  const [milliongrantUsedFor, setMillionGrantUsedFor] = useState("");
  const [millionyear, setMillionYear] = useState("");

  const [nonMillionulbName, setNonMillionUlbName] = useState("");
  const [nonMilliongrantType, setNonMillionGrantType] = useState("");
  const [nonMilliongrantUsedFor, setNonMillionGrantUsedFor] = useState("");
  const [nonMillionyear, setNonMillionYear] = useState("");

  const [ulbNonMillion, setulbNonMillion] = useState("");
  const [ulbMillion, setulbMillion] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // const handleOptionClick = (option) => {
  //   console.log(option); // Handle the selected option
  //   setIsOpen(false); // Close the dropdown after selection
  // };

  // console.log(nonMillionPlusData[4],"========================>>>")

  const getFinanceData = () => {
    setLoading(true);
    AxiosInterceptors.get(`${api_getFinancialSummary}`, ApiHeader())
      .then(function (response) {
        setLoading(false);
        // setulbData(response?.data?.data);
      })
      .catch(function (error) {
        setLoading(false);
        toast.error("Something went wrong");
      });
  };
  const getUlb = () => {
    AxiosInterceptors.get(`${api_getUlbs}`, ApiHeader())
      .then(function (response) {
        setulbData(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getUlbSchemes = () => {
    AxiosInterceptors.get(`${api_getUlbSchemes}`, ApiHeader())
      .then(function (response) {
        setulbScheme(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getNonMillionUlbData = () => {
    AxiosInterceptors.get(
      `${api_getUlbFilter}?city_type=${"non million"}`,
      ApiHeader()
    )
      .then(function (response) {
        setulbNonMillion(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getMillionUlbData = () => {
    AxiosInterceptors.get(
      `${api_getUlbFilter}?city_type=${"million plus"}`,
      ApiHeader()
    )
      .then(function (response) {
        setulbMillion(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getMillionCities = () => {
    AxiosInterceptors.get(
      `${api_getMillionData}?ulb_name=${millionulbName}&grant_type=${milliongrantType}&financial_year=${millionyear}&sector=${milliongrantUsedFor}`,
      ApiHeader()
    )
      .then(function (response) {
        if (
          response?.data?.status == true &&
          response?.data?.data?.length > 0
        ) {
          setMillionPlusData(response?.data?.data);
        } else if (
          response?.data?.status == true &&
          !response?.data?.data?.length
        ) {
          setMillionPlusData(response?.data?.data);
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getNonMillionCities = () => {
    AxiosInterceptors.get(
      `${api_getNonMillionData}?ulb_name=${nonMillionulbName}&grant_type=${nonMilliongrantType}&financial_year=${nonMillionyear}&sector=${nonMilliongrantUsedFor}`,
      ApiHeader()
    )
      .then(function (response) {
        const resData = response?.data?.data;
        if (
          response?.data?.status == true &&
          response?.data?.data?.length > 0
        ) {
          setNonMillionPlusData((prev) => {
            let data = [];
            if (prev.length !== 0) {
              if (nonMillionulbName) {
                data = [...prev];
                data[4] = resData[0];
              } else {
                data = resData;
              }
            } else {
              data = resData;
            }
            return data;
          });
        } else if (
          response?.data?.status == true &&
          !response?.data?.data?.length
        ) {
          setNonMillionPlusData((prev) => {
            let data = [];
            if (prev.length !== 0) {
              data = [...prev];
              data[4] = resData[0];
            } else {
              data = resData;
            }
            return data;
          });
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const getNonMillionFilterCities = () => {
    AxiosInterceptors.get(
      `${api_getNonMillionData}?ulb_name=${nonMillionulbName}&grant_type=${nonMilliongrantType}&financial_year=${nonMillionyear}&sector=${nonMilliongrantUsedFor}`,
      ApiHeader()
    )
      .then(function (response) {
        if (
          response?.data?.status == true &&
          response?.data?.data?.length > 0
        ) {
          setNonMillionPlusFilterData(response?.data?.data);
        } else if (
          response?.data?.status == true &&
          !response?.data?.data?.length
        ) {
          setNonMillionPlusFilterData(response?.data?.data);
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  // million Plus map data

  let ulbMillionName = (
    Array.isArray(millionPlusData) ? millionPlusData : []
  )?.map(
    (data) => data?.ulb_name.split(" ")[0]
    // .map((word) => word[0])
    // .join("")
    // .toUpperCase()
  );

  let approvedProject = (
    Array.isArray(millionPlusData) ? millionPlusData : []
  )?.map((data) => data?.approved_project);

  let tenderProject = (
    Array.isArray(millionPlusData) ? millionPlusData : []
  )?.map((data) => data?.tender_approved);

  let approvedAmount = (
    Array.isArray(millionPlusData) ? millionPlusData : []
  )?.map((data) => data?.approved_amount);

  let expenditure = (
    Array.isArray(millionPlusData) ? millionPlusData : []
  )?.map((data) => data?.expenditure);

  //Non million Plus map data

  let ulbNonMillionName = (
    Array.isArray(nonMillionPlusData) ? nonMillionPlusData : []
  )?.map((data) => data?.ulb_name.split(" ")[0]);

  let approvedProjectNonMillion = (
    Array.isArray(nonMillionPlusData) ? nonMillionPlusData : []
  )?.map((data) => data?.approved_project);

  let tenderProjectNonMillion = (
    Array.isArray(nonMillionPlusData) ? nonMillionPlusData : []
  )?.map((data) => data?.tender_approved);

  let approvedAmountNonMillion = (
    Array.isArray(nonMillionPlusData) ? nonMillionPlusData : []
  )?.map((data) => data?.approved_amount);

  let expenditureNonMillion = (
    Array.isArray(nonMillionPlusData) ? nonMillionPlusData : []
  )?.map((data) => data?.expenditure);

  // charts
  const millionPlueOne = {
    option: {
      chart: {
        id: "",
        toolbar: { show: false },
      },
      xaxis: {
        categories: ulbMillionName,
      },
      fill: {
        colors: ["#656FFF", "#4338ca"],
      },
      plotOptions: {
        bar: {
          columnWidth: "50%",
          dataLabels: {
            position: "top", // or 'bottom'
          },
        },
      },
      dataLabels: {
        enabled: false, // This hides the labels on the bars
      },
    },
    series: [
      {
        name: "Approved Project",
        data: approvedProject,
        color: "#656FFF",
      },
      {
        name: "Number of Tender Approved",
        data: tenderProject,
        color: "#4338ca",
      },
    ],
  };

  const millionPlueTwo = {
    option: {
      chart: {
        id: "",
        toolbar: { show: false },
      },
      xaxis: {
        categories: ulbMillionName,
      },
      fill: {
        colors: ["#656FFF", "#4338ca"],
      },
      plotOptions: {
        bar: {
          columnWidth: "50%",
          dataLabels: {
            position: "top", // or 'bottom'
          },
        },
      },
      dataLabels: {
        enabled: false, // This hides the labels on the bars
      },
    },
    series: [
      {
        name: "Approved Amount",
        data: approvedAmount,
        color: "#656FFF",
      },
      {
        name: "Expenditure",
        data: expenditure,
        color: "#4338ca",
      },
    ],
  };

  const NonMillionOne = {
    option: {
      chart: {
        id: "",
        toolbar: { show: false },
      },
      xaxis: {
        categories: ulbNonMillionName,
      },
      fill: {
        colors: ["#656FFF", "#4338ca"],
      },
      plotOptions: {
        bar: {
          columnWidth: "50%",
          dataLabels: {
            position: "top", // or 'bottom'
          },
        },
      },
      dataLabels: {
        enabled: false, // This hides the labels on the bars
      },
    },
    series: [
      {
        name: "Approved Project",
        data: approvedProjectNonMillion,
        color: "#656FFF",
      },
      {
        name: "Number of Tender Approved",
        data: tenderProjectNonMillion,
        color: "#4338ca",
      },
    ],
  };

  
  const NonMillionTwo = {
    option: {
      chart: {
        id: "",
        toolbar: { show: false },
      },
      xaxis: {
        categories: ulbNonMillionName,
      },
      fill: {
        colors: ["#656FFF", "#4338ca"],
      },
      plotOptions: {
        bar: {
          columnWidth: "50%",
          dataLabels: {
            position: "top", // or 'bottom'
          },
        },
      },
      dataLabels: {
        enabled: false, // This hides the labels on the bars
      },
    },
    series: [
      {
        name: "Approved Amount",
        data: approvedAmountNonMillion,
        color: "#656FFF",
      },
      {
        name: "Expenditure",
        data: expenditureNonMillion,
        color: "#4338ca",
      },
    ],
  };

  useEffect(() => {
    getUlb();
    getUlbSchemes();
    getNonMillionUlbData();
    getMillionUlbData();
  }, []);

  useEffect(() => {
    getMillionCities();
  }, [millionulbName, milliongrantType, milliongrantUsedFor, millionyear]);

  useEffect(() => {
    getNonMillionCities();
    // getNonMillionFilterCities()
  }, [
    nonMillionulbName,
    nonMilliongrantType,
    nonMilliongrantUsedFor,
    nonMillionyear,
  ]);

  const filterDuplicate = (data) => {
    const result = data.filter((item) => {
      let flag = true;
      nonMillionPlusData?.forEach((mitem) => {
        if (item?.ulb_id === mitem?.ulb_id) {
          flag = false;
        }
      });
      if (flag) {
        return item;
      }
    });
    return result;
  };

  // loader
  if (isLoading) {
    return (
      <>
        <BarLoader />
        <div className="min-h-screen"></div>
      </>
    );
  }

  return (
    <>
      {loading && <LoaderApi />}
      <div className={`${loading ? "blur-[2px]" : ""}`}>
        <div className={`flex justify-between items-center m-4`}>
          <div className="">
            <h1 className="text-4xl">Department MIS report summary</h1>
            <h1 className="text-sm flex text-gray-500">
              E-Governance <MdKeyboardArrowRight className="text-xl" />{" "}
              Department MIS report Summary
            </h1>
          </div>
          <div className="flex gap-5">
            <div className="z-[1000] fixed right-10 mt-20">
              <button
                className="bg-green-500 text-white rounded-full p-1 text-xs  flex flex-col justify-center items-center"
                onClick={() => getFinanceData()}
              >
                <MdOutlineRefresh className="text-2xl" />
              </button>
              <p className="text-[10px]">refresh</p>
            </div>

            {/*  */}

            <div className="dropdown relative ">
              <button
                onClick={toggleDropdown}
                className="dropdown-toggle bg-primary text-white w-52 px-2 py-1.5 rounded flex justify-between"
              >
                Department Reports <MdKeyboardArrowDown className="mt-1 mr-1" />
              </button>

              {isOpen && (
                <ul className="dropdown-menu bg-blue-600  space-y-2 absolute mt-1 rounded-lg border border-blue-200 pt-2 pb-2">
                  <li
                    className=" hover:bg-primary text-white w-52 px-2 py-1 cursor-pointer p-2"
                    onClick={() => navigate(`/fin-progress/mis-summary`)}
                  >
                    MIS Summary Report
                  </li>
                  <li
                    className=" hover:bg-primary text-white w-52 px-2 py-1 cursor-pointer p-2"
                    onClick={() => navigate(`/fin-progress/fund-released`)}
                  >
                    Suda Fund Release
                  </li>
                  <li
                    className=" hover:bg-primary text-white w-52 px-2 py-1 cursor-pointer p-2"
                    onClick={() => navigate(`/fin-progress/physical-progress`)}
                  >
                    Physical Progress Report
                  </li>
                  <li
                    className=" hover:bg-primary text-white w-52 px-2 py-1 cursor-pointer p-2"
                    onClick={() => navigate(`/fin-progress/financial-progress`)}
                  >
                    Financial Progress Report
                  </li>
                </ul>
              )}
            </div>

            {/*  */}
          </div>
        </div>
        <div className="flex justify-end text-blue-500">
          {ulbSchemeData?.length > 4 && (
            <div className="flex">
              scroll{" "}
              <MdKeyboardDoubleArrowRight className="ml-2 mt-1 animate-shake-fade-infinite" />
            </div>
          )}
        </div>
        <div className=" mx-auto p-4  flex gap-3 w-full overflow-x-auto">
          {(Array.isArray(ulbSchemeData) ? ulbSchemeData : [])?.map(
            (data, index) => (
              <div
                className="block max-w-xs px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-50 cursor-pointer"
                key={index}
                onClick={() =>
                  navigate(`/fin-progress/report-summary`, {
                    state: { UlbName: data?.ulb_name },
                  })
                }
              >
                <div className="flex justify-between">
                  <div className="text-sm">{data?.ulb_name} </div>
                  <div className="">
                    {index == 0 ? (
                      <img className="" src={goldmedal} alt="goldmedal.png" />
                    ) : index == 1 ? (
                      <img
                        className=""
                        src={silvermedal}
                        alt="silvermedal.png"
                      />
                    ) : index == 2 ? (
                      <img
                        className=""
                        src={bronzemedal}
                        alt="bronzemedal.png"
                      />
                    ) : (
                      <h1 className="bg-slate-100 text-slate-400 px-3 py-1 rounded-full">
                        {index + 1}
                      </h1>
                    )}
                  </div>
                </div>
                <div className="flex mt-2 gap-10 justify-between ">
                  
                  <div className="space-y-1 w-[80%]">
                    <h1 className="text-sm text-gray-400">
                      Financial Progress
                    </h1>
                    <h1 className="text-[1.1rem]">
                      {indianAmount(data?.financial_progress_schemeinfo)}
                    </h1>
                    {data?.total_schemes_schemeinfo && (
                      <h1 className="text-sm text-gray-400">
                        {data?.total_schemes_schemeinfo} Schemes
                      </h1>
                    )}
                  </div>
                 
                  <div className="flex flex-col w-[30%]">
                    <div className="h-12"></div>
                    <div className="flex flex-col items-start">
                      {data?.financial_progress_in_percentage_schemeinfo && (
                        <div className="flex flex-col">
                          <h1 className="text-[.60rem]">Financial Progress</h1>
                          <h1 className="text-[1rem] text-green-500 flex">
                            {data?.financial_progress_in_percentage_schemeinfo}%
                              <IoMdArrowUp className="mt-1" />
                          </h1>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )
          )}
        </div>

        <div
          className={` m-4 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md`}
        >
          <MapIndex ulbData={ulbData} />
        </div>

        {/* Million Plus Cities */}

        <div className="mt-10 m-4 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md flex justify-between items-center">
          <div className="">
            <h1 className="text-lg font-semibold">Million Plus Cities</h1>
          </div>
          <div className="flex gap-5">
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setMillionUlbName(e.target.value)}
              >
                <option value="">Ulb Name</option>
                {(Array.isArray(ulbMillion) ? ulbMillion : [])?.map(
                  (data, index) => (
                    <option key={index} value={data?.ulb_name}>
                      {data?.ulb_name}
                    </option>
                  )
                )}
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setMillionGrantType(e.target.value)}
              >
                <option value="">Grant Type</option>
                <option value="tied">Tied</option>
                <option value="ambient">Ambient</option>
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setMillionGrantUsedFor(e.target.value)}
                disabled={milliongrantType == "ambient"}
              >
                <option value="">Grant Used For</option>
                <option value="water">Water Supply</option>
                <option value="sanitation">Sanitation</option>
                <option value="swm">SWM</option>
                <option value="rejuvenation">Rejuvenation</option>
                <option value="others">Others</option>
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setMillionYear(e.target.value)}
              >
                <option value="">Year</option>
                <option value="2020-2021">2020 - 2021</option>
                <option value="2021-2022">2021 - 2022</option>
                <option value="2022-2023">2022 - 2023</option>
                <option value="2023-2024">2023 - 2024</option>
                <option value="2024-2025">2024 - 2025</option>
                <option value="2025-2026">2025 - 2026</option>
              </select>
            </form>
          </div>
        </div>

        <div className="m-4 flex justify-between gap-10">
          <div className="bg-white border border-gray-200 rounded-lg shadow-md w-full">
            <Chart
              options={millionPlueOne.option}
              series={millionPlueOne.series}
              type="bar"
              style={{ width: "100%", marginTop: "2rem" }}
              height={320}
            />
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-md w-full">
            <Chart
              options={millionPlueTwo.option}
              series={millionPlueTwo.series}
              type="bar"
              style={{ width: "100%", marginTop: "2rem" }}
              height={320}
            />
          </div>
        </div>

        {/* Non Million Cities */}

        <div className="mt-10 m-4 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md flex justify-between items-center">
          <div className="">
            <h1 className="text-lg font-semibold">Non Million Cities</h1>
          </div>
          <div className="flex gap-5">
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setNonMillionUlbName(e.target.value)}
              >
                <option value="">Ulb Name</option>
                {(Array.isArray(ulbNonMillion)
                  ? filterDuplicate(ulbNonMillion)
                  : []
                )?.map((data, index) => (
                  <option key={index} value={data?.ulb_name}>
                    {data?.ulb_name}
                  </option>
                ))}
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setNonMillionGrantType(e.target.value)}
              >
                <option value="">Grant Type</option>
                <option value="tied">Tied</option>
                <option value="untied">Untied</option>
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setNonMillionGrantUsedFor(e.target.value)}
              >
                <option value="">Grant Used For</option>
                <option value="water">Water Supply</option>
                <option value="sanitation">Sanitation</option>
                <option value="swm">SWM</option>
                <option value="rejuvenation">Rejuvenation</option>
                <option value="others">Others</option>
              </select>
            </form>
            <form className="max-w-sm ">
              <select
                id=""
                className="border border-gray-300 text-blue-600 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block w-full p-2 shadow-md"
                onChange={(e) => setNonMillionYear(e.target.value)}
              >
                <option value="">Year</option>
                <option value="2020-2021">2020 - 2021</option>
                <option value="2021-2022">2021 - 2022</option>
                <option value="2022-2023">2022 - 2023</option>
                <option value="2023-2024">2023 - 2024</option>
                <option value="2024-2025">2024 - 2025</option>
                <option value="2025-2026">2025 - 2026</option>
              </select>
            </form>
          </div>
        </div>

        <div className="m-4 flex justify-between gap-10">
          <div className="bg-white border border-gray-200 rounded-lg shadow-md w-full flex">
            <Chart
              options={NonMillionOne.option}
              series={NonMillionOne.series}
              type="bar"
              style={{ width: "100%", marginTop: "2rem" }}
              height={320}
            />
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-md w-full">
            <Chart
              options={NonMillionTwo.option}
              series={NonMillionTwo.series}
              type="bar"
              style={{ width: "100%", marginTop: "2rem" }}
              height={320}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default MisDashboard;
