__d(
  "getAdsQuickCreateSimplifiedVariant",
  ["AdsCFConstants", "QE2Logger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      "OUTCOME_AWARENESS",
      "OUTCOME_ENGAGEMENT",
      "OUTCOME_LEADS",
      "OUTCOME_SALES",
      "OUTCOME_TRAFFIC",
      "LINK_CLICKS",
    ]);
    function s(t) {
      var n = t.accountID,
        a = t.adgroupSectionMode,
        i = t.campaignGroupSectionMode,
        l = t.campaignSectionMode,
        s = t.cohort,
        p = t.isSegmentEligible,
        _ = t.objective,
        f = r("gkx")("10483");
      if (f) {
        var g = r("gkx")("17884");
        return g ? "SIMPLE_CREATE_1NN" : "SIMPLE_CREATE";
      }
      return r("gkx")("30147")
        ? "SIMPLIFIED_BAU"
        : n == null ||
            _ == null ||
            !e.has(_) ||
            i !==
              o("AdsCFConstants").QuickCreateSectionMode
                .CREATE_NEW_CAMPAIGN_GROUP ||
            l !==
              o("AdsCFConstants").QuickCreateSectionMode.CREATE_NEW_CAMPAIGN ||
            a !== o("AdsCFConstants").QuickCreateSectionMode.CREATE_NEW_ADGROUP
          ? null
          : s === "fta"
            ? u(n)
            : s === "basic_tail"
              ? r("gkx")("21239")
                ? m(n)
                : c(n)
              : s === "low"
                ? d(n)
                : s === "ineligible" || !p
                  ? null
                  : m(n);
    }
    function u(e) {
      return (
        o("QE2Logger").logExposureForAdAccountIDCritical(
          "amd_quick_create_simplified_creation_fta",
          e,
        ),
        r("qex")._("5267") === !0 ? "SIMPLIFIED_BAU" : null
      );
    }
    function c(e) {
      return (
        o("QE2Logger").logExposureForAdAccountIDCritical(
          "amd_simplified_creation_train9_2026_dummy",
          e,
        ),
        o("QE2Logger").logExposureForAdAccountIDCritical(
          "h2_train_5_am_smb_998_mid_ad_univ",
          e,
        ),
        r("qex")._("5765"),
        r("qex")._("975") === !0 ? "SIMPLIFIED_BAU" : null
      );
    }
    function d(e) {
      var t = m(e) === "SIMPLIFIED_BAU",
        n = r("gkx")("30184");
      return t || n ? "SIMPLIFIED_BAU" : null;
    }
    function m(e) {
      return (
        o("QE2Logger").logExposureForAdAccountIDCritical(
          "amd_quick_create_simplified_creation",
          e,
        ),
        r("qex")._("4870") === !0 ? "SIMPLIFIED_BAU" : null
      );
    }
    l.default = s;
  },
  98,
);
