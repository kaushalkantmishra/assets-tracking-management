//////////////////////////////////////////////////////////////////////////////////////
//    Author - Almaash Alam
//    Version - 1.0
//    Date - 24/05/2024
//    Revision - 1
//    Project - JUIDCO
//    Component  - SuccessModal
//    DESCRIPTION - SuccessModal
//    FUNCTIONS - submitForm,
//    API USED  - api_getSepticTankDetailsById,  api_getSepticTankOrderIdForPayment
//////////////////////////////////////////////////////////////////////////////////////

import React, { useState } from "react";
// import check from "@/Components/assets/check.svg";
import { useNavigate } from "react-router-dom";
import ThemeStyle from "../ThemeStyle";

function FinProgressEditModal({
  setEditModal,
  shemeId,
  setSchemeName,
  postEditScheme,
  currentScheme,  
}) {
  // const handleClick = () => {
  //   props?.setSuccessModal(false);
  // };

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center z-[5000]">
        <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
        <div className="bg-white w-1/3 mx-auto flex flex-col max-sm:w-full z-10  rounded">
          <div className="relative overflow-hidden mt-10">
            <div className="absolute inset-0 hover:bg-white opacity-0 transition duration-700 hover:opacity-10"></div>
          </div>
          <div className="flex flex-col justify-center items-center w-full">
            <div className="mb-5">
              <h3 className="text-xl  text-center  font-openSans capitalize pb-5">
                Scheme ID: <span className="underline"> {shemeId}</span>
              </h3>
              <h3 className="text-xl  text-center  font-openSans capitalize">
                Current Scheme: <br />{" "}
                <span className="text-green-600"> {currentScheme}</span>
              </h3>
            </div>
            <input
              type="text"
              className="border border-gray-400 shadow-md shadow-gray-200 rounded leading-5 px-2 py-1 w-96 h-12"
              placeholder="enter new scheme name"
              onChange={(e) => setSchemeName(e.target.value)}
            />
          </div>

          <div className="flex flex-col m-8">
            <div className="flex justify-center space-x-5">
              <div className="">
                <button
                  className={`bg-[#4338CA] text-sm px-8 py-2 text-white  rounded leading-5 shadow-lg`}
                  onClick={() => setEditModal(false)}
                >
                  Cancel
                </button>
              </div>
              <div className="">
                <button
                  className={`bg-[#4338CA] text-sm px-8 py-2 text-white  rounded leading-5 shadow-lg`}
                  onClick={() => postEditScheme()}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FinProgressEditModal;
