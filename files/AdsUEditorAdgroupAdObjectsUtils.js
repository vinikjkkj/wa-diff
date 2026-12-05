__d(
  "AdsUEditorAdgroupAdObjectsUtils",
  [
    "AdCampaignDestination",
    "AdsAPIAdgroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAssetFeedUtils",
    "AdsAutomaticFlowUtils",
    "AdsCTVCompatibilityUtils",
    "AdsCreativeFlexAssetUtils",
    "AdsLocalUtils",
    "AdsODAXUtils",
    "AdsOfferState",
    "AdsPromotedObjectAppUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupCreativeFormat",
    "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
    "AdsUEditorCampaignAdObjectsUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUIMediaFormatUtils",
    "CreativeAssetGroupsFlowSafeUtils",
    "adsCampaignGetOfferStateType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n =
        r("adsCampaignGetOfferStateType")(e.campaign) ===
        r("AdsOfferState").HAS_OFFER;
      if (n) return !1;
      var o = h(e, t, !1),
        a = o.creativeFormat,
        i = o.objective,
        l = o.promotedObjectType;
      switch (a) {
        case r("AdsUEditorAdgroupCreativeFormat").SINGLE_IMAGE:
        case r("AdsUEditorAdgroupCreativeFormat").CANVAS:
          break;
        default:
          return !1;
      }
      return m(e.adgroup, t) ? !1 : f(e, i, l);
    }
    function s(e, t) {
      var n =
        r("adsCampaignGetOfferStateType")(e.campaign) ===
        r("AdsOfferState").HAS_OFFER;
      if (n) return !1;
      var o = h(e, t, !1),
        a = o.creativeFormat,
        i = o.objective,
        l = o.promotedObjectType;
      return a !== r("AdsUEditorAdgroupCreativeFormat").SINGLE_VIDEO
        ? !1
        : g(e, i, l);
    }
    function u(e, t) {
      return (
        o("AdsCreativeFlexAssetUtils").getMultiMediaAssetsOfTypeAndSource(
          e,
          t,
          "multi_media",
        ).length > 0
      );
    }
    function c(e) {
      var t,
        n = e.adgroup,
        a = e.campaign;
      return (
        r("adsCampaignGetOfferStateType")(a) === r("AdsOfferState").HAS_OFFER ||
        ((t = n.creative) == null ? void 0 : t.media_type) ===
          "INSTAGRAM_LIVE_VIDEO" ||
        o("AdsAPICampaignRecordUtils").isScheduledLiveVideoAd(a) ||
        o("AdsAPICampaignRecordUtils").isInstagramLiveVideoAd(a) ||
        o(
          "CreativeAssetGroupsFlowSafeUtils",
        ).isFormatCreativeAssetGroupsFromAdgroupRecord(n) ||
        o("AdsCTVCompatibilityUtils").isCTVPlacementSelected(a)
      );
    }
    function d(e, t) {
      var n =
        (t === r("AdsUEditorAdgroupCreativeFormat").SINGLE_IMAGE ||
          t === r("AdsUEditorAdgroupCreativeFormat").CANVAS) &&
        o("AdsAutomaticFlowUtils").isSingleImageFormat(e);
      return (
        n ||
        (o("AdsAutomaticFlowUtils").isStaticSingleImageOrVideoFormat(e) &&
          u(e, "images"))
      );
    }
    function m(e, t) {
      var n = !t && o("AdsAutomaticFlowUtils").isStaticSingleVideoFormat(e);
      return (
        n ||
        (o("AdsAutomaticFlowUtils").isStaticSingleImageOrVideoFormat(e) &&
          u(e, "videos"))
      );
    }
    function p(e, t) {
      if (c(e)) return !1;
      var n = h(e, t, !1),
        r = n.creativeFormat,
        o = n.objective,
        a = n.promotedObjectType,
        i = e.adgroup;
      return !d(i, r) || m(i, t) ? !1 : f(e, o, a);
    }
    function _(e, t) {
      if (c(e)) return !1;
      var n = h(e, t, !1),
        r = n.creativeFormat,
        o = n.objective,
        a = n.promotedObjectType,
        i = e.adgroup;
      return !m(i, t) || d(i, r) ? !1 : g(e, o, a);
    }
    function f(e, t, n) {
      var a = o("AdsPromotedObjectAppUtils").isAppType(n),
        i = o("AdsAssetFeedUtils").isAdgroupUsingAssetFeedFromRecord(e.adgroup),
        l = o("AdsAPIAdgroupRecordUtils").isTemplateCreative(e.adgroup);
      switch (t) {
        case r("AdsAPIObjectives").BRAND_AWARENESS:
        case r("AdsAPIObjectives").CANVAS_APP_INSTALLS:
        case r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").PAGE_LIKES:
        case r("AdsAPIObjectives").POST_ENGAGEMENT:
        case r("AdsAPIObjectives").REACH:
        case o("AdsLocalUtils").isLocalObjectiveSwitch(t):
          return !0;
        case r("AdsAPIObjectives").APP_INSTALLS:
        case r("AdsAPIObjectives").CONVERSIONS:
        case r("AdsAPIObjectives").LINK_CLICKS:
        case r("AdsAPIObjectives").MOBILE_APP_INSTALLS:
          return !!(!l || i || a);
        case r("AdsAPIObjectives").LEAD_GENERATION:
          return !l;
        default:
          return !1;
      }
    }
    function g(e, t, n) {
      var a = o("AdsPromotedObjectAppUtils").isAppType(n),
        i = o("AdsAssetFeedUtils").isAdgroupUsingAssetFeedFromRecord(e.adgroup),
        l = o("AdsAPIAdgroupRecordUtils").isTemplateCreative(e.adgroup);
      switch (t) {
        case r("AdsAPIObjectives").BRAND_AWARENESS:
        case r("AdsAPIObjectives").CANVAS_APP_INSTALLS:
        case r("AdsAPIObjectives").MOBILE_APP_ENGAGEMENT:
        case r("AdsAPIObjectives").PAGE_LIKES:
        case r("AdsAPIObjectives").POST_ENGAGEMENT:
        case r("AdsAPIObjectives").REACH:
        case r("AdsAPIObjectives").VIDEO_VIEWS:
        case o("AdsLocalUtils").isLocalObjectiveSwitch(t):
          return !0;
        case r("AdsAPIObjectives").APP_INSTALLS:
        case r("AdsAPIObjectives").CONVERSIONS:
        case r("AdsAPIObjectives").LINK_CLICKS:
        case r("AdsAPIObjectives").MOBILE_APP_INSTALLS:
          return !!(!l || i || a);
        case r("AdsAPIObjectives").LEAD_GENERATION:
          return !l;
        default:
          return !1;
      }
    }
    function h(e, t, n) {
      var a,
        i = o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective(e),
        l = o("AdsUEditorCampaignAdObjectsUtils").getPromotedObjectType(e),
        s = y(e, t);
      (s === r("AdsUEditorAdgroupCreativeFormat").INSTAGRAM_LIVE_VIDEO &&
        (l = r("AdsPromotedObjectTypes").LIVE_VIDEO),
        n &&
          s === r("AdsUEditorAdgroupCreativeFormat").ACO &&
          (s = r("AdsUEditorAdgroupCreativeFormat").CAROUSEL));
      var u = o("AdsODAXUtils").maybeTranslateObjective(
        i,
        l,
        e.campaign.optimization_goal,
      );
      return {
        creativeFormat: s,
        objective: u,
        promotedObjectType: l,
        destinationType:
          (a = e.campaign.destination_type) != null
            ? a
            : r("AdCampaignDestination").UNDEFINED,
      };
    }
    function y(e, t) {
      var n,
        a,
        i = e.adgroup,
        l = e.campaign;
      return ((n = i.creative) == null ? void 0 : n.media_type) ===
        "INSTAGRAM_LIVE_VIDEO"
        ? r("AdsUEditorAdgroupCreativeFormat").INSTAGRAM_LIVE_VIDEO
        : ((a = i.creative) == null ? void 0 : a.media_type) ===
              "SCHEDULED_LIVE_VIDEO" ||
            o("AdsAPICampaignRecordUtils").isScheduledLiveVideoAd(l)
          ? r("AdsUEditorAdgroupCreativeFormat").SCHEDULED_LIVE_VIDEO
          : o("AdsAPICampaignRecordUtils").isInstagramLiveVideoAd(l)
            ? r("AdsUEditorAdgroupCreativeFormat").INSTAGRAM_LIVE_VIDEO
            : o("AdsAPIAdgroupRecordUtils").isExistingPostAd(i)
              ? r("AdsUEditorAdgroupCreativeFormat").EXISTING_POST
              : o(
                    "CreativeAssetGroupsFlowSafeUtils",
                  ).isFormatCreativeAssetGroupsFromAdgroupRecord(i)
                ? r("AdsUEditorAdgroupCreativeFormat").CREATIVE_ASSET_GROUPS
                : o("AdsCTVCompatibilityUtils").isCTVPlacementSelected(l)
                  ? r("AdsUEditorAdgroupCreativeFormat").CTV
                  : v(e, t);
    }
    function C(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          var t,
            n,
            r = e.adgroup,
            o = e.campaign;
          return (
            ((t = r.creative) == null ? void 0 : t.media_type) ===
              "SCHEDULED_LIVE_VIDEO" &&
            ((n = o.live_video_ad_campaign_config) == null
              ? void 0
              : n.live_cadence) === "MULTIPLE_LIVES"
          );
        })
      );
    }
    function b(e) {
      var t = e.campaign,
        n = e.campaignGroup,
        r = o(
          "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
        ).getAdgroupSpecPathPlugin(e);
      return { campaign: t, campaignGroup: n, specPlugin: r };
    }
    function v(e, t) {
      var n = o(
        "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
      ).getAdgroupSpecPathPlugin(e);
      return o("AdsUIMediaFormatUtils").getUIFormat(e.adgroup, n, t);
    }
    ((l.canDuplicateByImages = e),
      (l.canDuplicateByVideos = s),
      (l.canDuplicateByImagesCST = p),
      (l.canDuplicateByVideosCST = _),
      (l.getCommonAdgroupEditorPivots = h),
      (l.getCreativeFormat = y),
      (l.areAllFacebookMultipleLiveAds = C),
      (l.getParentAdObjectsExtraData = b),
      (l.getUIMediaFormat = v));
  },
  98,
);
