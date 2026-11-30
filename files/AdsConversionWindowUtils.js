__d(
  "AdsConversionWindowUtils",
  [
    "$InternalEnum",
    "AccountAttributionEvent",
    "AdCampaignConversionMultiEventProducts",
    "AdCampaignLJORollout",
    "AdsAccountUtils",
    "AdsCampaignConversionWindowPluginResolver",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsDeliveryAttributionUtils",
    "AdsEventsManagerSequencedConversionsCreationEligibilityUtils",
    "AdsODAXUtils",
    "AdsOptimizationUtils",
    "AdsPromotedObjectTypes",
    "AdsRBA28DAttributionWindowDeprecationUtils",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "NONE",
      "ONE_DAY",
      "SEVEN_DAYS",
      "FOURTEEN_DAYS",
      "TWENTY_EIGHT_DAYS",
    ]);
    function s(e) {
      return r("AdsAccountUtils").hasCapability(
        e,
        "CAN_USE_EXTEND_CONVERSION_WINDOW",
      );
    }
    function u(e, t, n, a, i) {
      var l = s(e);
      if (!l) return { ctConvWindowDays: null, vtConvWindowDays: null };
      var u =
          t != null ? o("AdsODAXUtils").maybeTranslateObjective(t, i, n) : t,
        c = r("AdsCampaignConversionWindowPluginResolver").resolve({
          objective: u,
          optimizationGoal: n,
          bidStrategy: a != null ? a : void 0,
          promotedObjectType: i,
        }),
        d = c.getDefaultClickConversionWindowForRBA(e),
        m = c.getDefaultViewConversionWindowForRBA(e),
        p = c.getDefaultEngagedVideoViewWindowForRBA(e);
      return { ctConvWindowDays: d, vtConvWindowDays: m, evcWindowDays: p };
    }
    function c(e, t, n, r, a, i, l, s, u, c, m) {
      var p = o("AdsODAXUtils").maybeTranslateObjective(t, r, n),
        _ = o("AdsRBA28DAttributionWindowDeprecationUtils").getExperimentGroup(
          e,
        );
      return _ === "vt_only"
        ? {
            ctConvWindowDays: d(e, p, n, r, a, i, l, s, u, c, t, m)
              .ctConvWindowDays,
          }
        : d(e, p, n, r, a, i, l, s, u, c, t, m);
    }
    function d(e, t, n, a, i, l, s, c, d, m, p, _) {
      var f = u(e, t, n, i, a),
        g = f.ctConvWindowDays,
        h = f.vtConvWindowDays,
        y = f.evcWindowDays;
      if (g != null || h != null || y != null)
        return {
          ctConvWindowDays: g != null ? g : void 0,
          vtConvWindowDays: s === !0 ? 0 : h != null ? h : void 0,
          evcWindowDays: y != null ? y : void 0,
        };
      var C = r("AdsCampaignOptimizationPluginResolver").resolve({
          objective: t,
          promotedObjectType: a,
          destinationType: l,
        }),
        b = e != null;
      if (!b) {
        var v = o(
          "AdsDeliveryAttributionUtils",
        ).getDefaultAttributionSpecForCampaignFromAccount(e, C, n);
        if (v) {
          var S, R;
          return {
            ctConvWindowDays: (S = v.ctAttrWindowDays) != null ? S : void 0,
            vtConvWindowDays:
              s === !0 ? 0 : (R = v.vtAttrWindowDays) != null ? R : void 0,
          };
        }
      }
      var L = o(
        "AdsEventsManagerSequencedConversionsCreationEligibilityUtils",
      ).isSetupEligibleForSequencedEventCreation({
        campaignObjective: p,
        conversionLocation: a,
        performanceGoal: n,
      });
      if (
        (d ===
          r("AdCampaignConversionMultiEventProducts")
            .BANKING_AND_CREDIT_CARDS ||
          m === !0) &&
        L !== r("AdCampaignLJORollout").NO_ACCESS
      )
        return { ctConvWindowDays: 7, vtConvWindowDays: 0, evcWindowDays: 0 };
      var E = C.getDefaultConversionWindowLength(n, e || void 0, _),
        k = C.getDefaultViewConversionWindowLength(n, e || void 0, c),
        I = C.getDefaultEngagedVideoViewWindowLength(n, e || void 0, c, l);
      return {
        ctConvWindowDays: E,
        vtConvWindowDays: s === !0 ? 0 : k != null ? k : void 0,
        evcWindowDays:
          I != null &&
          (a === r("AdsPromotedObjectTypes").PIXEL ||
            a === r("AdsPromotedObjectTypes").MOBILE_APP ||
            a === r("AdsPromotedObjectTypes").PRODUCT_SET ||
            a === r("AdsPromotedObjectTypes").WEB_AND_APP)
            ? I
            : void 0,
      };
    }
    function m(e, t) {
      var n =
          t != null
            ? t
            : o("AdsOptimizationUtils").getDefaultAttributionWindowDays(),
        a = e.attribution_spec;
      return r("AdsCampaignRecordAccessors").attribution_spec.set(
        f(a ? a.toJS() : [], r("AccountAttributionEvent").CLICK_THROUGH, n),
        e,
      );
    }
    function p(e, t) {
      var n = e.attribution_spec;
      return t != null
        ? r("AdsCampaignRecordAccessors").attribution_spec.set(
            f(n ? n.toJS() : [], r("AccountAttributionEvent").VIEW_THROUGH, t),
            e,
          )
        : n != null && g(n.toJS())
          ? r("AdsCampaignRecordAccessors").attribution_spec.set(
              f(n.toJS(), r("AccountAttributionEvent").VIEW_THROUGH, 0),
              e,
            )
          : e;
    }
    function _(e, t) {
      var n = e.attribution_spec;
      return t != null
        ? r("AdsCampaignRecordAccessors").attribution_spec.set(
            f(
              n ? n.toJS() : [],
              r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW,
              t,
            ),
            e,
          )
        : n != null && g(n.toJS())
          ? r("AdsCampaignRecordAccessors").attribution_spec.set(
              f(n.toJS(), r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW, 0),
              e,
            )
          : e;
    }
    function f(e, t, n) {
      switch (t) {
        case r("AccountAttributionEvent").CLICK_THROUGH:
          return r("immutable").fromJS(h(e, n));
        case r("AccountAttributionEvent").VIEW_THROUGH:
          return r("immutable").fromJS(y(e, n));
        case r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW:
          return r("immutable").fromJS(C(e, n));
        default:
          return r("immutable").fromJS();
      }
    }
    function g(e) {
      var t = e.filter(function (e) {
        return e.event_type === r("AccountAttributionEvent").VIEW_THROUGH;
      });
      return t.length > 0 ? t[0].window_days : null;
    }
    function h(e, t) {
      var n = {
        event_type: r("AccountAttributionEvent").CLICK_THROUGH,
        window_days: t,
      };
      return e
        .filter(function (e) {
          return e.event_type !== r("AccountAttributionEvent").CLICK_THROUGH;
        })
        .concat([n]);
    }
    function y(e, t) {
      if (t == null)
        return e.filter(function (e) {
          return e.event_type !== r("AccountAttributionEvent").VIEW_THROUGH;
        });
      var n = {
        event_type: r("AccountAttributionEvent").VIEW_THROUGH,
        window_days: t,
      };
      return e
        .filter(function (e) {
          return e.event_type !== r("AccountAttributionEvent").VIEW_THROUGH;
        })
        .concat([n]);
    }
    function C(e, t) {
      if (t == null)
        return e.filter(function (e) {
          return (
            e.event_type !== r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW
          );
        });
      var n = {
        event_type: r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW,
        window_days: t,
      };
      return e
        .filter(function (e) {
          return (
            e.event_type !== r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW
          );
        })
        .concat([n]);
    }
    ((l.AttributionWindowDropdownOptionType = e),
      (l.canUseRBAPhase1 = s),
      (l.getDefaultConversionWindowExtended = u),
      (l.getDefaultConversionWindowMaybeExtended = c),
      (l.getDefaultConversionWindowMaybeExtendedPreExperiment = d),
      (l.setDefaultClickConversionWindow = m),
      (l.setDefaultViewConversionWindow = p),
      (l.setDefaultEngagedViewConversionWindow = _),
      (l.updateSingleAttrWindow = f));
  },
  98,
);
