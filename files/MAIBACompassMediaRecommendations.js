__d(
  "MAIBACompassMediaRecommendations",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["description", "generation_status", "id", "label"],
      u = 160,
      c = 100,
      d = 3;
    function m(e) {
      return e.videoID != null && e.videoID !== ""
        ? "video:" + e.videoID
        : e.imageHash != null && e.imageHash !== ""
          ? e.imageHash
          : e.compassCreativeID != null && e.compassCreativeID !== ""
            ? "compass:" + e.compassCreativeID
            : null;
    }
    function p(e) {
      var t = new Map();
      return (
        e.addedMedia.forEach(function (e) {
          var n,
            r,
            o,
            a = {
              compassCreativeID: (n = e.compassCreativeID) != null ? n : null,
              imageHash: (r = e.imageHash) != null ? r : null,
              imageURL: e.imageURL,
              videoID: (o = e.videoID) != null ? o : null,
            },
            i = m(a);
          i != null && (t.set("library:" + i, a), t.set("retained:" + i, a));
        }),
        t
      );
    }
    function _(e) {
      return (
        e.video_id != null &&
        e.video_id !== "" &&
        e.reuse_status === "needs_import" &&
        (e.media_source === "facebook_page" || e.media_source === "instagram")
      );
    }
    function f(e, t, n) {
      if (!n)
        return [].concat(
          e.selectedTileIDs.flatMap(function (e) {
            var n,
              r,
              o,
              a = t.get(e);
            return a == null || _(a)
              ? []
              : [
                  {
                    compassCreativeID: null,
                    imageHash: (n = a.image_hash) != null ? n : null,
                    imageURL: (r = a.image_url) != null ? r : null,
                    videoID: (o = a.video_id) != null ? o : null,
                  },
                ];
          }),
          e.addedMedia.map(function (e) {
            var t, n;
            return {
              compassCreativeID: null,
              imageHash: (t = e.imageHash) != null ? t : null,
              imageURL: e.imageURL,
              videoID: (n = e.videoID) != null ? n : null,
            };
          }),
        );
      var r = [],
        o = new Set(),
        a = function (t) {
          var e = m(t);
          if (e != null) {
            if (o.has(e)) return;
            o.add(e);
          }
          r.push(t);
        },
        i = p(e);
      return (
        e.selectedTileIDs.forEach(function (n) {
          var r = t.get(n);
          if (r != null && r.target_ad_id === e.adID) {
            var o, l, s, u;
            a({
              compassCreativeID: (o = r.compass_creative_id) != null ? o : null,
              imageHash: (l = r.image_hash) != null ? l : null,
              imageURL: (s = r.image_url) != null ? s : null,
              videoID: (u = r.video_id) != null ? u : null,
            });
            return;
          }
          var c = i.get(n);
          c != null && a(c);
        }),
        e.addedMedia.forEach(function (e) {
          var t, n, r;
          return a({
            compassCreativeID: (t = e.compassCreativeID) != null ? t : null,
            imageHash: (n = e.imageHash) != null ? n : null,
            imageURL: e.imageURL,
            videoID: (r = e.videoID) != null ? r : null,
          });
        }),
        r
      );
    }
    function g(e, t, n) {
      return (
        (e != null && e !== "") ||
        (t != null && t !== "") ||
        (n != null && n !== "")
      );
    }
    function h(e, t) {
      var n = p(e);
      return (
        e.addedMedia.every(function (e) {
          return g(e.imageHash, e.videoID, e.compassCreativeID);
        }) &&
        e.selectedTileIDs.every(function (r) {
          var o = t.get(r);
          return (
            (o != null &&
              o.target_ad_id === e.adID &&
              g(o.image_hash, o.video_id, o.compass_creative_id)) ||
            n.has(r)
          );
        })
      );
    }
    function y(e, t) {
      var n,
        r,
        o = { EMPTY: 1, FAILED: 2, PENDING: 3, READY: 0, UNAVAILABLE: 4 };
      return ((n = o[t != null ? t : ""]) != null ? n : -1) >
        ((r = o[e != null ? e : ""]) != null ? r : -1)
        ? t
        : e != null
          ? e
          : t;
    }
    function C(e) {
      var t,
        n,
        r = e.reuse_status;
      return r != null && r !== "reusable" && e.post_id != null
        ? "source:" +
            e.post_id +
            ":" +
            ((t = (n = e.photo_id) != null ? n : e.ig_media_id) != null
              ? t
              : "")
        : null;
    }
    function b(e) {
      if (e.image_hash == null) return e.reuse_status;
      var t = e.media_source;
      return t === "facebook_page" || t === "instagram" ? "in_library" : null;
    }
    function v(e) {
      var t = e.target_ad_name;
      return t != null && e.label === "Media for " + t
        ? String(s._(/*BTDS*/ "", [s._param("ad name", t)]))
        : e.label;
    }
    function S(e, t, n) {
      var r,
        o = e.video_id,
        a = o != null && o !== "",
        i =
          t &&
          !a &&
          (e.image_hash == null || e.image_hash === "") &&
          e.compass_creative_id !== ""
            ? e.compass_creative_id
            : null,
        l = a || (i != null && e.compass_creative_media_type === "VIDEO"),
        s =
          o != null && o !== ""
            ? n || !_(e)
              ? "video:" + o
              : null
            : i != null
              ? "compass:" + i
              : (r = e.image_hash) != null
                ? r
                : n
                  ? C(e)
                  : null;
      return { compassCreativeID: i, isVideo: l, reuseKey: s };
    }
    function R(e, t, n, r) {
      (n === void 0 && (n = !1), r === void 0 && (r = !1));
      var o = [],
        a = new Map();
      return (
        e.forEach(function (e) {
          var i,
            l,
            s,
            d,
            m,
            p = e.target_ad_id,
            _ = e.video_id,
            f = _ != null && _ !== "",
            g = S(e, t, r),
            h = g.compassCreativeID,
            C = g.isVideo,
            R = g.reuseKey;
          if (!(p == null || p === "")) {
            var L = a.get(p);
            if (L == null) {
              var E, k;
              if (!n && o.length >= c) return;
              var I = e.target_ad_minimum_new_media_selection_count;
              ((L = o.length),
                a.set(p, L),
                o.push({
                  adCallToAction: e.target_ad_call_to_action,
                  adDestination: e.target_ad_destination,
                  adFormat: e.target_ad_format,
                  adHeadline: e.target_ad_headline,
                  adID: p,
                  adName: (E = e.target_ad_name) != null ? E : p,
                  adPrimaryText: e.target_ad_primary_text,
                  compassInsightUnitID: e.compass_insight_unit_id,
                  generationIDs: [],
                  generationStatus: e.generation_status,
                  generationStyles:
                    (k = e.compass_generation_styles) != null ? k : [],
                  imageGenerationEligible:
                    e.target_ad_image_generation_eligible === !0,
                  isVideoOnly: e.target_ad_video_only === !0,
                  minimumNewMediaSelectionCount:
                    I == null || (Number.isSafeInteger(I) && I > 0) ? I : null,
                  targetAdSetID: e.target_adset_id,
                  tiles: [],
                }));
            }
            var T = o[L],
              D = e.generation_id,
              x = (i = T.generationIDs) != null ? i : [];
            if (
              ((o[L] = babelHelpers.extends({}, T, {
                compassInsightUnitID:
                  (l = T.compassInsightUnitID) != null
                    ? l
                    : e.compass_insight_unit_id,
                generationIDs:
                  D != null && D !== "" && !x.includes(D)
                    ? [].concat(x, [D])
                    : x,
                generationStatus: y(T.generationStatus, e.generation_status),
                generationStyles: Array.from(
                  new Set(
                    [].concat(
                      (s = T.generationStyles) != null ? s : [],
                      (d = e.compass_generation_styles) != null ? d : [],
                    ),
                  ),
                ),
                targetAdSetID:
                  (m = T.targetAdSetID) != null ? m : e.target_adset_id,
              })),
              !(R == null || R === ""))
            ) {
              var $ = o[L];
              (!t && $.tiles.length >= u) ||
                $.tiles.some(function (e) {
                  return e.reuseKey === R;
                }) ||
                (o[L] = babelHelpers.extends({}, $, {
                  tiles: [].concat($.tiles, [
                    babelHelpers.extends(
                      {
                        coverImageURL: e.image_url,
                        coverVideoURL: h != null && C ? e.video_url : null,
                      },
                      h != null ? { compassCreativeID: h } : {},
                      {
                        createdTime: e.created_time,
                        description: e.description,
                        generationID: e.generation_id,
                        generationStyle: e.generation_style,
                        isAIGenerated: e.badge === "AI",
                        isPreselected: e.selected_by_default === !0,
                        isVideo: C,
                        mediaSource:
                          r && e.media_source != null
                            ? {
                                alsoKeys: e.media_source_keys,
                                alsoLabel: e.media_source_also_label,
                                key: e.media_source,
                                label: e.media_source_label,
                                sourceID: e.media_source_id,
                              }
                            : null,
                        previewReuseStatus: C ? null : b(e),
                        previewVideoURL: C ? e.video_url : null,
                        rank: r
                          ? {
                              broad: e.fit_broad,
                              engagement: e.fit_engagement,
                              position:
                                e.rank_position != null
                                  ? e.rank_position
                                  : null,
                              product: e.fit_product,
                              reason: e.fit_reason,
                              total: e.rank_total != null ? e.rank_total : null,
                            }
                          : null,
                        reuseKey: R,
                        sourceDescription: e.source_description,
                        sourceImageHash: e.source_image_hash,
                        sourceImageURL: e.source_image_url,
                        tileID: e.id,
                        title: v(e),
                        videoID: f ? _ : null,
                      },
                    ),
                  ]),
                }));
            }
          }
        }),
        o.map(function (e) {
          var t = new Map(),
            n = e.tiles.filter(function (e) {
              return e.isAIGenerated !== !0;
            });
          return (
            e.tiles.forEach(function (e) {
              var n, r;
              if (e.isAIGenerated === !0) {
                var o = (n = e.generationStyle) != null ? n : "",
                  a = (r = t.get(o)) != null ? r : [];
                t.set(o, [].concat(a, [e]));
              }
            }),
            babelHelpers.extends({}, e, {
              tiles: [].concat(n, Array.from(t.values()).flat()),
            })
          );
        })
      );
    }
    function L(e) {
      return typeof e == "string" && e !== "" ? e : null;
    }
    function E(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function k(e) {
      try {
        return JSON.parse(e);
      } catch (e) {
        return null;
      }
    }
    function I(e) {
      var t = E(e == null || e === "" ? null : k(e));
      if (t == null) return null;
      var n =
        typeof t.generated_creatives == "string"
          ? k(t.generated_creatives)
          : t.generated_creatives;
      return {
        creatives: (Array.isArray(n) ? n : []).flatMap(function (e) {
          var t = E(e);
          return t == null
            ? []
            : [
                {
                  compassInsightUnitID: L(t.compass_insight_unit_id),
                  generationID: L(t.generation_id),
                  generationStyle: L(t.generation_style),
                  id: L(t.id),
                  imageHash: L(t.image_hash),
                  imageURL: L(t.image_url),
                  isOriginal: t.provenance === "original",
                  videoID: L(t.video_id),
                  videoURL: L(t.video_url),
                },
              ];
        }),
        generationID: L(t.generation_id),
        hasFailedRequests: t.has_failed_requests === !0,
        status: L(t.status),
      };
    }
    var T = {
      failed: "FAILED",
      generating: "PENDING",
      processing: "PENDING",
      ready: "READY",
      unavailable: "UNAVAILABLE",
    };
    function D(e) {
      return (
        e.generation_status != null &&
        e.generation_status !== "READY" &&
        !g(e.image_hash, e.video_id, e.compass_creative_id)
      );
    }
    function x(e) {
      if (e.videoID != null)
        return {
          fields: { video_id: e.videoID },
          isVideo: !0,
          key: "video://" + e.videoID,
        };
      if (e.imageHash != null)
        return {
          fields: {
            image_hash: e.imageHash,
            image_url: e.imageURL,
            source_type: "ADIMAGE",
          },
          isVideo: !1,
          key: "imagehash://" + e.imageHash,
        };
      if (e.id == null || (e.imageURL == null && e.videoURL == null))
        return null;
      var t = e.videoURL != null;
      return {
        fields: babelHelpers.extends(
          {
            compass_creative_id: e.id,
            compass_creative_media_type: t ? "VIDEO" : "IMAGE",
          },
          t ? { video_url: e.videoURL } : { image_url: e.imageURL },
        ),
        isVideo: t,
        key: "compass://" + e.id,
      };
    }
    function $(t, n) {
      var r,
        o,
        a =
          (r = T[(o = n.status) != null ? o : ""]) != null ? r : "UNAVAILABLE";
      if (a === "PENDING") return t;
      var i = a === "READY" && n.hasFailedRequests ? "FAILED" : a,
        l = new Set(
          t.map(function (e) {
            return e.id;
          }),
        );
      return t.flatMap(function (r) {
        var o = r.target_ad_id;
        if (o == null || o === "" || !D(r)) return [r];
        var a = r.description,
          u = r.generation_status,
          c = r.id,
          m = r.label,
          p = babelHelpers.objectWithoutPropertiesLoose(r, e),
          _ = new Map();
        t.forEach(function (e) {
          var t = e.generation_style;
          if (e.target_ad_id === o && e.badge === "AI" && t != null) {
            var n;
            _.set(t, ((n = _.get(t)) != null ? n : 0) + 1);
          }
        });
        var f = new Map(),
          g = n.creatives.flatMap(function (e) {
            var t,
              a,
              i,
              u,
              c,
              m = x(e),
              g = m == null ? null : o + ":" + m.key,
              h = (t = e.generationStyle) != null ? t : "Creative Compass";
            if (
              m == null ||
              g == null ||
              l.has(g) ||
              e.isOriginal ||
              (e.compassInsightUnitID != null &&
                e.compassInsightUnitID !== r.compass_insight_unit_id) ||
              (r.target_ad_video_only === !0 && !m.isVideo) ||
              ((a = f.get(h)) != null ? a : 0) >= d
            )
              return [];
            f.set(h, ((i = f.get(h)) != null ? i : 0) + 1);
            var y = ((u = _.get(h)) != null ? u : 0) + 1;
            return (
              _.set(h, y),
              [
                babelHelpers.extends({}, p, m.fields, {
                  badge: "AI",
                  description: String(s._(/*BTDS*/ "", [s._param("idea", h)])),
                  generation_id:
                    (c = e.generationID) != null ? c : n.generationID,
                  generation_status: "READY",
                  generation_style: h,
                  id: g,
                  label: h + " " + y,
                }),
              ]
            );
          }),
          h =
            g.length > 0 ||
            t.some(function (e) {
              return e.target_ad_id === o && !D(e);
            }),
          y =
            r.target_ad_video_only === !0 && !h
              ? "UNAVAILABLE"
              : i === "READY" && !h
                ? "EMPTY"
                : i;
        return y === "READY"
          ? g
          : [].concat(g, [
              babelHelpers.extends({}, r, { generation_status: y }),
            ]);
      });
    }
    ((l.isPageReelOption = _),
      (l.getOrderedAdMedia = f),
      (l.isAdMediaSelectionComplete = h),
      (l.getPreviewOnlyKey = C),
      (l.getTileTitle = v),
      (l.buildAdMediaRecommendationGroups = R),
      (l.parseCompassGenerationResult = I),
      (l.refreshCompassOptions = $));
  },
  226,
);
