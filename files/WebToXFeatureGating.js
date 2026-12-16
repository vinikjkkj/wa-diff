__d(
  "WebToXFeatureGating",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsODAXUtils",
    "AdsPageStore",
    "AdsPageUtils",
    "AdsPromotedObjectTypes",
    "AdsWebsiteExtensionTypeUtils",
    "CTXChatBuilderFeatureGating",
    "WebToWhatsappUtils",
    "WebToXAdsUnifiedFalcoEvent",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 10,
      s = 0.75;
    function u(e) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").LINK_CLICKS ||
        e === r("AdsAPIObjectives").OUTCOME_LEADS ||
        e === r("AdsAPIObjectives").OUTCOME_AWARENESS
      );
    }
    function c(e, t) {
      t === void 0 && (t = !0);
      var n = u(e);
      return n ? (t ? r("gkx")("9446") === !0 : r("gkx")("9454") === !0) : !1;
    }
    function d(e, t, n, r, o, a) {
      return (
        o === void 0 && (o = !0),
        a === void 0 && (a = !1),
        e && F(t, n, r) ? (a === !0 || o ? c(t, !0) : c(t, !1)) : !1
      );
    }
    function m(e, t, n, r) {
      return (r === void 0 && (r = !1), p(e, t, n) && g(e, !1, t, null, !r));
    }
    function p(e, t, n) {
      return n === null || e == null
        ? !1
        : e === r("AdsAPIObjectives").OUTCOME_SALES &&
            t === r("AdsPromotedObjectTypes").PRODUCT_SET &&
            n === "PRODUCT_SET_AND_WEBSITE";
    }
    function _(e, t, n) {
      var r = e.objective,
        a = o("AdsAPICampaignRecordUtils").getPromotedObjectType(r, t),
        i = o("WebToWhatsappUtils").isWebToWhatsAppEligibleForCatalogAds(
          r,
          a,
          n,
          !1,
        ),
        l = m(r, a, n, !1);
      return i || l;
    }
    function f(e, t, n, r, a) {
      (r === void 0 && (r = !0), a === void 0 && (a = !1));
      var i = e.objective,
        l = o(
          "AdsAPIAdgroupRecordUtils",
        ).isFlexibleFormatAdOrCreativeAssetGroup(n),
        s = o("AdsAPICampaignRecordUtils").getPromotedObjectType(i, t),
        u = o("AdsODAXUtils").maybeTranslateObjective(
          e.objective,
          s,
          t.optimization_goal,
        );
      return g(i, l, s, u, r, a);
    }
    function g(e, t, n, r, o, a) {
      if ((o === void 0 && (o = !0), a === void 0 && (a = !1), !u(e)))
        return !1;
      var i = !1;
      return (t && F(e, r, n) ? (i = d(t, e, r, n, o, a)) : (i = c(e, o)), i);
    }
    function h(e) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_TRAFFIC ||
        e === r("AdsAPIObjectives").LINK_CLICKS
      );
    }
    function y(e) {
      return e === r("AdsAPIObjectives").OUTCOME_LEADS;
    }
    function C(e) {
      return h(e) || y(e);
    }
    function b(e) {
      return e === r("AdsAPIObjectives").OUTCOME_SALES || h(e);
    }
    function v(e, t) {
      return C(e)
        ? !0
        : t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
            t === r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND;
    }
    function S(e) {
      return e === r("AdsAPIObjectives").OUTCOME_SALES || C(e);
    }
    function R(e) {
      e === void 0 && (e = !0);
      var t = r("gkx")("22369") === !0;
      return t
        ? e
          ? r("qex")._("4596") === !0
          : r("qex")._("4599") === !0
        : !1;
    }
    function L(e) {
      return (
        e === r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS ||
        e === r("AdsAPIOptimizationGoals").LINK_CLICKS
      );
    }
    function E(e, t) {
      return (
        t === void 0 && (t = !0),
        L(e) ? (t ? r("qex")._("4806") === !0 : r("qex")._("4807") === !0) : !1
      );
    }
    function k(e, t) {
      return (
        t === void 0 && (t = !0),
        S(e) ? (t ? r("gkx")("6644") === !0 : r("gkx")("7071") === !0) : !1
      );
    }
    function I(e, t, n, r) {
      return e && F(t, n, r);
    }
    function T(
      e,
      t,
      n,
      o,
      a,
      i,
      l,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
    ) {
      r("WebToXAdsUnifiedFalcoEvent").log(function () {
        var r, E, k;
        return {
          event: "wtd_eligibility_check",
          ad_account_id: e.account_id,
          ad_group_id: e.id,
          ad_page_id: t != null ? t : "",
          event_info: [
            "eligible:" + String(m),
            "existing_wtd_ad:" + String(o),
            "objective:" + (a != null ? a : ""),
            "optimization_goal:" + (i != null ? i : ""),
            "l28_ig_sends:" +
              ((r = n == null ? void 0 : n.toString()) != null ? r : ""),
            "passes_override_gk:" + String(s),
            "passes_eligibility_gk:" + String(l),
            "sales_primary_objective:" + String(u),
            "ig_spend_l28:" +
              ((E = c == null ? void 0 : c.toString()) != null ? E : ""),
            "total_spend_l28:" +
              ((k = d == null ? void 0 : d.toString()) != null ? k : ""),
            "ig_share:" + (p != null ? p.toFixed(4) : ""),
            "ig_share_threshold:" + _.toString(),
            "is_ig_heavy:" + String(f),
            "traffic_qe_enabled:" + (g != null ? String(g) : ""),
            "has_linked_ig:" + String(h),
            "is_iabp:" + String(y),
            "has_fb_placement:" + String(C),
            "has_ig_placement:" + String(b),
            "is_ig_only:" + String(v),
            "cas_expansion_qe_enabled:" + (S != null ? String(S) : ""),
            "non_oc_qe_enabled:" + (R != null ? String(R) : ""),
            "leads_qe_enabled:" + (L != null ? String(L) : ""),
          ].join(","),
        };
      });
    }
    function D(e) {
      var t = null;
      return (
        h(e) ? (t = r("qex")._("772")) : y(e) && (t = r("qex")._("1740")),
        t != null ? t : s
      );
    }
    function x(e) {
      return h(e)
        ? r("qex")._("799") === !0
        : y(e)
          ? r("qex")._("1741") === !0
          : !1;
    }
    function $(e) {
      h(e) ? r("qex")._("1532") : y(e) && r("qex")._("1827");
    }
    function P(e, t) {
      var n, a;
      if (!C(t)) return { igShare: null, igShareThreshold: s, isIGHeavy: !1 };
      var i = o("AdsPageUtils").getPageID(e),
        l = i != null ? r("AdsPageStore").getLoadObject(i).getValue() : null,
        u =
          (n = l == null ? void 0 : l.external_legal_budget_l28) != null
            ? n
            : 0,
        c =
          (a = l == null ? void 0 : l.instagram_external_legal_budget_l28) !=
          null
            ? a
            : 0,
        d = D(t),
        m = u > 0 ? c / u : null,
        p = m != null && m > d;
      return { igShare: m, igShareThreshold: d, isIGHeavy: p };
    }
    function N(e, t) {
      return t.isIGHeavy && x(e);
    }
    function M(t, n, a, i, l) {
      var s, u, c;
      i === void 0 && (i = !0);
      var d = r("gkx")("7672") === !0,
        m = r("gkx")("7198") === !0,
        p = o("AdsPageUtils").getPageID(t),
        _ = p != null ? r("AdsPageStore").getLoadObject(p).getValue() : null,
        f = o("AdsAPIAdgroupRecordUtils").isWebToIGDAd(t),
        g =
          (_ == null ? void 0 : _.ad_account_primary_objective) ===
          r("AdsAPIObjectives").OUTCOME_SALES,
        C = P(t, n),
        k = N(n, C),
        I = h(n) && C.isIGHeavy ? k : null,
        D = y(n) && C.isIGHeavy ? k : null,
        x =
          (_ == null || (s = _.connected_instagram_account) == null
            ? void 0
            : s.user_igid) != null,
        M = (_ == null ? void 0 : _.is_instagram_account_backed_page) === !0,
        w = m ? null : r("qex")._("4596") === !0,
        A = L(a) ? r("qex")._("4806") === !0 : null,
        F =
          l == null || (u = l.targeting) == null
            ? void 0
            : u.publisher_platforms,
        O = F == null ? !0 : F.includes("facebook"),
        B = F == null ? !0 : F.includes("instagram"),
        W = B && !O;
      if (d)
        return (
          T(
            t,
            p,
            _ == null ? void 0 : _.connected_ig_sends_l28,
            f,
            n,
            a,
            m,
            d,
            g,
            _ == null ? void 0 : _.instagram_external_legal_budget_l28,
            _ == null ? void 0 : _.external_legal_budget_l28,
            !0,
            C.igShare,
            C.igShareThreshold,
            C.isIGHeavy,
            I,
            x,
            M,
            O,
            B,
            W,
            w,
            A,
            D,
          ),
          !0
        );
      var q =
          (c = _ == null ? void 0 : _.connected_ig_sends_l28) != null ? c : 0,
        U = !1;
      q >= 1 && (U = r("qex")._("2385") === !0);
      var V = U ? 1 : e,
        H = q >= V,
        G = S(n),
        z = v(n, a),
        j = z || E(a),
        K = G && j && H,
        Q = m || R(),
        X = Q && K,
        Y = g && b(n),
        J = Y || k,
        Z = C.isIGHeavy && !Y,
        ee = X && J;
      return (
        !i && X && Z && $(n),
        !i && !m && K && J && R(!1),
        !i && !z && G && H && Q && J && E(a, !1),
        T(
          t,
          p,
          _ == null ? void 0 : _.connected_ig_sends_l28,
          f,
          n,
          a,
          m,
          d,
          g,
          _ == null ? void 0 : _.instagram_external_legal_budget_l28,
          _ == null ? void 0 : _.external_legal_budget_l28,
          ee,
          C.igShare,
          C.igShareThreshold,
          C.isIGHeavy,
          I,
          x,
          M,
          O,
          B,
          W,
          w,
          A,
          D,
        ),
        ee
      );
    }
    function w(e, t, n, r) {
      r === void 0 && (r = !0);
      var a = e.objective,
        i = o(
          "AdsAPIAdgroupRecordUtils",
        ).isFlexibleFormatAdOrCreativeAssetGroup(n),
        l = o("AdsAPICampaignRecordUtils").getPromotedObjectType(a, t),
        s = o("AdsODAXUtils").maybeTranslateObjective(
          e.objective,
          l,
          t.optimization_goal,
        ),
        u = !i || I(i, a, s, l);
      if (y(a)) {
        var c =
          u &&
          k(a) &&
          s != null &&
          o("AdsWebsiteExtensionTypeUtils").isWebsiteExtensionsRadioListEnabled(
            a,
            s,
            t,
          );
        if (!c) return !1;
      }
      return !M(n, a, t.optimization_goal, r, t) || !u ? !1 : k(a, r);
    }
    function A() {
      return r("gkx")("11067") === !0;
    }
    function F(e, t, n) {
      return (
        t === r("AdsAPIObjectives").CONVERSIONS &&
        e === r("AdsAPIObjectives").OUTCOME_SALES &&
        n === r("AdsPromotedObjectTypes").PIXEL
      );
    }
    function O(e, t) {
      return (
        (e === r("AdsAPIObjectives").OUTCOME_SALES ||
          e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
          e === r("AdsAPIObjectives").LINK_CLICKS ||
          e === r("AdsAPIObjectives").OUTCOME_LEADS) &&
        (t === r("AdsPromotedObjectTypes").PIXEL ||
          t === r("AdsPromotedObjectTypes").WEBSITE)
      );
    }
    function B(e) {
      return e ? r("qex")._("3823") === !0 : r("qex")._("3836") === !0;
    }
    function W(e) {
      return e ? r("qex")._("3961") === !0 : r("qex")._("3486") === !0;
    }
    function q(e, t) {
      return o("CTXChatBuilderFeatureGating").enableMessageTemplateForWTD(
        o("AdsWebsiteExtensionTypeUtils").getSelectedMessageExtensiontype(e),
        null,
        !1,
        t,
      );
    }
    function U(e, t) {
      var n = t == null ? void 0 : t.whatsapp_numbers_info;
      if (e != null && n != null && n.length > 0) {
        var r = n.find(function (t) {
          return t.page_whatsapp_number_id === e;
        });
        return (
          !(r != null && r.is_business_number) ||
          (r == null ? void 0 : r.whatsapp_smb_device) === "SMBA" ||
          (r == null ? void 0 : r.whatsapp_smb_device) === "SMBI"
        );
      }
      return (
        (t == null ? void 0 : t.whatsapp_number_type) === "PERSONAL" ||
        (o("AdsPageUtils").hasWhatsAppBusinessNumber(t) &&
          ((t == null ? void 0 : t.whatsapp_smb_device) === "SMBA" ||
            (t == null ? void 0 : t.whatsapp_smb_device) === "SMBI"))
      );
    }
    function V() {
      return r("gkx")("20056");
    }
    function H() {
      return r("gkx")("4033");
    }
    ((l.isWTMEligibleObjective = u),
      (l.checkWebToMessengerQE = c),
      (l.shouldEnableWebToMFlexibleFormat = d),
      (l.isWebToMessengerEligibleForCatalogAds = m),
      (l.isWebToXEligibleForCatalogAds = p),
      (l.shouldShowWTXForL3CatalogAds = _),
      (l.enableWebToM = f),
      (l.isWTDLeadsObjective = y),
      (l.checkWebToIGQE = k),
      (l.shouldEnableWebToDFlexibleFormat = I),
      (l.checkPassesWebToIGDTargetingCriteria = M),
      (l.enableWebToIGD = w),
      (l.isWebToWAActiveAdvertiser = A),
      (l.shouldEnableWTXFlexibleFormat = F),
      (l.isEligibleForWTXDefaultingAnyObjective = O),
      (l.enableWTDFollowUp = B),
      (l.enableWTDChatBuilderDefaultExpanded = W),
      (l.isMessagingTemplateEnabledForWTD = q),
      (l.isPersonalOrSMBWANumber = U),
      (l.isAdAccountOptedOutOfWTMDefaulting = V),
      (l.isAdAccountExcludedFromWTXDefaulting = H));
  },
  98,
);
