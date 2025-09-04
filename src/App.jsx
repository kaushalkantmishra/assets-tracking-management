// 👉 Importing Packages 👈
import "animate.css";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { contextVar } from "@/Components/context/contextVar";
import { getLocalStorageItemJsonParsed } from "@/Components/Common/localstorage";
import Login from "@/Components/Pages/Others/Login";
import ProtectedRoutes from "@/Components/Pages/Others/ProtectedRoutes";
import ErrorPage from "@/Components/Pages/Others/404/ErrorPage";

import MisDashboard from "./Components/Pages/JFC/Dashboard/MisDashboard";
import { QueryClient, QueryClientProvider } from "react-query";
import AxiosInterceptors from "@/Components/Common/AxiosInterceptors";
import SudaSchemeForm from "./Components/Pages/JFC/Suda/SudaSchemeForm";
import SudaSchemeList from "./Components/Pages/JFC/Suda/SchemeList";  // Scheme List
import FinanceSchemeForm from "./Components/Pages/JFC/Finance/FinanceSchemeForm";
import ReportSummary from "./Components/Pages/JFC/Finance/ReportSummary";
import SelectCityDetails from "./Components/Pages/JFC/Finance/SelectCityDetails";
import FinancialProgressScreen from "./Components/Pages/JFC/Finance/FinancialProgress/FinancialProgressScreen";
import SudaFundReleasedForm from "./Components/Pages/JFC/Suda/SudaFundReleasedForm";
import LetterUploadSection from "./Components/Pages/JFC/Suda/LetterUploadSection";

// Asset Tracking Pages
import Dashboard from "./Components/Pages/AssetTracking/Dashboard/Dashboard";
import Vehicles from "./Components/Pages/AssetTracking/Vehicles/Vehicles";
import OfficeEquipment from "./Components/Pages/AssetTracking/OfficeEquipment/OfficeEquipment";
import MovableEquipment from "./Components/Pages/AssetTracking/MovableEquipment/MovableEquipment";
import Furniture from "./Components/Pages/AssetTracking/Furniture/Furniture";
import Reports from "./Components/Pages/AssetTracking/Reports/Reports";
import useModulePermission from "./Components/Common/Hooks/useModulePermission";
import { UseServiceCheck } from "./Components/Common/Hooks/UseServiceCheck";
import ServiceRestrictionLayout from "./Components/Pages/JFC/error/ServiceRestrictionLayout";
import AutoLogout from './Components/Pages/Others/autoLogout';


const queryClient = new QueryClient();

function App() {
  UseServiceCheck()
  useModulePermission()
  // 👉 State constants 👈
  const [menuList, setmenuList] = useState(
    getLocalStorageItemJsonParsed("menuList")
  ); // to store menu list
  const [userDetails, setuserDetails] = useState(
    getLocalStorageItemJsonParsed("userDetails")
  ); // to store user details
  const [titleText, settitleText] = useState("");
  const [refresh, setrefresh] = useState(0);
  const [titleBarVisibility, settitleBarVisibility] = useState(true);
  const [heartBeatCounter, setheartBeatCounter] = useState(1); // to check authentication
  const [reference_no, setReferenceNo] = useState();
  const [toggleBar, settoggleBar] = useState(
    window.innerWidth <= 763 ? false : true
  ); // toggle state for Side Bar

  // 👉 Manage sidebar to hide and show for responsiveness 👈
  window.addEventListener("resize", function () {
    window.innerWidth <= 763 && settoggleBar(false);
    window.innerWidth >= 1280 && settoggleBar(true);
  });

  // 👉 Context data used globally 👈
  const contextData = {
    notify: (toastData, toastType) => toast[toastType](toastData),
    menuList,
    setmenuList,
    userDetails,
    setuserDetails,
    titleText,
    settitleText,
    titleBarVisibility,
    settitleBarVisibility,
    heartBeatCounter,
    setheartBeatCounter,
    toggleBar,
    settoggleBar,
    refresh,
    setrefresh,
    reference_no,
    setReferenceNo,
  };

  // 👉 Routes Json 👈
  const allRoutes = [
    // Asset Tracking Routes
    { path: "/", element: <Dashboard /> },
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/vehicles", element: <Vehicles /> },
    { path: "/office-equipment", element: <OfficeEquipment /> },
    { path: "/movable-equipment", element: <MovableEquipment /> },
    { path: "/furniture", element: <Furniture /> },
    { path: "/reports", element: <Reports /> },
    
    // Original JFC Routes
    { path: "/service-restriction", element: <ServiceRestrictionLayout /> },
    { path: "/jfc-dashboard", element: <MisDashboard /> },
    { path: "/su-scheme-form/:page", element: <SudaSchemeForm /> },
    { path: "/su-fundreleased-form", element: <SudaFundReleasedForm /> },
    { path: "/fin-grant-form/:page", element: <FinanceSchemeForm /> },
    { path: "/fin-report-summary/:page", element: <ReportSummary /> },
    { path: "/select-city", element: <SelectCityDetails /> },
    { path: "/fin-progress/:page", element: <FinancialProgressScreen /> },
    { path: "/letter-upload/:page", element: <LetterUploadSection /> },
    { path: "/su-scheme-list", element: <SudaSchemeList /> },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <>
        <Toaster />

        <contextVar.Provider
          value={contextData}
          axiosInstance={AxiosInterceptors}
        >
          <Routes>
            <Route index element={<Login />} />

            <Route element={<AutoLogout>
              <ProtectedRoutes />
            </AutoLogout>}>
              {allRoutes?.map((elem, index) => (
                <Route key={index} path={elem?.path} element={elem?.element} />
              ))}
            </Route>

            <Route path='*' element={<ErrorPage />} />
          </Routes>
        </contextVar.Provider>
      </>
    </QueryClientProvider>
  );
}

export default App;
