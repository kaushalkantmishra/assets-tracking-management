import React, { useEffect, useRef, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import ThemeStyle from "@/Components/Common/ThemeStyle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ConfirmationModal from "@/Components/Common/Modal/ConfirmationModal";
import SuccessModal from "@/Components/Common/Modal/SuccessModal";
import { useReactToPrint } from "react-to-print";

const SudaSchemeForm = () => {
  const { inputStyle, labelStyle } = ThemeStyle();
  const { state } = useLocation();
  const { page } = useParams();

  // console.log(page,"page")

  const {
    api_postSchemeInfo,
    api_getUlbs,
    api_getSchemeById,
    api_updateSchemeInfo,
  } = ProjectApiList();

  const [submitFormModal, setSubmitFormModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [todayDate, setTodayDate] = useState();
  const [formData, setFormData] = useState();
  const [schemeId, setSchemeId] = useState();
  const [ulbData, setulbData] = useState([]);
  const [schemeInfoData, setSchemeInfoData] = useState();

  const navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    ulb: Yup.string().required("Please select ULB"),
    project_cost: Yup.number().required("Please entere Project Cost"),
    scheme_name: Yup.string().required("Please entere scheme name"),
    grant_type: Yup.string().required("Please select grant type"),
    city_type: Yup.string().required("Please select city type"),
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (data) => {
    setFormData(data);
    setSubmitFormModal(true);
    reset();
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

  const getSchemeInfoId = () => {
    AxiosInterceptors.get(
      `${api_getSchemeById}/${state?.scheme_id}`,
      ApiHeader()
    )
      .then(function (response) {
        const schemeData = response?.data?.data;

        setSchemeInfoData(schemeData);
        setSchemeId(schemeData?.scheme_id);

        setValue("ulb", schemeData?.ulb);
        setValue("project_cost", schemeData?.project_cost);
        setValue("scheme_name", schemeData?.scheme_name);
        setValue("grant_type", schemeData?.grant_type);
        setValue("city_type", schemeData?.city_type);
        setValue("sector", schemeData?.sector);
        setValue(
          "date_of_approval",
          schemeData?.date_of_approval.split("T")[0]
        );
        setValue("financial_year", schemeData?.financial_year);

        if (
          schemeData?.ulb === "Ranchi Municipal Corporation" ||
          schemeData?.ulb === "Dhanbad Municipal Corporation" ||
          schemeData?.ulb === "Jamshedpur NAC" ||
          schemeData?.ulb === "Jugsalai Municipality" ||
          schemeData?.ulb === "Mango NAC"
        ) {
          setValue("city_type", "million plus");
        } else {
          setValue("city_type", "non million");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const postSudaScheme = () => {
    AxiosInterceptors.post(`${api_postSchemeInfo}`, formData, ApiHeader())
      .then(function (response) {
        if (response?.data?.status == true) {
          toast.success("Suda scheme details Created successfully");
          setSubmitFormModal(false);
          setSuccessModal(true);
          setSchemeId(response?.data?.data?.scheme_id);
        } else {
          toast.error("Error while creating the Scheme Details");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
        console.log("errorrr.... ", error);
      });
  };

  const updateSudaScheme = () => {
    AxiosInterceptors.post(
      `${api_updateSchemeInfo}/${state?.scheme_id}`,
      formData,
      ApiHeader()
    )
      .then(function (response) {
        if (response?.data?.message === "Scheme updated successfully") {
          toast.success("Suda scheme details updated successfully");
          setSubmitFormModal(false);
          // Pass the current page and form data when navigating back
          navigate("/su-scheme-list", {
            state: {
              currentPage: state?.currentPage || 1, // Pass the current page
              formData: state?.formData, // Pass the form data (if needed)
            },
          });
        } else {
          toast.error("Error while updating the Scheme Details");
        }
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const handleCancel = () => {
    setSubmitFormModal(false);
  };

  const submitFormHaldler = () => {
    if (page === "edit") {
      updateSudaScheme();
    } else {
      postSudaScheme();
    }
  };

  const successHandler = () => {
    setSuccessModal(false);
    navigate("/su-scheme-list");
  };

  const cityType = watch("city_type");
  const grantType = watch("grant_type");
  const dateOfApproval = watch("date_of_approval");

  useEffect(() => {
    todayDateFunc();

    if (dateOfApproval > todayDate) {
      toast.error("Date of Approval cannot be greater the Current date");
      setValue("date_of_approval", "");
    }

    getUlb();
  }, [dateOfApproval]);

  useEffect(() => {
    if (page != "create") {
      getSchemeInfoId();
    }
  }, [page]);

  const ulbValue = watch("ulb");

  useEffect(() => {
    if (
      ulbValue === "Ranchi Municipal Corporation" ||
      ulbValue === "Dhanbad Municipal Corporation" ||
      ulbValue === "Jamshedpur NAC" ||
      ulbValue === "Jugsalai Municipality" ||
      ulbValue === "Mango NAC"
    ) {
      setValue("city_type", "million plus");
    } else if (ulbValue === " ") {
      setValue("city_type", " ");
    } else {
      setValue("city_type", "non million");
    }
  }, [ulbValue, setValue]);

  const todayDateFunc = () => {
    let today = new Date();
    let day = String(today.getDate()).padStart(2, "0");
    let month = String(today.getMonth() + 1).padStart(2, "0");
    let year = today.getFullYear();
    setTodayDate(`${year}-${month}-${day}`);
  };

  // print
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  if (submitFormModal) {
    return (
      <>
        <ConfirmationModal
          confirmationHandler={submitFormHaldler}
          handleCancel={handleCancel}
          message={'Are you sure you want to " Submit "?'}
        />
      </>
    );
  }

  if (successModal) {
    return (
      <>
        <SuccessModal
          confirmationHandler={successHandler}
          message={"Your Form has been Submitted Successfully"}
          requestNoMsg={"Scheme Id:- "}
          refNo={schemeId}
        />
      </>
    );
  }

  return (
    <>
      <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
        <img src={bin} alt="" className="h-8" />
        <h2 className="">Department Scheme Details</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} >
        <div className="border border-gray-200 rounded-md w-full shadow-lg mt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 container mx-auto capitalize">
            <div className="col-span-12 w-full mb-10">
              <div className="p-12 valid-form flex flex-wrap flex-row -mx-4" ref={componentRef}>
                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    ULB
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("ulb")}
                    disabled={page === "view" || page === "edit"}
                  >
                    <option value=" ">select</option>
                    {ulbData?.map((data) => (
                      <option value={data?.ulb_name}>{data?.ulb_name}</option>
                    ))}
                  </select>
                  {errors.ulb && (
                    <span className="text-red-500 text-xs">
                      {errors.ulb.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    City Type
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>

                  <input
                    type="text"
                    className={`${inputStyle} inline-block w-full relative capitalize`}
                    {...register("city_type", {
                      onChange: (e) => {
                        const value = e.target.value;
                        if (value) {
                          toast.error("unauthorized to edit this input");
                          setValue("city_type", ``);
                        }
                      },
                    })}
                    disabled
                  />
                  {errors.city_type && (
                    <span className="text-red-500 text-xs">
                      {errors.city_type.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Grant Type
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("grant_type")}
                    disabled={page === "view"}
                  >
                    <option value="">select</option>
                    {cityType == "non million" ? (
                      <>
                        <option value="tied">Tied Grant</option>
                        <option value="untied">Untied Grant</option>
                      </>
                    ) : (
                      <>
                        <option value="ambient">Ambient</option>
                        <option value="tied">Tied Grant</option>
                      </>
                    )}
                  </select>
                  {errors.grant_type && (
                    <span className="text-red-500 text-xs">
                      {errors.grant_type.message}
                    </span>
                  )}
                </div>

                {grantType != "ambient" && grantType != "untied" && (
                  <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                    <label className={`${labelStyle} inline-block mb-2`}>
                      Sector
                      <span className="text-sm text-red-500">*</span>{" "}
                    </label>
                    <select
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("sector")}
                      disabled={grantType == "ambient" || page === "view"}
                    >
                      <option value="">select</option>
                      <option value="water">Water Supply</option>
                      <option value="sanitation">Sanitation</option>
                      <option value="swm">SWM</option>
                      <option value="rejuvenation">Rejuvenation</option>
                      <option value="others">Others</option>
                    </select>
                    {errors.sector && (
                      <span className="text-red-500 text-xs">
                        {errors.sector.message}
                      </span>
                    )}
                  </div>
                )}

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Project Cost
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="number"
                    min="0"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("project_cost")}
                    disabled={page === "view"}
                  />
                  {errors.project_cost && (
                    <span className="text-red-500 text-xs">
                      {errors.project_cost.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Scheme Name
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="text"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("scheme_name")}
                    disabled={page === "view"}
                  />
                  {errors.scheme_name && (
                    <span className="text-red-500 text-xs">
                      {errors.scheme_name.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Date Of HLMC Approval
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  {page === "view" ? (
                    <input
                      type="text"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_approval")}
                      disabled={page === "view"}
                    />
                  ) : (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_approval")}
                      disabled={page === "view"}
                    />
                  )}

                  {errors.date_of_approval && (
                    <span className="text-red-500 text-xs">
                      {errors.date_of_approval.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Financial Year
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>

                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("financial_year")}
                    disabled={page === "view"}
                  >
                    <option value="">select</option>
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

              <div className="flex justify-between pl-12 pr-12">
                <div className="flex space-x-4">
                  {page === "view" &&
                    <div className="">
                      <button
                        type='button'
                        onClick={handlePrint}
                        className="bg-white px-5 py-2 text-black rounded leading-5 shadow-lg  hover:bg-[#4338CA] hover:text-white border-blue-900 border  "
                      >
                        Pdf
                      </button>
                    </div>}
                  <button
                    className={`bg-white px-5 py-2 text-black rounded leading-5 shadow-lg hover:bg-[#4338CA] hover:text-white border-blue-900 border`}
                    type="button"
                    onClick={() => {
                      if (state?.currentPage || state?.formData) {
                        navigate("/su-scheme-list", {
                          state: {
                            currentPage: state?.currentPage || 1, // Default to page 1
                            formData: state?.formData, // Pass relevant form data
                          },
                        });
                      } else {
                        navigate(-1); // Fallback to previous page
                      }
                    }}
                  >
                    Back
                  </button>

                </div>
                {page != "view" && (
                  <div className="flex justify-between gap-5">
                    <button
                      className={`bg-white px-5 py-2 text-black rounded leading-5 shadow-lg  hover:bg-[#4338CA] hover:text-white border-blue-900 border  `}
                      onClick={() => reset()}
                    >
                      Reset
                    </button>

                    <button
                      type="submit"
                      className={`bg-[#4338CA] border-blue-900 border hover:bg-[#393287] px-7 py-2 text-white  rounded leading-5 shadow-lg float-right`}
                    >
                      {page === "edit" ? "Update" : "Save"}
                      {/* Save */}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default SudaSchemeForm;
