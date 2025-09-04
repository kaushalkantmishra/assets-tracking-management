import React, { useEffect, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import ThemeStyle from "@/Components/Common/ThemeStyle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import ProjectApiList from "@/Components/api/ProjectApiList";
import ApiHeader from "@/Components/api/ApiHeader";
import toast from "react-hot-toast";
import { format } from "date-fns";

const FinanceSchemeForm = () => {
  const { inputStyle, labelStyle } = ThemeStyle();

  const { api_viewSchemeById, api_postFinancialGrant } = ProjectApiList();

  const navigate = useNavigate();
  const { state } = useLocation();
  const { page } = useParams();

  const [schemeData, setSchemeData] = useState();

  const validationSchema = Yup.object().shape({
    scheme_name: Yup.string().required("Please Select Schame Name"),
    approved_project_cost: Yup.string().required(
      "Please Entere Approval Project Cost"
    ),
    project_completion_status: Yup.string().required(
      "Please Entere Project Completion Status"
    ),
    project_completion_status_in_percentage: Yup.number().required(
      "Please Enter Project Completion"
    ).min(schemeData?.project_completion_status_in_percentage, `Completion percentage cannot be less than ${schemeData?.project_completion_status_in_percentage}% `),
    tender_floated: Yup.string().required("Please Select Tender Floated"),
    date_of_approval: Yup.string().required("Please Entere Data of Approval"),
    financial_progress: Yup.number().required(
      "Please Entere Financial Progress"
    ),
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (data) => {
    page == 'edit'? postFinancialGrant(data) : toast.error("You are not authorised to edit");
  };

  const projectCompPercentagedata = watch(
    "project_completion_status_in_percentage"
  );
  const projectCompPercentage = watch("project_completion_status");
  const approveProjectCost = watch("approved_project_cost");


  const getSchemeInfoId = () => {
    AxiosInterceptors.get(
      `${api_viewSchemeById}/${state?.scheme_id}`,
      ApiHeader()
    )
      .then(function (response) {
        setSchemeData(response?.data?.data);
        reset({
          ...response?.data?.data,
          date_of_approval: format(
            new Date(response?.data?.data?.date_of_approval),
            "dd-MM-yyyy"
          ),
        });
      })
      .catch(function (error) {
        toast.error("Something went wrong");
      });
  };

  const postFinancialGrant = (data) => {
    if (
      data?.project_completion_status == "yes" &&
      data?.project_completion_status_in_percentage != 100
    ) {
      toast.error(`The Value in Project Completion must be 100% `);
    } else {
      if (
        Number(data?.project_completion_status_in_percentage) <
        schemeData?.project_completion_status_in_percentage
      ) {
        toast.error(
          `value cannot be less then ${schemeData?.project_completion_status_in_percentage}%`
        );
      }

      let payload = {
        project_completion_status: data?.project_completion_status,
        project_completion_status_in_percentage: Number(
          data?.project_completion_status_in_percentage
        ),
        tender_floated: data?.tender_floated,
        financial_progress: data?.financial_progress,
        financial_progress_in_percentage:
          data?.financial_progress_in_percentage,
      };

      AxiosInterceptors.post(
        `${api_postFinancialGrant}/${state?.scheme_id}`,
        payload,
        ApiHeader()
      )
        .then(function (response) {
          if (response?.data?.status == true) {
            toast.success("Financial Grant Form Submitted successfully");
            navigate(`/fin-report-summary/eo`, { state: state?.grantType });
          } else {
            toast.error("Error while creating the Financial Grant Form");
          }
        })
        .catch(function (error) {
          toast.error("Something went wrong");
          console.log("errorrr.... ", error);
        });
    }
  };

  const finProgressPercentage = (value) => {
    let totResult = (
      (Number(value) / Number(approveProjectCost)) *
      100
    ).toFixed(0);
    setValue("financial_progress_in_percentage", Number(totResult));
  };

  useEffect(() => {
    getSchemeInfoId();
  }, []);

  return (
    <>
      <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
        <img src={bin} alt="" className="h-8" />
        <h2 className="">Financial Grant {page == "edit" && "Form"} </h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="border border-gray-200 rounded-md w-full shadow-lg mt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 container mx-auto capitalize">
            <div className="col-span-12 w-full mb-20">
              <div className="p-12 -mt-4 valid-form flex flex-wrap flex-row -mx-4">
                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Scheme Name
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="text"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("scheme_name",{
                      onChange: (e)=>{
                        const value = e.target.value
                        if(value){
                          toast.error("unauthorized to edit this input");
                          setValue(
                            "scheme_name",
                            ``
                          );
                        }
                      }
                    })}
                    disabled
                  />
                  {errors.scheme_name && (
                    <span className="text-red-500 text-xs">
                      {errors.scheme_name.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Approved Project Cost
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="number"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("approved_project_cost",{
                      onChange: (e)=>{
                        const value = e.target.value
                        if(value){
                          toast.error("unauthorized to edit this input");
                          setValue(
                            "approved_project_cost",
                            ``
                          );
                        }
                      }
                    })}
                    disabled
                  />
                  {errors.approved_project_cost && (
                    <span className="text-red-500 text-xs">
                      {errors.approved_project_cost.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Project Completion Status
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("project_completion_status", {
                      onChange: (e) => {
                        const value = e.target.value;
                        if (value == "yes") {
                          setValue(
                            "project_completion_status_in_percentage",
                            `100`
                          );
                        } else {
                          setValue(
                            "project_completion_status_in_percentage",
                            ` `
                          );
                        }
                      },
                    })}
                    disabled={page == "view"}
                  >
                    <option value="">select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                  {errors.project_completion_status && (
                    <span className="text-red-500 text-xs">
                      {errors.project_completion_status.message}
                    </span>
                  )}
                </div>
                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Project Completion (%)
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="number"
                    min="0"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("project_completion_status_in_percentage", {
                      onChange: (e) => {
                        const value = e.target.value;

                        if (value > 100) {
                          toast.error("value cannot be greater then 100");
                          setValue(
                            "project_completion_status_in_percentage",
                            ` `
                          );
                        }
                      },
                    })}
                    disabled={projectCompPercentage === "yes" || page == "view"}
                  />
                  {errors.project_completion_status_in_percentage && (
                    <span className="text-red-500 text-xs">
                      {errors.project_completion_status_in_percentage.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Tender Floated
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <select
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("tender_floated")}
                    disabled={page == "view"}
                  >
                    <option value="">select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                  {errors.tender_floated && (
                    <span className="text-red-500 text-xs">
                      {errors.tender_floated.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Date Of HLMC Approval
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="text"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("date_of_approval",{
                      onChange: (e)=>{
                        const value = e.target.value
                        if(value){
                          toast.error("unauthorized to edit this input");
                          setValue(
                            "date_of_approval",
                            ``
                          );
                        }
                      }
                    })}
                    disabled
                  />
                  {errors.date_of_approval && (
                    <span className="text-red-500 text-xs">
                      {errors.date_of_approval.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Financial Progress
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="number"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("financial_progress", {
                      onChange: (e) => {
                        const value = e.target.value;
                        finProgressPercentage(value);
                      },
                    })}
                    disabled={page == "view"}
                  />
                  {errors.financial_progress && (
                    <span className="text-red-500 text-xs">
                      {errors.financial_progress.message}
                    </span>
                  )}
                </div>

                <div className="form-group flex-shrink max-w-full px-4 w-full md:w-1/2 mb-4">
                  <label className={`${labelStyle} inline-block mb-2`}>
                    Financial Progress in Percentage
                    <span className="text-sm text-red-500">*</span>{" "}
                  </label>
                  <input
                    type="number"
                    className={`${inputStyle} inline-block w-full relative`}
                    {...register("financial_progress_in_percentage",{
                      onChange: (e)=>{
                        const value = e.target.value
                        if(value){
                          toast.error("unauthorized to edit this input");
                          setValue(
                            "financial_progress_in_percentage",
                            ``
                          );
                        }
                      }
                    })}
                    disabled
                  />
                  {errors.financial_progress && (
                    <span className="text-red-500 text-xs">
                      {errors.financial_progress.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-10">
          <div className="">
            <button
              className={`bg-white px-5 py-2 text-black rounded leading-5 shadow-lg  hover:bg-[#4338CA] hover:text-white border-blue-900 border  `}
              type="button"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
          {page == "edit" && (
            <div className="flex justify-between gap-5">
              <button
                type="submit"
                className={`bg-[#4338CA] border-blue-900 border hover:bg-[#393287] px-7 py-2 text-white  rounded leading-5 shadow-lg float-right`}
              >
                Save
              </button>
            </div>
          )}
        </div>
      </form>
    </>
  );
};

export default FinanceSchemeForm;
