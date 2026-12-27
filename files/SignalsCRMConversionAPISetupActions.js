__d(
  "SignalsCRMConversionAPISetupActions",
  [
    "AdsPixelDialogTypes",
    "AdsPixelViewActions",
    "S2SSetupScreen",
    "SignalsS2SSetUpSetScreenAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function () {
      (o("AdsPixelViewActions").dialogTypeChange(
        r("AdsPixelDialogTypes").CRM_CONVERSIONS_API_SET_UP,
      ),
        r("SignalsS2SSetUpSetScreenAction").dispatch(
          { screen: r("S2SSetupScreen").CRM_SEND_CAPI_INSTRUCTION },
          {
            line: "20",
            module: "SignalsCRMConversionAPISetupActions.js",
            moduleID: i.id,
          },
        ));
    };
    l.openSendingEmailModal = e;
  },
  98,
);
