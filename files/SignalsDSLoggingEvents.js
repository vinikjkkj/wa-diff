__d(
  "SignalsDSLoggingEvents",
  ["keyMirrorRecursive"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("keyMirrorRecursive")({
      API_ERROR: {
        ADD_AD_ACCOUNT_TO_DATA_SET: "",
        EDIT_DATA_SET_AUTO_ASSIGN: "",
        EDIT_DATA_SET_NAME_AND_DESCRIPTION: "",
        LOAD_AD_ACCOUNT: "",
        LOAD_AUTO_TRACKING_STATUS: "",
        LOAD_BUSINESS_TO_DATA_SET_LIST: "",
        LOAD_DATA_SET_EVENT_STATS: "",
        LOAD_DATA_SET_TO_AD_ACCOUNT_LIST: "",
        LOAD_DATA_SET_TO_AGENCIES_LIST: "",
        LOAD_DATA_SET: "",
        LOAD_DATA_SET_ATTRIBUTED_EVENT: "",
        LOAD_UPLOAD_LIST: "",
        LOAD_UPLOAD: "",
        EDIT_UPLOAD_INCLUDE_IN_LIFT: "",
        REMOVE_AD_ACCOUNT_FROM_DATA_SET: "",
        REMOVE_DATA_SET: "",
        CREATE_UPLOAD: "",
        LOAD_USER: "",
        LOAD_TERMS_OF_SERVICE: "",
        LOAD_BUSINESS_TO_PEOPLE_LIST: "",
        LOAD_API_STATUS: "",
      },
      UNIFIED_CREATION_FLOW: {
        INIT: "",
        ERROR: "",
        EXIT: "",
        ASSIGN_AD_ACCOUNT: { SKIP_MANUALLY: "", CONFIRM: "" },
        ASSIGN_PEOPLE: { SKIP_MANUALLY: "", CONFIRM: "" },
      },
      ASSIGN_ACCOUNT_AND_AUTO_TRACKING: {
        ERROR_DISMISS: "",
        OPEN_DIALOG: "",
        ASSIGN_START: "",
        ASSIGN_SUCCESS: "",
        CANCEL_WITH_WARNING: "",
        CONFIRM_WITH_WARNING: "",
      },
      OFFLINE_EVENTS_MANAGER: {
        UPLOAD_DIALOG: { OPEN: "", CLOSE: "", WAITING_ON_TOS_ACCEPTANCE: "" },
        MAIN_APP: {
          INIT: "",
          SCREEN_TRANSITION: "",
          TOS: {
            REQUEST_TOS_SCREEN: "",
            ACCEPT_TOS: "",
            CANCEL_ACCEPT_TOS: "",
          },
        },
        BUSINESS_MANAGER_SETTINGS: {
          DELETE_DATA_SET: { START: "", SUCCESS: "" },
        },
      },
      AUDIENCE_CREATE_DIALOG: {
        OPEN: "",
        CANCEL: "",
        CLOSE: "",
        CREATE: { SUBMIT: "", FAILURE: "", SUCCESS: "" },
        FORM_VALUE_CHANGE: "",
        AUDIENCE_MANAGER_LINK_CLICK: "",
      },
      LOOKALIKE_AUDIENCE_CREATE_DIALOG: {
        AD_ACCOUNT_LOAD: { FAILURE: "", SUCCESS: "" },
        AUDIENCE_MANAGER_LINK_CLICK: "",
        OPEN: "",
        CANCEL: "",
        CLOSE: "",
        CREATE: { SUBMIT: "", FAILURE: "", SUCCESS: "" },
        FORM_VALUE_CHANGE: "",
        SUGGESTED_COUNTRY_LOAD: { FAILURE: "", SUCCESS: "" },
      },
      PRODUCT_AUDIENCE_CREATE_DIALOG: {
        OPEN: "",
        CLOSE: "",
        CREATE: { SUBMIT: "", FAILURE: "", SUCCESS: "" },
      },
    });
    l.default = e;
  },
  98,
);
