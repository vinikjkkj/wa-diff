__d(
  "AdsVideoValidationMigrationUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdsAPIAdgroupPaths",
    "AdsAccountUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsError",
    "AdsIGLegacyMediaWarningGating",
    "AdsInstagramErrorUtils",
    "AdsInstagramMediaSpecs",
    "AdsInstreamCapabilityUtils",
    "AdsInstreamVideoErrorUtils",
    "AdsThreadsMediaSpecs",
    "AdsVideoConfig.experimental",
    "AdsVideoConstraintsUtils",
    "AdsVideoSpecs",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e = 0.5625,
      d = 9 / 16,
      m = 0.5625,
      p = 0.8,
      _ = 0,
      f = 1.91,
      g = 0.01;
    function h(e, t, n) {
      return e >= (t != null ? t : -1 / 0) && e <= (n != null ? n : 1 / 0);
    }
    function y(e, t) {
      var n,
        r = (n = t.aspectRatioTolerance) != null ? n : g,
        o =
          t.minWarningAspectRatio != null
            ? t.minWarningAspectRatio * (1 - r)
            : null,
        a =
          t.maxWarningAspectRatio != null
            ? t.maxWarningAspectRatio * (1 + r)
            : null;
      return h(e, o, a);
    }
    function C(e, t) {
      var n = [];
      if (
        (t.maxWarningLength != null &&
          Math.floor(e.length) > Number(t.maxWarningLength) &&
          n.push(
            new (r("AdsError"))(
              1443209,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var o = e.width / e.height;
        y(o, t) ||
          n.push(
            new (r("AdsError"))(
              1443208,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
      }
      return (
        h(e.width, t.minWarningWidth) ||
          n.push(
            new (r("AdsError"))(
              1443205,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.spherical &&
          n.push(
            new (r("AdsError"))(
              1443214,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        n
      );
    }
    function b(e, t, n) {
      n === void 0 && (n = !1);
      var r =
          n === !0
            ? t == null
              ? void 0
              : t.max_video_duration_for_carousel
            : t == null
              ? void 0
              : t.max_video_duration,
        o = r == null ? void 0 : r.value,
        a = r == null ? void 0 : r.error_code_name;
      if (!h(Math.floor(e.length), 0, o)) return a;
    }
    function v(e, t) {
      for (var n = !1, r = 0; r < t.length; r++) {
        var o,
          a = (o = t[r]) == null ? void 0 : o.supported_aspect_ratio,
          i = a[0] * (1 - g),
          l = a[1] * (1 + g),
          s = h(e, i, l);
        n = n || s;
      }
      return n;
    }
    function S(e, t, n) {
      n === void 0 && (n = !1);
      var r =
          n === !0
            ? t == null
              ? void 0
              : t.carousel_video_ratio
            : t == null
              ? void 0
              : t.single_video_ratio,
        o = r == null ? void 0 : r.value,
        a = r == null ? void 0 : r.error_code_name;
      if (e.height && e.width && o) {
        var i = e.width / e.height;
        if (!v(i, o)) return a;
      }
    }
    function R(e, t, n, a, i) {
      (t === void 0 && (t = 0),
        n === void 0 && (n = 0),
        a === void 0 && (a = 0),
        i === void 0 && (i = 0));
      var l, s;
      return (
        !h(
          e.width,
          r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
        ) ||
        (!h(e.width, r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH_LOW_RES) &&
          o("AdsIGLegacyMediaWarningGating").isWithinIGSRMaxVideoDuration(
            e.length,
          ))
          ? ((l = t), (s = n))
          : ((l = a), (s = i)),
        { minWarningWidth: l, minWarningHeight: s }
      );
    }
    function L(e, t, n, r, o, a, i) {
      (n === void 0 && (n = !1),
        r === void 0 && (r = 0),
        o === void 0 && (o = 0),
        a === void 0 && (a = 0),
        i === void 0 && (i = 0));
      var l = n
          ? t == null
            ? void 0
            : t.min_carousel_video_width
          : t == null
            ? void 0
            : t.min_video_width,
        s = l == null ? void 0 : l.value,
        u = l == null ? void 0 : l.error_code_name,
        c = R(e, r, o, a, i),
        d = c.minWarningWidth;
      if (((s = d), !h(e.width, s))) return u;
    }
    function E(e, t, n, a) {
      var i = [],
        l = o("AdsVideoConstraintsUtils").getMaxVideoDurationInSecForStories();
      if (
        (h(Math.floor(e.length), t.minWarningLength, l) ||
          i.push(
            new (r("AdsError"))(
              2875022,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        !h(
          e.width,
          r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
        ) ||
        (!h(e.width, r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH_LOW_RES) &&
          o("AdsIGLegacyMediaWarningGating").isWithinIGSRMaxVideoDuration(
            e.length,
          ))
          ? ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_WIDTH_WITH_SR_FOR_IG),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_HEIGHT_WITH_SR_FOR_IG_STORY_REELS))
          : ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_MEDIA_WIDTH_LOW_RES),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_STORY_MEDIA_HEIGHT_LOW_RES)),
        h(e.width, t.minWarningWidth) ||
          i.push(
            new (r("AdsError"))(
              1772076,
              o("AdsInstagramErrorUtils")
                .getWrongVideoDimensionErrorMessage(
                  t.minWarningWidth,
                  t.minWarningHeight,
                )
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var s = e.width / e.height,
          c =
            n !== !0 && t.supportsCarousel !== !0
              ? o("AdsIGLegacyMediaWarningGating").getIGSingleStoryVideoSpec(!0)
              : null,
          d = y(s, t) || y(s, r("AdsVideoSpecs").INSTAGRAM_STREAM),
          m =
            c != null
              ? o("AdsIGLegacyMediaWarningGating").pickIGLegacyOrRelaxedResult(
                  d,
                  y(s, c),
                )
              : d;
        m ||
          i.push(
            new (r("AdsError"))(
              1772130,
              u
                ._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {})
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
      }
      return i;
    }
    function k(e, t, n) {
      var o,
        a = [],
        i = e.width,
        l = e.height,
        s = l > 0 ? i / l : 0,
        c = Math.floor(e.length),
        d = r("gkx")("28843"),
        m = n == null || (o = n.max_video_duration) == null ? void 0 : o.value,
        p = d
          ? Math.max(
              m != null ? m : 0,
              r("AdsThreadsMediaSpecs").MAX_GAP_VIDEO_DURATION_IN_SEC,
            )
          : m != null
            ? m
            : r("AdsThreadsMediaSpecs").MAX_VIDEO_DURATION_IN_SEC;
      c > p &&
        a.push(
          new (r("AdsError"))(
            4588030,
            u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            {
              level: r("AdsError").Level.WARN,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                .VIDEO_DATA.VIDEO_ID,
            },
          ),
        );
      var _ = r("gkx")("1742"),
        f = _ ? 4588046 : 4588035,
        g = _
          ? u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})
          : u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {});
      return (
        y(s, t) ||
          a.push(
            new (r("AdsError"))(f, g, {
              level: r("AdsError").Level.RECOMMEND,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                .VIDEO_DATA.VIDEO_ID,
            }),
          ),
        a
      );
    }
    function I(t, n, a, i) {
      var l = c._(/*BTDS*/ ""),
        s = [];
      if (i != null) {
        var d;
        (b(t, i, a),
          S(t, i, a),
          L(
            t,
            i,
            a,
            (d = r("AdsInstagramMediaSpecs")).MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
            d.MIN_VIDEO_HEIGHT_WITH_SR_FOR_IG_FEED,
            d.MIN_MEDIA_WIDTH_LOW_RES,
            d.MIN_STREAM_MEDIA_HEIGHT_LOW_RES,
          ));
      }
      var m =
        n.supportsCarousel === !0
          ? n.maxWarningLength
          : o(
              "AdsVideoConstraintsUtils",
            ).getMaxVideoDurationInSecForSingleVideoStream();
      if (!h(Math.floor(t.length), n.minWarningLength, m)) {
        var p = n.supportsCarousel === !0 ? 2238149 : 2238132,
          _ =
            n.supportsCarousel === !0
              ? u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {})
              : u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {});
        s.push(
          new (r("AdsError"))(p, _, {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.VIDEO_DATA
              .VIDEO_ID,
          }),
        );
      }
      if (
        (!h(
          t.width,
          r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
        ) ||
        (!h(t.width, r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH_LOW_RES) &&
          o("AdsIGLegacyMediaWarningGating").isWithinIGSRMaxVideoDuration(
            t.length,
          ))
          ? ((n.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_WIDTH_WITH_SR_FOR_IG),
            (n.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_HEIGHT_WITH_SR_FOR_IG_FEED))
          : ((n.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_MEDIA_WIDTH_LOW_RES),
            (n.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_STREAM_MEDIA_HEIGHT_LOW_RES)),
        h(t.width, n.minWarningWidth) ||
          s.push(
            new (r("AdsError"))(
              1772076,
              o("AdsInstagramErrorUtils")
                .getWrongVideoDimensionErrorMessage(
                  n.minWarningWidth,
                  n.minWarningHeight,
                )
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        t.height && t.width)
      ) {
        var f = t.width / t.height,
          g =
            n.supportsCarousel === !1
              ? babelHelpers.extends({}, n, { minWarningAspectRatio: e })
              : n;
        y(f, g) ||
          s.push(
            new (r("AdsError"))(
              1772074,
              o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                g.maxWarningAspectRatio,
                g.minWarningAspectRatio,
                l,
              ),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
      }
      return s;
    }
    function T(e, t) {
      var n = c._(/*BTDS*/ ""),
        a = [],
        i =
          t.supportsCarousel === !0
            ? t.maxWarningLength
            : r("AdsInstagramMediaSpecs")
                .MAX_PROFILE_FEED_VIDEO_DURATION_IN_SEC_FOR_GREATER_THAN_TWO_MIN_ADS;
      if (!h(Math.floor(e.length), t.minWarningLength, i)) {
        var l = t.supportsCarousel === !0 ? 2238232 : 2238251,
          s =
            t.supportsCarousel === !0
              ? u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {})
              : u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {});
        a.push(
          new (r("AdsError"))(l, s, {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.VIDEO_DATA
              .VIDEO_ID,
          }),
        );
      }
      var m = !h(
          e.width,
          r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
        ),
        p = !h(e.width, r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH_LOW_RES);
      if (
        (m ||
        (p &&
          o("AdsIGLegacyMediaWarningGating").isWithinIGSRMaxVideoDuration(
            e.length,
          ))
          ? ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_WIDTH_WITH_SR_FOR_IG),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_HEIGHT_WITH_SR_FOR_IG_FEED))
          : ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_MEDIA_WIDTH_LOW_RES),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_STREAM_MEDIA_HEIGHT_LOW_RES)),
        h(e.width, t.minWarningWidth) ||
          a.push(
            new (r("AdsError"))(
              1772141,
              o("AdsInstagramErrorUtils")
                .getWrongVideoDimensionErrorMessage(
                  t.minWarningWidth,
                  t.minWarningHeight,
                )
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var _ = e.width / e.height,
          f = babelHelpers.extends({}, t, { minWarningAspectRatio: d }),
          g = 2875087,
          C = t.supportsCarousel === !1 ? f : t;
        (!y(_, C) &&
          t.supportsCarousel === !1 &&
          a.push(
            new (r("AdsError"))(
              g,
              o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                C.maxWarningAspectRatio,
                C.minWarningAspectRatio,
                n,
              ),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
          !y(_, C) &&
            t.supportsCarousel === !0 &&
            a.push(
              new (r("AdsError"))(
                1772048,
                o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                  C.maxWarningAspectRatio,
                  C.minWarningAspectRatio,
                  n,
                ),
                {
                  level: r("AdsError").Level.WARN,
                  path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                    .VIDEO_DATA.VIDEO_ID,
                },
              ),
            ));
      }
      return a;
    }
    function D(t, n, a) {
      var i = c._(/*BTDS*/ ""),
        l = [],
        s = n.maxWarningLength;
      if (!h(Math.floor(t.length), n.minWarningLength, s)) {
        var d = n.supportsCarousel === !0 ? 2238235 : 2238236,
          m =
            n.supportsCarousel === !0
              ? u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {})
              : u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {});
        l.push(
          new (r("AdsError"))(d, m, {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.VIDEO_DATA
              .VIDEO_ID,
          }),
        );
      }
      if (
        ((n.minWarningWidth = r(
          "AdsInstagramMediaSpecs",
        ).MIN_MEDIA_WIDTH_LOW_RES),
        (n.minWarningHeight = r(
          "AdsInstagramMediaSpecs",
        ).MIN_STREAM_MEDIA_HEIGHT_LOW_RES),
        h(t.width, n.minWarningWidth) ||
          l.push(
            new (r("AdsError"))(
              1772141,
              o("AdsInstagramErrorUtils")
                .getWrongVideoDimensionErrorMessage(
                  n.minWarningWidth,
                  n.minWarningHeight,
                )
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        t.height && t.width)
      ) {
        var p = t.width / t.height,
          _ =
            n.supportsCarousel === !1
              ? babelHelpers.extends({}, n, { minWarningAspectRatio: e })
              : n;
        (!y(p, _) &&
          n.supportsCarousel === !1 &&
          l.push(
            new (r("AdsError"))(
              2875072,
              o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                _.maxWarningAspectRatio,
                _.minWarningAspectRatio,
                i,
              ),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
          !y(p, _) &&
            n.supportsCarousel === !0 &&
            l.push(
              new (r("AdsError"))(
                2875010,
                o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                  _.maxWarningAspectRatio,
                  _.minWarningAspectRatio,
                  i,
                ),
                {
                  level: r("AdsError").Level.WARN,
                  path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                    .VIDEO_DATA.VIDEO_ID,
                },
              ),
            ));
      }
      return l;
    }
    function x(e, t) {
      var n = c._(/*BTDS*/ ""),
        a = [],
        i = t.maxWarningLength;
      if (!h(Math.floor(e.length), t.minWarningLength, i)) {
        var l = t.supportsCarousel === !0 ? 2238241 : 2238242,
          s =
            t.supportsCarousel === !0
              ? u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {})
              : u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {});
        a.push(
          new (r("AdsError"))(l, s, {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.VIDEO_DATA
              .VIDEO_ID,
          }),
        );
      }
      if (
        ((t.minWarningWidth = r(
          "AdsInstagramMediaSpecs",
        ).MIN_MEDIA_WIDTH_LOW_RES),
        (t.minWarningHeight = r(
          "AdsInstagramMediaSpecs",
        ).MIN_EXPLORE_HOME_MEDIA_HEIGHT_LOW_RES),
        h(e.width, t.minWarningWidth) ||
          a.push(
            new (r("AdsError"))(
              1772141,
              o("AdsInstagramErrorUtils")
                .getWrongVideoDimensionErrorMessage(
                  t.minWarningWidth,
                  t.minWarningHeight,
                )
                .toString(),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var d = e.width / e.height,
          m = $(t);
        if (!y(d, m)) {
          var p = P(m);
          a.push(
            new (r("AdsError"))(
              p,
              o("AdsInstagramErrorUtils").getWrongVideoRatioErrorMessage(
                m.maxWarningAspectRatio,
                m.minWarningAspectRatio,
                n,
              ),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
        }
      }
      return a;
    }
    function $(e) {
      var t = r("gkx")("5365"),
        n = r("gkx")("21469"),
        o = t
          ? babelHelpers.extends({}, e, { maxWarningAspectRatio: p })
          : n
            ? babelHelpers.extends({}, e, { maxWarningAspectRatio: m })
            : e;
      return o;
    }
    function P(e) {
      var t = 2238260;
      return (
        e.maxWarningAspectRatio === m && (t = 2238270),
        e.maxWarningAspectRatio === p && (t = 2238293),
        e.supportsCarousel === !0 && (t = 2238243),
        t
      );
    }
    function N(e, t) {
      var n = [],
        a =
          e.liveStatus === "UNPUBLISHED" &&
          o("AdsCampaignLiveVideoAdsUtils").isSLVAEligible(),
        i = r("AdsInstagramMediaSpecs").MAX_REELS_VIDEO_DURATION_IN_SEC;
      if (
        (!a &&
          !h(Math.floor(e.length), t.minWarningLength, i) &&
          n.push(
            new (r("AdsError"))(
              2238152,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        !h(
          e.width,
          r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG,
        ) ||
        (!h(e.width, r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH_LOW_RES) &&
          o("AdsIGLegacyMediaWarningGating").isWithinIGSRMaxVideoDuration(
            e.length,
          ))
          ? ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_WIDTH_WITH_SR_FOR_IG),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_VIDEO_HEIGHT_WITH_SR_FOR_IG_STORY_REELS))
          : ((t.minWarningWidth = r(
              "AdsInstagramMediaSpecs",
            ).MIN_MEDIA_WIDTH_LOW_RES),
            (t.minWarningHeight = r(
              "AdsInstagramMediaSpecs",
            ).MIN_STORY_MEDIA_HEIGHT_LOW_RES)),
        h(e.width, t.minWarningWidth) ||
          n.push(
            new (r("AdsError"))(
              1772076,
              o("AdsInstagramErrorUtils").getWrongVideoDimensionErrorMessage(
                t.minWarningWidth,
                t.minWarningHeight,
              ),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var l = e.width / e.height,
          s = babelHelpers.extends({}, t, {
            maxWarningAspectRatio: f,
            minWarningAspectRatio: _,
          });
        y(l, s) ||
          n.push(
            new (r("AdsError"))(
              2238153,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.WARN,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
      }
      return n;
    }
    function M(e, t, n, a, i) {
      n === void 0 && (n = r("AdsError").Level.RECOMMEND);
      var l = [],
        s = o("AdsInstreamCapabilityUtils").isEligibleForInstreamLongVideoAds(
          !0,
          i,
        ),
        u = t.maxWarningLength;
      (s &&
        (u = o(
          "AdsVideoConstraintsUtils",
        ).getInstreamVideoDRLongMaxDurationInSec()),
        h(e.length, t.minWarningLength, u) ||
          l.push(o("AdsInstreamVideoErrorUtils").getWrongLengthError(n, s)));
      var c = r("AdsAccountUtils").hasCapabilityFromList(
        a,
        "ADS_INSTREAM_VIDEO_ENABLE_SLIDE_SHOW",
      );
      return (
        !c &&
          e.creator_product === 5 &&
          l.push(o("AdsInstreamVideoErrorUtils").getSlideShowError(n)),
        e.spherical &&
          l.push(o("AdsInstreamVideoErrorUtils").getSphericalError(n)),
        l
      );
    }
    function w(e, t, n) {
      n === void 0 && (n = r("AdsError").Level.WARN);
      var o = [],
        a = t.maxWarningLength;
      if (
        (h(e.length, t.minWarningLength, a) ||
          o.push(
            new (r("AdsError"))(
              1815755,
              c._(/*BTDS*/ "", [
                c._param(
                  "minimum Audience Network InStream video duration",
                  t.minWarningLength,
                ),
                c._param(
                  "maximum Audience Network InStream video duration",
                  a != null ? a - 1 : null,
                ),
              ]),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        h(
          e.length,
          r("AdsVideoConfig.experimental")
            .audienceNetworkInStreamVideoCTVMinDurationInSec,
          r("AdsVideoConfig.experimental")
            .audienceNetworkInStreamVideoCTVMaxDurationInSec,
        ) ||
          o.push(
            new (r("AdsError"))(
              2016032,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.height && e.width)
      ) {
        var i = e.width / e.height;
        y(i, t) ||
          o.push(
            new (r("AdsError"))(1815754, c._(/*BTDS*/ ""), {
              level: r("AdsError").Level.RECOMMEND,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                .VIDEO_DATA.VIDEO_ID,
            }),
          );
      }
      return (
        t.hasSound &&
          !e.has_sound &&
          o.push(
            new (r("AdsError"))(
              2016029,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        t.hasHDQuality &&
          !e.has_hd_quality &&
          o.push(
            new (r("AdsError"))(
              1885566,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        e.spherical &&
          o.push(
            new (r("AdsError"))(1815287, c._(/*BTDS*/ ""), {
              level: n,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                .VIDEO_DATA.VIDEO_ID,
            }),
          ),
        o
      );
    }
    function A(e, t) {
      var n = [];
      return (
        e.creator_product === 5 &&
          n.push(
            new (r("AdsError"))(1885824, c._(/*BTDS*/ ""), {
              level: r("AdsError").Level.RECOMMEND,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                .VIDEO_DATA.VIDEO_ID,
            }),
          ),
        n
      );
    }
    function F(e, t) {
      return [];
    }
    function O(e, t) {
      var n = [];
      if (e.height && e.width) {
        var o = e.width / e.height;
        y(o, t) ||
          n.push(
            new (r("AdsError"))(
              2446111,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          );
      }
      return (
        e.spherical &&
          n.push(
            new (r("AdsError"))(
              1815287,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              {
                level: r("AdsError").Level.RECOMMEND,
                path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC
                  .VIDEO_DATA.VIDEO_ID,
              },
            ),
          ),
        n
      );
    }
    ((l.inRange = h),
      (l.isValidAspectRatio = y),
      (l.validateFBStory = C),
      (l.validateInstagramStory = E),
      (l.validateThreadsStream = k),
      (l.validateInstagramStream = I),
      (l.validateInstagramProfileFeed = T),
      (l.validateInstagramSearchFeed = D),
      (l.validateInstagramExploreHome = x),
      (l.validateInstagramReels = N),
      (l.validateFacebookInstreamVideo = M),
      (l.validateAudienceNetworkVideo = w),
      (l.validateAudienceNetworkRewardedVideo = A),
      (l.validateWhatsAppStatus = F),
      (l.validateMessengerInbox = O));
  },
  226,
);
