__d(
  "AdsPlacementIneligibilityReason",
  [
    "fbt",
    "invariant",
    "AHGHelpTrayLink2.react",
    "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
    "AdsAPIDevicePlatform",
    "AdsAPIObjectiveStringsStatic",
    "AdsAPIObjectives",
    "AdsBuyingTypeNames",
    "AdsBwIConstants",
    "AdsCTVUtils",
    "AdsODAXObjectiveStrings",
    "AdsODAXUtils",
    "AdsPlacementIneligibilityTrafficReasons",
    "AdsPlacementParentPositionTooltipUtils",
    "AdsPlacementsFacebookReelsOverlayPositionPlugin",
    "AdsPromotedObjectTypes",
    "AdsTargetingAccountPlacementControlInfoConstants",
    "AdsUniqueMetricsID",
    "WAMOLabelStrings",
    "adsGetObjectiveName",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c,
      d = c || (c = o("react")),
      m =
        ((e = {}),
        (e.PREMIUM_FACEBOOK_INSTREAM_VIDEO_TRP = s._(/*BTDS*/ "")),
        (e.REACH_AND_FREQUENCY = s._(/*BTDS*/ "")),
        (e.REACH_AND_FREQUENCY_INSERTION_ORDER = s._(/*BTDS*/ "")),
        (e.REACH_AND_FREQUENCY_INSERTION_ORDER_GENERAL = s._(/*BTDS*/ "")),
        (e.TRP = s._(/*BTDS*/ "")),
        (e.META_MOMENT_MAKER = s._(/*BTDS*/ "")),
        (e.REELS_TRENDING_ADS = s._(/*BTDS*/ "")),
        e);
    function p() {
      return { type: "AD_SEQUENCING" };
    }
    function _() {
      return { type: "REELS_TRENDING_ADS" };
    }
    function f() {
      return { type: "MM_NOT_HIGH_TRUST" };
    }
    function g() {
      return { type: "META_MOMENT_MAKER" };
    }
    function h() {
      return { type: "APP" };
    }
    function y() {
      return { type: "MOBILE_APP" };
    }
    function C() {
      return { type: "CANVAS_APP" };
    }
    function b(e) {
      return { type: "MESSENGER", objective: e };
    }
    function v(e) {
      return { type: "INSTAGRAM", objective: e };
    }
    function S(e) {
      return { type: "INSTAGRAM_DIRECT_LEAD_GEN", objective: e };
    }
    function R(e, t, n) {
      return (
        t === void 0 && (t = null),
        { type: "OBJECTIVE", objectiveName: r("adsGetObjectiveName")(e, t, n) }
      );
    }
    function L() {
      return { type: "WAMO_STATUS_DESTINATION" };
    }
    function E(e) {
      return { objective: e, type: "WAMO_STATUS_CONVERSION_LOCATION" };
    }
    function k() {
      return { type: "WAMO_STATUS_DESTINATION_IN_LEAD_OBJECTIVE" };
    }
    function I() {
      return { type: "PROMO_CHANNEL_DESTINATION" };
    }
    function T() {
      return { type: "WAMO_STATUS_SAC" };
    }
    function D() {
      return { type: "WAMO_STATUS_SIEP" };
    }
    function x() {
      return { type: "WAMO_STATUS_PRODUCT_CATALOG" };
    }
    function $() {
      return { type: "WAMO_STATUS_EU_OBJECTIVE" };
    }
    function P(e, t, n, r, o, a, i, l) {
      return (
        a === void 0 && (a = !1),
        i === void 0 && (i = !1),
        l === void 0 && (l = !1),
        babelHelpers.extends({}, l ? { isAppPromotionLinkClicks: l } : {}, {
          isEUAdvertiser: r,
          isLPVEligible: o,
          isQualityLeadOptimizationGoal: i,
          isValueOptimizationGoal: a,
          objective: e,
          onlyShowCTWAReason: n,
          promotedObjectType: t,
          type: "WAMO_STATUS_OPTIMIZATION_GOAL",
        })
      );
    }
    function N(e) {
      return { type: "DEVICE_PLATFORM", devicePlatform: e };
    }
    function M() {
      return { type: "CTV_DEVICE" };
    }
    function w(e, t) {
      return { type: "BUYING_TYPE", buyingType: e, placementPlugin: t };
    }
    function A() {
      return { type: "WINDOWS_APP" };
    }
    function F() {
      return { type: "OPTIMIZATION_GOAL" };
    }
    function O() {
      return { type: "SPECIAL_ADS_CATEGORY" };
    }
    function B(e) {
      return { type: "OFFER_OPTION", objective: e };
    }
    function W() {
      return { type: "AD_ACCOUNT_TRUST_TIER" };
    }
    function q(e) {
      return { type: "CUSTOM", message: e };
    }
    function U() {
      return q(s._(/*BTDS*/ ""));
    }
    function V() {
      return { type: "DIRECT_INSTALL" };
    }
    function H() {
      return { type: "DCO" };
    }
    function G() {
      return { type: "OMNICHANNEL" };
    }
    function z(e) {
      return { type: "WHATSAPP", objective: e };
    }
    function j() {
      return { type: "IG_LOGIN" };
    }
    function K() {
      return { type: "INSTANT_GAME" };
    }
    function Q() {
      return { type: "PHONE_CALL_LEAD" };
    }
    function X() {
      return { type: "PHONE_CALL_TRAFFIC" };
    }
    function Y() {
      return { type: "PHONE_CALL_CONVERSIONS_OR_SALES" };
    }
    function J() {
      return { type: "DONATION" };
    }
    function Z() {
      return { type: "GROUP" };
    }
    function ee() {
      return { type: "REMINDER" };
    }
    function te() {
      return { type: "IMAGINATION" };
    }
    function ne() {
      return { type: "GROWTH_APP_STORE" };
    }
    function re() {
      return { type: "INSTAGRAM_LIVE" };
    }
    function oe() {
      return { type: "FACEBOOK_LIVE" };
    }
    function ae(e, t) {
      return {
        type: "ACCOUNT_CONTROL_PLACEMENT_EXCLUSION",
        ad_account_id: e,
        objective: t,
      };
    }
    function ie(e, t, n, r, o) {
      return {
        type: "OCULUS",
        placementPlugin: e,
        objective: t,
        promotedObjType: n,
        devicePlatforms: r,
        objectStoreURL: o,
      };
    }
    function le() {
      return { type: "LEAD_FORM_MESSENGER" };
    }
    function se() {
      return { type: "TARGET_FREQUENCY_AUCTION" };
    }
    function ue(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ce(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function de(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function me(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function pe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function _e(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function fe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ge(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function he(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ye(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ce(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function be(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ve(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Se(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Re(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Le(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ee(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ke(e, t) {
      var n = null;
      switch (
        (t.objective === r("AdsAPIObjectives").LINK_CLICKS
          ? (n = "traffic")
          : t.objective === r("AdsAPIObjectives").CONVERSIONS
            ? (n = "conversion")
            : t.objective === r("AdsAPIObjectives").MESSAGES
              ? (n = "messages")
              : t.objective === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES
                ? (n = "product_catalog_sales")
                : t.objective === r("AdsAPIObjectives").LEAD_GENERATION
                  ? (n = "lead_generation")
                  : t.objective === r("AdsAPIObjectives").STORE_VISITS
                    ? (n = "store_visits")
                    : o("AdsODAXUtils").isODAXSpecificObjective(t.objective) &&
                      (n = o(
                        "AdsODAXObjectiveStrings",
                      ).getObjectiveNameLowerCase(t.objective)),
        n !== null || u(0, 160),
        e)
      ) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
      }
      u(0, 159);
    }
    function Ie(e, t) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("objective", t.objectiveName)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("objective", t.objectiveName)]);
      }
      u(0, 159);
    }
    function Te(e) {
      switch (e) {
        case r("AdsAPIDevicePlatform").MOBILE:
          return s._(/*BTDS*/ "");
        case r("AdsAPIDevicePlatform").DESKTOP:
          return s._(/*BTDS*/ "");
        case r("AdsAPIDevicePlatform").CONNECTED_TV:
          return s._(/*BTDS*/ "");
        default:
          return e;
      }
    }
    function De(e, t) {
      var n = Te(t.devicePlatform);
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("device platform", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("device platform", n)]);
      }
      u(0, 159);
    }
    function xe(e) {
      return e === "GROUP" || o("AdsCTVUtils").isCTVBetaEnabled()
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    xe.displayName = xe.name + " [from " + i.id + "]";
    function $e(e, t) {
      var n = r("AdsBuyingTypeNames")[t.buyingType],
        o =
          t.placementPlugin ===
          r("AdsPlacementsFacebookReelsOverlayPositionPlugin").key;
      switch (e) {
        case "GROUP":
          return o
            ? s._(/*BTDS*/ "", [s._param("buying type", n)])
            : s._(/*BTDS*/ "", [s._param("buying type", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("buying type", n)]);
      }
      u(0, 159);
    }
    function Pe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ne(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    var Me = s._(/*BTDS*/ "");
    function we(e) {
      switch (e) {
        case "GROUP":
          return Me;
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ae(e, t) {
      var n = r("AdsAPIObjectiveStringsStatic").result[t.objective].name;
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("objective", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("objective", n)]);
      }
      u(0, 159);
    }
    function Fe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Oe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Be(e) {
      return e.message;
    }
    function We(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function qe(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ue(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function Ve() {
      return s._(/*BTDS*/ "", [
        s._param(
          "conversion_location",
          d.jsx("strong", {
            children: o("WAMOLabelStrings").CONVERSION_LOCATION,
          }),
        ),
        s._param(
          "messaging_apps",
          d.jsx("strong", {
            children: o("WAMOLabelStrings").MESSAGING_APPS_LOWERCASE,
          }),
        ),
        s._param("whatsapp", o("WAMOLabelStrings").WHATSAPP),
      ]);
    }
    Ve.displayName = Ve.name + " [from " + i.id + "]";
    function He(e) {
      var t = e.objective;
      switch (t) {
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "", [
            s._param(
              "conversion_location",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").CONVERSION_LOCATION,
              }),
            ),
            s._param(
              "message_destinations",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").MESSAGE_DESTINATIONS,
              }),
            ),
            s._param(
              "onYourAd",
              d.jsx("strong", { children: o("WAMOLabelStrings").ON_YOUR_AD }),
            ),
            s._param(
              "website",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").WEBSITE_LOWERCASE,
              }),
            ),
          ]);
        case r("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "", [
            s._param(
              "conversion_location",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").CONVERSION_LOCATION,
              }),
            ),
            s._param(
              "website",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").WEBSITE_LOWERCASE,
              }),
            ),
            s._param(
              "whatsapp",
              d.jsx("strong", { children: o("WAMOLabelStrings").WHATSAPP }),
            ),
          ]);
        case r("AdsAPIObjectives").OUTCOME_TRAFFIC:
        case r("AdsAPIObjectives").OUTCOME_SALES:
        default:
          return s._(/*BTDS*/ "", [
            s._param(
              "conversion_location",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").CONVERSION_LOCATION,
              }),
            ),
            s._param(
              "website",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").WEBSITE_LOWERCASE,
              }),
            ),
            s._param(
              "message_destinations",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").MESSAGE_DESTINATIONS,
              }),
            ),
          ]);
      }
    }
    function Ge() {
      return s._(/*BTDS*/ "", [
        s._param(
          "whatsapp",
          d.jsx("strong", { children: o("WAMOLabelStrings").WHATSAPP }),
        ),
        s._param(
          "conversion_location",
          d.jsx("strong", {
            children: o("WAMOLabelStrings").CONVERSION_LOCATION,
          }),
        ),
      ]);
    }
    Ge.displayName = Ge.name + " [from " + i.id + "]";
    function ze() {
      return s._(/*BTDS*/ "");
    }
    ze.displayName = ze.name + " [from " + i.id + "]";
    function je() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          d.jsx(r("AHGHelpTrayLink2.react"), {
            helpCenterID:
              o("AdsUniqueMetricsID").ABOUT_SPECIAL_AD_CATEGORY_CMS_ID,
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    je.displayName = je.name + " [from " + i.id + "]";
    function Ke() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          d.jsx(r("AHGHelpTrayLink2.react"), {
            helpCenterID:
              o("AdsUniqueMetricsID").ABOUT_SPECIAL_AD_CATEGORY_CMS_ID,
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    Ke.displayName = Ke.name + " [from " + i.id + "]";
    function Qe() {
      return s._(/*BTDS*/ "");
    }
    Qe.displayName = Qe.name + " [from " + i.id + "]";
    function Xe() {
      return s._(/*BTDS*/ "");
    }
    Xe.displayName = Xe.name + " [from " + i.id + "]";
    function Ye() {
      return s._(/*BTDS*/ "");
    }
    Ye.displayName = Ye.name + " [from " + i.id + "]";
    function Je() {
      return s._(/*BTDS*/ "");
    }
    Je.displayName = Je.name + " [from " + i.id + "]";
    function Ze() {
      return s._(/*BTDS*/ "", [
        s._param(
          "traffic",
          d.jsx("strong", {
            children: o("AdsODAXObjectiveStrings").getObjectiveNameLowerCase(
              r("AdsAPIObjectives").LINK_CLICKS,
            ),
          }),
        ),
      ]);
    }
    Ze.displayName = Ze.name + " [from " + i.id + "]";
    function et(e) {
      var t = e.isAppPromotionLinkClicks,
        n = e.isEUAdvertiser,
        a = e.isLPVEligible,
        i = e.isQualityLeadOptimizationGoal,
        l = e.isValueOptimizationGoal,
        u = e.objective,
        c = e.onlyShowCTWAReason,
        m = e.promotedObjectType;
      if (u === r("AdsAPIObjectives").APP_INSTALLS && !n && t === !0)
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m5",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m7",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m10",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      if (i)
        return s._(/*BTDS*/ "", [
          s._param(
            "performance goal",
            d.jsx("strong", {
              children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
            }),
          ),
          s._param(
            "maximize number of qualified leads",
            d.jsx("strong", {
              children:
                o("WAMOLabelStrings").MAXIMIZE_NUMBER_OF_QUALIFIED_LEADS,
            }),
          ),
        ]);
      if (l)
        return s._(/*BTDS*/ "", [
          s._param(
            "performance goal",
            d.jsx("strong", {
              children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
            }),
          ),
          s._param(
            "maximize value of conversions",
            d.jsx("strong", {
              children: o("WAMOLabelStrings").MAXIMIZE_VALUE_OF_CONVERSIONS,
            }),
          ),
        ]);
      if (n)
        return s._(/*BTDS*/ "", [
          s._param(
            "performance goal",
            d.jsx("strong", {
              children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
            }),
          ),
          s._param(
            "daily unique reach",
            d.jsx("strong", {
              children: o("WAMOLabelStrings").DAILY_UNIQUE_REACH,
            }),
          ),
          s._param(
            "impressions",
            d.jsx("strong", { children: o("WAMOLabelStrings").IMPRESSIONS }),
          ),
        ]);
      if (c)
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m4",
            d.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      var p =
        m === r("AdsPromotedObjectTypes").WEBSITE ||
        m === r("AdsPromotedObjectTypes").PIXEL;
      switch (u) {
        case r("AdsAPIObjectives").LINK_CLICKS:
          if (a) {
            var _;
            return s._(/*BTDS*/ "", [
              s._param(
                "performance goal",
                d.jsx("strong", {
                  children: (_ = o("WAMOLabelStrings")).PERFORMANCE_GOAL,
                }),
              ),
              s._param(
                "link clicks",
                d.jsx("strong", { children: _.LINK_CLICKS }),
              ),
              s._param(
                "landing page views",
                d.jsx("strong", { children: _.LANDING_PAGE_VIEWS }),
              ),
              s._param(
                "daily unique reach",
                d.jsx("strong", { children: _.DAILY_UNIQUE_REACH }),
              ),
              s._param(
                "number of impressions",
                d.jsx("strong", { children: _.NUMBER_OF_IMPRESSIONS }),
              ),
            ]);
          }
          return s._(/*BTDS*/ "", [
            s._param(
              "performance goal",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
              }),
            ),
            s._param(
              "landing page views",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").LANDING_PAGE_VIEWS,
              }),
            ),
          ]);
        case r("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "", [
            s._param(
              "performance goal",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
              }),
            ),
            s._param(
              "reach of ads",
              d.jsx("strong", { children: o("WAMOLabelStrings").REACH_OF_ADS }),
            ),
            s._param(
              "number of impressions",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").NUMBER_OF_IMPRESSIONS,
              }),
            ),
            s._param(
              "ThruPlay views",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").THRUPLAY_VIEWS,
              }),
            ),
          ]);
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return p
            ? a
              ? s._(/*BTDS*/ "", [
                  s._param(
                    "performance goal",
                    d.jsx("strong", {
                      children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
                    }),
                  ),
                  s._param(
                    "maximize number of conversions",
                    d.jsx("strong", {
                      children:
                        o("WAMOLabelStrings").MAXIMIZE_NUMBER_OF_CONVERSIONS,
                    }),
                  ),
                ])
              : s._(/*BTDS*/ "", [
                  s._param(
                    "performance goal",
                    d.jsx("strong", {
                      children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
                    }),
                  ),
                  s._param(
                    "link clicks",
                    d.jsx("strong", {
                      children: o("WAMOLabelStrings").LINK_CLICKS,
                    }),
                  ),
                  s._param(
                    "daily unique reach",
                    d.jsx("strong", {
                      children: o("WAMOLabelStrings").DAILY_UNIQUE_REACH,
                    }),
                  ),
                  s._param(
                    "number of impressions",
                    d.jsx("strong", {
                      children: o("WAMOLabelStrings").NUMBER_OF_IMPRESSIONS,
                    }),
                  ),
                ])
            : s._(/*BTDS*/ "", [
                s._param(
                  "performance goal",
                  d.jsx("strong", {
                    children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
                  }),
                ),
                s._param(
                  "maximize ThruPlay views",
                  d.jsx("strong", {
                    children: o("WAMOLabelStrings").MAXIMIZE_THRUPLAY_VIEWS,
                  }),
                ),
              ]);
        case r("AdsAPIObjectives").OUTCOME_LEADS:
          if (a) {
            var _;
            return s._(/*BTDS*/ "", [
              s._param(
                "performance goal",
                d.jsx("strong", {
                  children: (_ = o("WAMOLabelStrings")).PERFORMANCE_GOAL,
                }),
              ),
              s._param(
                "landing page views",
                d.jsx("strong", { children: _.LANDING_PAGE_VIEWS }),
              ),
              s._param(
                "link clicks",
                d.jsx("strong", { children: _.LINK_CLICKS }),
              ),
              s._param(
                "daily unique reach",
                d.jsx("strong", { children: _.DAILY_UNIQUE_REACH }),
              ),
              s._param(
                "number of impressions",
                d.jsx("strong", { children: _.NUMBER_OF_IMPRESSIONS }),
              ),
            ]);
          }
          return s._(/*BTDS*/ "", [
            s._param(
              "performance goal",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
              }),
            ),
            s._param(
              "link clicks",
              d.jsx("strong", { children: o("WAMOLabelStrings").LINK_CLICKS }),
            ),
            s._param(
              "daily unique reach",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").DAILY_UNIQUE_REACH,
              }),
            ),
            s._param(
              "number of impressions",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").NUMBER_OF_IMPRESSIONS,
              }),
            ),
          ]);
        case r("AdsAPIObjectives").OUTCOME_SALES:
          if (p) {
            if (a) {
              var _;
              return s._(/*BTDS*/ "", [
                s._param(
                  "performance goal",
                  d.jsx("strong", {
                    children: (_ = o("WAMOLabelStrings")).PERFORMANCE_GOAL,
                  }),
                ),
                s._param(
                  "landing page views",
                  d.jsx("strong", { children: _.LANDING_PAGE_VIEWS }),
                ),
                s._param(
                  "link clicks",
                  d.jsx("strong", { children: _.LINK_CLICKS }),
                ),
                s._param(
                  "daily unique reach",
                  d.jsx("strong", { children: _.DAILY_UNIQUE_REACH }),
                ),
                s._param(
                  "number of impressions",
                  d.jsx("strong", { children: _.NUMBER_OF_IMPRESSIONS }),
                ),
              ]);
            }
            return s._(/*BTDS*/ "", [
              s._param(
                "performance goal",
                d.jsx("strong", {
                  children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
                }),
              ),
              s._param(
                "number of link clicks",
                d.jsx("strong", {
                  children: o("WAMOLabelStrings").NUMBER_OF_LINK_CLICKS,
                }),
              ),
              s._param(
                "daily unique reach",
                d.jsx("strong", {
                  children: o("WAMOLabelStrings").DAILY_UNIQUE_REACH,
                }),
              ),
              s._param(
                "number of impressions",
                d.jsx("strong", {
                  children: o("WAMOLabelStrings").NUMBER_OF_IMPRESSIONS,
                }),
              ),
            ]);
          }
          return s._(/*BTDS*/ "", [
            s._param(
              "performance goal",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
              }),
            ),
            s._param(
              "maximize number of conversions",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").MAXIMIZE_NUMBER_OF_CONVERSIONS,
              }),
            ),
          ]);
        default:
          if (a) {
            var _;
            return s._(/*BTDS*/ "", [
              s._param(
                "performance goal",
                d.jsx("strong", {
                  children: (_ = o("WAMOLabelStrings")).PERFORMANCE_GOAL,
                }),
              ),
              s._param(
                "link clicks",
                d.jsx("strong", { children: _.LINK_CLICKS }),
              ),
              s._param(
                "landing page views",
                d.jsx("strong", { children: _.LANDING_PAGE_VIEWS }),
              ),
              s._param(
                "daily unique reach",
                d.jsx("strong", { children: _.DAILY_UNIQUE_REACH }),
              ),
              s._param(
                "number of impressions",
                d.jsx("strong", { children: _.NUMBER_OF_IMPRESSIONS }),
              ),
            ]);
          }
          return s._(/*BTDS*/ "", [
            s._param(
              "performance goal",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").PERFORMANCE_GOAL,
              }),
            ),
            s._param(
              "link clicks",
              d.jsx("strong", { children: o("WAMOLabelStrings").LINK_CLICKS }),
            ),
            s._param(
              "daily unique reach",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").DAILY_UNIQUE_REACH,
              }),
            ),
            s._param(
              "number of impressions",
              d.jsx("strong", {
                children: o("WAMOLabelStrings").NUMBER_OF_IMPRESSIONS,
              }),
            ),
          ]);
      }
    }
    function tt(e, t) {
      var n = null;
      switch (
        (t.objective === r("AdsAPIObjectives").LINK_CLICKS
          ? (n = "traffic")
          : t.objective === r("AdsAPIObjectives").CONVERSIONS
            ? (n = "conversion")
            : t.objective === r("AdsAPIObjectives").MESSAGES
              ? (n = "messages")
              : o("AdsODAXUtils").isODAXSpecificObjective(t.objective) &&
                (n = o("AdsODAXObjectiveStrings").getObjectiveNameLowerCase(
                  t.objective,
                )),
        n !== null || u(0, 161),
        e)
      ) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
      }
      u(0, 159);
    }
    function nt(e, t) {
      var n = null;
      switch (
        (t.objective === r("AdsAPIObjectives").MESSAGES ||
        t.objective === r("AdsAPIObjectives").CONVERSIONS
          ? (n = "messages")
          : t.objective === r("AdsAPIObjectives").LINK_CLICKS
            ? (n = "traffic")
            : o("AdsODAXUtils").isODAXSpecificObjective(t.objective) &&
              (n = o("AdsODAXObjectiveStrings").getObjectiveNameLowerCase(
                t.objective,
              )),
        n !== null || u(0, 19516),
        e)
      ) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
      }
      u(0, 159);
    }
    function rt(e, t) {
      var n = null;
      switch (
        ((t.objective === r("AdsAPIObjectives").OUTCOME_LEADS ||
          t.objective === r("AdsAPIObjectives").LEAD_GENERATION) &&
          (n = "lead generation"),
        n !== null || u(0, 65214),
        e)
      ) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("label", n)]);
      }
      u(0, 159);
    }
    function ot(e, t) {
      var n = m[t.planType];
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "", [s._param("plan type", n)]);
        case "PLATFORM":
          return s._(/*BTDS*/ "", [s._param("plan type", n)]);
      }
      u(0, 159);
    }
    function at(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function it(e, t) {
      switch (e) {
        case "GROUP":
          switch (t.placementPlugin) {
            case "oculus/vr_apps":
            case "oculus/rewarded_video":
              return s._(/*BTDS*/ "");
            default:
              return s._(/*BTDS*/ "");
          }
        case "PLATFORM":
          switch (t.placementPlugin) {
            case "oculus/vr_apps":
              return s._(/*BTDS*/ "");
            case "oculus/rewarded_video":
              return s._(/*BTDS*/ "");
            default:
              return s._(/*BTDS*/ "");
          }
      }
      u(0, 159);
    }
    function lt(e, t) {
      var n;
      switch (e) {
        case "GROUP":
          n = o("AdsBwIConstants").inelligiblePlacementGroupLevelReasonBwI(t);
          break;
        case "PLATFORM":
          n =
            o("AdsBwIConstants").inelligiblePlacementPlatformLevelReasonBwI(t);
          break;
      }
      return n != null ? n : Oe(e);
    }
    function st(e, t) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return o(
            "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
          ).isPerObjectivePlacementControlsEnabled() && t.objective != null
            ? o(
                "AdsTargetingAccountPlacementControlInfoConstants",
              ).accountControlInfoPlacementPositionObjectiveIneligibilityReason(
                t.ad_account_id,
                t.objective,
              )
            : o(
                "AdsTargetingAccountPlacementControlInfoConstants",
              ).accountControlInfoPlacementPositionIneligibilityReason(
                t.ad_account_id,
              );
      }
      u(0, 159);
    }
    function ut(e) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ct(e) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function dt(e) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function mt(e) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function pt(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function _t(e) {
      switch (e) {
        case "GROUP":
          return s._(/*BTDS*/ "");
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function ft() {
      return s._(/*BTDS*/ "");
    }
    ft.displayName = ft.name + " [from " + i.id + "]";
    function gt() {
      return s._(/*BTDS*/ "", [
        s._param(
          "Ad sequencing",
          d.jsx("strong", { children: "Ad sequencing" }),
        ),
      ]);
    }
    gt.displayName = gt.name + " [from " + i.id + "]";
    function ht(e) {
      switch (e) {
        case "GROUP":
        case "PLATFORM":
          return s._(/*BTDS*/ "");
      }
      u(0, 159);
    }
    function yt(e, t) {
      var n = t.parentPositionPluginKey;
      return n == null
        ? o("AdsPlacementParentPositionTooltipUtils")
            .defaultTextForNoParentPlacements
        : e === "GROUP" || e === "PLATFORM"
          ? o(
              "AdsPlacementParentPositionTooltipUtils",
            ).getParentPlacementRequirementTooltip(n)
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function Ct(e, t, n) {
      switch (t.type) {
        case "M2_MMC_PRESENT_IN_ADGROUP":
          return ht(e);
        case "PARENT_NOT_IN_TARGET_SPEC_OR_SOFT_OPT_OUT_SPEC":
          return yt(e, t);
        case "APP":
          return Se(e);
        case "MOBILE_APP":
          return Le(e);
        case "CANVAS_APP":
          return Ee(e);
        case "MESSENGER":
          return ke(e, t);
        case "OBJECTIVE":
          return Ie(e, t);
        case "DEVICE_PLATFORM":
          return De(e, t);
        case "CTV_DEVICE":
          return xe(e);
        case "BUYING_TYPE":
          return $e(e, t);
        case "WINDOWS_APP":
          return Pe(e);
        case "OPTIMIZATION_GOAL":
          return Ne(e);
        case "SPECIAL_ADS_CATEGORY":
          return we(e);
        case "OFFER_OPTION":
          return Ae(e, t);
        case "AD_ACCOUNT_TRUST_TIER":
          return Fe(e);
        case "GENERIC":
          return Oe(e);
        case "GROUP":
          return ye(e);
        case "REMINDER":
          return ve(e);
        case "IMAGINATION":
          return Ce(e);
        case "CUSTOM":
          return Be(t);
        case "DIRECT_INSTALL":
          return qe(e);
        case "DCO":
          return Ue(e);
        case "WHATSAPP":
          return tt(e, t);
        case "PLAN_TYPE":
          return ot(e, t);
        case "INSTANT_GAME":
          return at(e);
        case "OMNICHANNEL":
          return Re(e);
        case "INSTAGRAM":
          return nt(e, t);
        case "INSTAGRAM_DIRECT_LEAD_GEN":
          return rt(e, t);
        case "IG_LOGIN":
          return ge(e);
        case "IG_PROFILE_VISIT_TRAFFIC":
          return pe(e);
        case "FB_PAGE_VISIT_TRAFFIC":
          return _e(e);
        case "IG_PROFILE_AND_FB_PAGE_VISIT_TRAFFIC":
          return fe(e);
        case "PHONE_CALL_LEAD":
          return ce(e);
        case "PHONE_CALL_TRAFFIC":
          return de(e);
        case "PHONE_CALL_CONVERSIONS_OR_SALES":
          return me(e);
        case "OCULUS":
          return it(e, t);
        case "DONATION":
          return he(e);
        case "GROWTH_APP_STORE":
          return be(e);
        case "BWI":
          return lt(e, n);
        case "ACCOUNT_CONTROL_PLACEMENT_EXCLUSION":
          return st(e, t);
        case "WAMO_STATUS_DESTINATION":
          return Ve();
        case "WAMO_STATUS_CONVERSION_LOCATION":
          return He(t);
        case "WAMO_STATUS_DESTINATION_IN_LEAD_OBJECTIVE":
          return Ge();
        case "PROMO_CHANNEL_DESTINATION":
          return ze();
        case "WAMO_STATUS_SAC":
          return je();
        case "WAMO_STATUS_SIEP":
          return Ke();
        case "WAMO_STATUS_AB_TEST":
          return Qe();
        case "WAMO_STATUS_PRODUCT_CATALOG":
          return Xe();
        case "WAMO_STATUS_CREATION_PACKAGE":
          return Ye();
        case "WAMO_STATUS_CUSTOM_AUDIENCE":
          return Je();
        case "WAMO_STATUS_EU_OBJECTIVE":
          return Ze();
        case "WAMO_STATUS_OPTIMIZATION_GOAL":
          return et(t);
        case "PAGELESS_CTWA_ADS":
          return ue(e);
        case "LEAD_FORM_MESSENGER":
          return ut(e);
        case "PUBLISHER_PLATFORM":
          return ct(e);
        case "INSTAGRAM_LIVE":
          return dt(e);
        case "FACEBOOK_LIVE":
          return mt(e);
        case "MM_ACTIVATION_INELIGIBLE":
          return t.message;
        case "MM_NOT_HIGH_TRUST":
          return We(e);
        case "TARGET_FREQUENCY_AUCTION":
          return pt(e);
        case "REELS_TRENDING_ADS":
          return _t(e);
        case "AD_SEQUENCING":
          return gt();
        case "META_MOMENT_MAKER":
          return ft();
      }
      u(0, 22846);
    }
    ((l.createGenericReason = o(
      "AdsPlacementIneligibilityTrafficReasons",
    ).createGenericReason),
      (l.createIGProfileVisitTrafficReason = o(
        "AdsPlacementIneligibilityTrafficReasons",
      ).createIGProfileVisitTrafficReason),
      (l.createAdSequencingReason = p),
      (l.createReelsTrendingAdsReason = _),
      (l.createMMNotHighTrustReason = f),
      (l.createMetaMomentMakerReason = g),
      (l.createAppReason = h),
      (l.createMobileAppReason = y),
      (l.createCanvasAppReason = C),
      (l.createMessengerReason = b),
      (l.createInstagramDirectReason = v),
      (l.createInstagramLeadGenReason = S),
      (l.createObjectiveReason = R),
      (l.createWAMOStatusDestinationReason = L),
      (l.createWAMOStatusConversionLocationReason = E),
      (l.createWAMOStatusDestinationInLeadObjectiveReason = k),
      (l.createPromoChannelDestinationReason = I),
      (l.createWAMOStatusSACReason = T),
      (l.createWAMOStatusSIEPReason = D),
      (l.createWAMOStatusProductCatalogReason = x),
      (l.createWAMOStatusEUObjectiveReason = $),
      (l.createWAMOIneligibilityOptimizationGoalReason = P),
      (l.createDevicePlatformReason = N),
      (l.createCTVDeviceReason = M),
      (l.createBuyingTypeReason = w),
      (l.createWindowsAppReason = A),
      (l.createOptimizationGoalReason = F),
      (l.createSACReason = O),
      (l.createOfferOptionReason = B),
      (l.createAdAccountTrustTierReason = W),
      (l.createCustomReason = q),
      (l.createIOS14Reason = U),
      (l.createDirectInstallReason = V),
      (l.createDCOReason = H),
      (l.createOmnichannelReason = G),
      (l.createWhatsAppReason = z),
      (l.createIGLoginReason = j),
      (l.createInstantGameReason = K),
      (l.createPhoneCallLeadReason = Q),
      (l.createPhoneCallTrafficReason = X),
      (l.createPhoneCallConversionsOrSalesReason = Y),
      (l.createDonationReason = J),
      (l.createGroupPromotionReason = Z),
      (l.createReminderPromotionReason = ee),
      (l.createImaginationReason = te),
      (l.createGrowthAppStoreReason = ne),
      (l.createInstagramLiveReason = re),
      (l.createFacebookLiveReason = oe),
      (l.createAccountControlPlacementExclusionReason = ae),
      (l.createOculusReason = ie),
      (l.createLeadFormMessengerReason = le),
      (l.createTargetFrequencyAuctionReason = se),
      (l.contentForSpecialAdsCategoryReason = Me),
      (l.renderReelsTrendingAdsReason = _t),
      (l.renderM2MMCINAdgroup = ht),
      (l.renderReason = Ct));
  },
  226,
);
