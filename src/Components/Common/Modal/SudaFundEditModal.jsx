import React, { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import AxiosInterceptors from "../AxiosInterceptors";
import ApiHeader from "@/Components/api/ApiHeader";
import ProjectApiList from "@/Components/api/ProjectApiList";
import toast from "react-hot-toast";

const SudaFundEditModal = ({
    id,
    ulb_id,
    ulbName,
    cityType,
    fundType,
    financialYear,
    onClose,
    initialData, // Expect initial values for installments and other fields
}) => {
    const { api_postFinancialSummaryUpdate } =
        ProjectApiList();


    const [isOpen, setIsOpen] = useState(false);

    // Form state for installments and amounts
    const [formData, setFormData] = useState({
        firstInstallment: initialData?.firstInstallment || "",
        secondInstallment: initialData?.secondInstallment || "",
        thirdInstallment: initialData?.thirdInstallment || "",
        interestAmount: initialData?.interestAmount || "",
        incentive: initialData?.incentive || "",
    });

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleOpen = () => setIsOpen(true);

    const handleClose = () => {
        setIsOpen(false);
        onClose?.(); // Call the parent callback if provided
    };

    const handleSave = () => {
        // Logic to save updated data (e.g., API call)
        // console.log("Saving data for ID:", id, formData);

        if (formData?.thirdInstallment === "0" || formData?.firstInstallment === "0" || formData?.secondInstallment === "0" || formData?.interestAmount === "0" || formData?.incentive === "0" ) {
            return toast.error("Error: Existing installment amounts cannot be changed to zero.");
             // Stop further execution
        }
        let payload = {
            ulb_id: ulb_id,
            financial_year: financialYear,
            city_type: cityType,
            fund_type: fundType,
            first_instalment: formData?.firstInstallment,
            second_instalment: formData?.secondInstallment,
            third_instalment: formData?.thirdInstallment,
            interest_amount: formData?.interestAmount,
            incentive: formData?.incentive,
        };

        AxiosInterceptors.post(
            `${api_postFinancialSummaryUpdate}`,
            payload,
            ApiHeader()
        )
            .then(function (response) {
                console.log(response,"234")
                if (response?.data?.status == true) {
                    toast.success("Suda scheme details Updated successfully");
                    setIsOpen(false);
                } else {
                    toast.error("Error while Updating Details");
                }
                window.location.reload();
            })
            .catch(function (error) {
                toast.error("Something went wrong");
                console.log("errorrr.... ", error);
            });

        // handleClose();
    };

    return (
        <>
            <button
                type="button"
                onClick={handleOpen}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
                <FaRegEdit className="mr-2" />
                Edit
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[999] bg-gray-800 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-md w-11/12 max-w-lg">
                        <h2 className="text-xl font-bold mb-4">Edit Data for {ulbName}</h2>
                        <p className="mb-2">
                            <strong>City Type:</strong> {cityType}
                        </p>
                        <p className="mb-2">
                            <strong>Fund Type:</strong> {fundType}
                        </p>
                        <p className="mb-4">
                            <strong>Financial Year:</strong> {financialYear}
                        </p>

                        {/* Form Fields */}
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    First Installment
                                </label>
                                <input
                                    type="number"
                                    name="firstInstallment"
                                    value={formData.firstInstallment}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter First Installment"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Second Installment
                                </label>
                                <input
                                    type="number"
                                    name="secondInstallment"
                                    value={formData.secondInstallment}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter Second Installment"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Third Installment
                                </label>
                                <input
                                    type="number"
                                    name="thirdInstallment"
                                    value={formData.thirdInstallment}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter Third Installment"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Interest Amount
                                </label>
                                <input
                                    type="number"
                                    name="interestAmount"
                                    value={formData.interestAmount}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter Interest Amount"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Incentive
                                </label>
                                <input
                                    type="number"
                                    name="incentive"
                                    value={formData.incentive}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter Incentive"
                                />
                            </div>
                        </form>

                        {/* Action Buttons */}
                        <div className="flex justify-end space-x-2 mt-6">
                            <button
                                type="button"
                                onClick={handleSave}
                                className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded hover:bg-green-700 focus:ring-2 focus:ring-green-500"
                            >
                                Save
                            </button>
                            <button
                                type="button"
                                onClick={handleClose}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700 focus:ring-2 focus:ring-red-500"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SudaFundEditModal;
