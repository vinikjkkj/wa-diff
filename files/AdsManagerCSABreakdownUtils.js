__d(
  "AdsManagerCSABreakdownUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e() {
      return !0;
    }
    function l(e) {
      return e == null
        ? !1
        : e.some(function (e) {
            return e === "user_persona_id" || e === "user_persona_name";
          });
    }
    ((i.isCSAVARBreakdownEnabled = e), (i.isViewingVARBreakdown = l));
  },
  66,
);
