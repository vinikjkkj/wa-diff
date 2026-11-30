__d(
  "AdsReachFrequencyCreativeFormatUtils",
  [
    "AdsAPICampaignRecord",
    "AdsBuyingTypes",
    "AdsPlacementTestHelpers",
    "AdsReachFrequencyCreativeFormatPlugins",
    "LoadObject",
    "StrSet",
    "adsCampaignGetID",
    "adsPlacementAPISpecReaderIsActivePublisherPlatform",
    "adsReachFrequencyCreativeFormatGetNewCampaignState",
    "adsReachFrequencyCreativeFormatIsSelectedFromFlags",
    "immutable",
    "memoize",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = new (r("AdsAPICampaignRecord"))(e),
        n = r("adsCampaignGetID")(t);
      return r("immutable").Map([
        [n, r("LoadObject").creating({ creatorModuleID: i.id }).setValue(t)],
      ]);
    }
    function s(e, t) {
      return t.get(e).getValueEnforcing();
    }
    var u = "store-state-with-ig",
      c = e({
        id: u,
        targeting: {
          publisher_platforms: ["instagram"],
          instagram_positions: ["story", "stream"],
        },
      });
    function d(e, t) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .filter(function (n) {
          return !_(n, t) && n.isIncompatibleWithPost(e);
        });
    }
    function m(e, t) {
      return d(e, t).length === 0;
    }
    function p(e, t) {
      return _(r("AdsReachFrequencyCreativeFormatPlugins").get(e), t);
    }
    function _(e, t) {
      return !!(e.value & t);
    }
    function f(e, t, n, o, a) {
      return e.isRequired(n, o, a)
        ? r("adsReachFrequencyCreativeFormatIsSelectedFromFlags")(e, t)
        : e.getDefaultValue(n, o, a);
    }
    function g(e, t, n, o) {
      var a = v(e),
        i = v(t);
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .every(function (e) {
          return f(e, a, n, o) === f(e, i, n, o);
        });
    }
    function h(e, t) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .reduce(function (n, r) {
          var o = !_(r, e) && r.isIncompatibleWithPost(t) ? r.getErrors() : [];
          return n.concat(o);
        }, []);
    }
    function y(e, t, n) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .reduce(function (r, o) {
          var a;
          return (
            o.isRequired(t, n)
              ? (a = _(o, e) ? o.value : 0)
              : (a = o.getDefaultValue(t, n) ? o.value : 0),
            r + a
          );
        }, 0);
    }
    function C(e, t, n) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .reduce(function (r, o) {
          return r + (o.getDefaultValue(e, n, t) ? o.value : 0);
        }, 0);
    }
    function b(e) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .reduce(function (t, n) {
          return (
            t +
            (r("adsReachFrequencyCreativeFormatIsSelectedFromFlags")(n, e)
              ? n.value
              : 0)
          );
        }, 0);
    }
    function v(e) {
      var t = {
        canvasFlag: !1,
        photo360Flag: !1,
        video360Flag: !1,
        videoFlag: !1,
        storiesCarouselFlag: !1,
      };
      return (
        r("AdsReachFrequencyCreativeFormatPlugins")
          .getArray()
          .forEach(function (n) {
            n.key !== "UNSPECIFIED" && (t[n.flag] = _(n, e));
          }),
        t
      );
    }
    function S(e, t) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .every(function (n) {
          return (
            (n.value !== e &&
              !r("adsReachFrequencyCreativeFormatIsSelectedFromFlags")(n, t)) ||
            (n.value === e &&
              r("adsReachFrequencyCreativeFormatIsSelectedFromFlags")(n, t))
          );
        });
    }
    function R(e) {
      var t = s(
        u,
        r("adsReachFrequencyCreativeFormatGetNewCampaignState")(
          [u],
          e.key,
          c,
          o("AdsPlacementTestHelpers").createExampleEligibilityInformation({
            buyingType: r("AdsBuyingTypes").RESERVED,
            rfRestrictedFormatFlags: v(e.value),
            promotedObjectType: "NONE",
          }),
          !0,
          !1,
        ),
      ).toJS();
      return !r("adsPlacementAPISpecReaderIsActivePublisherPlatform")(
        t.targeting,
        "instagram",
      );
    }
    var L = r("memoize")(function () {
      return new (r("StrSet"))(
        r("AdsReachFrequencyCreativeFormatPlugins")
          .getArray()
          .filter(function (e) {
            return R(e);
          })
          .map(function (e) {
            return e.key;
          }),
      );
    });
    function E(e) {
      return r("AdsReachFrequencyCreativeFormatPlugins")
        .getArray()
        .filter(function (t) {
          return _(t, e) && L().contains(t.key);
        });
    }
    ((l.getNewCampaignStoreState = e),
      (l.getByID = s),
      (l.getIncompatibleFormatsForPost = d),
      (l.isPagePostEligibleWithStoryEventType = m),
      (l.isSelectedFormatFromVector = p),
      (l.isSelectedFromVector = _),
      (l.getEffectiveValue = f),
      (l.areVectorsEqual = g),
      (l.getErrorsForPost = h),
      (l.getEffectiveVector = y),
      (l.getDefaultVector = C),
      (l.toBitVector = b),
      (l.fromBitVector = v),
      (l.isOnlySelectedFromFlags = S),
      (l.getIncompatibleFormatsWithInstagram = L),
      (l.getIncompatibleFormatsWithIntagramForVector = E));
  },
  98,
);
