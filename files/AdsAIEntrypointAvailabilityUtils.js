__d(
  "AdsAIEntrypointAvailabilityUtils",
  ["AdsAIContextPathUtils", "AdsAIUtils", "gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          r === "/adsmanager/manage/campaigns" ||
          r === "/adsmanager/manage/ads" ||
          r === "/adsmanager/manage/adsets";
      return i && a;
    }
    function s(e) {
      return (
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(e) &&
        r("gkx")("18975")
      );
    }
    function u(e) {
      return o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(e)
        ? r("gkx")("21900")
          ? !0
          : r("qex")._("1817") === !0
        : !1;
    }
    function c() {
      return r("gkx")("16964");
    }
    function d() {
      return r("gkx")("16968");
    }
    function m() {
      return r("gkx")("16644");
    }
    function p() {
      return o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
        "MONETIZATION_MANAGER",
      );
    }
    function _() {
      return p();
    }
    function f() {
      return o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
        "EVENTS_MANAGER",
      );
    }
    function g() {
      return f();
    }
    function h() {
      return r("gkx")("20") ? "footer" : "none";
    }
    function y(e) {
      return o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(e)
        ? r("gkx")("20")
        : !1;
    }
    function C() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
          o("AdsAIContextPathUtils").ACCOUNT_OVERVIEW_PATHNAME;
      return r.startsWith(i) && a;
    }
    function b() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
          o("AdsAIContextPathUtils").AUDIENCES_PATHNAME;
      return r === i && a;
    }
    function v() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          r === "/adsmanager/manage/campaigns/history" ||
          r === "/adsmanager/manage/adsets/history" ||
          r === "/adsmanager/manage/ads/history";
      return i && a;
    }
    function S() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = n.get("sc_1nn");
      return (
        t.replace(/\/$/, "") ===
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
            o("AdsAIContextPathUtils").SIMPLE_CREATE_PATHNAME &&
        n.has("act") &&
        (r === "true" || r === "1")
      );
    }
    function R() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i = r.startsWith(o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME),
        l =
          i &&
          (r.includes(o("AdsAIContextPathUtils").EDIT_TERMINAL_PATHNAME) ||
            r.endsWith("/app") ||
            r ===
              o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
                "/creation" ||
            S() ||
            r.startsWith(
              o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
                o("AdsAIContextPathUtils").CREATION_PACKAGE_PATHNAME,
            ));
      return l && a;
    }
    function L() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i = r.startsWith(o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME);
      return (
        i &&
        r.includes(o("AdsAIContextPathUtils").INSIGHTS_TERMINAL_PATHNAME) &&
        a
      );
    }
    function E() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
          o("AdsAIContextPathUtils").ADS_REPORTING_PATHNAME;
      return r.startsWith(i) && a;
    }
    function k() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = e.searchParams,
        r = t.replace(/\/$/, ""),
        a = n.has("act"),
        i =
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
          o("AdsAIContextPathUtils").ADVERTISING_SETTINGS_PATHNAME,
        l =
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
          o("AdsAIContextPathUtils").AD_ACCOUNT_SETTINGS_PATHNAME;
      return (r.startsWith(i) || r.startsWith(l)) && a;
    }
    function I() {
      var e = o("AdsAIContextPathUtils").getURLParams();
      if (!e) return !1;
      var t = e.pathname,
        n = t.replace(/\/$/, "");
      return (
        n.startsWith(
          o("AdsAIContextPathUtils").BILLING_AND_PAYMENTS_BASE_PATHNAME,
        ) ||
        n.startsWith(
          o("AdsAIContextPathUtils").ADS_MANAGER_BASE_PATHNAME +
            o("AdsAIContextPathUtils").BILLING_AND_PAYMENTS_BASE_PATHNAME,
        )
      );
    }
    function T() {
      return (
        e() ||
        C() ||
        b() ||
        R() ||
        L() ||
        E() ||
        (r("justknobx")._("3100") && I()) ||
        k() ||
        v()
      );
    }
    function D() {
      return (
        T() &&
        h() === "footer" &&
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "getShouldShowFabInFooter",
          !1,
        )
      );
    }
    ((l.isTableView = e),
      (l.getIsMAIBAMPEntrypointAvailable = s),
      (l.getIsGoldenPathEntrypointAvailable = u),
      (l.getIsInSituExperiment = c),
      (l.getIsInSituExperimentWithoutExposure = d),
      (l.getIsGoldenPathJanMVPEntrypointAvailable = m),
      (l.getShouldShowMoMaFab = _),
      (l.getIsAdsAIBetaEntrypointAvailableForEventsManager = f),
      (l.getShouldShowEMFab = g),
      (l.getMaibaAMDFabEntrypointIfEligible = y),
      (l.isAudiencesPage = b),
      (l.isHistoryPage = v),
      (l.isSimpleCreatePage = S),
      (l.isCreationEditingPage = R),
      (l.isAdsReportingPage = E),
      (l.isAdvertisingSettingsPage = k),
      (l.isBillingPage = I),
      (l.isFabFooterEligiblePage = T),
      (l.getShouldShowFabInFooter = D));
  },
  98,
);
