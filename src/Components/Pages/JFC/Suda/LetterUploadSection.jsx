import React, { useEffect, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import toast from "react-hot-toast";
import LoaderApi from "@/Components/Common/Loaders/LoaderApi";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ThemeStyle from "@/Components/Common/ThemeStyle";
import ApiHeader2 from "@/Components/api/ApiHeader2";
import LetterUploadList from "./LetterUploadList";

const LetterUploadSection = () => {
  const [activeTab, setActiveTab] = useState("inbox");
  const [ulbData, setulbData] = useState([]);

  const [imageData, setImageData] = useState();
  const [ulbinputData, setUlbInputData] = useState();
  const [orderNumber, setOrderNumber] = useState();
  const [reload, setReload] = useState(false);

  const { page } = useParams();

  const {
    api_getUlbs,
    api_postLetterUpload,
    api_getLetterUploaded,
    api_postSendLetter,
    api_deleteLetter,
    api_getUlbWiseLetter,
  } = ProjectApiList();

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

  const onSubmit = (data) => {
    console.log(data);
    postLetterForm(data);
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

  const postLetterForm = (data) => {
    const formData = new FormData();

    formData.append("letter", data?.letter[0]);
    formData.append("ulb_id", data?.ulb_id);
    formData.append("order_number", data?.order_number);
    formData.append("subject", data?.subject);

    AxiosInterceptors.post(`${api_postLetterUpload}`, formData, ApiHeader2())
      .then(function (response) {
        if (response?.data?.status == true) {
          toast.success("Letter Posted successfully");
          setImageData();
          setUlbInputData(null);
          setOrderNumber();
          setReload((prev) => !prev);
        } else {
          toast.error(response?.data?.message);
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
        console.log("errorrr.... ", error);
      });
  };

  const sendLetter = (letterId, ulbId) => {
    let payload = {
      letterId: letterId,
      ulb_id: ulbId,
    };

    AxiosInterceptors.post(`${api_postSendLetter}`, payload, ApiHeader())
      .then(function (response) {
        if (response?.data?.status == true) {
          toast.success("Letter Sent successfully");
          setReload((prev) => !prev);
        } else {
          toast.error("Error while sending Letter");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
        console.log("errorrr.... ", error);
      });
  };

  const deleteLetter = (letterId) => {

    AxiosInterceptors.post(`${api_deleteLetter}/${letterId}`,{}, ApiHeader())
      .then(function (response) {
        if (response?.data?.status == true) {
          toast.success("Letter Deleted successfully");
          setReload((prev) => !prev);
        } else {
          toast.error("Error while Deleting Letter");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
        console.log("errorrr.... ", error);
      });
  };

  useEffect(() => {
    page == "su" && getUlb();
  }, []);
  return (
    <>
      <div>
        <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
          <img src={bin} alt="" className="h-8" />
          <h2>Letter Upload</h2>
        </div>

        {/* {page == "su" && (
          <div className="mt-10 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md">
            <div className="">
              <div className="flex justify-between items-end">
                <div className="flex gap-5">
                  
                  <div className="flex flex-col">
                    <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                      Upload letter
                    </label>

                    <label
                      className={`flex items-center justify-center px-14 py-2  text-white rounded-lg   ${
                        imageData
                          ? "bg-gray-600"
                          : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                      }`}
                    >
                      <span>{imageData ? "Uploaded" : "Upload File"}</span>
                      <input
                        type="file"
                        className="hidden"
                        accept=".jpeg, .jpg, .pdf" // restrict file types in the file dialog
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const validTypes = [
                              "image/jpeg",
                              "image/jpg",
                              "image/png",
                              "application/pdf",
                            ];
                            if (file.size > 200 * 1024) {
                              // 200KB in bytes
                              alert("File size should not exceed 200KB");
                            } else if (!validTypes.includes(file.type)) {
                              alert(
                                "Invalid file type. Only JPEG, JPG,PNG and PDF files are allowed."
                              );
                            } else {
                              setImageData(file);
                            }
                          }
                        }}
                        disabled={imageData}
                      />
                    </label>
                    {imageData && (
                      <div className="flex justify-between mt-1">
                        <p className="text-red-500 text-xs">
                          {imageData?.name}
                        </p>
                        <p
                          className="text-red-800 rounded px-2 text-sm cursor-pointer"
                          onClick={() => setImageData("")}
                        >
                          X
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                      Ulbs
                    </label>
                    <select
                      className={`border border-gray-400 p-2.5 rounded`}
                      onChange={(e) => setUlbInputData(e.target.value)}
                    >
                      <option value="null">select</option>
                      <option value=" ">All Ulbs</option>
                      {ulbData?.map((data) => (
                        <option value={data?.id}>{data?.ulb_name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                      Order Number
                    </label>
                    <input
                      className="border border-gray-400 p-2 rounded"
                      type="text"
                      onChange={(e) => setOrderNumber(e.target.value)}
                    />
                  </div>
                  
                </div>

                <div className="p-2 space-x-5 flex">
                  <button
                    className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                    type="button"
                    onClick={() => postLetterForm()}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )} */}

        {page == "su" && (
          <div className="mt-10 px-5 py-4 bg-white border border-gray-200 rounded-lg shadow-md">
            <div className="">
              <div className="">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex justify-between items-end">
                    <div className="flex gap-5 ">
                    

                      <div className="flex flex-col">
                        <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                         Upload File
                        </label>

                        {/* Upload Button */}
                        <label
                          className={`flex items-center justify-center px-8 py-2 text-white rounded cursor-pointer ${
                            imageData
                              ? "bg-gray-600"
                              : "bg-blue-600 hover:bg-blue-700"
                          }`}
                        >
                          <span>
                            {imageData ? "File Uploaded" : "Upload File"}
                          </span>

                          <input
                            type="file"
                            className="hidden" // Hide the file input
                            accept=".jpeg, .jpg, .png, .pdf" // Restrict file types
                            {...register("letter", {
                              onChange: (e) => {
                                const file = e.target.files[0];
                                const validTypes = [
                                  "image/jpeg",
                                  "image/jpg",
                                  "image/png",
                                  "application/pdf",
                                ];

                                if (file) {
                                  if (file.size > 200 * 1024) {
                                    // 200KB
                                    toast.error("File size should not exceed 200KB");
                                  } else if (!validTypes.includes(file.type)) {
                                    alert(
                                      "Invalid file type. Only JPEG, JPG, PNG, and PDF files are allowed."
                                    );
                                  } else {
                                    setImageData(file);
                                  }
                                }
                              },
                            })}
                          />
                        </label>

                        {/* Display File Name and Remove Option */}
                        {imageData && (
                          <div className="flex justify-between mt-1">
                            <p className="text-gray-700 text-xs">
                              {imageData.name}
                            </p>
                            <p
                              className="text-red-800 text-xs cursor-pointer"
                              onClick={() => setImageData(null)}
                            >
                              Remove
                            </p>
                          </div>
                        )}

                        {/* Error Message */}
                        {errors.letter && (
                          <span className="text-red-500 text-xs">
                            {errors.letter.message}
                          </span>
                        )}
                      </div>

                      <div className="">
                        <label className="text-sm text-gray-1000 opacity-80 inline-block mb-1">
                          ULBs
                        </label>
                        <select
                          className="border border-gray-300 text-blue-600 text-sm rounded  focus:ring-blue-500 focus:border-blue-500 block w-50 h-10 p-2 shadow-md"
                          {...register("ulb_id")}
                        >
                          <option value="null">select</option>
                          <option value=" ">All Ulbs</option>
                          {ulbData?.map((data) => (
                            <option value={data?.id}>{data?.ulb_name}</option>
                          ))}
                        </select>

                        {errors.grant_type && (
                          <span className="text-red-500 text-xs">
                            {errors.grant_type.message}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                          Letter Number
                        </label>
                        <input
                          className="border border-gray-400 p-2 rounded"
                          type="text"
                          {...register("order_number")}
                        />
                        {errors.sector && (
                          <span className="text-red-500 text-xs">
                            {errors.sector.message}
                          </span>
                        )}
                      </div>
                    
                      <div className="flex flex-col">
                        <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                          Subject
                        </label>
                        <input
                          className="border border-gray-400 p-2 rounded"
                          type="text"
                          {...register("subject")}
                        />
                        {errors.sector && (
                          <span className="text-red-500 text-xs">
                            {errors.sector.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-2 space-x-5 flex">
                      <button
                        className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                        type="submit"
                      >
                        Submit
                      </button>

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

                {/* <div className="p-2 space-x-5 flex">
                  <button
                    className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                    type="button"
                    onClick={() => postLetterForm()}
                  >
                    Submit
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto bg-white rounded border border-gray-200 mt-6 shadow-xl">
          {page == "su" && (
            <div className="mt-5">
              <div className="flex ml-5">
                <button
                  className={`py-2 px-4 ${
                    activeTab === "inbox"
                      ? "border-b-2 border-blue-500 text-white bg-[#4338CA]"
                      : "text-gray-500"
                  } focus:outline-none flex border border-[#4338ca] rounded`}
                  onClick={() => setActiveTab("inbox")}
                >
                  Inbox
                </button>
                <button
                  className={`ml-4 py-2 px-4 ${
                    activeTab === "outbox"
                      ? "border-b-2 border-blue-500 text-white bg-[#4338CA]"
                      : "text-gray-500"
                  } focus:outline-none flex border border-[#4338ca] rounded`}
                  onClick={() => setActiveTab("outbox")}
                >
                  Outbox
                </button>
              </div>
            </div>
          )}

          {page == "su" ? (
            <div className="mt-4 w-full">
              {activeTab === "inbox" && (
                <div>
                  <LetterUploadList
                    page="true"
                    api={api_getLetterUploaded}
                    sendLetter={sendLetter}
                    deleteLetter={deleteLetter}
                    reload={reload}
                  />
                </div>
              )}
              {activeTab === "outbox" && (
                <div>
                  <LetterUploadList page="false" api={api_getLetterUploaded} />
                </div>
              )}
            </div>
          ) : (
            <div className="">
              <LetterUploadList page="false" api={api_getUlbWiseLetter} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LetterUploadSection;
