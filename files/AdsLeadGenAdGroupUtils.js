__d(
  "AdsLeadGenAdGroupUtils",
  [
    "fbt",
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupSemanticFields",
    "AdsLearnMore.react",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupMarketingMessagesMessageOnlyUtils",
    "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
    "ImmutableMapWithV4Types",
    "adsConvertAdObjectRecordToPlainJS",
    "immutable",
    "qex",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "1438863853809586",
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ "");
    function y() {
      return s._(/*BTDS*/ "", [
        s._param(
          "Learn more",
          u.jsx(r("AdsLearnMore.react"), {
            cmsID: c,
            label: s._(/*BTDS*/ ""),
            source: "ads_manager_context_preview_learn_more",
          }),
        ),
      ]);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    var C = s._(/*BTDS*/ ""),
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
      x = s._(/*BTDS*/ "");
    function $() {
      return s._(/*BTDS*/ "");
    }
    $.displayName = $.name + " [from " + i.id + "]";
    var P = "0";
    function N(e, t, n) {
      var o,
        a = e.destination_type,
        i = r("AdsAdgroupSemanticFields").callToActionValue.get(n, t),
        l =
          (i == null ? void 0 : i.get("lead_gen_form_id")) ||
          ((o = r("AdsAdgroupRecordAccessors").creative) == null ||
          (o = o.call_to_action) == null ||
          (o = o.value) == null
            ? void 0
            : o.lead_gen_form_id.get(t));
      if (
        a === r("AdCampaignDestination").WEBSITE_AND_LEAD_FORM ||
        (l != null && l !== "")
      )
        return !0;
      var s = r("AdsAdgroupSemanticFields").callToAction.get(n, t);
      return s === void 0 || !(s instanceof r("immutable").List)
        ? !1
        : s.some(function (e) {
            var t = e.get("value");
            if (t == null || !(t instanceof r("ImmutableMapWithV4Types")))
              return !1;
            var n = t.get("lead_gen_form_id");
            return n != null && n !== "";
          });
    }
    function M(e, t) {
      if (
        o(
          "AdsUEditorAdgroupMarketingMessagesMessageOnlyUtils",
        ).isAdAccountEligibleForMarketingMessagesMessageOnly()
      ) {
        var n =
            r("qex")._("3278") === !0
              ? t
              : r("adsConvertAdObjectRecordToPlainJS")(t),
          a = n.targeting,
          i = o(
            "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
          ).hasOnlyMarketingMessagesTargeting(a);
        if (i) return !1;
      }
      var l = z(!1);
      return (
        (e === o("AdsAPIObjectives").OUTCOME_LEADS && U(t)) ||
        (!l &&
          (e === o("AdsAPIObjectives").LINK_CLICKS ||
            e === o("AdsAPIObjectives").OUTCOME_SALES))
      );
    }
    function w(e, t) {
      return (
        (e === o("AdsAPIObjectives").OUTCOME_LEADS ||
          e === o("AdsAPIObjectives").OUTCOME_SALES) &&
        A(t)
      );
    }
    function A(e) {
      return (
        e.destination_type === r("AdCampaignDestination").WEBSITE_AND_LEAD_FORM
      );
    }
    function F() {
      return !0;
    }
    function O() {
      return s._(/*BTDS*/ "", [
        s._param(
          "Learn more",
          u.jsx(r("AdsLearnMore.react"), {
            cmsID: c,
            label: s._(/*BTDS*/ ""),
            source: "ads_manager_context_preview_learn_more",
          }),
        ),
      ]);
    }
    O.displayName = O.name + " [from " + i.id + "]";
    function B() {
      return null;
    }
    function W(e, t) {
      return !!(
        (e.destination_type ===
          r("AdCampaignDestination").WEBSITE_AND_LEAD_FORM &&
          (t === r("AdsPromotedObjectTypes").PIXEL ||
            t === r("AdsPromotedObjectTypes").WEBSITE_AND_INSTANT_FORM)) ||
        (e.destination_type ===
          r("AdCampaignDestination").WEBSITE_AND_PHONE_CALL &&
          q(t))
      );
    }
    function q(e) {
      return (
        e === r("AdsPromotedObjectTypes").PIXEL ||
        e === r("AdsPromotedObjectTypes").WEBSITE
      );
    }
    function U(e) {
      return (
        e.optimization_goal !== r("AdsAPIOptimizationGoals").LEAD_GENERATION &&
        e.optimization_goal !== r("AdsAPIOptimizationGoals").QUALITY_LEAD
      );
    }
    function V(e) {
      var t,
        n,
        o,
        a,
        i,
        l,
        s =
          (t = r("AdsAdgroupRecordAccessors").creative) == null ||
          (t = t.object_story_spec) == null ||
          (t = t.link_data) == null ||
          (t = t.call_to_action) == null ||
          (t = t.value) == null ||
          (t = t.lead_gen_form_id) == null
            ? void 0
            : t.delete(e);
      ((s =
        (n = r("AdsAdgroupRecordAccessors").creative) == null ||
        (n = n.call_to_action) == null ||
        (n = n.value) == null ||
        (n = n.lead_gen_form_id) == null
          ? void 0
          : n.delete(s)),
        (s =
          (o = r("AdsAdgroupRecordAccessors").creative) == null ||
          (o = o.object_story_spec) == null ||
          (o = o.video_data) == null ||
          (o = o.call_to_action) == null ||
          (o = o.value) == null ||
          (o = o.lead_gen_form_id) == null
            ? void 0
            : o.delete(s)),
        (s =
          (a = r("AdsAdgroupRecordAccessors").creative) == null ||
          (a = a.object_story_spec) == null ||
          (a = a.template_data) == null ||
          (a = a.call_to_action) == null ||
          (a = a.value) == null ||
          (a = a.lead_gen_form_id) == null
            ? void 0
            : a.delete(s)));
      var u =
        (i = s.creative) == null || (i = i.object_story_spec) == null
          ? void 0
          : i.link_data;
      if (u && u.child_attachments != null) {
        var c = u.child_attachments.map(function (e) {
          return e.deleteIn(["call_to_action", "value", "lead_gen_form_id"]);
        });
        s = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.child_attachments.set(c, s);
      }
      var d =
        (l = s.creative) == null || (l = l.asset_feed_spec) == null
          ? void 0
          : l.call_to_actions;
      if (d) {
        var m;
        s =
          (m = r("AdsAdgroupRecordAccessors").creative) == null ||
          (m = m.asset_feed_spec) == null
            ? void 0
            : m.call_to_actions.delete(s);
      }
      return s;
    }
    function H(e) {
      var t = r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.f2_md_website_entry_point.is_l1_entry_point_enabled.get(
        e,
      );
      if (t !== !0) return e;
      var n = V(e);
      return (
        (n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.f2_md_website_entry_point.is_l1_entry_point_enabled.set(
          !1,
          n,
        )),
        r("AdsAdgroupRecordAccessors").is_f2_md_website_entry_point.set(!1, n)
      );
    }
    function G(e) {
      var t,
        n =
          (t = e.creative) == null ||
          (t = t.object_story_spec) == null ||
          (t = t.link_data) == null ||
          (t = t.call_to_action) == null ||
          (t = t.value) == null
            ? void 0
            : t.lead_gen_form_id;
      if (n == null) {
        var o,
          a =
            (o = e.creative) == null || (o = o.asset_feed_spec) == null
              ? void 0
              : o.call_to_actions;
        if (a != null)
          for (var i of a) {
            var l,
              s = i instanceof r("immutable").Map ? i.toJS() : i;
            n = (l = s.value) == null ? void 0 : l.lead_gen_form_id;
            break;
          }
      }
      if (n == null) {
        var u;
        n =
          (u = e.creative) == null ||
          (u = u.call_to_action) == null ||
          (u = u.value) == null
            ? void 0
            : u.lead_gen_form_id;
      }
      if (n == null) {
        var c;
        n =
          (c = e.creative) == null ||
          (c = c.object_story_spec) == null ||
          (c = c.template_data) == null ||
          (c = c.call_to_action) == null ||
          (c = c.value) == null
            ? void 0
            : c.lead_gen_form_id;
      }
      return n;
    }
    function z(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5008") === !0 : r("qex")._("5009") === !0
      );
    }
    ((l.FORM_EXTENSION_HELP_TEXT_TITLE_NEW = d),
      (l.CONVERSION_VALUE_RULES_GUIDANCE_CARD_TITLE = m),
      (l.WEBSITE_AND_INSTANT_FORM_UPSELL_TITLE = p),
      (l.WEBSITE_AND_INSTANT_FORM_NAME = _),
      (l.WEBSITE_AND_INSTANT_FORM_MFR_TABLE_LABEL = f),
      (l.WEBSITE_AND_INSTANT_FORM_MFR_TABLE_HEADER = g),
      (l.WEBSITE_AND_INSTANT_FORM_MFR_TABLE_PRIMARY_BUTTON_LABEL = h),
      (l.WEBSITE_AND_INSTANT_FORM_MFR_TABLE_DESCRIPTION = y),
      (l.WEBSITE_AND_INSTANT_FORM_UPSELL_BODY_1 = C),
      (l.WEBSITE_AND_INSTANT_FORM_UPSELL_TOOLTIP = b),
      (l.WEBSITE_AND_CALLS_UPSELL_NAME = v),
      (l.WEBSITE_AND_CALLS_UPSELL_TITLE = S),
      (l.WEBSITE_AND_CALLS_UPSELL_BODY = R),
      (l.WEBSITE_AND_CALLS_UPSELL_OUTCOME_LIFT_TEXT = L),
      (l.WEBSITE_AND_CALLS_UPSELL_TOOLTIP_BODY = E),
      (l.WEBSITE_AND_CALLS_UPSELL_SUCCESS_TOAST_BODY = k),
      (l.WEBSITE_AND_CALLS_UPSELL_MFR_TABLE_LABEL = I),
      (l.WEBSITE_AND_CALLS_UPSELL_MFR_TABLE_HEADER = T),
      (l.WEBSITE_AND_CALLS_UPSELL_MFR_TABLE_PRIMARY_BUTTON_LABEL = D),
      (l.WEBSITE_AND_CALLS_UPSELL_MFR_TABLE_SUGGESTED_CONVERSION_LOCATION = x),
      (l.WEBSITE_AND_CALLS_UPSELL_MFR_TABLE_DESCRIPTION = $),
      (l.FORM_EXTENSION_LEAD_FORM_ID_PLACEHOLDER = P),
      (l.isLeadGenFormEnabled = N),
      (l.isLeadGenFormExtensionEnabled = M),
      (l.isLeadGenFormMultiDestinationEnabled = w),
      (l.isLeadGenF2MultiDestinationCampaign = A),
      (l.isLeadGenF2MultiDestinationEligible = F),
      (l.getConversionValueRulesGuidanceMessage = O),
      (l.getConversionValueRulesTooltipMessage = B),
      (l.isF2MultiDestinationKeepOriginalAdgroup = W),
      (l.isWebsiteAndCallsKeepOriginalAdgroupSource = q),
      (l.isLeadGenFormExtensionCampaign = U),
      (l.clearLeadGenFormId = V),
      (l.clearF2MDWebsiteEntryPointOptIn = H),
      (l.getLeadGenFormId = G),
      (l.shouldDisableFormExtension = z));
  },
  226,
);
