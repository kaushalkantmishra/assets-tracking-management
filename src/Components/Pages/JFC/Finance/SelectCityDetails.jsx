import React, { useEffect, useState } from "react";
import bin from "@/Components/assets/Parchment.svg";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SelectCityDetails = () => {
  const [selectCity, setSelectCity] = useState("");
  const [ulbId, setUlbId] = useState("");

  const navigate = useNavigate();

  const handleRadioChange = (e) => {
    setSelectCity(e.target.value);
  };

  useEffect(() => {
    var ulbId = localStorage.getItem("ulbId");
    setUlbId(ulbId);
  });

  return (
    <>
      <div className="text-2xl pl-7 pt-4 pb-4 flex justify-start bg-[#4338ca] text-white rounded-md space-x-3">
        <img src={bin} alt="" className="h-8" />
        <h2 className="">Select Grant Type</h2>
      </div>

      <div className="text-2xl pl-7 pt-4 pb-4 text-black rounded-md bg-slate-100 mt-8 h-[20rem] flex flex-col justify-center items-center gap-6">
        <div className="flex gap-10 justify-center items-center ">
          <div className="flex justify-center items-center">
            <input
              className="w-10 h-5"
              type="radio"
              name="city"
              value="tied"
              onChange={handleRadioChange}
            />
            <label htmlFor="ambient">Tied Grant</label>
          </div>

          {ulbId == 2 ||
          ulbId == 15 ||
          ulbId == 23 ||
          ulbId == 32 ||
          ulbId == 26 ? (
            <>
              <div className="flex justify-center items-center">
                <input
                  className="w-10 h-5"
                  type="radio"
                  name="city"
                  value="ambient"
                  onChange={handleRadioChange}
                />
                <label htmlFor="ambient">Ambient Grant</label>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-center items-center">
                <input
                  className="w-10 h-5"
                  type="radio"
                  name="city"
                  value="untied"
                  onChange={handleRadioChange}
                />
                <label htmlFor="grant">Un-tied Grant</label>
              </div>

            </>
          )}
        </div>
        <div className="">
          <button
            className="flex items-center bg-primary hover:bg-[#574ae8] text-white px-14 rounded-md"
            onClick={() => {
              if (selectCity || selectCity == " ") {
                navigate(`/fin-report-summary/eo`, { state: selectCity });
              } else {
                toast.error("Choose Grant Type Details First");
              }
            }}
          >
            Continue <IoIosArrowRoundForward className="text-4xl" />
          </button>
        </div>
      </div>
    </>
  );
};

export default SelectCityDetails;
