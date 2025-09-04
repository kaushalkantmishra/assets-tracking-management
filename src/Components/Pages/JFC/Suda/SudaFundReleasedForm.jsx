import React, { useEffect, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import ThemeStyle from "@/Components/Common/ThemeStyle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "@/Components/Common/Modal/ConfirmationModal";
import SuccessModal from "@/Components/Common/Modal/SuccessModal";

const SudaFundReleasedForm = () => {
  const { inputStyle, labelStyle } = ThemeStyle();

  const { api_postFinancialSummaryUpdate, api_getUlbs, api_getFundsSummary } =
  ProjectApiList();

  const [submitFormModal, setSubmitFormModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [todayDate, setTodayDate] = useState();
  const [formData, setFormData] = useState();
  const [schemeId, setSchemeId] = useState();
  const [ulbData, setulbData] = useState([]);
  const [financeData, setFinanceData] = useState([]);

  // console.log(financeData, "financeData");

  const navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    ulb: Yup.number().required("Please select ULB"),
    city_type: Yup.string().required("Please select city type"),
    fund_type: Yup.string().required("Please select grant type"),
    financial_year: Yup.string().required("Please enter Financial Year"),
    installment_type: Yup.string().required("Please enter installment"),
    // date_of_release: Yup.string().required("Please enter date of release"),
    amount: Yup.mixed().test(
      "installmentAmount",
      "Please enter a valid amount for the selected installment",
      function (value) {
        const {
          installmentType,
          fr_installment_amount,
          sc_installment_amount,
          th_installment_amount,
          fr_interest_amount,
          incentive
        } = this.parent;

        if (installmentType === "first_instalment" && !fr_installment_amount) {
          return this.createError({
            path: "amount",
            message: "Please enter the first installment amount",
          });
        }
        if (installmentType === "second_instalment" && !sc_installment_amount) {
          return this.createError({
            path: "amount",
            message: "Please enter the second installment amount",
          });
        }
        if (installmentType === "third_installment" && !th_installment_amount) {
          return this.createError({
            path: "amount",
            message: "Please enter the third installment amount",
          });
        }
        if (installmentType === "intrest" && !fr_interest_amount) {
          return this.createError({
            path: "amount",
            message: "Please enter the interest amount",
          });
        }
        if (installmentType === "incentive" && !incentive) {
          return this.createError({
            path: "amount",
            message: "Please enter the incentive amount",
          });
        }
        return true; // Return true if validation passes
      }
    ),
    fr_installment_amount: Yup.number().min(
      0,
      "Amount must be greater than or equal to 0"
    ),
    sc_installment_amount: Yup.number().min(
      0,
      "Amount must be greater than or equal to 0"
    ),
    th_installment_amount: Yup.number().min(
      0,
      "Amount must be greater than or equal to 0"
    ),
    fr_interest_amount: Yup.number().min(
      0,
      "Amount must be greater than or equal to 0"
    ),
    incentive: Yup.number().min(
      0,
      "Amount must be greater than or equal to 0"
    ),
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm(
    {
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

  const getFinanceData = () => {
    let api = api_getFundsSummary;

    AxiosInterceptors.get(
      `${api}?ulb_id=${ulbValue}&financial_year=${financialYear}&fund_type=${fundType}`,
      ApiHeader()
    )
      .then(function (response) {
        setFinanceData(response?.data?.data);
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };







  const postSudaScheme = () => {
    let payload = {
      ulb_id: formData?.ulb,
      financial_year: formData?.financial_year,
      first_instalment: formData?.fr_installment_amount,
      second_instalment: formData?.sc_installment_amount,
      third_instalment: formData?.th_installment_amount,
      interest_amount: formData?.fr_interest_amount,
      fund_type: formData?.fund_type,
      // date_of_release: formData?.date_of_release,
      date_of_release_first: formData?.date_of_release_first,
      date_of_release_second: formData?.date_of_release_second,
      date_of_release_third: formData?.date_of_release_third,
      date_of_release_interest: formData?.date_of_release_interest,
      date_of_release_incentive: formData?.date_of_release_incentive,
      city_type: formData?.city_type,
      incentive: formData?.incentive,
    };
    // console.log(payload, "payload")
    setSubmitFormModal(false);

    AxiosInterceptors.post(
      `${api_postFinancialSummaryUpdate}`,
      payload,
      ApiHeader()
    )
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

  const handleCancel = () => {
    setSubmitFormModal(false);
  };
  const submitFormHaldler = () => {
    postSudaScheme();
  };

  const successHandler = () => {
    setSuccessModal(false);
    navigate("/dashboard");
  };

  const cityType = watch("city_type");
  const dateOfApproval = watch("date_of_release");
  const ulbValue = watch("ulb");
  const installmentType = watch("installment_type");
  const financialYear = watch("financial_year");
  const fundType = watch("fund_type");

  useEffect(() => {
    getFinanceData();
  }, [ulbValue, financialYear, fundType]);

  // useEffect(() => {
  //   if (dateOfApproval > todayDate) {
  //     toast.error("Date of Approval cannot be greater the Current date");
  //     setValue("date_of_release", "");
  //   }

  //   // getUlb();
  // }, [dateOfApproval]);

  useEffect(() => {
    getUlb();

  }, [])

  useEffect(() => {
    if (
      ulbValue == 2 ||
      ulbValue == 15 ||
      ulbValue == 23 ||
      ulbValue == 26 ||
      ulbValue == 32
    ) {
      setValue("city_type", "million plus");
    } else if (ulbValue === " ") {
      setValue("city_type", " ");
    } else {
      setValue("city_type", "non million");
    }
  }, [ulbValue, setValue]);

  if (submitFormModal) {
    return (
      <>
        <ConfirmationModal
          confirmationHandler={submitFormHaldler}
          handleCancel={handleCancel}
          message={'Are you sure you want to " Submit "?'}
        // loadingState={isLoading}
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
          // requestNoMsg={"Scheme Id:- "}
          refNo={schemeId}
        // loadingState={isLoading}
        />
      </>
    );
  }

  return (
    <>
      <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
        <img src={bin} alt="" className="h-8" />
        <h2 className="">Suda Fund Released</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="border border-gray-200 rounded-md w-full shadow-lg mt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 container mx-auto capitalize">
            <div className="col-span-12 w-full mb-10">
              <div className="p-12 -mt-4 valid-form flex flex-wrap flex-row -mx-4">

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    ULB
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("ulb")}
                  >
                    <option value="">select</option>
                    {ulbData?.map((data) => (
                      <option value={data?.id}>{data?.ulb_name}</option>
                    ))}
                  </select>
                  {errors.ulb && (
                    <span className="text-red-500 text-xs">
                      {"Please Select Ulb"}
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
                    Financial Year
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>

                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("financial_year")}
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

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Fund Type
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative capitalize`}
                    {...register("fund_type")}
                  >
                    <option value="">select</option>

                    {cityType === "non million" ? (
                      <>
                        <option value="tied">Tied Grant</option>
                        <option value="untied">Untied Grant</option>
                      </>
                    ) : cityType === " " ? (
                      <>
                        <option value="ambient">Ambient</option>
                        <option value="tied">Tied Grant</option>
                        <option value="untied">Untied Grant</option>
                      </>
                    ) : (
                      // ) : financeData?.length == 1 ? (
                      //   <>
                      //    <option value={financeData[0].fund_type}>{financeData[0].fund_type}</option>
                      //   </>
                      <>
                        <option value="ambient">Ambient</option>
                        <option value="tied">Tied Grant</option>
                      </>
                    )}
                  </select>
                  {errors.fund_type && (
                    <span className="text-red-500 text-xs">
                      {errors.fund_type.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Installment
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>

                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("installment_type")}
                  >
                    <option value="">select</option>

                    {financeData?.length == 1 ? (
                      <>
                        {financeData[0].fund_release.first_instalment <= 0 && (
                          <option value="first_instalment">
                            First Installment
                          </option>
                        )}
                        {financeData[0].fund_release.second_instalment <= 0 && (
                          <option value="second_instalment">
                            Second Installment
                          </option>
                        )}
                        {financeData[0].fund_release.third_instalment <= 0 && (
                          <option value="third_installment">
                            Third Installment
                          </option>
                        )}
                        {financeData[0].fund_release.incentive <= 0 && (
                          <option value="incentive">
                            Incentive
                          </option>
                        )}
                        <option value="intrest">Interest</option>
                      </>
                    ) : (
                      <>
                        <option value="first_instalment">
                          First Installment
                        </option>
                        <option value="second_instalment">
                          Second Installment
                        </option>
                        <option value="third_installment">
                          Third Installment
                        </option>
                        <option value="incentive">
                          Incentive
                        </option>
                        <option value="intrest">Interest</option>
                      </>
                    )}
                  </select>
                  {errors.installment_type && (
                    <span className="text-red-500 text-xs">
                      {errors.installment_type.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Amount
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>

                  {installmentType == "first_instalment" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("fr_installment_amount")}
                      placeholder="enter first installment"
                    />
                  )}
                  {installmentType == "second_instalment" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("sc_installment_amount")}
                      placeholder="enter second installment"
                    />
                  )}
                  {installmentType == "third_installment" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("th_installment_amount")}
                      placeholder="enter third installment"
                    />
                  )}
                  {installmentType == "intrest" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("fr_interest_amount")}
                      placeholder="enter intrest amount"
                    />
                  )}
                  {installmentType == "incentive" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("incentive")}
                      placeholder="enter incentive amount"
                    />
                  )}
                  {installmentType == "" && (
                    <input
                      type="number"
                      min="0"
                      className={`${inputStyle} inline-block w-full relative`}
                      placeholder="Select installment first"
                      disabled
                    />
                  )}
                  {errors.amount && (
                    <span className="text-red-500 text-xs">
                      {errors.amount.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Date Of Release of
                    {installmentType == "first_instalment" && " First Installment"}
                    {installmentType == "second_instalment" && " Second Installment"}
                    {installmentType == "third_installment" && " Third Installment"}
                    {installmentType == "intrest" && " Intrest"}
                    {installmentType == "incentive" && " Incentive"}
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  {/* <input
                    type="date"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("date_of_release")}
                  /> */}

                  {installmentType == "first_instalment" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_release_first")}
                      placeholder="enter first installment"
                    />
                  )}
                  {installmentType == "second_instalment" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_release_second")}
                      placeholder="enter second installment"
                    />
                  )}
                  {installmentType == "third_installment" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_release_third")}
                      placeholder="enter third installment"
                    />
                  )}
                  {installmentType == "intrest" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_release_interest")}
                      placeholder="enter intrest amount"
                    />
                  )}
                  {installmentType == "incentive" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      {...register("date_of_release_incentive")}
                      placeholder="enter incentive amount"
                    />
                  )}
                  {installmentType == "" && (
                    <input
                      type="date"
                      className={`${inputStyle} inline-block w-full relative`}
                      placeholder="Select installment first"
                      disabled
                    />
                  )}
                  {errors.date_of_release && (
                    <span className="text-red-500 text-xs">
                      {errors.date_of_release.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex justify-between pl-12 pr-12 ">
                <div className="">
                  <button
                    className={`bg-white px-5 py-2 text-black rounded leading-5 shadow-lg  hover:bg-[#4338CA] hover:text-white border-blue-900 border  `}
                    type="button"
                    onClick={() => navigate(-1)}
                  >
                    Back
                  </button>
                </div>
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
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="flex justify-between mt-10">
          <div className="">
            <button
              className={`bg-white px-5 py-2 text-black rounded leading-5 shadow-lg  hover:bg-[#4338CA] hover:text-white border-blue-900 border  `}
              type="button"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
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
              Save
            </button>
          </div>
        </div> */}
      </form>
    </>
  );
};

export default SudaFundReleasedForm;
