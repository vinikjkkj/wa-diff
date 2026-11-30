__d(
  "AdsCreativeEnrollmentOperationUtils",
  ["AdCreativeFeatureDefaultOnObject", "castToEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("castToEnum")(
        "format:" + e,
        r("AdCreativeFeatureDefaultOnObject"),
        null,
      );
    }
    function s(e, t, n, r, o, a) {
      var i =
        r == null || r.length === 0
          ? { feature: e, intent: t, origin: n }
          : { customizations: r, feature: e, intent: t, origin: n };
      return o == null
        ? i
        : babelHelpers.extends({}, i, {
            format_data_sources: o,
            eligible_format_data_sources: a != null ? a : [],
          });
    }
    function u(e, t, n) {
      return n === "CROP_OVERRIDE"
        ? null
        : t === "OPT_IN"
          ? { intent: "ENABLE", target: e }
          : t === "OPT_OUT"
            ? { intent: "DISABLE", target: e }
            : null;
    }
    function c(e) {
      return e === "MANUAL"
        ? "ADS_MANAGER"
        : e === "PFR_GUIDANCE"
          ? "PFR_GUIDANCE"
          : null;
    }
    function d(e, t, n, r) {
      var o,
        a,
        i,
        l,
        d = c(t);
      if (d == null || (n !== "OPT_IN" && n !== "OPT_OUT")) return null;
      var m = r == null ? void 0 : r.placement_groups,
        p = [
          u(
            "PLACEMENT_GROUP_VERTICAL",
            m == null || (o = m.vertical) == null ? void 0 : o.enroll_status,
            m == null ||
              (a = m.vertical) == null ||
              (a = a.action_metadata) == null
              ? void 0
              : a.type,
          ),
          u(
            "PLACEMENT_GROUP_SQUARE",
            m == null || (i = m.square) == null ? void 0 : i.enroll_status,
            m == null ||
              (l = m.square) == null ||
              (l = l.action_metadata) == null
              ? void 0
              : l.type,
          ),
        ].filter(Boolean);
      return s(e, n === "OPT_IN" ? "USER_ENABLE" : "USER_DISABLE", d, p);
    }
    ((l.getFormatEnrollmentFeature = e),
      (l.createCreativeEnrollmentOperation = s),
      (l.createUserEnrollmentOperation = d));
  },
  98,
);
