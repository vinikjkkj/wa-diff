__d(
  "AdsCreativeEnrollmentOperationUtils",
  ["AdCreativeFeatureDefaultOnObject", "castToEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["biz_ai", "capabilities", "prompts"],
      s = ["destination_spec", "website", "optimization"],
      u = ["contextual_multi_ads"],
      c = [
        "destination_spec",
        "native_commerce_experience",
        "product_browsing",
      ];
    function d(e) {
      return r("castToEnum")(
        "format:" + e,
        r("AdCreativeFeatureDefaultOnObject"),
        null,
      );
    }
    function m(e, t, n, r, o, a) {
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
    function p(e, t, n) {
      return n === "CROP_OVERRIDE"
        ? null
        : t === "OPT_IN"
          ? { intent: "ENABLE", target: e }
          : t === "OPT_OUT"
            ? { intent: "DISABLE", target: e }
            : null;
    }
    function _(e) {
      return e === "MANUAL"
        ? "ADS_MANAGER"
        : e === "PFR_GUIDANCE"
          ? "PFR_GUIDANCE"
          : e === "SYD_GUIDANCE" || e === "RECOMMENDATION_COLUMN_GUIDANCE"
            ? "RECOMMENDATION"
            : null;
    }
    function f(e, t, n, r) {
      var o,
        a,
        i,
        l,
        s = _(t);
      if (s == null || (n !== "OPT_IN" && n !== "OPT_OUT")) return null;
      var u = r == null ? void 0 : r.placement_groups,
        c = [
          p(
            "PLACEMENT_GROUP_VERTICAL",
            u == null || (o = u.vertical) == null ? void 0 : o.enroll_status,
            u == null ||
              (a = u.vertical) == null ||
              (a = a.action_metadata) == null
              ? void 0
              : a.type,
          ),
          p(
            "PLACEMENT_GROUP_SQUARE",
            u == null || (i = u.square) == null ? void 0 : i.enroll_status,
            u == null ||
              (l = u.square) == null ||
              (l = l.action_metadata) == null
              ? void 0
              : l.type,
          ),
        ].filter(Boolean),
        d = m(e, n === "OPT_IN" ? "USER_ENABLE" : "USER_DISABLE", s, c);
      return s === "RECOMMENDATION" && t != null
        ? babelHelpers.extends({}, d, { action_type: t })
        : d;
    }
    ((l.BIZ_AI_PROMPTS_ENROLLMENT_PATH = e),
      (l.WEBSITE_DESTINATION_OPTIMIZATION_ENROLLMENT_PATH = s),
      (l.MULTI_ADVERTISER_ADS_ENROLLMENT_PATH = u),
      (l.PRODUCT_BROWSING_CTA_ENROLLMENT_PATH = c),
      (l.getFormatEnrollmentFeature = d),
      (l.createCreativeEnrollmentOperation = m),
      (l.createUserEnrollmentOperation = f));
  },
  98,
);
