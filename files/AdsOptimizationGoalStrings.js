__d(
  "AdsOptimizationGoalStrings",
  [
    "fbt",
    "AHGHelpTrayLink2.react",
    "AdCampaignDestination",
    "AdCampaignDestinationTypeSingular$FbtEnum",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsBulkValueUtils",
    "AdsConversionGoalStrings",
    "AdsDeliveryOmnichannelStrings",
    "AdsDeliveryOptimizationGoalDescriptionStrings",
    "AdsDeliveryOptimizationGoalTitleStrings",
    "AdsFullFunnelUtils",
    "AdsODAXConversionChannelsUtils",
    "AdsODAXUtils",
    "AdsOptimizationGoalCapitalizedPlural$FbtEnum",
    "AdsOptimizationGoalCapitalizedSingular$FbtEnum",
    "AdsOptimizationGoalPlural$FbtEnum",
    "AdsOptimizationGoalSingular$FbtEnum",
    "AdsPromotedObjectAppUtils",
    "AdsPromotedObjectOmnichannelUtils",
    "AdsPromotedObjectTypes",
    "AdsStrings",
    "AdsUniformValue",
    "AdsUniqueMetricsHelpID",
    "AdsUniqueMetricsID",
    "FBLogger",
    "GeoLink.react",
    "adsObserveRuntimeType",
    "adsPostInteractionUtils",
    "enumUtils",
    "gkx",
    "isTruthy",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ "");
    function F(e, t, n, a) {
      var i =
        t &&
        o("AdsODAXUtils").maybeTranslateObjectiveByPromotedObjectType(t, n);
      switch (e) {
        case r("AdsAPIOptimizationGoals").CLICKS:
          return K(i);
        case r("AdsAPIOptimizationGoals").LINK_CLICKS:
          return o(
            "AdsODAXConversionChannelsUtils",
          ).shouldReplaceByInteractionsContent(n, t)
            ? _
            : p;
        case r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS:
          return Y(i, n, !1, !1, null, a);
        case r("AdsAPIOptimizationGoals").ENGAGED_REACH:
        case r("AdsAPIOptimizationGoals").REACH:
          return ne(i);
        case r("AdsAPIOptimizationGoals").DERIVED_EVENTS:
          return S;
        case r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS:
          return f;
        case r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION:
          return $;
        case r("AdsAPIOptimizationGoals").LEAD_GENERATION:
          return r("AdsDeliveryOptimizationGoalDescriptionStrings")[
            r("AdsAPIOptimizationGoals").LEAD_GENERATION
          ];
        case r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT:
          return r("AdsDeliveryOptimizationGoalDescriptionStrings")[
            r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT
          ];
        case r("AdsAPIOptimizationGoals").ADVERTISER_SILOED_VALUE:
          return r("gkx")("4169")
            ? s._(/*BTDS*/ "")
            : r("AdsDeliveryOptimizationGoalDescriptionStrings")[
                r("AdsAPIOptimizationGoals").ADVERTISER_SILOED_VALUE
              ];
        default: {
          var l = o("enumUtils").coerceKey(
            e,
            r("AdsDeliveryOptimizationGoalDescriptionStrings"),
          );
          return l != null
            ? r("AdsDeliveryOptimizationGoalDescriptionStrings")[l]
            : r("AdsDeliveryOptimizationGoalDescriptionStrings")[
                r("AdsAPIOptimizationGoals").NONE
              ];
        }
      }
    }
    function O(e, t, n, a, i, l) {
      if ((l === void 0 && (l = !1), e === o("AdsBulkValueUtils").MIXED))
        return o("AdsStrings").MixedValuePlaceholder;
      var s = t instanceof r("AdsUniformValue") ? t.getValue() : null,
        u = n instanceof r("AdsUniformValue") ? n.getValue() : null;
      return a === !0
        ? o("AdsConversionGoalStrings").getTitle(e, s, u, i === !0)
        : B(e, s, u, void 0, l);
    }
    function B(e, t, n, a, i) {
      (i === void 0 && (i = !1),
        o("adsObserveRuntimeType").adsObserveEnumValue(
          "enum_value:optimization_goal_title",
          "AdsAPIOptimizationGoalsType",
          r("AdsAPIOptimizationGoals"),
          e,
        ));
      var l = ue(t, n),
        u =
          o("adsPostInteractionUtils").shouldShowInteractionContents(!1, i) &&
          a === void 0;
      switch (e) {
        case r("AdsAPIOptimizationGoals").CLICKS:
          return Q(l);
        case r("AdsAPIOptimizationGoals").LINK_CLICKS:
          return o(
            "AdsODAXConversionChannelsUtils",
          ).shouldReplaceByInteractionsContent(n, t)
            ? o("AdsConversionGoalStrings").MAXIMIZE_GROUP_JOINS_TITLE
            : X();
        case r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS:
          return Z(l, n);
        case r("AdsAPIOptimizationGoals").ENGAGED_REACH:
        case r("AdsAPIOptimizationGoals").REACH:
          return re(l);
        case r("AdsAPIOptimizationGoals").VIDEO_VIEWS:
          return D;
        case r("AdsAPIOptimizationGoals").DERIVED_EVENTS:
          return R;
        case r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION:
          return x;
        case r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT:
          return r("AdsDeliveryOptimizationGoalTitleStrings")[
            r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT
          ];
        case r("AdsAPIOptimizationGoals").POST_ENGAGEMENT:
          return u
            ? o("AdsConversionGoalStrings").MAXIMIZE_INTERACTIONS
            : ae(a);
        case r("AdsAPIOptimizationGoals").QUALITY_LEAD:
          return s._(/*BTDS*/ "");
        default: {
          var c = o("enumUtils").coerceKey(
            e,
            r("AdsDeliveryOptimizationGoalTitleStrings"),
          );
          return c != null
            ? r("AdsDeliveryOptimizationGoalTitleStrings")[c]
            : (r("FBLogger")("ads").warn("Unexpected Optimization Goal: %s", e),
              e);
        }
      }
    }
    function W(e) {
      switch (e) {
        case r("AdsAPIOptimizationGoals").APP_INSTALLS:
          return P;
        case r("AdsAPIOptimizationGoals").APP_INSTALLS_AND_OFFSITE_CONVERSIONS:
          return N;
        case r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS:
          return M;
        case r("AdsAPIOptimizationGoals").VALUE:
          return w;
        case r("AdsAPIOptimizationGoals").IN_APP_VALUE:
          return A;
        case r("AdsAPIOptimizationGoals").QUALITY_LEAD:
          return s._(/*BTDS*/ "");
        default: {
          var t = o("enumUtils").coerceKey(
            e,
            r("AdsDeliveryOptimizationGoalTitleStrings"),
          );
          return t != null
            ? r("AdsDeliveryOptimizationGoalTitleStrings")[t]
            : (r("FBLogger")("sap").warn(
                "Unexpected optimizationGoal for SAP: %s",
                e,
              ),
              e);
        }
      }
    }
    function q(e, t, n, o, a, i) {
      return (
        t === void 0 && (t = "singular"),
        a === void 0 && (a = !0),
        r("isTruthy")(i) &&
        r("isTruthy")(e) &&
        e === r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT
          ? U(i)
          : V(e, t, n, o, a)
      );
    }
    function U(e) {
      return s._(/*BTDS*/ "", [
        s._enum(le(e), r("AdCampaignDestinationTypeSingular$FbtEnum")),
      ]);
    }
    U.displayName = U.name + " [from " + i.id + "]";
    function V(e, t, n, o, a) {
      return (
        t === void 0 && (t = "singular"),
        a === void 0 && (a = !0),
        t === "plural"
          ? s._(/*BTDS*/ "", [
              s._enum(ie(e, n, a, o), r("AdsOptimizationGoalPlural$FbtEnum")),
            ])
          : s._(/*BTDS*/ "", [
              s._enum(ie(e, n, a, o), r("AdsOptimizationGoalSingular$FbtEnum")),
            ])
      );
    }
    function H(e, t, n, a) {
      return (
        a === void 0 && (a = !0),
        e === r("AdsAPIOptimizationGoals").AD_RECALL_LIFT
          ? s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m0",
                u.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : t === "plural"
            ? s._(/*BTDS*/ "", [
                s._enum(
                  ie(e, n, a),
                  r("AdsOptimizationGoalCapitalizedPlural$FbtEnum"),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._enum(
                  ie(e, n, a),
                  r("AdsOptimizationGoalCapitalizedSingular$FbtEnum"),
                ),
              ])
      );
    }
    function G(e, t) {
      var n = null;
      return (
        e === r("AdsAPIOptimizationGoals").VALUE &&
          (n = [
            "ADD_TO_CART",
            "COMPLETE_REGISTRATION",
            "INITIATED_CHECKOUT",
            "PURCHASE",
            "SEARCH",
          ].includes(t)
            ? t
            : "CONVERSIONS"),
        [
          r("AdsAPIOptimizationGoals").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS,
          r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS,
          r("AdsAPIOptimizationGoals").VIDEO_VIEWS,
          r("AdsAPIOptimizationGoals").THRUPLAY,
        ].includes(e) &&
          (n =
            e === r("AdsAPIOptimizationGoals").VIDEO_VIEWS
              ? "VIDEO_VIEWS_10S"
              : e),
        r("isTruthy")(n)
          ? s._(/*BTDS*/ "", [
              s._enum(n, r("AdsOptimizationGoalPlural$FbtEnum")),
            ])
          : z(e, t)
      );
    }
    function z(e, t, n) {
      switch (e) {
        case r("AdsAPIOptimizationGoals").BRAND_AWARENESS:
        case r("AdsAPIOptimizationGoals").AD_RECALL_LIFT:
        case r("AdsAPIOptimizationGoals").IMPRESSIONS:
        case r("AdsAPIOptimizationGoals").REACH:
          return s._(/*BTDS*/ "");
        case r("AdsAPIOptimizationGoals").VIDEO_VIEWS:
          return s._(/*BTDS*/ "");
      }
      return q(e, "plural", t, n);
    }
    function j(e, t, n) {
      return e === r("AdsAPIOptimizationGoals").AD_RECALL_LIFT
        ? n === !0
          ? s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                u.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                u.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
        : s._(/*BTDS*/ "", [
            s._enum(ie(e, t, !1), r("AdsOptimizationGoalPlural$FbtEnum")),
          ]);
    }
    j.displayName = j.name + " [from " + i.id + "]";
    function K(e) {
      return e === r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT ? m : h;
    }
    function Q(e) {
      switch (e) {
        case r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT:
          return c;
        default:
          return d;
      }
    }
    function X(e) {
      return e === !0
        ? o("AdsConversionGoalStrings").MAXIMIZE_LINK_CLICKS_TITLE
        : g;
    }
    function Y(e, t, n, a, i, l) {
      switch (e) {
        case r("AdsAPIObjectives").LINK_CLICKS:
        case r("AdsAPIObjectives").CONVERSIONS:
          return i === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
            ? J(t, a)
            : o(
                  "AdsPromotedObjectOmnichannelUtils",
                ).OMNICHANNEL_PROMOTED_OBJECT_TYPES.includes(t)
              ? n === !0
                ? o(
                    "AdsConversionGoalStrings",
                  ).getMaximizeConversionsDescription(a, l)
                : o("AdsDeliveryOmnichannelStrings")
                    .OMNICHANNEL_CONVERSIONS_DESCRIPTION
              : n === !0
                ? o("AdsPromotedObjectAppUtils").isAppType(t)
                  ? o(
                      "AdsConversionGoalStrings",
                    ).getMaximizeAppEventsDescription(a)
                  : t === r("AdsPromotedObjectTypes").MESSENGER ||
                      t === r("AdsPromotedObjectTypes").WHATSAPP
                    ? o("AdsConversionGoalStrings")
                        .MAXIMIZE_CONVERSIONS_DESCRIPTION_SHORT_VERSION
                    : o(
                        "AdsConversionGoalStrings",
                      ).getMaximizeConversionsDescription(a, l)
                : o("AdsPromotedObjectAppUtils").isAppType(t)
                  ? b
                  : y;
        case r("AdsAPIObjectives").APP_INSTALLS:
          return a
            ? o("AdsConversionGoalStrings").getMaximizeAppEventsDescription(!0)
            : b;
        case r("AdsAPIObjectives").CANVAS_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").CANVAS_APP_INSTALLS:
        case r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").MOBILE_APP_INSTALLS:
          return b;
        case r("AdsAPIObjectives").PRODUCT_CATALOG_SALES:
          return a
            ? o("AdsConversionGoalStrings").getProductCatalogSalesDescription()
            : L;
        default:
          return n === !0
            ? o("AdsConversionGoalStrings").getMaximizeConversionsDescription(
                a,
                l,
              )
            : k;
      }
    }
    function J(e, t) {
      return o("AdsPromotedObjectAppUtils").isAppType(e)
        ? t === !0
          ? o(
              "AdsConversionGoalStrings",
            ).getMaximizeAppEventsDescriptionForEngagement()
          : b
        : t === !0
          ? o(
              "AdsConversionGoalStrings",
            ).getMaximizeConversionsDescriptionForEngagement()
          : y;
    }
    function Z(e, t, n) {
      switch (e) {
        case r("AdsAPIObjectives").LINK_CLICKS:
        case r("AdsAPIObjectives").CONVERSIONS:
          return o("AdsPromotedObjectAppUtils").isAppType(t) ? ee(n) : te(n);
        case r("AdsAPIObjectives").APP_INSTALLS:
        case r("AdsAPIObjectives").CANVAS_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").CANVAS_APP_INSTALLS:
        case r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").MOBILE_APP_INSTALLS:
          return ee(n);
        case r("AdsAPIObjectives").PRODUCT_CATALOG_SALES:
          return n === !0
            ? o("AdsConversionGoalStrings").MAXIMIZE_CONVERSIONS_TITLE
            : E;
        default:
          return te(n);
      }
    }
    function ee(e) {
      return e === !0
        ? o("AdsConversionGoalStrings").MAXIMIZE_APP_EVENTS_TITLE
        : v;
    }
    function te(e) {
      return e === !0
        ? o("AdsConversionGoalStrings").MAXIMIZE_CONVERSIONS_TITLE
        : C;
    }
    function ne(e) {
      switch (e) {
        case r("AdsAPIObjectives").REACH:
        case r("AdsAPIObjectives").BRAND_AWARENESS:
        case r("AdsAPIObjectives").OUTCOME_AWARENESS:
          return I;
        default:
          return r("AdsDeliveryOptimizationGoalDescriptionStrings")[
            r("AdsAPIOptimizationGoals").REACH
          ];
      }
    }
    function re(e, t) {
      switch (e) {
        case r("AdsAPIObjectives").REACH:
        case r("AdsAPIObjectives").BRAND_AWARENESS:
          return T;
        case r("AdsAPIObjectives").OUTCOME_AWARENESS:
          return t === !0
            ? o("AdsConversionGoalStrings").MAXIMIZE_REACH_TITLE
            : T;
        case r("AdsAPIObjectives").OUTCOME_SALES:
          return o("AdsFullFunnelUtils").isAccountFullFunnelEligible()
            ? o("AdsConversionGoalStrings").MAXIMIZE_REACH_TITLE
            : oe(t);
        default:
          return oe(t);
      }
    }
    function oe(e) {
      return e === !0
        ? o("AdsConversionGoalStrings").MAXIMIZE_DAILY_UNIQUE_REACH_TITLE
        : r("AdsDeliveryOptimizationGoalTitleStrings")[
            r("AdsAPIOptimizationGoals").REACH
          ];
    }
    function ae(e) {
      return o(
        "adsPostInteractionUtils",
      ).getIsEnabledForPostInteractionContent() &&
        e != null &&
        e === "POST_INTERACTION"
        ? o("AdsConversionGoalStrings").POST_INTERACTION_TITLE
        : r("AdsDeliveryOptimizationGoalTitleStrings")[
            r("AdsAPIOptimizationGoals").POST_ENGAGEMENT
          ];
    }
    function ie(e, t, n, a, i) {
      return n &&
        [
          r("AdsAPIOptimizationGoals").AD_RECALL_LIFT,
          r("AdsAPIOptimizationGoals").BRAND_AWARENESS,
          r("AdsAPIOptimizationGoals").IMPRESSIONS,
          r("AdsAPIOptimizationGoals").REACH,
        ].includes(e)
        ? "BID_PER_1000_IMPRESSIONS"
        : e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
          ? r("isTruthy")(t) &&
            [
              "ADD_PAYMENT_INFO",
              "ADD_TO_CART",
              "ADD_TO_WISHLIST",
              "COMPLETE_REGISTRATION",
              "CONTACT",
              "CONTENT_VIEW",
              "CUSTOMIZE_PRODUCT",
              "DONATE",
              "FIND_LOCATION",
              "INITIATED_CHECKOUT",
              "LEAD",
              "PURCHASE",
              "SCHEDULE",
              "SEARCH",
              "START_TRIAL",
              "SUBMIT_APPLICATION",
              "SUBSCRIBE",
            ].includes(t)
            ? t
            : a === !0
              ? "APP_EVENTS"
              : "CONVERSIONS"
          : o(
                "adsPostInteractionUtils",
              ).getIsEnabledForPostInteractionContent() &&
              e === r("AdsAPIOptimizationGoals").POST_ENGAGEMENT
            ? "POST_INTERACTION"
            : r("isTruthy")(e) &&
                [
                  r("AdsAPIOptimizationGoals").AD_RECALL_LIFT,
                  r("AdsAPIOptimizationGoals").APP_INSTALLS,
                  r("AdsAPIOptimizationGoals")
                    .APP_INSTALLS_AND_OFFSITE_CONVERSIONS,
                  r("AdsAPIOptimizationGoals").BRAND_AWARENESS,
                  r("AdsAPIOptimizationGoals").CLICKS,
                  r("AdsAPIOptimizationGoals").EVENT_RESPONSES,
                  r("AdsAPIOptimizationGoals").IMPRESSIONS,
                  r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS,
                  r("AdsAPIOptimizationGoals").LEAD_GENERATION,
                  r("AdsAPIOptimizationGoals").LINK_CLICKS,
                  r("AdsAPIOptimizationGoals").OFFER_CLAIMS,
                  r("AdsAPIOptimizationGoals").PAGE_ENGAGEMENT,
                  r("AdsAPIOptimizationGoals").PAGE_LIKES,
                  r("AdsAPIOptimizationGoals").POST_ENGAGEMENT,
                  r("AdsAPIOptimizationGoals").REACH,
                  r("AdsAPIOptimizationGoals").REPLIES,
                  r("AdsAPIOptimizationGoals").STORE_VISITS,
                  r("AdsAPIOptimizationGoals").THRUPLAY,
                  r("AdsAPIOptimizationGoals")
                    .TWO_SECOND_CONTINUOUS_VIDEO_VIEWS,
                  r("AdsAPIOptimizationGoals").VIDEO_VIEWS,
                  r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS,
                ].includes(e)
              ? i === !0 && e === r("AdsAPIOptimizationGoals").AD_RECALL_LIFT
                ? "AD_RECALL_LIFT_META_ACCOUNTS"
                : e
              : "RESULTS";
    }
    function le(e) {
      return r("isTruthy")(e) && [
        r("AdCampaignDestination").INSTAGRAM_PROFILE_AND_FACEBOOK_PAGE,
        r("AdCampaignDestination").INSTAGRAM_PROFILE,
        r("AdCampaignDestination").FACEBOOK_PAGE,
      ]
        ? e
        : "RESULTS";
    }
    function se() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx(r("GeoLink.react"), {
            href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    se.displayName = se.name + " [from " + i.id + "]";
    function ue(e, t) {
      if (e == null) return e;
      var n = o("enumUtils").coerce(e, r("AdsAPIObjectives"));
      return n == null
        ? e
        : o("AdsODAXUtils").maybeTranslateObjectiveByPromotedObjectType(n, t);
    }
    ((l.GROUP_JOINS_DESCRIPTION = _),
      (l.WEBSITE_CONVERSIONS_TITLE = C),
      (l.APP_CONVERSIONS_TITLE = v),
      (l.BRAND_OBJECTIVES_REACH_TITLE = T),
      (l.getDescription = F),
      (l.getTitleForBulkOptimizationGoal = O),
      (l.getTitle = B),
      (l.getSAPTitle = W),
      (l.getResultTypeString = q),
      (l.getResultTypeStringCapitalized = H),
      (l.getResultsTypeStringForLearningStage = G),
      (l.getResultsTypeStringForSentence = z),
      (l.getCostVolumeCurveEntryUpsell = j),
      (l.getLinkClicksTitle = X),
      (l.getOffsiteConversionsDescription = Y),
      (l.getOffsiteConversionsTitle = Z),
      (l.getReachTitle = re),
      (l.getOptimizationGoalEnum = ie),
      (l.getAdRecallLiftTextWithLinkCapital = se),
      (l.getEffectiveObjective = ue));
  },
  226,
);
