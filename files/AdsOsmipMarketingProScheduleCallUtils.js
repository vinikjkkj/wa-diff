__d(
  "AdsOsmipMarketingProScheduleCallUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n, r;
      return e == null || t == null
        ? e == null && t == null
        : e.adAccountID === t.adAccountID &&
            e.programName === t.programName &&
            ((n = e.subProgramName) != null ? n : null) ===
              ((r = t.subProgramName) != null ? r : null);
    }
    function l(e, t, n) {
      return t == null
        ? e.find(function (e) {
            return e.channels.length > 0;
          })
        : t.adAccountID !== n
          ? null
          : e.find(function (e) {
              var n, r;
              return (
                e.sbg_program_name === t.programName &&
                ((n = e.sub_program_name) != null ? n : null) ===
                  ((r = t.subProgramName) != null ? r : null)
              );
            });
    }
    function s(e, t, n) {
      var r = {
        surface: "ADS_MANAGER",
        entryPoint: t != null ? t : "ADS_MANAGER_MIA",
        leadSource: e != null ? e : "OSMIP_HT_Entry_Point",
      };
      return n != null ? babelHelpers.extends({ subLeadSource: n }, r) : r;
    }
    ((i.areCallBookingSelectionsEqual = e),
      (i.selectCallBookingProgram = l),
      (i.getSourceTrackingInfo = s));
  },
  66,
);
