__d(
  "AdsEventsManagerValueLoggingUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "REVIEW_SOLUTION",
      l = "SEND_TO_DEVELOPER",
      s = "VIEW_DETAILS";
    function u(e) {
      var t = e.currentScope,
        n = e.diagnosticsType,
        r = e.eventName,
        o = e.logger;
      r == null ||
        n == null ||
        (c(n) && o.scope(n).scope(r).scope(t).logClick());
    }
    function c(e) {
      return (
        e === "pixel_missing_or_invalid_value_and_currency_single_event" ||
        e === "app_missing_or_invalid_value_and_currency_single_event" ||
        e === "pixel_placeholder_value_single_event" ||
        e === "app_placeholder_value_single_event" ||
        e === "pixel_mismatched_value_currency_single_event" ||
        e === "pixel_abnormal_distribution_value_single_event" ||
        e === "app_abnormal_distribution_value_single_event"
      );
    }
    ((i.REVIEW_SOLUTION_SCOPE = e),
      (i.SEND_TO_DEVELOPER_SCOPE = l),
      (i.VIEW_DETAILS_SCOPE = s),
      (i.logActionIfVODiagnostic = u));
  },
  66,
);
