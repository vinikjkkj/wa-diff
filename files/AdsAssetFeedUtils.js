__d(
  "AdsAssetFeedUtils",
  [
    "fbt",
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupTypeUtils",
    "AdsAdgroupUnifiedCreativeAPIMigrationUtils",
    "AdsAssetFeedFieldUtils",
    "AdsClientAdAssetFeedSpecFields",
    "AdsError",
    "AdsInterfacesLogger",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupBodyMutators",
    "AdsUEditorAdgroupHeadlineMutators",
    "AdsUIMediaFormat",
    "AdsUIMediaFormatUtils",
    "ApiAdObjectTypes",
    "ApiDynamicCreativeOptimizationTypes",
    "DeepRecord",
    "adsConvertAdObjectRecordToPlainJS",
    "getByPath",
    "gkx",
    "immutable",
    "isAdsCanvasLink",
    "isEmptyObject",
    "isTruthy",
    "mixedToString",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u;
    function c(e) {
      switch (e) {
        case "AUTOMATIC_FORMAT":
          return r("AdsUIMediaFormat").DCO_AUTOMATIC;
        case "SINGLE_IMAGE":
          return r("AdsUIMediaFormat").SINGLE_IMAGE;
        case "SINGLE_VIDEO":
          return r("AdsUIMediaFormat").SINGLE_VIDEO;
        case "CAROUSEL":
          return r("AdsUIMediaFormat").CAROUSEL;
        case "CAROUSEL_IMAGE":
          return r("AdsUIMediaFormat").CAROUSEL;
        case "CAROUSEL_VIDEO":
          return r("AdsUIMediaFormat").CAROUSEL;
        case "COLLECTION":
          return r("AdsUIMediaFormat").COLLECTIONS;
        case "POST":
          return r("AdsUIMediaFormat").DCO_AUTOMATIC;
        default:
          return r("AdsUIMediaFormat").SINGLE_IMAGE;
      }
    }
    function d(e) {
      switch (e) {
        case r("AdsUIMediaFormat").SINGLE_IMAGE:
          return "SINGLE_IMAGE";
        case r("AdsUIMediaFormat").SINGLE_VIDEO:
          return "SINGLE_VIDEO";
        default: {
          var t = new Error("Cannot convert " + e + " into DLO ad format");
          throw (t.stack, t);
        }
      }
    }
    function m(e) {
      switch (e) {
        case "SINGLE_IMAGE":
          return "IMAGE";
        case "SINGLE_VIDEO":
          return "VIDEO";
        case "CAROUSEL":
        case "CAROUSEL_IMAGE":
        case "CAROUSEL_VIDEO":
          return "CAROUSEL";
        case "AUTOMATIC_FORMAT":
          return "AUTOMATIC";
        default:
          return "IMAGE";
      }
    }
    function p(e) {
      switch (e) {
        case "SINGLE_IMAGE":
        case "CAROUSEL_IMAGE":
          return "images";
        case "SINGLE_VIDEO":
        case "CAROUSEL_VIDEO":
          return "videos";
        default:
          return null;
      }
    }
    function _(e, t) {
      var n,
        a,
        i,
        l,
        s,
        u =
          (n = e.creative) == null || (n = n.asset_feed_spec) == null
            ? void 0
            : n.call_to_action_types,
        c =
          ((a = e.creative) == null ||
          (a = a.object_story_spec) == null ||
          (a = a.link_data) == null ||
          (a = a.call_to_action) == null
            ? void 0
            : a.type) ||
          ((i = e.creative) == null ||
          (i = i.object_story_spec) == null ||
          (i = i.template_data) == null ||
          (i = i.call_to_action) == null
            ? void 0
            : i.type) ||
          ((l = e.creative) == null ||
          (l = l.object_story_spec) == null ||
          (l = l.video_data) == null ||
          (l = l.call_to_action) == null
            ? void 0
            : l.type) ||
          (u instanceof o("immutable").Iterable &&
            ((s = u.entries()) == null || (s = s.next().value) == null
              ? void 0
              : s[1]));
      return c === "CALL_NOW" && t === r("AdCampaignDestination").PHONE_CALL;
    }
    function f(e, t, n) {
      var a,
        i,
        l,
        s,
        u,
        c =
          (a = e.creative) == null || (a = a.asset_feed_spec) == null
            ? void 0
            : a.call_to_action_types,
        d =
          ((i = e.creative) == null ||
          (i = i.object_story_spec) == null ||
          (i = i.link_data) == null ||
          (i = i.call_to_action) == null
            ? void 0
            : i.type) ||
          ((l = e.creative) == null ||
          (l = l.object_story_spec) == null ||
          (l = l.template_data) == null ||
          (l = l.call_to_action) == null
            ? void 0
            : l.type) ||
          ((s = e.creative) == null ||
          (s = s.object_story_spec) == null ||
          (s = s.video_data) == null ||
          (s = s.call_to_action) == null
            ? void 0
            : s.type) ||
          (c instanceof o("immutable").Iterable &&
            ((u = c.entries()) == null || (u = u.next().value) == null
              ? void 0
              : u[1]));
      return (
        (t === r("AdsAPIObjectives").LINK_CLICKS ||
          t === r("AdsAPIObjectives").CONVERSIONS) &&
        d === "CALL_NOW" &&
        n === r("AdCampaignDestination").PHONE_CALL
      );
    }
    function g(e, t) {
      var n;
      if (!I(e)) return !1;
      var r =
        (n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.ad_formats;
      return (
        r != null &&
        r.some(function (e) {
          return c(e) === t;
        })
      );
    }
    function h(e) {
      var t,
        n,
        o =
          (t =
            e == null || (n = e.creative_asset_groups_spec) == null
              ? void 0
              : n.groups) != null
            ? t
            : [];
      return (
        o instanceof r("immutable").List && (o = o.toJS()),
        o.some(function (e) {
          var t = e.images,
            n = e.videos,
            r = e.posts;
          return (
            (t && t.length > 0) || (n && n.length > 0) || (r && r.length > 0)
          );
        })
      );
    }
    function y(e) {
      var t = o(
          "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
        ).hasAnyOrigins(e, [
          "creative_asset_groups",
          "pca_unification_alpha_experiment_full_format",
        ]),
        n = h(e);
      return t && n;
    }
    function C(e) {
      return g(e, r("AdsUIMediaFormat").CAROUSEL);
    }
    function b(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.ad_formats;
      return (
        n != null &&
        n.some(function (e) {
          return e === "POST";
        })
      );
    }
    function v(e) {
      return g(e, r("AdsUIMediaFormat").SINGLE_VIDEO);
    }
    function S(e) {
      return g(e, r("AdsUIMediaFormat").SINGLE_IMAGE);
    }
    function R(e) {
      return he(e) && g(e, r("AdsUIMediaFormat").DCO_AUTOMATIC);
    }
    function L(e) {
      return X(e) && g(e, r("AdsUIMediaFormat").DCO_AUTOMATIC);
    }
    function E(e) {
      return X(e) && C(e);
    }
    function k(e) {
      return re(e) && g(e, r("AdsUIMediaFormat").DCO_AUTOMATIC);
    }
    function I(e) {
      return z(e) && !ie(e);
    }
    function T(e) {
      return I(e) && !se(e) && !ue(e);
    }
    function D(e) {
      return z(e) && !le(e);
    }
    function x(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.onsite_destinations) != null
      );
    }
    function $(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.call_to_actions) != null
      );
    }
    function P(e) {
      var t, n, o;
      return ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null
        ? !1
        : ((n = e.creative) == null || (n = n.asset_feed_spec) == null
            ? void 0
            : n.optimization_type) ===
            r("ApiDynamicCreativeOptimizationTypes")
              .DOF_MESSAGING_DESTINATION ||
            ((o = e.creative) == null ||
            (o = o.asset_feed_spec) == null ||
            (o = o.additional_data) == null
              ? void 0
              : o.is_click_to_message) === !0;
    }
    function N(e) {
      var t, n;
      return ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null
        ? !1
        : ((n = e.creative) == null || (n = n.asset_feed_spec) == null
              ? void 0
              : n.onsite_destinations) != null
          ? r("AdsClientAdAssetFeedSpecFields").every(function (t) {
              var n,
                r =
                  (n = e.creative) == null || (n = n.asset_feed_spec) == null
                    ? void 0
                    : n[t];
              return t === "onsite_destinations" ? !0 : U(r);
            })
          : !1;
    }
    function M(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.additional_data;
      return (n == null ? void 0 : n.page_private_reply) != null && V(n) === 1;
    }
    function w(e) {
      var t;
      return (
        ((t = e.creative) == null ||
        (t = t.asset_feed_spec) == null ||
        (t = t.additional_data) == null
          ? void 0
          : t.page_private_reply) != null
      );
    }
    function A(e) {
      var t, n;
      return ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null
        ? !1
        : ((n = e.creative) == null || (n = n.asset_feed_spec) == null
              ? void 0
              : n.onsite_destinations) != null
          ? r("AdsClientAdAssetFeedSpecFields").every(function (t) {
              var n,
                o =
                  (n = e.creative) == null || (n = n.asset_feed_spec) == null
                    ? void 0
                    : n[t];
              return t === "onsite_destinations" ||
                t === "audios" ||
                (t === "promotional_metadata" && r("gkx")("29274"))
                ? !0
                : U(o);
            })
          : !1;
    }
    function F(e, t) {
      if (!x(e)) return t;
      var n = r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.onsite_destinations.get(e);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.onsite_destinations.set(n, t);
    }
    function O(e) {
      return X(e);
    }
    function B(e) {
      var t;
      if (!X(e) || C(e)) return !1;
      var n = (t = e.creative) == null ? void 0 : t.asset_feed_spec;
      if (n == null) return !1;
      var r = o("AdsUEditorAdgroupBodyMutators").getDefaultPlacementBodyAssets(
          e,
        ),
        a = o(
          "AdsUEditorAdgroupHeadlineMutators",
        ).getDefaultPlacementHeadlineAssets(e);
      return (r != null && r.size > 1) || (a != null && a.size > 1);
    }
    var W =
        ((e = {}),
        (e.shops_bundle = !0),
        (e.reasons_to_shop = !0),
        (e.audios = !0),
        (e.badge_sets = !0),
        (e.app_product_page_id = !0),
        (e.promotional_metadata = !0),
        (e.message_extensions = !0),
        (e.lead_nurture_channels = !0),
        (e.web_destination_spec = !0),
        (e.upcoming_events = !0),
        (e.onsite_destinations = !0),
        (e.call_ads_configuration = !0),
        (e.instant_book_configuration = !0),
        (e.lead_gen_configuration = !0),
        (e.phone_data_ids = !0),
        (e.upcoming_event_metadata = !0),
        (e.translations = !0),
        (e.lead_gen_multi_destination = !0),
        (e.f2_md_website_entry_point = !0),
        (e.additional_data = !0),
        (e.ctwa_consent_data = !0),
        e),
      q =
        ((u = {}),
        (u.reward_info = !0),
        (u.partner_app_welcome_message_flow_id = !0),
        (u.multi_share_end_card = !0),
        (u.page_whatsapp_number_id = !0),
        (u.page_private_reply = !0),
        u);
    function U(e) {
      return r("DeepRecord").isDeepRecord(e) &&
        e instanceof r("immutable").Record
        ? G(e)
        : e instanceof o("immutable").Iterable
          ? e.isEmpty()
          : e instanceof Array
            ? e.length === 0
            : e instanceof Object
              ? r("isEmptyObject")(e)
              : e == null;
    }
    function V(e) {
      return e instanceof o("immutable").Iterable
        ? r("DeepRecord").isDeepRecord(e)
          ? e
              .valueSeq()
              .filter(function (e) {
                return e !== void 0;
              })
              .count()
          : e.count()
        : e != null && typeof e == "object"
          ? Object.keys(e).length
          : 0;
    }
    function H(e, t) {
      if (e == null) return !0;
      var n = r("DeepRecord").isDeepRecord(e)
        ? Array.from(e.keys())
        : Object.keys(e);
      return n.every(function (n) {
        return t[n] === !0 || U(e[n]);
      });
    }
    function G(e) {
      return e == null || typeof e != "object"
        ? !1
        : (function (t) {
            {
              var n = t;
              if (
                n instanceof r("immutable").Map ||
                n instanceof r("immutable").List
              )
                return n.isEmpty();
            }
            {
              var o = t;
              if (
                r("DeepRecord").isDeepRecord(o) &&
                o instanceof r("immutable").Record
              )
                return o.isEmpty();
            }
            return r("isEmptyObject")(e);
          })(e);
    }
    function z(e) {
      var t,
        n,
        a =
          !r("DeepRecord").isDeepRecord(e) || r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e),
        i = (t = a.creative) == null ? void 0 : t.asset_feed_spec;
      if (i == null || (G(i) && r("qex")._("5048") === !0)) return !1;
      var l = H(i, W),
        s = r("DeepRecord").isDeepRecord(i)
          ? Array.from(i.keys())
          : Object.keys(i),
        u = s.some(function (e) {
          return i[e] === void 0 ? !1 : W[e] === !0;
        });
      if (u && l) {
        var c,
          d = i == null ? void 0 : i.additional_data,
          m = babelHelpers.extends(
            {},
            q,
            ((c = {}), (c.page_welcome_message = !0), c),
          ),
          p = H(d, m);
        if (p) return !1;
      }
      return o(
        "AdsAdgroupUnifiedCreativeAPIMigrationUtils",
      ).isUnifiedCreativePhotoData(a) &&
        i.optimization_type !==
          r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM &&
        i.optimization_type !==
          r("ApiDynamicCreativeOptimizationTypes").PLACEMENT &&
        i.optimization_type !==
          r("ApiDynamicCreativeOptimizationTypes").MULTI_CREATOR
        ? !1
        : !!((n = e.creative) != null && n.asset_feed_spec);
    }
    function j(e) {
      return (
        z(e) &&
        !N(
          r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e),
        )
      );
    }
    function K(e, t) {
      return (e == null ? void 0 : e.optimization_type) === t;
    }
    function Q(e) {
      var t, n;
      return (t =
        (n = e.creative) == null ||
        (n = n.asset_feed_spec) == null ||
        (n = n.additional_data) == null
          ? void 0
          : n.is_smart_app_promotion) != null
        ? t
        : !1;
    }
    function X(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").PLACEMENT
      );
    }
    function Y(e) {
      return K(e, r("ApiDynamicCreativeOptimizationTypes").PLACEMENT);
    }
    function J(e) {
      return X(e) && b(e);
    }
    function Z(e) {
      var t,
        n = (t = e.creative) == null ? void 0 : t.source_instagram_media_id;
      return n === null
        ? !1
        : r("isTruthy")(e.created_time) && r("isTruthy")(n);
    }
    function ee(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").LANGUAGE
      );
    }
    function te(e) {
      return ee(e) || ae(e);
    }
    function ne(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.link_urls;
      return n instanceof r("immutable").List
        ? n.size === 1 && r("isAdsCanvasLink")(n.getIn([0, "website_url"]))
        : !!n && n.length === 1 && r("isAdsCanvasLink")(n[0].website_url);
    }
    function re(e) {
      return X(e) || ae(e);
    }
    function oe(e) {
      return X(e) || ee(e) || ae(e);
    }
    function ae(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").LOCALIZED_PLACEMENTS
      );
    }
    function ie(e) {
      return le(e) || _e(e);
    }
    function le(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM
      );
    }
    function se(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").DOF_MESSAGING_DESTINATION
      );
    }
    function ue(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes")
          .UNIFIED_PROFILE_VISIT_DESTINATION
      );
    }
    function ce(e) {
      var t,
        n,
        o =
          (t =
            (n = e.creative_asset_groups_spec) == null ? void 0 : n.groups) !=
          null
            ? t
            : [];
      return (
        o instanceof r("immutable").List && (o = o.toJS()),
        o.some(function (e) {
          var t,
            n,
            r = (t = e.images) != null ? t : [],
            o = (n = e.videos) != null ? n : [];
          return (
            (r == null ? void 0 : r.length) > 0 ||
            (o == null ? void 0 : o.length) > 0
          );
        })
      );
    }
    function de(e) {
      return X(e) || se(e);
    }
    function me(e) {
      return X(e) || ye(e);
    }
    function pe(e) {
      var t;
      return (
        r("isTruthy")(
          (t = e.creative) == null ? void 0 : t.source_instagram_media_id,
        ) && X(e)
      );
    }
    function _e(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").DOF_WITH_IMAGE_CROP
      );
    }
    function fe(e) {
      var t, n;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
          r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM &&
        ((n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.images) != null
      );
    }
    function ge(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").ASSET_CUSTOMIZATION
      );
    }
    function he(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").REGULAR
      );
    }
    function ye(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").MULTI_CREATOR
      );
    }
    function Ce(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM
      );
    }
    function be(e) {
      var t,
        n = e == null ? void 0 : e.creative,
        o =
          n == null || (t = n.asset_feed_spec) == null
            ? void 0
            : t.optimization_type;
      return (
        !!(n != null && n.asset_feed_spec) &&
        o === r("ApiDynamicCreativeOptimizationTypes").FORMAT_AUTOMATION
      );
    }
    function ve(e) {
      var t,
        n,
        o =
          ((t = e.creative) == null
            ? void 0
            : t.branded_content_boosting_type) != null,
        a =
          ((n = e.creative) == null ||
          (n = n.asset_feed_spec) == null ||
          (n = n.additional_data) == null
            ? void 0
            : n.brand_page_id) != null,
        i = o;
      if (a !== o) {
        var l,
          s,
          u = {
            brandedContentBoostingType:
              (l = e.creative) == null
                ? void 0
                : l.branded_content_boosting_type,
            resultLegacyIsBrandedContentCheck: a,
            resultNewBrandedContentCheck: o,
          };
        r("AdsInterfacesLogger").log({
          adgroupId: e == null ? void 0 : e.id,
          data:
            ((s = {}),
            (s.event_source = "AdsAssetFeedUtils.js"),
            (s.message = JSON.stringify(u)),
            s),
          eventName: "branded_content_boosting_type_mismatch",
        });
      }
      return he(e) && i;
    }
    function Se(e) {
      var t = e.map(function (e) {
        var t;
        return (t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.optimization_type;
      });
      return e.length <= 1 || Re(t);
    }
    function Re(e) {
      return e.every(function (e) {
        return !e || e === r("ApiDynamicCreativeOptimizationTypes").PLACEMENT;
      });
    }
    function Le(e) {
      var t,
        n =
          e == null ||
          (t = e.creative) == null ||
          (t = t.asset_feed_spec) == null
            ? void 0
            : t.images,
        o =
          n &&
          n.findIndex(function (e) {
            if (e instanceof r("immutable").Map) {
              var t = e.get("hash"),
                n = e.get("url");
              return r("isTruthy")(t) || !!n;
            } else {
              var o = e.hash,
                a = e.url;
              return r("isTruthy")(o) || !!a;
            }
          }) !== -1;
      return !!o;
    }
    function Ee(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.images,
        a = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "images"),
        i = ["hash", "url"].map(function (e) {
          return o("AdsAssetFeedFieldUtils").getAssetAtIndex(n, e, a);
        }),
        l = i[0],
        s = i[1];
      return r("isTruthy")(l) || !!s;
    }
    function ke(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.videos;
      return (
        n != null &&
        n.some(function (e) {
          return e instanceof r("immutable").Map
            ? !!e.get("video_id")
            : !!e.video_id;
        })
      );
    }
    function Ie(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.videos,
        r = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "videos"),
        a = o("AdsAssetFeedFieldUtils").getAssetAtIndex(n, "video_id", r);
      return !!a;
    }
    function Te(e) {
      return e instanceof Object && !(e instanceof r("AdsError"));
    }
    function De(e) {
      return (
        typeof e == "object" &&
        !s.isFbtInstance(e) &&
        !(e instanceof r("AdsError"))
      );
    }
    function xe(e, t, n, r) {
      if (Te(t) && z(e)) {
        var a = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, n);
        return r == null || !De(t[a]) ? t[a] : t[a][r];
      }
      return t;
    }
    function $e(e, t) {
      return !t || e.length !== 1 ? null : t[e[0]];
    }
    function Pe(e, t) {
      return $e(e, t);
    }
    function Ne(e, t) {
      return $e(e, t);
    }
    function Me(e) {
      var t;
      if (!I(e)) return !1;
      var n =
        (t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.ad_formats;
      return (
        !!n &&
        Array.from(n).length === 1 &&
        n.some(function (e) {
          return e === "CAROUSEL_IMAGE";
        })
      );
    }
    function we(e, t) {
      return t
        ? t
            .filter(function (t) {
              return t.adset_id === e;
            })
            .some(function (e) {
              return he(e);
            })
        : !1;
    }
    function Ae(e, t) {
      return t
        ? t
            .filter(function (t) {
              return t.adset_id === e;
            })
            .some(function (e) {
              return be(e);
            })
        : !1;
    }
    function Fe(e) {
      return he(e) || X(e) || ee(e) || ge(e) || ae(e);
    }
    function Oe(e) {
      if (r("gkx")("5591")) {
        var t, n;
        return (
          ((t = e.creative) == null || (t = t.degrees_of_freedom_spec) == null
            ? void 0
            : t.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW" ||
          ((n = e.creative) == null || (n = n.degrees_of_freedom_spec) == null
            ? void 0
            : n.degrees_of_freedom_type) === "USER_ENROLLED_LWI_ACO"
        );
      } else {
        var o;
        return (
          ((o = e.creative) == null || (o = o.degrees_of_freedom_spec) == null
            ? void 0
            : o.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW"
        );
      }
    }
    function Be(e) {
      var t,
        n,
        r,
        o =
          (t = e.creative) == null || (t = t.degrees_of_freedom_spec) == null
            ? void 0
            : t.creative_features_spec;
      return (
        (o == null || (n = o.standard_enhancements) == null
          ? void 0
          : n.enroll_status) === "OPT_IN" ||
        (o == null || (r = o.image_enhancement) == null
          ? void 0
          : r.enroll_status) === "OPT_IN"
      );
    }
    function We(e) {
      return qe(e.creative);
    }
    function qe(e) {
      var t,
        n,
        r =
          e == null || (t = e.asset_feed_spec) == null ? void 0 : t.ad_formats,
        o =
          e == null || (n = e.asset_feed_spec) == null
            ? void 0
            : n.optimization_type;
      return r != null ? tt(o) && r.includes("AUTOMATIC_FORMAT") : !1;
    }
    function Ue(e) {
      if (S(e)) return r("ApiAdObjectTypes").SHARE;
      if (v(e)) return r("ApiAdObjectTypes").VIDEO;
      var t = Error("Only SINGLE_IMAGE and SINGLE_VIDEO formats are supported");
      throw (t.stack, t);
    }
    function Ve(e, t) {
      var n,
        o = (n = e.creative) == null ? void 0 : n.asset_feed_spec;
      return o == null
        ? e
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.optimization_type.set(t, e);
    }
    function He(e, t) {
      if (t === "videos") {
        var n,
          r =
            (n = e.creative) == null || (n = n.asset_feed_spec) == null
              ? void 0
              : n.videos;
        return r != null ? (Array.isArray(r) ? r.length : r.size) : 0;
      }
      if (t === "images") {
        var o,
          a =
            (o = e.creative) == null || (o = o.asset_feed_spec) == null
              ? void 0
              : o.images;
        return a != null ? (Array.isArray(a) ? a.length : a.size) : 0;
      }
      return 0;
    }
    function Ge(e) {
      return S(e) ? "images" : v(e) ? "videos" : null;
    }
    function ze(e, t) {
      var n,
        o = (n = e.creative) == null ? void 0 : n.asset_feed_spec,
        a = o == null ? void 0 : o.get(t);
      return a != null && r("immutable").List.isList(a) ? a.size : 0;
    }
    function je(e, t) {
      return ze(e, t) > 1;
    }
    function Ke(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.asset_customization_rules;
      if (n == null) return -1;
      if (X(e)) {
        var a,
          i =
            (a = e.creative) == null || (a = a.asset_feed_spec) == null
              ? void 0
              : a.asset_customization_rules;
        return i != null ? Array.from(i).length - 1 : -1;
      }
      if (!ae(e)) return -1;
      var l = n.reduce(function (e, t) {
        var n = t instanceof r("immutable").Map ? t : r("immutable").fromJS(t),
          a = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).convertTargetingRuleToPlacementList(n);
        if (!a.isEmpty()) {
          var i = o("AdsPlacementAssetUtils")
            .getAssetGroupsFromPlacements(a)
            .sort()
            .join(":");
          return e.add(i);
        }
        return e;
      }, r("immutable").Set());
      return l.size;
    }
    function Qe(e) {
      var t,
        n,
        o = Ge(e),
        a =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.images,
        i =
          (n = e.creative) == null || (n = n.asset_feed_spec) == null
            ? void 0
            : n.videos;
      return g(e, r("AdsUIMediaFormat").DCO_AUTOMATIC)
        ? Xe(a) + Xe(i)
        : o === "images"
          ? Xe(a)
          : o === "videos"
            ? Xe(i)
            : -1;
    }
    function Xe(e) {
      return e == null
        ? 0
        : e.reduce(function (e, t) {
            var n = t.get("adlabels");
            return n instanceof r("immutable").List ? e + n.size : e;
          }, 0);
    }
    function Ye(e) {
      var t = e == null ? void 0 : e.optimization_type;
      return (
        t === r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM ||
        (t === r("ApiDynamicCreativeOptimizationTypes").DOF_WITH_IMAGE_CROP &&
          (e == null ? void 0 : e.images) == null)
      );
    }
    function Je(e, t) {
      var n = r("getByPath")(e, t);
      return n != null
        ? n instanceof r("immutable").List
          ? n.toArray()
          : n
        : [];
    }
    function Ze(e) {
      return (
        (e == null ? void 0 : e.optimization_type) ===
        r("ApiDynamicCreativeOptimizationTypes").DOF_WITH_IMAGE_CROP
      );
    }
    function et(e) {
      return tt(e == null ? void 0 : e.optimization_type);
    }
    function tt(e) {
      return (
        e === r("ApiDynamicCreativeOptimizationTypes").ACO_AUTOFLOW ||
        e === r("ApiDynamicCreativeOptimizationTypes").AUTOMATED_SHOPPING_ADS
      );
    }
    function nt(e, t, n) {
      var a;
      if (!o("AdsAdgroupTypeUtils").isAutomaticFormatAd(e))
        return o("AdsUIMediaFormatUtils").getUIFormat(e, t, n);
      var i = null,
        l =
          (a = e.creative) == null || (a = a.asset_feed_spec) == null
            ? void 0
            : a.asset_customization_rules;
      return (
        l != null &&
          (i = l.find(function (e) {
            return e.get("is_default", null);
          })),
        i != null && i.has("image_label") && i.get("image_label") !== void 0
          ? r("AdsUIMediaFormat").SINGLE_IMAGE
          : n
            ? r("AdsUIMediaFormat").SLIDESHOW
            : r("AdsUIMediaFormat").SINGLE_VIDEO
      );
    }
    function rt(e) {
      var t,
        n,
        r =
          ((t = e.creative) == null ||
          (t = t.asset_feed_spec) == null ||
          (t = t.additional_data) == null
            ? void 0
            : t.is_smart_app_promotion) === !0,
        o = !!(
          (n = e.creative) != null &&
          (n = n.asset_feed_spec) != null &&
          n.asset_customization_rules
        );
      return r && o;
    }
    function ot(e) {
      var t = r("mixedToString")(e.get("url"));
      return t != null && t.includes("/safe_image.php");
    }
    function at(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.optimization_type,
        o =
          r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e);
      return n == null && N(o);
    }
    function it(e) {
      var t;
      return (
        ((t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.badge_sets) != null
      );
    }
    function lt(e) {
      if (e != null) {
        var t = {};
        return (
          Object.keys(e).forEach(function (n) {
            t[n] = e[n] instanceof r("AdsError") ? e[n].message : e[n];
          }),
          t
        );
      } else return null;
    }
    function st(e) {
      if (e instanceof r("AdsError")) return e.message;
      if (Te(e)) {
        var t = {};
        return (
          Object.keys(e).map(function (n) {
            var o = parseInt(n, 10),
              a = e[o];
            if (a instanceof r("AdsError")) t[o] = a.message;
            else if (De(a)) {
              var i;
              t[o] = (i = lt(a)) != null ? i : a;
            } else t[o] = a;
          }),
          t
        );
      }
      return e;
    }
    function ut(e) {
      var t = ct(e);
      return t === "random" || t === "selected";
    }
    function ct(e) {
      var t, n, r;
      if (
        ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null ||
        ((n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.audios) == null
      )
        return null;
      var a =
          (r = e.creative) == null || (r = r.asset_feed_spec) == null
            ? void 0
            : r.audios,
        i = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "audios");
      return o("AdsAssetFeedFieldUtils").getAssetAtIndex(a, "type", i);
    }
    function dt(e) {
      var t, n, r;
      if (
        ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null ||
        ((n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.audios) == null
      )
        return !1;
      var a =
          (r = e.creative) == null || (r = r.asset_feed_spec) == null
            ? void 0
            : r.audios,
        i = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "audios");
      return o("AdsAssetFeedFieldUtils").getBooleanAssetAtIndex(
        a,
        "is_audio_swap",
        i,
      );
    }
    function mt(e) {
      var t, n, a;
      if (
        ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null ||
        ((n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.audios) == null
      )
        return [];
      var i =
          (a = e.creative) == null || (a = a.asset_feed_spec) == null
            ? void 0
            : a.audios,
        l = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "audios"),
        s = o("AdsAssetFeedFieldUtils").getSingleValueAssetForType(i, l),
        u = [];
      return (
        s != null &&
          s.forEach(function (e) {
            var t = e.get("selected_audios");
            t instanceof r("immutable").List
              ? t.map(function (e) {
                  var t = e.get("audio_asset_id");
                  u.push(t);
                })
              : t instanceof Array &&
                t.map(function (e) {
                  var t = e.audio_asset_id;
                  u.push(t);
                });
          }),
        u
      );
    }
    function pt(e) {
      var t, n, a;
      if (
        ((t = e.creative) == null ? void 0 : t.asset_feed_spec) == null ||
        ((n = e.creative) == null || (n = n.asset_feed_spec) == null
          ? void 0
          : n.audios) == null
      )
        return r("immutable").List();
      var i =
          (a = e.creative) == null || (a = a.asset_feed_spec) == null
            ? void 0
            : a.audios,
        l = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(e, "audios"),
        s = o("AdsAssetFeedFieldUtils").getSingleValueAssetForType(i, l),
        u = [];
      return (
        s != null &&
          s.forEach(function (e) {
            var t = e.get("selected_audios");
            t instanceof r("immutable").List
              ? t.map(function (e) {
                  var t = e.get("audio_asset_id"),
                    n = e.get("label"),
                    r = e.get("start_time");
                  r == null
                    ? u.push({ audio_asset_id: t, label: n })
                    : u.push({ audio_asset_id: t, label: n, start_time: r });
                })
              : t instanceof Array &&
                t.map(function (e) {
                  var t,
                    n = e.audio_asset_id,
                    r = (t = e.label) != null ? t : "",
                    o = e.start_time;
                  o == null
                    ? u.push({ audio_asset_id: n, label: r })
                    : u.push({ audio_asset_id: n, label: r, start_time: o });
                });
          }),
        r("immutable").List(u)
      );
    }
    function _t(e) {
      var t;
      return (
        ((t = e.creative) == null ||
        (t = t.asset_feed_spec) == null ||
        (t = t.additional_data) == null
          ? void 0
          : t.is_click_to_message) === !0
      );
    }
    function ft(e, t) {
      var n,
        o,
        a = (n = e.creative) == null ? void 0 : n.asset_feed_spec;
      if (a == null) return e;
      var i = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        l = z(e),
        s = i[t].delete(e),
        u = z(s),
        c =
          r("qex")._("3278") === !0
            ? s
            : r("adsConvertAdObjectRecordToPlainJS")(s),
        d = (o = c.creative) == null ? void 0 : o.asset_feed_spec;
      return V(d) === 0 || (u && !l)
        ? r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(s)
        : s;
    }
    function gt(e) {
      return X(e) && ke(e) && Le(e);
    }
    function ht(e, t) {
      return e == null || t == null
        ? !1
        : t === r("AdsPromotedObjectTypes").MOBILE_APP &&
            e === r("AdsAPIObjectives").LINK_CLICKS;
    }
    function yt(e) {
      return (
        e === r("AdsPromotedObjectTypes").MOBILE_APP ||
        e === r("AdsPromotedObjectTypes").MESSENGER ||
        e === r("AdsPromotedObjectTypes").WHATSAPP ||
        e === r("AdsPromotedObjectTypes").INSTAGRAM ||
        e === r("AdsPromotedObjectTypes").WEBSITE_AND_MESSAGES ||
        e === r("AdsPromotedObjectTypes").LEAD_FORM_MESSENGER ||
        e === r("AdsPromotedObjectTypes").LEAD_FROM_IG_DIRECT ||
        e === r("AdsPromotedObjectTypes").WHATSAPP_CHANNEL
      );
    }
    ((l.convertDCOAdFormatToUIFormat = c),
      (l.convertUIFormatToDCOAdFormat = d),
      (l.convertDCOAdFormatToMediaFormat = m),
      (l.getAssetFeedMediaFieldForDCOAdFormat = p),
      (l.isLeadGenPhoneCallSelected = _),
      (l.isTrafficOrConversionsPhoneCallSelected = f),
      (l.hasMediaFormat = g),
      (l.hasCreativeAssetGroupSpecMedia = h),
      (l.hasCagOrPCAOriginAndMediaFromSpec = y),
      (l.hasCarouselFormat = C),
      (l.hasPostFormat = b),
      (l.hasSingleVideoFormat = v),
      (l.hasSingleImageFormat = S),
      (l.hasAutomaticFormat = R),
      (l.hasPACAutomaticFormat = L),
      (l.hasPACCarouselFormat = E),
      (l.hasPlacementCustomizationAutomaticFormat = k),
      (l.isAdgroupUsingNonDofAssetFeedSpec = I),
      (l.usesAssetFeedVideoWritePath = T),
      (l.isAdgroupUsingNonTextOnlyDofAssetFeedSpec = D),
      (l.isAdgroupUsingSomeOnsiteDestinations = x),
      (l.isAdgroupUsingSomeCallToActions = $),
      (l.isAdgroupUsingOnlyCTXMultiDestinations = P),
      (l.isAdgroupUsingOnlyOnsiteDestinations = N),
      (l.isAdgroupUsingOnlyPrivateMessageFromRecord = M),
      (l.isAdgroupUsingPrivateReplyAutomation = w),
      (l.isAdgroupUsingOnlySupportedOnsiteDestinationsSpecs = A),
      (l.restoreOnsiteDestinations = F),
      (l.canPacAdgroupUsingDOF = O),
      (l.isPacAdgroupUsingTextDOF = B),
      (l.isEmptyAssetFeedValue = U),
      (l.getAssetFeedValueKeyCount = V),
      (l.isAssetFeedSpecEmpty = G),
      (l.isAdgroupUsingAssetFeedFromRecord = z),
      (l.hasAssetFeedSpecWithoutOnlyOnsiteDestinations = j),
      (l.isAAAFromRecord = Q),
      (l.isPACAdgroupFromRecord = X),
      (l.isPACAdgroup = Y),
      (l.isPACAdgroupWithExistingPosts = J),
      (l.isInstagramExistingPostPublishedAdgroupFromRecord = Z),
      (l.isDLOAdgroupFromRecord = ee),
      (l.hasLanguageCustomizationFromRecord = te),
      (l.isPACIXAdFromRecord = ne),
      (l.hasPlacementCustomizationFromRecord = re),
      (l.hasLanguageOrPlacementCustomizationFromRecord = oe),
      (l.isLocalizedPlacementsAdgroupFromRecord = ae),
      (l.isDofAdgroupFromSpec = ie),
      (l.isTextOnlyDofAdgroupFromSpec = le),
      (l.isDofMessagingDestinationAdgroupFromSpec = se),
      (l.isUnifiedProfileVisitsDestinationAdgroupFromSpec = ue),
      (l.hasMediaUploadedFromCreativeAssetGroupSpec = ce),
      (l.isPACAdgroupFromRecordOrDofMessagingDestinationAdgroupFromSpec = de),
      (l.isPACOrMCAAdgroupFromRecord = me),
      (l.isPACAndIGAdsFromRecord = pe),
      (l.isDofWithImageAdgroupFromRecord = _e),
      (l.isDofWithUCAAdgroupFromRecord = fe),
      (l.isDCAssetCustomizationAdgroupFromSpec = ge),
      (l.isRegularDCOAdgroupFromRecord = he),
      (l.isMCAAdgroupFromRecord = ye),
      (l.isDOFAdgroupFromRecord = Ce),
      (l.isFormatAutomationAdgroupFromRecord = be),
      (l.isDCOWithBrandedContent = ve),
      (l.isBulkEditable = Se),
      (l.doesAdgroupHaveImages = Le),
      (l.doesAdgroupHaveDefaultImage = Ee),
      (l.doesAdgroupHaveVideos = ke),
      (l.doesAdgroupHaveDefaultVideo = Ie),
      (l.getErrorForDefaultAsset = xe),
      (l.getErrorsForAssetItemList = Pe),
      (l.getErrorObjectsForAssetItemList = Ne),
      (l.isAssetFeedAdWithCarouselImageFormat = Me),
      (l.checkIfDraftCampaignAlreadyHasDraftDCAd = we),
      (l.checkIfDraftCampaignAlreadyHasDraftACOAd = Ae),
      (l.isDynamicCreativeAdgroup = Fe),
      (l.isAutomaticFlowLiteAdgroup = Oe),
      (l.hasCreativeFeaturesAdgroup = Be),
      (l.isAutomaticFlow = We),
      (l.isAutomaticFlowFromCreative = qe),
      (l.getTargetObjectType = Ue),
      (l.setOptimizationType = Ve),
      (l.getDistinctMediaAssetCount = He),
      (l.getMediaTypeFromFormat = Ge),
      (l.hasMultipleAssets = je),
      (l.getAdditionalPlacementCount = Ke),
      (l.getAssetMediaAdlabelCount = Qe),
      (l.isTextOnlyDofAssetFeedSpec = Ye),
      (l.getAssetsForField = Je),
      (l.isDofWithImageAssetFeedSpec = Ze),
      (l.isAcoAutoflowAssetFeedSpec = et),
      (l.getDLOMediaFormat = nt),
      (l.isDLOForAAA = rt),
      (l.isSafeImageURL = ot),
      (l.isStaticCreativeWithAssetFeedSpec = at),
      (l.isCreativeBadgeFromRecord = it),
      (l.convertAdsErrorsToMessage = st),
      (l.getIsAudiosAdgroupEnabled = ut),
      (l.getAdgroupAudiosType = ct),
      (l.getAdgroupIsAudioSwap = dt),
      (l.getAdgroupAudiosIDs = mt),
      (l.getAdgroupAudiosAsset = pt),
      (l.isClickToMultiDestAds = _t),
      (l.removeFieldFromAssetFeedSpec = ft),
      (l.isPACMixedImageAndVideoFromRecord = gt),
      (l.shouldAddObjectStoreURLForTrafficAndPromotedApp = ht),
      (l.isAppOrMessagingDestination = yt));
  },
  98,
);
