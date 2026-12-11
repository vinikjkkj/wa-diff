__d(
  "LWICometACOUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "USER_ENROLLED_NON_DCO",
      l = "USER_ENROLLED_LWI_ACO";
    function s(t) {
      return t === e || t === l;
    }
    function u(e) {
      return (e === void 0 && (e = !1), !e);
    }
    function c(e) {
      e.authorization_category !== "POLITICAL"
        ? (e.degrees_of_freedom_spec = {
            degrees_of_freedom_type: "USER_ENROLLED_LWI_ACO",
          })
        : (e.degrees_of_freedom_spec = null);
    }
    function d(e, t) {
      var n = t.asset_feed_spec;
      e == null || e.authorization_category !== "POLITICAL"
        ? (t.degrees_of_freedom_spec = {
            degrees_of_freedom_type: "USER_ENROLLED_LWI_ACO",
          })
        : ((e.degrees_of_freedom_spec = null),
          (n == null ? void 0 : n.audios) != null && (n.audios = null));
    }
    ((i.LWI_ACO_FLAG_V1 = e),
      (i.LWI_ACO_FLAG_V2 = l),
      (i.isLWICreativeACOEnabled = s),
      (i.inACOExperimentEnable = u),
      (i.setCreativeDegreesOfFreedomType = c),
      (i.setClientCreativeDegreesOfFreedomType = d));
  },
  66,
);
