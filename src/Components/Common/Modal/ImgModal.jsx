import React, { useState } from "react";
import docspng from "../../../assets/Images/doc.png";

const ImgModal = ({ imageUrl, isLoading }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Function to determine if the file is a PDF or an image
  const isPDF = (url) => {
    return url?.toLowerCase().endsWith(".pdf");
  };

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      <img
        src={docspng}
        alt="Gallery Image"
        className="cursor-pointer rounded-lg w-8 h-8"
        onClick={toggleModal}
      />

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000]">
          <div className="relative bg-white p-6 rounded-lg shadow-lg">
            <button
              className="absolute top-1 right-2 text-gray-500 hover:text-gray-700"
              onClick={toggleModal}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex justify-center items-center w-full h-full">
              {isLoading ? (
                <div className="p-10">
                  Loading...
                </div>
              ) : (
                isPDF(imageUrl) ? (
                  <iframe
                    src={imageUrl}
                    title="PDF File"
                    className="max-h-[80vh] max-w-full rounded-lg"
                    width="600"
                    height="800"
                    frameBorder="0"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt="File"
                    className="max-h-[80vh] max-w-full rounded-lg"
                  />
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImgModal;
