import BackendUrl from './BackendUrl';

export default function ProjectApiList() {
  let baseUrl = BackendUrl;
  let apiList = {
    //heartBeatApi
    api_checkHeartBeat: `${baseUrl}/api/heartbeat`,
    // 1 API TO MENU LIST
    api_getFreeMenuList: `${baseUrl}/api/menu/by-module`,
    //WARD LIST
    api_login: `${baseUrl}/api/login`,

    // 19 API TO GET WORKFLOW BASIC INFO LIKE PERMISSIONS/WORKFLOW-CANDIDATES
    api_workflowInfo: `${baseUrl}/api/workflow/role-map/workflow-info`,

    // 21 API TO POST DEPARTMENTAL COMMUNICATION DATA
    api_postDepartmental: `${baseUrl}/api/post-custom-data`,

    // 22 API TO TO GET SAF DEPARTMENTAL COMMUNICATION LIST
    api_getDepartmentalData: `${baseUrl}/api/get-all-custom-tab-data`,

    //application demand detail in demand screen
    api_verifyDocuments: `${baseUrl}/api/workflows/document/verify-reject`,
    //application demand detail in demand screen
    api_changePassword: `${baseUrl}/api/change-password`,

    // API TO EDIT ADMIN PROFILE
    api_editAdminProfile: `${baseUrl}/api/edit-my-profile`,
    // API TO FETCH JSK DASHBOARD RECENT APPLICATIONS AND RECENT PAYMENTS

    // API TO FETCH NOTIFICATION DATA
    api_getNotification: `${baseUrl}/api/get-user-notifications`,
    // API TO CREATE NOTIFICATION DATA
    api_createNotification: `${baseUrl}/api/dashboard/jsk/prop-dashboard`,
    // API TO DELETE NOTIFICATION DATA
    api_deleteNotification: `${baseUrl}/api/dashboard/jsk/prop-dashboard`,

    ////////////////////////////////////////////////////////////
    /////////////////         JFC Apis               //////////
    //////////////////////////////////////////////////////////

    api_getUlbs: `${baseUrl}/api/sudafc/ulbs`,
    api_getUlbSchemes: `${baseUrl}/api/sudafc/ulbs-schemes`,
    api_postSchemeInfo: `${baseUrl}/api/sudafc/scheme-info`,
    api_getAllSchemeInfo: `${baseUrl}/api/sudafc/all-scheme-info`, //new api for all
    api_updateSchemeInfo: `${baseUrl}/api/sudafc/scheme`,
    api_getSchemeById: `${baseUrl}/api/sudafc/scheme-info/view`,
    api_viewSchemeById: `${baseUrl}/api/sudafc/scheme-info/view`,
    api_viewSchemeAll: `${baseUrl}/api/sudafc/scheme-info/show`,
    api_postFinancialGrant: `${baseUrl}/api/sudafc/scheme-info/update`,
    api_getFinancialSummary: `${baseUrl}/api/sudafc/financial-summary`,
    api_getFundsSummary: `${baseUrl}/api/sudafc/fund-released`,

    // Exports
    api_getFinancialSummaryExport: `${baseUrl}/api/sudafc/financial-summary-csv`,
    api_getFinancialProgressExport: `${baseUrl}/api/sudafc/financial-progress-csv`,
    api_getPhysicalProgressExport: `${baseUrl}/api/sudafc/physical-progress-csv`,

    api_postFinancialSummaryUpdate: `${baseUrl}/api/sudafc/fund-release`,
    // api_getFinancialSummaryUpdated: `${baseUrl}/api/sudafc/financial-summary/updated`,
    api_getFinancialSummaryUpdated: `${baseUrl}/api/sudafc/fund-released`,

    api_getMillionData: `${baseUrl}/api/sudafc/financial-DB-MillionPlus`,
    api_getNonMillionData: `${baseUrl}/api/sudafc/financial-DB-NonMillionPlus`,
    api_getUlbFilter: `${baseUrl}/api/sudafc/ulb-info`,

    api_postSendLetter: `${baseUrl}/api/sudafc/send-letter`,
    api_deleteLetter: `${baseUrl}/api/sudafc/letter`,
    api_postLetterUpload: `${baseUrl}/api/sudafc/letter`,
    api_getLetterUploaded: `${baseUrl}/api/sudafc/letters`,

    api_getUlbWiseLetter: `${baseUrl}/api/sudafc/letters/ulb`,
    api_getNotification: `${baseUrl}/api/sudafc/letters/ulb/notifications`,

    api_editReportSummary: `${baseUrl}/api/sudafc/update-scheme-name`,

    checkPropertyService: `${baseUrl}/api/get/services-by-module`,
    getPermittedServiceList: `${baseUrl}/api/get/services-b-ulb-id`,
  };

  return apiList;
}
