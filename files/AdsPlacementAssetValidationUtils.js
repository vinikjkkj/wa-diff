__d(
  "AdsPlacementAssetValidationUtils",
  [
    "errorCode",
    "AdImageSpecsUtils",
    "AdImageSpecsUtilsV2",
    "AdsError",
    "AdsImageValidation",
    "AdsPageTypes",
    "AdsPlacementAPISpecReaderUtils",
    "AdsVideoSpecsUtils",
    "AdsVideoValidation",
    "adsContainsAssetCustomizationPlacement",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [1815896, 2490087, 2238270, 2238293, 4829018];
    function u(e, t, n) {
      var a = o(
        "AdImageSpecsUtilsV2",
      ).getImageSpecsForAssetCustomizationPlacement(t, n);
      return (
        e.forEach(function (e) {
          var n = C(e.imageCrops, t, a);
          n.forEach(function (t) {
            r("AdsImageValidation").validateNow(e.image, t, e.imageCrops);
          });
        }),
        e
      );
    }
    function c(e, t, n) {
      var o = d([e], t, n),
        a = [];
      return (
        t.forEach(function (e) {
          r("adsContainsAssetCustomizationPlacement")(o, e) || a.push(e);
        }),
        r("immutable").List(a)
      );
    }
    function d(e, t, n) {
      var a = u(e, t, n),
        i = o(
          "AdsPlacementAPISpecReaderUtils",
        ).getPageTypesFromAssetCustomizationPlacement(t, n),
        l = [];
      a.map(function (e) {
        var t = e.image.validationMap;
        i.forEach(function (e) {
          t[e] && t[e].errorMessage == null && !l.includes(e) && l.push(e);
        });
      });
      var s = i.filter(function (e) {
          return !l.includes(e);
        }),
        c = r("immutable").List();
      return (
        s.forEach(function (e) {
          var t = y(e);
          t &&
            !r("adsContainsAssetCustomizationPlacement")(c, t) &&
            (c = c.push(t));
        }),
        c
      );
    }
    function m(e, t, n, o, a) {
      var i = g(e, t, n, o, a),
        l = "facebookinstream_video";
      l in i &&
        (i[l] = i[l].filter(function (e) {
          return e.key !== 2490087;
        }));
      var s = [];
      return (
        t.forEach(function (e) {
          var t = i[e.platform.toString() + e.position];
          (!t || t.length === 0) && s.push(e);
        }),
        r("immutable").List(s)
      );
    }
    function p(t, n, o, a, i) {
      var l = new Map();
      return (
        t.forEach(function (e) {
          l.set(e.id, _(e, n, o, a, i));
        }),
        l.forEach(function (t) {
          return t.forEach(function (t) {
            t && !e.includes(t.key) && (t.level = r("AdsError").Level.WARN);
          });
        }),
        l
      );
    }
    function _(e, t, n, r, o) {
      var a = f(e, t, n, r, o),
        i = [];
      for (var l in a) i = i.concat(a[l]);
      return i;
    }
    function f(e, t, n, r, a) {
      var i = o(
          "AdsVideoSpecsUtils",
        ).getVideoSpecsForAssetCustomizationPlacementObjective(t, n),
        l = {};
      return (
        i.forEach(function (t) {
          var i = t.platform.toString() + t.position;
          l[i] = o("AdsVideoValidation").validateVideoForSpec(
            e,
            t,
            void 0,
            r,
            n,
            void 0,
            a,
          );
        }),
        l
      );
    }
    function g(e, t, n, a, i) {
      var l = o(
          "AdsVideoSpecsUtils",
        ).getVideoSpecsForAssetCustomizationPlacementObjective(t, n),
        s = f(e, t, n, a, i),
        u = babelHelpers.extends({}, s);
      return (
        t.forEach(function (e) {
          var t = e.platform.toString() + e.position;
          if (u[t] == null) {
            var n,
              o = l.find(function (t) {
                return t.assetCustomizationPlacementChecker(
                  r("immutable").List([e]),
                );
              });
            u[t] =
              o != null
                ? (n = s[o.platform.toString() + o.position]) != null
                  ? n
                  : []
                : [];
          }
        }),
        u
      );
    }
    function h(e, t) {
      var n = o(
        "AdsVideoSpecsUtils",
      ).getVideoSpecsForAssetCustomizationPlacementObjective(e, t);
      return n.length === 1 ? n[0] : null;
    }
    function y(e) {
      switch (e) {
        case r("AdsPageTypes").DESKTOP_FEED:
        case r("AdsPageTypes").MOBILE_FEED:
          return { platform: "facebook", position: "feed" };
        case r("AdsPageTypes").RIGHT_COLUMN:
          return { platform: "facebook", position: "right_hand_column" };
        case r("AdsPageTypes").INSTAGRAM_STREAM:
          return { platform: "instagram", position: "stream" };
        case r("AdsPageTypes").INSTAGRAM_STORY:
          return { platform: "instagram", position: "story" };
        case r("AdsPageTypes").INSTAGRAM_EXPLORE:
          return { platform: "instagram", position: "explore" };
        case r("AdsPageTypes").INSTAGRAM_EXPLORE_HOME:
          return { platform: "instagram", position: "explore_home" };
        case r("AdsPageTypes").INSTAGRAM_PROFILE_FEED:
          return { platform: "instagram", position: "profile_feed" };
        case r("AdsPageTypes").INSTAGRAM_PROFILE_REELS:
          return { platform: "instagram", position: "profile_reels" };
        case r("AdsPageTypes").INSTAGRAM_REELS:
          return { platform: "instagram", position: "reels" };
        case r("AdsPageTypes").INSTAGRAM_REELS_OVERLAY:
          return { platform: "instagram", position: "reels_overlay" };
        case r("AdsPageTypes").INSTAGRAM_SEARCH:
          return { platform: "instagram", position: "ig_search" };
        case r("AdsPageTypes").INSTAGRAM_SHOP:
          return { platform: "instagram", position: "shop" };
        case r("AdsPageTypes").MOBILE_EXTERNAL:
          return { platform: "audience_network", position: "classic" };
        case r("AdsPageTypes").MOBILE_FB_STORY_STICKER:
          return { platform: "facebook", position: "story_sticker" };
        case r("AdsPageTypes").MOBILE_BIZ_DISCO_FEED:
          return { platform: "facebook", position: "biz_disco_feed" };
        case r("AdsPageTypes").MOBILE_PROFILE_FEED:
          return { platform: "facebook", position: "profile_feed" };
        case r("AdsPageTypes").MOBILE_REELS:
          return { platform: "facebook", position: "facebook_reels" };
        case r("AdsPageTypes").MOBILE_PROFILE_REELS:
          return { platform: "facebook", position: "profile_reels" };
        case r("AdsPageTypes").FB_REELS_OVERLAY:
          return { platform: "facebook", position: "facebook_reels_overlay" };
        case r("AdsPageTypes").WHATSAPP_MARKETING_MESSAGES:
          return { platform: "whatsapp", position: "marketing_messages" };
        case r("AdsPageTypes").MESSENGER_MARKETING_MESSAGES:
          return { platform: "messenger", position: "marketing_messages" };
        case r("AdsPageTypes").WHATSAPP_STATUS:
          return { platform: "whatsapp", position: "status" };
        case r("AdsPageTypes").WHATSAPP_CHANNEL:
          return { platform: "whatsapp", position: "channel" };
        case r("AdsPageTypes").THREADS_STREAM:
          return { platform: "threads", position: "threads_stream" };
        default:
          return null;
      }
    }
    function C(e, t, n) {
      var a;
      if (
        (t.toArray().some(function (e) {
          return e.platform === "instagram";
        }) && (a = o("AdImageSpecsUtils").getSelectedInstagramImageSpec(e)),
        a)
      ) {
        var i = n.filter(function (e) {
          return (
            (e.placement !== r("AdsPageTypes").INSTAGRAM_STREAM &&
              e.placement !== r("AdsPageTypes").INSTAGRAM_STORY) ||
            (a && e.cropKey === a.cropKey)
          );
        });
        return i;
      }
      return n;
    }
    ((l.validateImagesForPlacementSpec = u),
      (l.getPlacementsCompatibleWithImage = c),
      (l.getPlacementsIncompatibleWithImages = d),
      (l.getPlacementsCompatibleWithVideo = m),
      (l.getVideoListErrors = p),
      (l.getVideoErrors = _),
      (l.getVideoSpecByPlacement = h));
  },
  98,
);
