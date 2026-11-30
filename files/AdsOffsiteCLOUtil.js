__d(
  "AdsOffsiteCLOUtil",
  [
    "fbt",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsInterfacesLogger",
    "AdsPromotedObjectTypes",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return e != null && e !== "offsite" ? !1 : r("gkx")("3637") === !0;
    }
    function d() {
      return r("gkx")("12128");
    }
    function m(e) {
      return !c(e) || r("gkx")("25308") === !0 ? !1 : r("gkx")("4571") === !0;
    }
    var p = [
        "Lead",
        "Contact",
        "SubmitApplication",
        "FindLocation",
        "Schedule",
      ],
      _ = 28,
      f = 2,
      g = 4,
      h = 5;
    function y(e) {
      var t,
        n = e == null ? void 0 : e.event_quality_flag,
        r = (t = e == null ? void 0 : e.event_quality_group) != null ? t : 0;
      return {
        groupId: r,
        shouldShowSuccessIcon: n === "OPTIMAL",
        shouldShowWarningIcon: n === "BAD",
      };
    }
    function C(e) {
      var t, n, r;
      return {
        count: (t = e == null ? void 0 : e.a2_count) != null ? t : null,
        cvr: (n = e == null ? void 0 : e.event_cvr) != null ? n : null,
        medianDelayS:
          (r = e == null ? void 0 : e.median_delay_s) != null ? r : null,
      };
    }
    function b() {
      return c()
        ? s._(/*BTDS*/ "", [
            s._param(
              "link",
              u.jsx("a", {
                href: "https://www.facebook.com/business/help/777099232674791?id=1205376682832142m",
                target: "_blank",
                children: "About the Facebook event setup tool for web",
              }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._param(
              "link",
              u.jsx("a", {
                href: "https://www.facebook.com/business/help/777099232674791?id=1205376682832142m",
                target: "_blank",
                children: "About the Facebook event setup tool for web",
              }),
            ),
          ]);
    }
    function v(e, t, n) {
      return (
        t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS &&
        e === o("AdsAPIObjectives").OUTCOME_LEADS &&
        n === r("AdsPromotedObjectTypes").PIXEL &&
        c()
      );
    }
    function S(e, t, n) {
      return (
        t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS &&
        e === o("AdsAPIObjectives").OUTCOME_LEADS &&
        n === r("AdsPromotedObjectTypes").PIXEL &&
        c()
      );
    }
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      return e === "clo";
    }
    function E(e, t, n, o, a, i, l, s, u, c) {
      var d;
      r("AdsInterfacesLogger").log({
        eventName: "lead_gen_offsite_campaign_published",
        data:
          ((d = {}),
          (d.campaign_id = t),
          (d.campaign_group_id = e),
          (d.is_edit = !n),
          (d.pixel_id = o),
          (d.custom_event_type = a),
          (d.custom_metric_name = i),
          (d.accountid = l),
          (d.rf_is_conversion_goal = s === "clo" ? 1 : 0),
          (d.source = u),
          (d.error_name = c),
          d),
      });
    }
    function k(e, t, n, o, a) {
      var i;
      a != null &&
        r("AdsInterfacesLogger").log({
          eventName: "lead_ads_quality_volume_setting_published",
          data:
            ((i = {}),
            (i.campaign_id = t),
            (i.campaign_group_id = e),
            (i.accountid = o),
            (i.is_edit = !n),
            (i.new_value = a),
            i),
        });
    }
    function I(e, t, n) {}
    function T(e, t, n, o, a, i, l, s) {
      var u;
      r("AdsInterfacesLogger").log({
        eventName: "lead_gen_offsite_CLO_event_selected",
        data:
          ((u = {}),
          (u.campaign_id = t),
          (u.campaign_group_id = e),
          (u.accountid = n),
          (u.pixel_id = o),
          (u.custom_event_type = a),
          (u.custom_metric_name = i),
          (u.conversion_event_cvr = l),
          (u.message = s),
          u),
      });
    }
    function D(e, t, n) {
      var o;
      r("AdsInterfacesLogger").logOnce({
        eventName: "lead_gen_offsite_CLO_no_pixel_toast_is_visible",
        data:
          ((o = {}),
          (o.campaign_id = t),
          (o.campaign_group_id = e),
          (o.accountid = n),
          o),
      });
    }
    function x(e, t, n, o) {
      var a;
      r("AdsInterfacesLogger").log({
        eventName: "lead_gen_offsite_CLO_pixel_selected",
        data:
          ((a = {}),
          (a.campaign_id = t),
          (a.campaign_group_id = e),
          (a.accountid = n),
          (a.pixel_id = o),
          a),
      });
    }
    function $(e) {
      return (e == null ? void 0 : e.offsite_clo_signal_status) === 4
        ? "defaulting"
        : (e == null ? void 0 : e.offsite_clo_sticky_default_eligible) === !0
          ? "sticky_defaulting"
          : null;
    }
    function P(e, t, n) {
      var o;
      r("AdsInterfacesLogger").logOnce({
        eventName: "lead_gen_offsite_CLO_default",
        data:
          ((o = {}), (o.campaign_id = e), (o.accountid = t), (o.source = n), o),
      });
    }
    var N = null;
    function M(e) {
      N = e;
    }
    function w(e, t, n) {
      N == null || n !== "clo" || P(e, t, N);
    }
    ((l.canSeeOffsiteCLO = c),
      (l.canSeeOffsiteCLODisabledConversionEventsMessage = d),
      (l.canSeeOffsiteCLOEventReordering = m),
      (l.disabledConversionEvents = p),
      (l.OFFSITE_CLO_EVENTS_LOOKBACK_WINDOW_DAYS = _),
      (l.HighCvrEventGroupId = f),
      (l.VeryLowCvrEventGroupId = g),
      (l.EventMismatchGroupId = h),
      (l.getConversionEventQualityGroup = y),
      (l.getOffsiteCLOEventSignals = C),
      (l.getDisabledMessageForOffsitePixels = b),
      (l.isOffsiteCLOEligible = v),
      (l.isOffsiteGACLOEligible = S),
      (l.getOffsiteCLOBidDisabledHelpText = R),
      (l.isOffsiteCLOSelected = L),
      (l.logOffsiteCampaignPublished = E),
      (l.logLeadAdsQualityVolumeSettingPublished = k),
      (l.logOffsiteCLOCheckboxRendered = I),
      (l.logOffsiteCLOEventSelected = T),
      (l.logOffsiteCLONoPixelToastRendered = D),
      (l.logOffsiteCLOPixelSelected = x),
      (l.getOffsiteCLOAccountDefaultSource = $),
      (l.logOffsiteCLODefault = P),
      (l.markCreateFlowOffsiteCLODefault = M),
      (l.attributeCreateFlowOffsiteCLODefault = w));
  },
  226,
);
