__d(
  "WebToXFeatureGating",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsODAXUtils",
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
        e && O(t, n, r) ? (a === !0 || o ? c(t, !0) : c(t, !1)) : !1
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
      return (t && O(e, r, n) ? (i = d(t, e, r, n, o, a)) : (i = c(e, o)), i);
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
      return e && O(t, n, r);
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
      var t;
      return e == null
        ? null
        : {
            ad_account_primary_objective: e.ad_account_primary_objective,
            connected_ig_sends_l28: e.connected_ig_sends_l28,
            connected_instagram_account: {
              user_igid:
                (t = e.connected_instagram_account) == null
                  ? void 0
                  : t.user_igid,
            },
            external_legal_budget_l28: e.external_legal_budget_l28,
            instagram_external_legal_budget_l28:
              e.instagram_external_legal_budget_l28,
            is_instagram_account_backed_page:
              e.is_instagram_account_backed_page,
          };
    }
    function x(e) {
      var t = null;
      return (
        h(e) ? (t = r("qex")._("772")) : y(e) && (t = r("qex")._("1740")),
        t != null ? t : s
      );
    }
    function $(e) {
      return h(e)
        ? r("qex")._("799") === !0
        : y(e)
          ? r("qex")._("1741") === !0
          : !1;
    }
    function P(e) {
      h(e) ? r("qex")._("1532") : y(e) && r("qex")._("1827");
    }
    function N(e, t) {
      var n, r;
      if (!C(t)) return { igShare: null, igShareThreshold: s, isIGHeavy: !1 };
      var o =
          (n = e == null ? void 0 : e.external_legal_budget_l28) != null
            ? n
            : 0,
        a =
          (r = e == null ? void 0 : e.instagram_external_legal_budget_l28) !=
          null
            ? r
            : 0,
        i = x(t),
        l = o > 0 ? a / o : null,
        u = l != null && l > i;
      return { igShare: l, igShareThreshold: i, isIGHeavy: u };
    }
    function M(e, t) {
      return t.isIGHeavy && $(e);
    }
    function w(t, n, a, i, l, s) {
      var u, c, d;
      l === void 0 && (l = !0);
      var m = r("gkx")("7672") === !0,
        p = r("gkx")("7198") === !0,
        _ = o("AdsPageUtils").getPageID(t),
        f = typeof i == "function" ? i() : i,
        g = o("AdsAPIAdgroupRecordUtils").isWebToIGDAd(t),
        C =
          (f == null ? void 0 : f.ad_account_primary_objective) ===
          r("AdsAPIObjectives").OUTCOME_SALES,
        k = N(f, n),
        I = M(n, k),
        D = h(n) && k.isIGHeavy ? I : null,
        x = y(n) && k.isIGHeavy ? I : null,
        $ =
          (f == null || (u = f.connected_instagram_account) == null
            ? void 0
            : u.user_igid) != null,
        w = (f == null ? void 0 : f.is_instagram_account_backed_page) === !0,
        A = p ? null : r("qex")._("4596") === !0,
        F = L(a) ? r("qex")._("4806") === !0 : null,
        O =
          s == null || (c = s.targeting) == null
            ? void 0
            : c.publisher_platforms,
        B = O == null ? !0 : O.includes("facebook"),
        W = O == null ? !0 : O.includes("instagram"),
        q = W && !B;
      if (m)
        return (
          T(
            t,
            _,
            f == null ? void 0 : f.connected_ig_sends_l28,
            g,
            n,
            a,
            p,
            m,
            C,
            f == null ? void 0 : f.instagram_external_legal_budget_l28,
            f == null ? void 0 : f.external_legal_budget_l28,
            !0,
            k.igShare,
            k.igShareThreshold,
            k.isIGHeavy,
            D,
            $,
            w,
            B,
            W,
            q,
            A,
            F,
            x,
          ),
          !0
        );
      var U =
          (d = f == null ? void 0 : f.connected_ig_sends_l28) != null ? d : 0,
        V = !1;
      U >= 1 && (V = r("qex")._("2385") === !0);
      var H = V ? 1 : e,
        G = U >= H,
        z = S(n),
        j = v(n, a),
        K = j || E(a),
        Q = z && K && G,
        X = p || R(),
        Y = X && Q,
        J = C && b(n),
        Z = J || I,
        ee = k.isIGHeavy && !J,
        te = Y && Z;
      return (
        !l && Y && ee && P(n),
        !l && !p && Q && Z && R(!1),
        !l && !j && z && G && X && Z && E(a, !1),
        T(
          t,
          _,
          f == null ? void 0 : f.connected_ig_sends_l28,
          g,
          n,
          a,
          p,
          m,
          C,
          f == null ? void 0 : f.instagram_external_legal_budget_l28,
          f == null ? void 0 : f.external_legal_budget_l28,
          te,
          k.igShare,
          k.igShareThreshold,
          k.isIGHeavy,
          D,
          $,
          w,
          B,
          W,
          q,
          A,
          F,
          x,
        ),
        te
      );
    }
    function A(e, t, n, r, a) {
      a === void 0 && (a = !0);
      var i = e.objective,
        l = o(
          "AdsAPIAdgroupRecordUtils",
        ).isFlexibleFormatAdOrCreativeAssetGroup(n),
        s = o("AdsAPICampaignRecordUtils").getPromotedObjectType(i, t),
        u = o("AdsODAXUtils").maybeTranslateObjective(
          e.objective,
          s,
          t.optimization_goal,
        ),
        c = !l || I(l, i, u, s);
      if (y(i)) {
        var d =
          c &&
          k(i) &&
          u != null &&
          o("AdsWebsiteExtensionTypeUtils").isWebsiteExtensionsRadioListEnabled(
            i,
            u,
            t,
          );
        if (!d) return !1;
      }
      return !w(n, i, t.optimization_goal, r, a, t) || !c ? !1 : k(i, a);
    }
    function F() {
      return r("gkx")("11067") === !0;
    }
    function O(e, t, n) {
      return (
        t === r("AdsAPIObjectives").CONVERSIONS &&
        e === r("AdsAPIObjectives").OUTCOME_SALES &&
        n === r("AdsPromotedObjectTypes").PIXEL
      );
    }
    function B(e, t) {
      return (
        (e === r("AdsAPIObjectives").OUTCOME_SALES ||
          e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
          e === r("AdsAPIObjectives").LINK_CLICKS ||
          e === r("AdsAPIObjectives").OUTCOME_LEADS) &&
        (t === r("AdsPromotedObjectTypes").PIXEL ||
          t === r("AdsPromotedObjectTypes").WEBSITE)
      );
    }
    function W(e) {
      return e ? r("qex")._("3823") === !0 : r("qex")._("3836") === !0;
    }
    function q(e) {
      return e ? r("qex")._("3961") === !0 : r("qex")._("3486") === !0;
    }
    function U(e, t) {
      return o("CTXChatBuilderFeatureGating").enableMessageTemplateForWTD(
        o("AdsWebsiteExtensionTypeUtils").getSelectedMessageExtensiontype(e),
        null,
        !1,
        t,
      );
    }
    function V(e, t) {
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
    function H() {
      return r("gkx")("20056");
    }
    function G() {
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
      (l.toWebToIGDTargetingPage = D),
      (l.checkPassesWebToIGDTargetingCriteria = w),
      (l.enableWebToIGD = A),
      (l.isWebToWAActiveAdvertiser = F),
      (l.shouldEnableWTXFlexibleFormat = O),
      (l.isEligibleForWTXDefaultingAnyObjective = B),
      (l.enableWTDFollowUp = W),
      (l.enableWTDChatBuilderDefaultExpanded = q),
      (l.isMessagingTemplateEnabledForWTD = U),
      (l.isPersonalOrSMBWANumber = V),
      (l.isAdAccountOptedOutOfWTMDefaulting = H),
      (l.isAdAccountExcludedFromWTXDefaulting = G));
  },
  98,
);
