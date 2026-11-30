__d(
  "AdsPlacementReducerUtils",
  [
    "AdsAPIDevicePlatform",
    "AdsCampaignRawSpecUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsPlacementAPISpecDefaultsUtils",
    "AdsPlacementAPISpecWriterUtils",
    "AdsPlacementConstants",
    "AdsPlacementSoftOptOutUtils",
    "AdsPlacementUtils",
    "AdsUserDeviceTypes",
    "AdsUserOSUtils",
    "FBLogger",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "adsPlacementAPISpecReaderIsActivePosition",
    "immutable",
    "isTruthy",
    "nullthrows",
    "objectEntries",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = r("AdsCampaignRecordAccessors").placement.set(
          r("immutable").fromJS(
            o(
              "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
            ).convertCampaignRecordToPlacementSpec(e),
          ),
          e,
        ),
        a = (t = e.saved_audience) == null ? void 0 : t.id;
      return (
        r("isTruthy")(a) &&
          (n = r("AdsCampaignRecordAccessors").saved_audience_id.set(a, n)),
        n
      );
    }
    function s(e, t) {
      var n = r("AdsCampaignRecordAccessors").placement_soft_opt_out.set(
        r("immutable").fromJS(t),
        e,
      );
      return n;
    }
    function u(e) {
      return e.withMutations(function (e) {
        o("AdsPlacementConstants").PLACEMENT_MOBILE_OPTIONS_FIELDS.forEach(
          function (t) {
            var n = r("nullthrows")(
              o("AdsPlacementConstants").PLACEMENT_FIELD_TO_AD_SET_PATHS.get(t),
            );
            e.deleteIn(n);
          },
        );
      });
    }
    function c(e) {
      return (
        e === "feed" ||
        e === "right_hand_column" ||
        e === "instant_article" ||
        e === "instream_video" ||
        e === "instream_reel" ||
        e === "group" ||
        e === "suggested_video" ||
        e === "marketplace" ||
        e === "story" ||
        e === "search" ||
        e === "video_feeds" ||
        e === "groups_feed" ||
        e === "facebook_groups" ||
        e === "jobs_browser" ||
        e === "story_sticker" ||
        e === "biz_disco_feed" ||
        e === "facebook_reels" ||
        e === "facebook_contextual_bundle" ||
        e === "facebook_reels_overlay" ||
        e === "profile_feed" ||
        e === "profile_reels" ||
        e === "notification"
      );
    }
    function d(e) {
      return e === "ctv_instream_video";
    }
    function m(e) {
      return (
        e === "status" ||
        e === "marketing_messages" ||
        e === "channel" ||
        e === "smb_marketing_messages"
      );
    }
    function p(e) {
      var t, n;
      return o("AdsMutators").chain(
        (n = r("AdsCampaignRecordAccessors")).targeting.publisher_platforms.set(
          (t = o("AdsPlacementAPISpecDefaultsUtils")).getPublisherPlatforms(e),
        ),
        n.targeting.facebook_positions.set(
          r("immutable").List(
            t
              .getPositionsForPlatformWithEligibility("facebook", e)
              .toArray()
              .filter(c),
          ),
        ),
        n.targeting.instagram_positions.set(
          t.getPositionsForPlatformWithEligibility("instagram", e),
        ),
        n.targeting.messenger_positions.set(
          t.getPositionsForPlatformWithEligibility("messenger", e),
        ),
        n.targeting.audience_network_positions.set(
          t.getPositionsForPlatformWithEligibility("audience_network", e),
        ),
        n.targeting.whatsapp_positions.set(
          r("immutable").List(
            t
              .getPositionsForPlatformWithEligibility("whatsapp", e)
              .toArray()
              .filter(m),
          ),
        ),
        n.targeting.streaming_services_positions.set(
          r("immutable").List(
            t
              .getPositionsForPlatformWithEligibility("streaming_services", e)
              .toArray()
              .filter(d),
          ),
        ),
      );
    }
    var _ = {
      facebook: "facebook_positions",
      instagram: "instagram_positions",
      messenger: "messenger_positions",
      audience_network: "audience_network_positions",
      whatsapp: "whatsapp_positions",
      streaming_services: "streaming_services_positions",
    };
    function f(e) {
      return r("objectEntries")(_).every(function (t) {
        var n,
          a,
          i,
          l = t[0],
          s = t[1],
          u = function (n) {
            return r("adsPlacementAPISpecReaderIsActivePosition")(e.spec, l, n);
          };
        if (
          o("AdsPlacementAPISpecDefaultsUtils")
            .getPositionsForPlatformWithEligibility(l, e)
            .every(u)
        )
          return !0;
        var c = o(
          "AdsPlacementAPISpecDefaultsUtils",
        ).getPositionsForPlatformWithEligibility(
          l,
          babelHelpers.extends({}, e, {
            spec: babelHelpers.extends({}, e.spec, ((n = {}), (n[s] = []), n)),
          }),
        );
        return (
          ((a =
            (i = e.spec) == null || (i = i[s]) == null ? void 0 : i.length) !=
          null
            ? a
            : 0) === c.size && c.every(u)
        );
      });
    }
    function g(e, t) {
      return p(t)(e);
    }
    function h(e, t, n) {
      var a = t
          ? r("immutable").List(t)
          : o("AdsPlacementAPISpecDefaultsUtils").getDevicePlatforms(n),
        i = r("AdsCampaignRecordAccessors").targeting.device_platforms.set(
          a.toList(),
          e,
        );
      t &&
        t.length === 1 &&
        t[0] === r("AdsAPIDevicePlatform").DESKTOP &&
        (i = u(i));
      var l = babelHelpers.extends({}, n, {
          spec: babelHelpers.extends({}, n.spec, {
            device_platforms: a.toJS(),
          }),
        }),
        s = g(
          i,
          babelHelpers.extends({}, l, {
            spec: babelHelpers.extends(
              {},
              l.spec,
              o(
                "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
              ).convertCampaignRecordToPlacementSpec(g(i, l)),
            ),
          }),
        );
      return o("AdsPlacementAPISpecWriterUtils").resetDevicesIfIneligible(
        s,
        n,
        !1,
      );
    }
    function y(e, t) {
      var n = e.targeting.user_os;
      if (
        (n && !r("immutable").List.isList(n) && (n = r("immutable").List(n)),
        !n || n.size !== 1)
      )
        return (
          r("FBLogger")("ads").mustfix(
            "Trying to set min version when device type is not defined or more than one is defined",
          ),
          e
        );
      var a = o("AdsUserOSUtils").splitUserOS(n.toJS()[0]);
      return r("AdsCampaignRecordAccessors").targeting.user_os.set(
        a.os == null
          ? r("immutable").List([null])
          : r("immutable").List([
              o("AdsUserOSUtils").toUserOSString(a.os, t, a.max_version),
            ]),
        e,
      );
    }
    function C(e, t) {
      var n,
        a = o("AdsPlacementAPISpecDefaultsUtils").getUserDeviceAndOS(t),
        i = a.userDevices,
        l = a.userOS,
        s = t === r("AdsUserDeviceTypes").DIRECT_INSTALL,
        u = o("AdsMutators").chain(
          (n = r("AdsCampaignRecordAccessors")).targeting.user_os.set(
            r("immutable").List(l),
          ),
          n.targeting.user_device.set(r("immutable").List(i)),
          n.targeting.excluded_user_device.set(r("immutable").List()),
          n.targeting.direct_install_devices.set(s),
        )(e);
      if (s) {
        var n, c;
        u = o("AdsMutators").chain(
          (n = r(
            "AdsCampaignRecordAccessors",
          )).targeting.instagram_positions.set((c = r("immutable")).List()),
          n.targeting.publisher_platforms.set(c.List(["facebook"])),
          n.targeting.facebook_positions.set(c.List(["feed"])),
          n.targeting.geo_locations.countries.set(c.List(["US"])),
          n.targeting.audience_network_positions.set(c.List()),
          n.targeting.whatsapp_positions.set(c.List()),
          n.targeting.messenger_positions.set(c.List()),
        )(u);
      }
      return u;
    }
    function b(t, n) {
      var a = r("AdsPlacementUtils").getAutomaticCampaignPlacement(n),
        i = e(o("AdsCampaignRawSpecUtils").setCampaignPlacement(t, a)),
        l = r("AdsCampaignRecordAccessors").placement_soft_opt_out.get(i);
      return l == null
        ? i
        : s(
            i,
            o(
              "AdsPlacementSoftOptOutUtils",
            ).convertPositionKeysToSoftOptOutPlacements(new Set()),
          );
    }
    function v(e, t) {
      var n, a;
      return o("AdsMutators").chain(
        (n = r("AdsCampaignRecordAccessors")).targeting.user_os.set(
          (a = r("immutable")).List(t.spec.user_os),
        ),
        n.targeting.excluded_user_device.set(
          a.List(t.spec.excluded_user_device),
        ),
        n.targeting.user_device.set(a.List(t.spec.user_device)),
        n.targeting.wireless_carrier.set(a.List(t.spec.wireless_carrier)),
      )(e);
    }
    function S(e, t) {
      return o("AdsMutators").chain(
        r(
          "AdsCampaignRecordAccessors",
        ).targeting.brand_safety_content_filter_levels.set(
          r("immutable").List(t.spec.brand_safety_content_filter_levels),
        ),
        r(
          "AdsCampaignRecordAccessors",
        ).targeting.excluded_publisher_list_ids.set(
          r("immutable").List(t.spec.excluded_publisher_list_ids),
        ),
        r(
          "AdsCampaignRecordAccessors",
        ).targeting.excluded_brand_safety_content_types.set(
          r("immutable").List(t.spec.excluded_brand_safety_content_types),
        ),
      )(e);
    }
    ((l.updatePlacementSpec = e),
      (l.updatePlacementSoftOptOut = s),
      (l.clearUpMobileSettings = u),
      (l.getClearPlacementSettingsMutator = p),
      (l.areAllDefaultPositionsSelected = f),
      (l.setDevicePlatform = h),
      (l.setMobileDeviceVersion = y),
      (l.setMobileDeviceType = C),
      (l.resetPlacement = b),
      (l.mergeMobilePlacementData = v),
      (l.mergeBrandSafetyPlacementData = S));
  },
  98,
);
