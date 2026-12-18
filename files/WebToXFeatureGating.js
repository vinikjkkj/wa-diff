__d(
  "WebToXFeatureGating",
  [
    "AdCampaignDestination",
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
    "justknobx",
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
        e && q(t, n, r) ? (a === !0 || o ? c(t, !0) : c(t, !1)) : !1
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
      return (t && q(e, r, n) ? (i = d(t, e, r, n, o, a)) : (i = c(e, o)), i);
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
    function k(e) {
      return (
        e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
        e === r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND ||
        L(e)
      );
    }
    function I(e, t) {
      var n = t ? r("qex")._("3840") === !0 : r("qex")._("4006") === !0;
      return n ? (e ? !0 : r("qex")._("4023") === !0) : !1;
    }
    function T(e, t) {
      return (
        t === void 0 && (t = !0),
        S(e) ? (t ? r("gkx")("6644") === !0 : r("gkx")("7071") === !0) : !1
      );
    }
    function D(e, t, n, r) {
      return e && q(t, n, r);
    }
    function x(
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
      E,
    ) {
      r("WebToXAdsUnifiedFalcoEvent").log(function () {
        var r, k, I;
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
              ((k = c == null ? void 0 : c.toString()) != null ? k : ""),
            "total_spend_l28:" +
              ((I = d == null ? void 0 : d.toString()) != null ? I : ""),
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
            "sales_expansion_offered:" + (E != null ? String(E) : ""),
          ].join(","),
        };
      });
    }
    function $(e) {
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
    function P(e, t, n) {
      var o;
      if (r("justknobx")._("1450"))
        return e === t &&
          (n == null ? void 0 : n.id) === t &&
          (n == null ? void 0 : n.ad_account_primary_objective) != null &&
          (o = $(n)) != null
          ? o
          : void 0;
    }
    function N(e) {
      var t = null;
      return (
        h(e) ? (t = r("qex")._("772")) : y(e) && (t = r("qex")._("1740")),
        t != null ? t : s
      );
    }
    function M(e) {
      return h(e)
        ? r("qex")._("799") === !0
        : y(e)
          ? r("qex")._("1741") === !0
          : !1;
    }
    function w(e) {
      h(e) ? r("qex")._("1532") : y(e) && r("qex")._("1827");
    }
    function A(e, t) {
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
        i = N(t),
        l = o > 0 ? a / o : null,
        u = l != null && l > i;
      return { igShare: l, igShareThreshold: i, isIGHeavy: u };
    }
    function F(e, t) {
      return t.isIGHeavy && M(e);
    }
    function O(t, n, a, i, l, s, u) {
      var c, d, m;
      (l === void 0 && (l = !0), u === void 0 && (u = !1));
      var p = r("gkx")("7672") === !0,
        _ = r("gkx")("7198") === !0,
        f = o("AdsPageUtils").getPageID(t),
        g = typeof i == "function" ? i() : i,
        C = o("AdsAPIAdgroupRecordUtils").isWebToIGDAd(t),
        T =
          (g == null ? void 0 : g.ad_account_primary_objective) ===
          r("AdsAPIObjectives").OUTCOME_SALES,
        D = A(g, n),
        $ = F(n, D),
        P = h(n) && D.isIGHeavy ? $ : null,
        N = y(n) && D.isIGHeavy ? $ : null,
        M =
          (g == null || (c = g.connected_instagram_account) == null
            ? void 0
            : c.user_igid) != null,
        O = (g == null ? void 0 : g.is_instagram_account_backed_page) === !0,
        B = _ ? null : r("qex")._("4596") === !0,
        W = L(a) ? r("qex")._("4806") === !0 : null,
        q =
          s == null || (d = s.targeting) == null
            ? void 0
            : d.publisher_platforms,
        U = q == null ? !0 : q.includes("facebook"),
        V = q == null ? !0 : q.includes("instagram"),
        H = V && !U;
      if (p)
        return (
          x(
            t,
            f,
            g == null ? void 0 : g.connected_ig_sends_l28,
            C,
            n,
            a,
            _,
            p,
            T,
            g == null ? void 0 : g.instagram_external_legal_budget_l28,
            g == null ? void 0 : g.external_legal_budget_l28,
            !0,
            D.igShare,
            D.igShareThreshold,
            D.isIGHeavy,
            P,
            M,
            O,
            U,
            V,
            H,
            B,
            W,
            N,
            null,
          ),
          !0
        );
      var G =
          (m = g == null ? void 0 : g.connected_ig_sends_l28) != null ? m : 0,
        z = !1;
      G >= 1 && (z = r("qex")._("2385") === !0);
      var j = z ? 1 : e,
        K = G >= j,
        Q = S(n),
        X = v(n, a),
        Y = X || E(a),
        J = Q && Y && K,
        Z = _ || R(),
        ee = Z && J,
        te = T && b(n),
        ne = te || $,
        re = D.isIGHeavy && !te,
        oe = ee && ne,
        ae =
          u &&
          n === r("AdsAPIObjectives").OUTCOME_SALES &&
          !oe &&
          M &&
          V &&
          k(a) &&
          (_ || r("gkx")("22369") === !0),
        ie = ae ? I(_, l) : null,
        le = oe || ie === !0;
      return (
        !l && ee && re && w(n),
        !l && !_ && J && ne && R(!1),
        !l && !X && Q && K && Z && ne && E(a, !1),
        x(
          t,
          f,
          g == null ? void 0 : g.connected_ig_sends_l28,
          C,
          n,
          a,
          _,
          p,
          T,
          g == null ? void 0 : g.instagram_external_legal_budget_l28,
          g == null ? void 0 : g.external_legal_budget_l28,
          le,
          D.igShare,
          D.igShareThreshold,
          D.isIGHeavy,
          P,
          M,
          O,
          U,
          V,
          H,
          B,
          W,
          N,
          ie,
        ),
        le
      );
    }
    function B(e, t, n, a, i, l) {
      (i === void 0 && (i = !0), l === void 0 && (l = "read"));
      var s = e.objective,
        u = o(
          "AdsAPIAdgroupRecordUtils",
        ).isFlexibleFormatAdOrCreativeAssetGroup(n),
        c = o("AdsAPICampaignRecordUtils").getPromotedObjectType(s, t),
        d = o("AdsODAXUtils").maybeTranslateObjective(
          e.objective,
          c,
          t.optimization_goal,
        ),
        m = !u || D(u, s, d, c),
        p =
          l !== "none" &&
          s === r("AdsAPIObjectives").OUTCOME_SALES &&
          t.destination_type === r("AdCampaignDestination").WEBSITE &&
          c === r("AdsPromotedObjectTypes").PIXEL &&
          m &&
          T(s) &&
          d != null &&
          o("AdsWebsiteExtensionTypeUtils").isWebsiteExtensionsRadioListEnabled(
            s,
            d,
            t,
          );
      if (y(s)) {
        var _ =
          m &&
          T(s) &&
          d != null &&
          o("AdsWebsiteExtensionTypeUtils").isWebsiteExtensionsRadioListEnabled(
            s,
            d,
            t,
          );
        if (!_) return !1;
      }
      return !O(n, s, t.optimization_goal, a, i, t, p) || !m ? !1 : T(s, i);
    }
    function W() {
      return r("gkx")("11067") === !0;
    }
    function q(e, t, n) {
      return (
        t === r("AdsAPIObjectives").CONVERSIONS &&
        e === r("AdsAPIObjectives").OUTCOME_SALES &&
        n === r("AdsPromotedObjectTypes").PIXEL
      );
    }
    function U(e, t) {
      return (
        (e === r("AdsAPIObjectives").OUTCOME_SALES ||
          e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
          e === r("AdsAPIObjectives").LINK_CLICKS ||
          e === r("AdsAPIObjectives").OUTCOME_LEADS) &&
        (t === r("AdsPromotedObjectTypes").PIXEL ||
          t === r("AdsPromotedObjectTypes").WEBSITE)
      );
    }
    function V(e) {
      return e ? r("qex")._("3823") === !0 : r("qex")._("3836") === !0;
    }
    function H(e) {
      return e ? r("qex")._("3961") === !0 : r("qex")._("3486") === !0;
    }
    function G(e, t) {
      return o("CTXChatBuilderFeatureGating").enableMessageTemplateForWTD(
        o("AdsWebsiteExtensionTypeUtils").getSelectedMessageExtensiontype(e),
        null,
        !1,
        t,
      );
    }
    function z(e, t) {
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
    function j() {
      return r("gkx")("20056");
    }
    function K() {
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
      (l.checkWebToIGQE = T),
      (l.shouldEnableWebToDFlexibleFormat = D),
      (l.toWebToIGDTargetingPage = $),
      (l.getWebToIGDTargetingPageFromAuctionResponse = P),
      (l.checkPassesWebToIGDTargetingCriteria = O),
      (l.enableWebToIGD = B),
      (l.isWebToWAActiveAdvertiser = W),
      (l.shouldEnableWTXFlexibleFormat = q),
      (l.isEligibleForWTXDefaultingAnyObjective = U),
      (l.enableWTDFollowUp = V),
      (l.enableWTDChatBuilderDefaultExpanded = H),
      (l.isMessagingTemplateEnabledForWTD = G),
      (l.isPersonalOrSMBWANumber = z),
      (l.isAdAccountOptedOutOfWTMDefaulting = j),
      (l.isAdAccountExcludedFromWTXDefaulting = K));
  },
  98,
);
