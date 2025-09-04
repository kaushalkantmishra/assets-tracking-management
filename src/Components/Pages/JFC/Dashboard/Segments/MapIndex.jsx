"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { indianAmount } from "@/Components/Common/PowerupFunctions";

const MapIndex = (props) => {
  const [positions, setPositions] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [loading, setLoading] = useState(true);
  const markerRefs = useRef([]); // To store references to markers

  useEffect(() => {
    setPositions(props?.ulbData);
  }, [props?.ulbData]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.permissions.query({ name: "geolocation" }).then((result) => {
        if (result)
          navigator.geolocation.getCurrentPosition(function (position) {
            // Add the user's current position to the positions array
            setPositions((prevPositions) => [
              ...prevPositions,
              {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                description: "You are here",
              },
            ]);
            setLoading(false);
          });
      });
    } else {
      console.log("Geolocation is not available in your browser.");
    }
  }, []);

  const LeafIcon = () =>
    L.divIcon({
      iconSize: [20, 20],
      className: "animate-pulse",
      html: `<svg stroke="currentColor" fill="red" stroke-width="0" viewBox="0 0 384 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg>`,
    });

  // Handle dropdown selection
  const handleSelectChange = (event) => {
    const selectedIndex = event.target.value;
    setSelectedMarker(selectedIndex);
    const markerRef = markerRefs.current[selectedIndex];
    if (markerRef) {
      markerRef.openPopup();
    }
  };

  return (
    <div className="mt-0">
      {loading ? (
        <div
          style={{ height: "50vh", width: "100%" }}
          className="bg-zinc-100 animate-pulse rounded-lg"
        ></div>
      ) : (
        <>
          {/* Dropdown to select a marker */}
          <div className="flex justify-between">
            <div className="">
              <h1 className="text-xs pl-2">Select Ulb: </h1>
              <select
                onChange={handleSelectChange}
                className="border mb-2 border-gray-300 text-sm rounded-full focus:ring-blue-500 focus:border-blue-500 block p-2 shadow-md"
              >
                <option value="">Select a Ulb</option>
                {positions?.map((pos, idx) => (
                  <option key={idx} value={idx}>
                    {pos.description == "You are here"
                      ? "Your Location"
                      : pos.ulb_name}
                  </option>
                ))}
              </select>
            </div>

          </div>
          {positions &&
            <MapContainer
              center={[positions[0]?.latitude, positions[0]?.longitude]}
              zoom={8}
              style={{ height: "60vh", width: "100%" }}
              className="rounded-lg border border-gray-400"
              fadeAnimation
            >
              <TileLayer
                // attribution=''
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {(Array.isArray(positions) ? positions : [])?.map((pos, idx) => (
                <Marker
                  key={idx}
                  icon={LeafIcon()}
                  position={[pos.latitude, pos.longitude]}
                  ref={(el) => (markerRefs.current[idx] = el)} // Store ref
                >
                  <Popup className="w-[17rem] shadow-2xl">
                    {pos.description == "You are here" ? (
                      <p className="text-center font-bold">You Are Here</p>
                    ) : (
                      <div class="text-[10px] bg-white">
                        <p className="flex justify-between">
                          <span>ULB Name :</span>{" "}
                          <span className="text-blue-900 font-bold">
                            {pos.ulb_name}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>Project Cost</span>{" "}
                          <span className="text-blue-900 font-bold">
                            {indianAmount(pos.fund_release_to_ulbs)}
                          </span>
                        </p>

                        <h1 className="font-extrabold underline">Approve by HLMC</h1>


                        <p className="flex justify-between">
                          <span>Approved Scheme</span>
                          <span className="text-blue-900 font-bold">
                            {pos.approved_schemes == null ? 0 : pos.approved_schemes}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>Amount</span>
                          <span className="text-blue-900 font-bold">
                            {indianAmount(pos.amount)}
                          </span>
                        </p>

                        <h1 className="font-extrabold underline">Physical Progress</h1>

                        <p className="flex justify-between">
                          <span>Project Completed</span>
                          <span className="text-blue-900 font-bold">
                            {pos.project_completed == null ? 0 : pos.project_completed}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>Work in Progress</span>
                          <span className="text-blue-900 font-bold">
                            {pos.work_in_progress == null ? 0 : pos.work_in_progress}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>No of Tender Floated</span>
                          <span className="text-blue-900 font-bold">
                            {pos.number_of_tender_floated == null ? 0 : pos.number_of_tender_floated}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>Tender Not Floated</span>
                          <span className="text-blue-900 font-bold">
                            {pos.tender_not_floated == null ? 0 : pos.tender_not_floated}
                          </span>
                        </p>



                        <h1 className="font-extrabold underline">Financial Progress</h1>

                        <p className="flex justify-between">
                          <span>Expenditure</span>
                          <span className="text-blue-900 font-bold">
                            {indianAmount(pos.expenditure)}
                          </span>
                        </p>

                        <p className="flex justify-between">
                          <span>Balance Amount</span>
                          <span className="text-blue-900 font-bold">
                            {indianAmount(pos.balance_amount)}
                          </span>
                        </p>
                        <p className="flex justify-between">
                          <span>Financial Progress</span>
                          <span className="text-blue-900 font-bold">
                            {pos.financial_progress_in_percentage == null ? 0 : pos.financial_progress_in_percentage}%
                          </span>
                        </p>



                      </div>
                    )}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          }
        </>
      )}
    </div>
  );
};

export default MapIndex;
