import { useMemo, useState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import CryptoJS from "crypto-js";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import "./login.css";
import { RotatingLines } from "react-loader-spinner";
import ProjectApiList from "@/Components/api/ProjectApiList";
import ApiHeader from "@/Components/api/ApiHeader";
import assetsTrackingLogo from "@/Components/assets/assets.png";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import {
  getLocalStorageItem,
  setLocalStorageItem,
  setLocalStorageItemStrigified,
} from "@/Components/Common/localstorage";
import ulb_data from "@/Components/Common/DynamicData";
import { checkErrorMessage } from "@/Components/Common/PowerupFunctions";
import { contextVar } from "@/Components/context/contextVar";
// import { Login1 } from "@/Components/temp";
import { finLogin1, finLogin2 } from "@/Components/temp";
import Lottie from "react-lottie";
import UseCaptchaGenerator from "../Others/UseCaptchaGenerator";
import { motion } from "framer-motion";

const { api_login, api_getFreeMenuList } = ProjectApiList();

const validationSchema = Yup.object({
  username: Yup.string().required("Enter Username"),
  password: Yup.string().required("Enter Password"),
});

function encryptPassword(plainPassword) {
  const secretKey = "c2ec6f788fb85720bf48c8cc7c2db572596c585a15df18583e1234f147b1c2897aad12e7bebbc4c03c765d0e878427ba6370439d38f39340d7e";

  const key = CryptoJS.enc.Latin1.parse(
    CryptoJS.SHA256(secretKey).toString(CryptoJS.enc.Latin1)
  );

  const ivString = CryptoJS.SHA256(secretKey).toString().substring(0, 16);
  const iv = CryptoJS.enc.Latin1.parse(ivString);

  const encrypted = CryptoJS.AES.encrypt(plainPassword, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
}


function Login() {
  const { setmenuList, setuserDetails, setheartBeatCounter } =
    useContext(contextVar);
  const [loaderStatus, setLoaderStatus] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [captchaError, setCaptchaError] = useState(null);

  const {
    captchaInputField,
    captchaImage,
    verifyCaptcha,
    generateRandomCaptcha,
  } = UseCaptchaGenerator();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    onSubmit: (values) => {
      authUser();
    },
    validationSchema,
  });

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const message = searchParams.get('msg') || '';

  useEffect(() => {
    getLocalStorageItem("token") != "null" &&
      getLocalStorageItem("token") != null &&
      navigate("/dashboard");
  }, []);

  const header = {
    headers: {
      Accept: "application/json",
    },
  };

  //authUser function which authenticate user credentials
  const authUser = (e) => {
    if (!verifyCaptcha(captcha)) {
      setCaptchaError("Captcha is incorrect");
      generateRandomCaptcha(); // Optionally refresh it
      return;
    } else {
      setCaptchaError(null); // clear previous error if any
    }
    setLoaderStatus(true);
    let requestBody = {
      email: formik.values.username,
      password: encryptPassword(formik.values.password),
      moduleId: 21,
    };
    console.log("--1--before login send...", requestBody);
    console.log("api_login.", api_login);
    AxiosInterceptors.post(api_login, requestBody, header)
      .then(function (response) {
        console.log("message check login ", response.data);
        // return
        if (response.data.status == true) {
          setLocalStorageItem("token", response?.data?.data?.token);
          setLocalStorageItemStrigified(
            "userId",
            response?.data?.data?.userDetails?.id
          );
          setLocalStorageItemStrigified(
            "userDetails",
            response?.data?.data?.userDetails
          );
          setLocalStorageItem(
            "ulbId",
            response?.data?.data?.userDetails?.ulb_id
          );
          setLocalStorageItemStrigified(
            "roleId",
            response?.data?.data?.userDetails?.roleId
          );

          fetchMenuList();
          setheartBeatCounter((prev) => prev + 1);
          if (response?.data?.data?.userDetails?.role?.includes("EO FC")) {
            console.log("object");
            navigate("/select-city"); //navigate to this page after login
          } else {
            navigate("/dashboard"); //navigate to home page after login
          }

          toast.success("Login Successfull");
        } else {
          console.log("false...");
          setLoaderStatus(false);
          toast.error(response?.data?.message);
        }
      })
      .catch(function (error) {
        setLoaderStatus(false);
        console.log("--2--login error...", error);
        toast.error("Server Error");
      });
  };

  // 3 CHANGE FOR SINGLE AUTH
  const fetchMenuList = () => {
    let requestBody = {
      moduleId: 21,
    };
    console.log("request body", requestBody);

    AxiosInterceptors.post(api_getFreeMenuList, requestBody, ApiHeader())
      .then(function (response) {
        console.log(
          "fetched menu list.....",
          response?.data?.data?.userDetails?.roles
        );
        // return
        if (response.data.status == true) {
          setLocalStorageItemStrigified(
            "menuList",
            response?.data?.data?.permission
          );
          setLocalStorageItemStrigified(
            "userDetails",
            response?.data?.data?.userDetails
          );

          setmenuList(response?.data?.data?.permission);
          setuserDetails(response?.data?.data?.userDetails);
        } else {
          console.log("false menu list => ", response?.data?.message);
          setLoaderStatus(false);
          seterrorMsg(checkErrorMessage(response.data.message));
        }
      })
      .catch(function (error) {
        setLoaderStatus(false);
        seterroState(true);
        console.log("--2--login error...", error);
      });
  };

  const loginAnimation = {
    loop: true,
    autoplay: true,
    animationData: finLogin2,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const loginAnimation2 = {
    loop: true,
    autoplay: true,
    animationData: finLogin1,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <>
      {message && (
        <div className='w-full h-8 bg-red-600 flex justify-center items-center text-white text-lg p-3'><span className='font-semibold'>⚠️ Permission Denied</span> - {message}</div>
      )}
      <header className="py-3 border-b border-gray-200 bg-white darks:bg-gray-800 darks:border-gray-800">

        <div className="container mx-auto xl:max-w-6xl  ">
          {/* Navbar */}

          <nav
            className="flex flex-row flex-nowrap items-center justify-between  "
            id="desktop-menu"
          >
            {/* logo */}

            <a className=" py-2 text-xl">
              <div className="">

                {" "}
                <span className="font-bold text-xl uppercase">
                  {/* //  {`${ulb_data().ulb_name}`} // */}Assets Tracking &
                  Management
                </span>{" "}
                <span className="hidden text-gray-700 darks:text-gray-200">{`${ulb_data().ulb_name
                  }`}</span>
              </div>
            </a>

            {/* menu */}
            <ul className="flex ltr:ml-auto rtl:mr-auto mt-2">
            </ul>
          </nav>
        </div>
      </header>
      <main className="h-[80vh] bg-gray-100 flex justify-center items-center">
        <div className=" bg-gray-100 darks:bg-gray-900 darks:bg-opacity-40">
          <div className="container mx-auto px-4 xl:max-w-6xl ">
            <div className="flex flex-wrap -mx-4 flex-row ">
              <div className="flex-shrink max-w-full px-4 w-full lg:w-1/2 ">
                {/* login form */}
                <div className="max-w-full w-full px-2 sm:px-12 lg:pr-20 mb-12 lg:mb-0  ">
                  <div className="relative">
                    <div className="p-6 sm:py-8 sm:px-12 rounded-lg bg-white darks:bg-gray-800 shadow-xl">
                      <form onSubmit={formik.handleSubmit}>
                        <div className="text-center">
                          <h1 className="text-2xl leading-normal mb-3 font-bold text-gray-800 darks:text-gray-300 text-center">
                            Departemet Login
                          </h1>
                        </div>
                        <hr className="block w-12 h-0.5 mx-auto my-5 bg-gray-700 border-gray-700" />
                        <div className="mb-6">
                          <label
                            htmlFor="inputemail"
                            className="inline-block mb-2"
                          >
                            Username
                          </label>
                          <input
                            {...formik.getFieldProps("username")}
                            className="w-full leading-5 relative py-2 px-4 rounded text-gray-800 bg-white border border-gray-300 overflow-x-auto focus:outline-none focus:border-gray-400 focus:ring-0 darks:text-gray-300 darks:bg-gray-700 darks:border-gray-700 darks:focus:border-gray-600"
                            defaultValue
                            aria-label="email"
                            type="email"
                            required
                            autoComplete="off"
                            onCopy={(e) => e.preventDefault()}
                            onPaste={(e) => e.preventDefault()}
                            onCut={(e) => e.preventDefault()}
                          />
                          <span className="text-red-600 text-xs">
                            {formik.touched.username && formik.errors.username
                              ? formik.errors.username
                              : null}
                          </span>
                        </div>
                        <div className="mb-6">
                          <div className="flex flex-wrap flex-row">
                            <div className="flex-shrink max-w-full w-1/2">
                              <label
                                htmlFor="inputpass"
                                className="inline-block mb-2"
                              >
                                Password
                              </label>
                            </div>
                          </div>
                          <input
                            {...formik.getFieldProps("password")}
                            className="w-full leading-5 relative py-2 px-4 rounded text-gray-800 bg-white border border-gray-300 overflow-x-auto focus:outline-none focus:border-gray-400 focus:ring-0 darks:text-gray-300 darks:bg-gray-700 darks:border-gray-700 darks:focus:border-gray-600"
                            aria-label="password"
                            type="password"
                            defaultValue
                            autoComplete="off"
                            onCopy={(e) => e.preventDefault()}
                            onPaste={(e) => e.preventDefault()}
                            onCut={(e) => e.preventDefault()}
                            required
                          />
                          <span className="text-red-600 text-xs">
                            {formik.touched.password && formik.errors.password
                              ? formik.errors.password
                              : null}
                          </span>
                        </div>
                        <div className="my-4">
                          <div className="flex justify-between items-center mb-2">
                            <img src={captchaImage} className="border rounded w-44 h-14" />
                            <button
                              type="button"
                              onClick={generateRandomCaptcha}
                              className="text-xs text-blue-500"
                            >
                              Reload Captcha
                            </button>
                          </div>

                          <div className="mt-2">
                            {captchaInputField({
                              value: captcha,
                              onChange: (e) => setCaptcha(e.target.value),
                            })}
                            {captchaError && (
                              <p className="text-sm text-red-500 mt-1">{captchaError}</p>
                            )}
                          </div>
                        </div>

                        {/* <div className="mb-6">
                                                        <input className="form-checkbox h-5 w-5 text-indigo-500 darks:bg-gray-700 border border-gray-300 darks:border-gray-700 rounded focus:outline-none" type="checkbox" defaultValue id="remember" />
                                                        <label className="" htmlFor="remember">
                                                            Remember me
                                                        </label>
                                                    </div> */}
                        <div className="grid">
                          {loaderStatus ? (
                            <div className="flex justify-center">
                              <RotatingLines
                                strokeColor="grey"
                                strokeWidth="5"
                                animationDuration="0.75"
                                width="25"
                                visible={true}
                              />
                            </div>
                          ) : (
                            <button
                              type="submit"
                              className="py-2 px-4 inline-block text-center rounded leading-normal text-gray-100 bg-indigo-500 border border-indigo-500 hover:text-white hover:bg-indigo-600 hover:ring-0 hover:border-indigo-600 focus:bg-indigo-600 focus:border-indigo-600 focus:outline-none focus:ring-0"
                            >
                              <svg
                                xmlnsXlink="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                className="inline-block w-4 h-4 ltr:mr-2 rtl:ml-2 bi bi-box-arrow-in-right"
                                viewBox="0 0 16 16"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M6 3.5a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 0-1 0v2A1.5 1.5 0 0 0 6.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2h-8A1.5 1.5 0 0 0 5 3.5v2a.5.5 0 0 0 1 0v-2z"
                                />
                                <path
                                  fillRule="evenodd"
                                  d="M11.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5H1.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3z"
                                />
                              </svg>
                              Login
                            </button>
                          )}
                        </div>
                      </form>
                      {/* =========buttons for change and reset password========= */}
                      <div className="my-4">
                        <div className="flex flex-col items-center justify-center flex-wrap gapx-x-2 gap-y-2 w-full poppins">
                          <span
                            className="text-gray-700 text-sm font-semibold cursor-pointer w-full text-center"
                            onClick={() => setmobileCardStatus(true)}
                          >
                            Forgot Password
                          </span>
                          {/* <span className='text-gray-700 text-sm font-semibold cursor-pointer w-full text-center' onClick={() => setchange(true)}>Change Password</span> */}
                        </div>
                        {/* <p className="text-center mb-2">Don't have an account? <a className="hover:text-indigo-500" href="#">Register</a></p> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-shrink max-w-full px-4 w-full lg:w-1/2">
                <div className="text-center mt-6 lg:mt-0">
                  <div className="relative w-[500px] h-[300px] mt-10">
                    <div className="absolute top-0 left-0">
                      <motion.img
                        src={assetsTrackingLogo}
                        alt="Assets Tracking Logo"
                        className="max-w-full h-auto mix-blend-darken"
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className=" h-[10vh] bg-white py-6 border-t border-gray-200 darks:bg-gray-800 darks:border-gray-800">
        <div className="container mx-auto px-4 xl:max-w-6xl ">
          <div className="mx-auto px-4">
            <div className="flex flex-wrap flex-row -mx-4">
              <div className="flex-shrink max-w-full px-4 w-full md:w-1/2 text-center md:ltr:text-left md:rtl:text-right">
                <ul className="ltr:pl-0 rtl:pr-0 space-x-4">
                  <li className="inline-block ltr:mr-3 rtl:ml-3">
                    <a className="hover:text-indigo-500" href="#">
                      Support |
                    </a>
                  </li>
                  <li className="inline-block ltr:mr-3 rtl:ml-3">
                    <a className="hover:text-indigo-500" href="#">
                      Help Center |
                    </a>
                  </li>
                  <li className="inline-block ltr:mr-3 rtl:ml-3">
                    <a className="hover:text-indigo-500" href="#">
                      Privacy |
                    </a>
                  </li>
                  <li className="inline-block ltr:mr-3 rtl:ml-3">
                    <a className="hover:text-indigo-500" href="#">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex-shrink max-w-full px-4 w-full md:w-1/2 text-center md:ltr:text-right md:rtl:text-left">
                <p className="mb-0 mt-3 md:mt-0">
                  <a href="#" className="hover:text-indigo-500">
                    {/* {`${ulb_data().ulb_name}`} */}
                    Assets Tracking & Management
                  </a>{" "}
                  | All right reserved
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Login;
