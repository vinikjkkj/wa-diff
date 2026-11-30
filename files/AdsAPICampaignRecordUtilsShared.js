__d(
  "AdsAPICampaignRecordUtilsShared",
  [
    "AdCampaignDestination",
    "AdsAPIAdgroupRecordUtilsShared",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAppUtilsShared",
    "AdsManagerIGLoginUtils",
    "AdsPromotedObjectTypes",
    "AdsPromotedObjectUtilsShared",
    "AdsUnifiedProfileVisitUtils",
    "ODS",
    "adsConvertAdObjectRecordToPlainJS",
    "cr:13711",
    "cr:4119",
    "gkx",
    "immutable",
    "isTruthy",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = (m = r("immutable")).Map(
        ((c = {}),
        (c[r("AdsAPIObjectives").OUTCOME_LEADS] = m.Map(
          ((e = {}),
          (e[(p = r("AdCampaignDestination")).LEAD_FROM_IG_DIRECT] = (_ = r(
            "AdsPromotedObjectTypes",
          )).LEAD_FROM_IG_DIRECT),
          (e[p.LEAD_FORM_MESSENGER] = _.LEAD_FORM_MESSENGER),
          (e[p.WEBSITE_AND_LEAD_FORM] = _.WEBSITE_AND_INSTANT_FORM),
          (e[p.ON_AD] = _.ON_AD),
          (e[p.PHONE_CALL] = _.PHONE_CALL),
          (e[p.WEBSITE_AND_PHONE_CALL] = _.WEBSITE_AND_PHONE_CALL),
          e),
        )),
        (c[r("AdsAPIObjectives").OUTCOME_ENGAGEMENT] = m.Map(
          ((s = {}),
          (s[p.ON_PAGE] = _.PAGE),
          (s[p.ON_POST] = _.POST),
          (s[p.ON_VIDEO] = _.VIDEO),
          (s[p.ON_EVENT] = _.EVENT),
          (s[p.ON_GROUP] = _.GROUP),
          (s[p.ON_REMINDER] = _.REMINDER),
          (s[p.IMAGINE] = _.IMAGINATION),
          (s[p.INSTAGRAM_PROFILE_AND_FACEBOOK_PAGE] = _.IG_PROFILE_AND_FB_PAGE),
          (s[p.INSTAGRAM_PROFILE] = _.IG_PROFILE_AND_FB_PAGE),
          (s[p.FACEBOOK_PAGE] = _.IG_PROFILE_AND_FB_PAGE),
          s),
        )),
        (c[r("AdsAPIObjectives").LINK_CLICKS] = m.Map(
          ((u = {}),
          (u[p.ON_GROUP] = _.GROUP),
          (u[p.WEBSITE_IN_STORE] = _.WEBSITE_AND_IN_STORE),
          (u[p.WEBSITE_AND_PHONE_CALL] = _.WEBSITE_AND_PHONE_CALL),
          u),
        )),
        c),
      );
    function g(e, t, n, a, i) {
      a === void 0 && (a = null);
      var l = r("qex")._("3278") === !0,
        s = k(
          e,
          t,
          l || n == null ? n : r("adsConvertAdObjectRecordToPlainJS")(n),
          a,
          i,
          l,
        );
      return (
        (d || (d = o("ODS"))).bumpEntityKey(
          8796,
          "promoted_object_type",
          "AdsAPICampaignRecordUtilsShared.js." + s,
        ),
        s
      );
    }
    function h(e, t, n) {
      var r;
      if (e == null) return null;
      if (Array.isArray(e)) {
        var o;
        return (o = e[0]) == null ? void 0 : o[t];
      }
      return n ? ((r = e.first()) == null ? void 0 : r.get(t)) : null;
    }
    function y(e, t, n) {
      return e == null ||
        (t !== r("AdsAPIObjectives").CONVERSIONS &&
          t !== r("AdsAPIObjectives").OUTCOME_SALES)
        ? null
        : h(e.offline, "offline_conversion_data_set_id", n) != null
          ? r("gkx")("19547") && e.offline != null && e.pixel == null
            ? r("AdsPromotedObjectTypes").IN_STORE
            : h(e.app, "application_id", n) != null
              ? r("AdsPromotedObjectTypes").WEBSITE_APP_AND_IN_STORE
              : r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE
          : h(e.onsite, "onboarding_state", n) == null
            ? r("AdsPromotedObjectTypes").WEB_AND_APP
            : null;
    }
    function C(e, t, a, i) {
      var l, s;
      if (
        (a === r("AdCampaignDestination").MESSENGER ||
          a ===
            r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_MESSENGER ||
          a ===
            r("AdCampaignDestination")
              .MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP ||
          a === r("AdCampaignDestination").MESSAGING_MESSENGER_WHATSAPP) &&
        t !== r("AdsAPIObjectives").PRODUCT_CATALOG_SALES &&
        t !== r("AdsAPIObjectives").STORE_VISITS
      )
        return r("AdsPromotedObjectTypes").MESSENGER;
      if (
        a === r("AdCampaignDestination").WHATSAPP ||
        a === r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP
      )
        return r("AdsPromotedObjectTypes").WHATSAPP;
      if (a === r("AdCampaignDestination").INSTAGRAM_DIRECT)
        return r("AdsPromotedObjectTypes").INSTAGRAM;
      var u =
        i &&
        (l = o("AdsAPIAdgroupRecordUtilsShared").isExistingPostAdForCTXMD(i)) !=
          null
          ? l
          : !1;
      if (
        (i == null ||
        (s = i.creative) == null ||
        (s = s.asset_feed_spec) == null ||
        (s = s.additional_data) == null
          ? void 0
          : s.is_click_to_message) === !0 &&
        (a == null || a === r("AdCampaignDestination").UNDEFINED) &&
        !u
      )
        return r("AdsPromotedObjectTypes").MESSENGER;
      if (a === r("AdCampaignDestination").INSTAGRAM_PROFILE) {
        if (r("qex")._("5442"))
          return r("AdsPromotedObjectTypes").IG_PROFILE_AND_FB_PAGE;
        var c = o("AdsManagerIGLoginUtils").getIsIGLogin(e);
        return o(
          "AdsUnifiedProfileVisitUtils",
        ).getIsEligibleForUnifiedProfileVisits(c)
          ? r("AdsPromotedObjectTypes").IG_PROFILE_AND_FB_PAGE
          : r("AdsPromotedObjectTypes").INSTAGRAM_PROFILE;
      }
      return o(
        "AdsUnifiedProfileVisitUtils",
      ).getUnifiedProfileVisitsDestinationContainsFB(a) ||
        (a === r("AdCampaignDestination").ON_PAGE &&
          n("cr:13711") != null &&
          n("cr:13711").isAccountEligibleForProfileAndPageEngagement())
        ? r("AdsPromotedObjectTypes").IG_PROFILE_AND_FB_PAGE
        : a === r("AdCampaignDestination").INSTAGRAM_LIVE ||
            a === r("AdCampaignDestination").FACEBOOK_LIVE ||
            a === r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE
          ? r("AdsPromotedObjectTypes").LIVE_VIDEO
          : a === r("AdCampaignDestination").PHONE_CALL
            ? r("AdsPromotedObjectTypes").PHONE_CALL
            : a === r("AdCampaignDestination").WEBSITE_AND_MESSAGES
              ? r("AdsPromotedObjectTypes").WEBSITE_AND_MESSAGES
              : a === r("AdCampaignDestination").WEBSITE_AND_PHONE_CALL
                ? r("AdsPromotedObjectTypes").WEBSITE_AND_PHONE_CALL
                : a === r("AdCampaignDestination").WEBSITE_AND_LEAD_FORM
                  ? r("AdsPromotedObjectTypes").WEBSITE_AND_INSTANT_FORM
                  : null;
    }
    function b(e, t, o, a, i) {
      var l,
        s =
          t == null
            ? !1
            : (l = n("cr:4119").resolve({ objective: t })) == null
              ? void 0
              : l.isProductSetAsOfflineConversionSetProxySupported(e);
      return a === void 0 &&
        o !== r("AdsAPIOptimizationGoals").OFFLINE_CONVERSIONS
        ? !1
        : i == null
          ? !0
          : r("isTruthy")(s);
    }
    function v(e, t, n) {
      var o;
      if (
        (e == null ? void 0 : e.product_set_id) != null &&
        t === r("AdsAPIObjectives").OUTCOME_LEADS &&
        (n === r("AdCampaignDestination").ON_AD ||
          n === r("AdCampaignDestination").LEAD_FORM_MESSENGER)
      )
        return r("AdsPromotedObjectTypes").PRODUCT_SET;
      if (
        (e == null ? void 0 : e.place_page_set_id) != null &&
        t === r("AdsAPIObjectives").OUTCOME_AWARENESS
      )
        return r("AdsPromotedObjectTypes").PLACE_PAGE_SET_ID;
      var a =
        n == null || t == null || (o = f.get(t)) == null ? void 0 : o.get(n);
      return a || null;
    }
    function S(e, t, n, a, i, l) {
      (a === void 0 && (a = null), l === void 0 && (l = !1));
      var s = n == null ? void 0 : n.destination_type,
        u = C(e, t, s, i);
      if (u != null) return u;
      var c = n == null ? void 0 : n.promoted_object,
        d = v(c, t, s);
      if (d != null) return d;
      if (c == null)
        return a != null
          ? a
          : o("AdsPromotedObjectUtilsShared").getDefaultPromotedObjectType(t);
      var m = c.product_set_id,
        p = r("isTruthy")(m),
        _ = r("isTruthy")(c.variation);
      if (
        p &&
        _ &&
        (t === r("AdsAPIObjectives").OUTCOME_SALES ||
          t === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES)
      )
        return r("AdsPromotedObjectTypes").PRODUCT_SET;
      var f = y(c.omnichannel_object, t, l);
      if (f != null) return f;
      var g = c.object_store_url;
      if (o("AdsAppUtilsShared").isFacebookDesktopURL(g))
        return r("AdsPromotedObjectTypes").CANVAS_APP;
      var h = c.application_id;
      if (h != null || g != null)
        return m != null && c.pixel_id != null
          ? r("AdsPromotedObjectTypes").WEB_AND_APP
          : r("AdsPromotedObjectTypes").MOBILE_APP;
      if (
        (t === r("AdsAPIObjectives").CONVERSIONS ||
          t === r("AdsAPIObjectives").OUTCOME_SALES) &&
        s === r("AdCampaignDestination").DONATION &&
        r("gkx")("1495")
      )
        return r("AdsPromotedObjectTypes").DONATION;
      var S = c.pixel_id,
        R = c.custom_conversion_id;
      return r("isTruthy")(S) ||
        r("isTruthy")(R) ||
        (r("isTruthy")(m) && t === r("AdsAPIObjectives").CONVERSIONS)
        ? r("AdsPromotedObjectTypes").PIXEL
        : m !== void 0 && t === r("AdsAPIObjectives").LINK_CLICKS
          ? r("AdsPromotedObjectTypes").WEBSITE
          : b(
                e,
                t,
                n == null ? void 0 : n.optimization_goal,
                c.offline_conversion_data_set_id,
                m,
              )
            ? r("AdsPromotedObjectTypes").OFFLINE_EVENT_SET
            : m != null && !o("AdsAppUtilsShared").isAppInstall(t)
              ? r("AdsPromotedObjectTypes").PRODUCT_SET
              : s === r("AdCampaignDestination").LEAD_FORM_MESSENGER
                ? r("AdsPromotedObjectTypes").LEAD_FORM_MESSENGER
                : s === r("AdCampaignDestination").LEAD_FROM_IG_DIRECT
                  ? r("AdsPromotedObjectTypes").LEAD_FROM_IG_DIRECT
                  : s === r("AdCampaignDestination").WHATSAPP_CHANNEL
                    ? r("AdsPromotedObjectTypes").WHATSAPP_CHANNEL
                    : a != null
                      ? a
                      : o(
                          "AdsPromotedObjectUtilsShared",
                        ).getDefaultPromotedObjectType(t);
    }
    function R(e) {
      return E(e) != null || L(e) != null;
    }
    function L(e) {
      var t,
        n =
          r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e);
      return (t = n.targeting) == null ||
        (t = t.subscriber_universe) == null ||
        (t = t.whatsapp_subscriber_source) == null
        ? void 0
        : t.id;
    }
    function E(e) {
      var t,
        n =
          r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e);
      return (t = n.targeting) == null ||
        (t = t.subscriber_universe) == null ||
        (t = t.whatsapp_subscriber_pool) == null
        ? void 0
        : t.id;
    }
    function k(e, t, n, r, o, a) {
      var i;
      (r === void 0 && (r = null), a === void 0 && (a = !1));
      var l =
          n == null || (i = n.promoted_object) == null
            ? void 0
            : i.full_funnel_objective,
        s = S(e, l || t, n, r, o, a);
      return s;
    }
    var I = {
      NONE: "none_full_funnel",
      AWARENESS: "full_funnel_awareness",
      SALES: "full_funnel_sales",
    };
    ((l.getPromotedObjectType = g),
      (l.getIsWhatsAppMarketingMessagesActiveByDefault = R),
      (l.FullFunnelNamingTemplateStates = I));
  },
  98,
);
