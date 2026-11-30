__d(
  "AdsInstagramErrorUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdImageSpecs",
    "AdImageSpecsUtils",
    "AdsError",
    "AdsInstagramMediaSpecs",
    "AdsValidationConfig.experimental",
    "AdsVideoConstraintsUtils",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    function e(e, t) {
      if (!e.length) return null;
      var n =
          e.length > 1
            ? e
                .map(function (e) {
                  return c._(/*BTDS*/ "", [
                    c._param("bullet", "\u2022"),
                    c._param("error message", e.message),
                  ]);
                })
                .join("\n")
            : e[0].message,
        r = p(e);
      return r != null
        ? c._(/*BTDS*/ "", [c._param("title", r), c._param("combined", n)])
        : n;
    }
    function d(e) {
      return c._(/*BTDS*/ "", [c._param("error message", e)]);
    }
    function m(e) {
      var t = Array.from(
        new Set(
          e.map(function (e) {
            return e.message;
          }),
        ),
      );
      if (t.length === 0) return null;
      if (t.length === 1) return t[0];
      var n = t.map(d).join("\n");
      return c._(/*BTDS*/ "", [
        c._param("title", c._(/*BTDS*/ "")),
        c._param("combined", n),
      ]);
    }
    function p(e) {
      if (!e.length) return null;
      if (e.length > 1) return c._(/*BTDS*/ "");
      switch (e[0].key) {
        case 1772077:
        case 2016005:
          return c._(/*BTDS*/ "");
        case 1772073:
          return c._(/*BTDS*/ "");
        case 2016007:
          return c._(/*BTDS*/ "");
        case 2016006:
          return c._(/*BTDS*/ "");
        case 1772069:
          return c._(/*BTDS*/ "");
      }
      return null;
    }
    function _(e, t, n) {
      return c._(/*BTDS*/ "");
    }
    function f(e, t, n) {
      return n === r("AdsError").Level.RECOMMEND
        ? c._(/*BTDS*/ "")
        : t === !0
          ? c._(/*BTDS*/ "")
          : c._(/*BTDS*/ "");
    }
    function g(e, t) {
      return c._(/*BTDS*/ "", [
        c._param(
          "minimum Instagram ad video width",
          e != null ? e : r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH,
        ),
        c._param(
          "minimum Instagram ad video height",
          t != null ? t : r("AdsInstagramMediaSpecs").MIN_STREAM_MEDIA_HEIGHT,
        ),
      ]);
    }
    function h(e, t, n) {
      return t != null && e != null && t === e
        ? c._(/*BTDS*/ "", [
            c._param("Instagram ad video aspect ratio", e),
            c._param("placement name", n),
          ])
        : c._(/*BTDS*/ "", [
            c._param(
              "maximum Instagram ad video aspect ratio",
              e != null
                ? e
                : r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                    .maxWarningAspectRatio,
            ),
            c._param(
              "minimum Instagram ad video aspect ratio",
              t != null
                ? t
                : r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                    .minWarningAspectRatio,
            ),
            c._param("placement name", n),
          ]);
    }
    function y(e) {
      return (
        e.key === 2016004 ||
        e.key === 2016005 ||
        e.key === 2016007 ||
        e.key === 2016006 ||
        e.key === 1772077 ||
        e.key === 1772073
      );
    }
    function C(e) {
      switch (e) {
        case "inelegible_caption_too_many_hashtags":
          if (r("qex")._("1494") === !0) return c._(/*BTDS*/ "");
          break;
        case "ineligible_caption_mentions_not_allowed":
          if (r("qex")._("1494") === !0) return c._(/*BTDS*/ "");
          break;
        case "inelegible_call_to_action_type":
          if (r("qex")._("1494") === !0) return c._(/*BTDS*/ "");
          break;
        case "ineligible_post_type":
          if (r("qex")._("1494") === !0) return c._(/*BTDS*/ "");
          break;
        case "inelegible_store_locator_destination":
          if (r("qex")._("1494") === !0) return c._(/*BTDS*/ "");
          break;
      }
      return null;
    }
    function b(e, t) {
      var n = C(e);
      if (n != null) return n;
      var a;
      switch (e) {
        case "ineligible_caption_too_long":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "maximum caption length",
                r("AdsValidationConfig.experimental")
                  .instagramAdsMaxLongCaptionLength,
              ),
            ])),
            a
          );
        case "ineligible_media_square_dimension":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "minimum width",
                o("AdImageSpecsUtils").getMinSizeForIGAdImages(
                  r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH,
                ),
              ),
            ])),
            a
          );
        case "ineligible_image_square_aspect_ratio":
          return ((a = c._(/*BTDS*/ "")), a);
        case "ineligible_video_square_aspect_ratio":
          return ((a = c._(/*BTDS*/ "")), a);
        case "ineligible_media_aspect_ratio":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "minimum Instagram ad video aspect ratio",
                r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                  .minWarningAspectRatio,
              ),
              c._param(
                "maximum Instagram ad video aspect ratio",
                r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                  .maxWarningAspectRatio,
              ),
            ])),
            a
          );
        case "ineligible_stream_or_story_aspect_ratio":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "minimum Instagram ad video aspect ratio",
                r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                  .minWarningAspectRatio,
              ),
              c._param(
                "maximum Instagram ad video aspect ratio",
                r("AdImageSpecs").INSTAGRAM_STREAM_NO_CROP
                  .maxWarningAspectRatio,
              ),
              c._param(
                "maximum Instagram story ad video aspect ratio",
                r("AdsInstagramMediaSpecs").MAX_STORY_ASPECT_RATIO,
              ),
            ])),
            a
          );
        case "ineligible_media_dimension":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "minimum width",
                o("AdImageSpecsUtils").getMinSizeForIGAdImages(
                  r("AdsInstagramMediaSpecs").MIN_MEDIA_WIDTH,
                ),
              ),
              c._param(
                "minimum height",
                o("AdImageSpecsUtils").getMinSizeForIGAdImages(
                  r("AdsInstagramMediaSpecs").MIN_STREAM_MEDIA_HEIGHT,
                ),
              ),
            ])),
            a
          );
        case "ineligible_story_aspect_ratio":
          return (
            (a = c._(/*BTDS*/ "", [
              c._param(
                "maximum Instagram story ad video aspect ratio",
                r("AdsInstagramMediaSpecs").MAX_STORY_ASPECT_RATIO,
              ),
            ])),
            a
          );
        case "ineligible_video_length":
          return c._(/*BTDS*/ "", [
            c._param(
              "maximum video length",
              o(
                "AdsVideoConstraintsUtils",
              ).getMaxVideoDurationInSecForSingleVideoStream(),
            ),
          ]);
        case "ineligible_video_length_for_stories":
          return c._(/*BTDS*/ "", [
            c._param(
              "maximum video length",
              o(
                "AdsVideoConstraintsUtils",
              ).getMaxVideoDurationInSecForStories(),
            ),
          ]);
        case "ineligible_video_length_for_stories_carousel":
          return c._(/*BTDS*/ "", [
            c._param(
              "maximum video length",
              r("AdsInstagramMediaSpecs")
                .MAX_STORY_VIDEO_DURATION_IN_SEC_FOR_CAROUSEL_VIDEOS,
            ),
          ]);
        case "ineligible_post_album_upload":
          return ((a = c._(/*BTDS*/ "")), a);
        case "ineligible_post_multi_photo":
          return ((a = c._(/*BTDS*/ "")), a);
        case "ineligible_post_no_media":
          return ((a = c._(/*BTDS*/ "")), a);
        case "inelegible_data_type_in_carousel":
          return ((a = c._(/*BTDS*/ "")), a);
        case "inelegible_caption_too_many_hashtags":
        case "ineligible_caption_mentions_not_allowed":
        case "inelegible_call_to_action_type":
        case "ineligible_post_type":
        case "inelegible_store_locator_destination":
          break;
        default:
          return ((a = c._(/*BTDS*/ "")), a);
      }
      return c._(/*BTDS*/ "");
    }
    function v(e, t) {
      var n,
        o,
        a = r("AdsError").Level.WARN;
      switch (e) {
        case "INELIGIBLE_VIDEO_LENGTH_FOR_FEED":
          ((n = 2238173),
            (o = u._(
              function (e, t) {
                return e._(/*BTDS*/ "", [
                  e._param("max_duration_s", t.max_duration_s),
                ]);
              },
              {
                max_duration_s: r("AdsInstagramMediaSpecs")
                  .MAX_STREAM_VIDEO_DURATION_IN_SEC_FOR_GREATER_THAN_TWO_MIN_ADS,
              },
            )));
          break;
        case "EXPERIMENTAL_INTERACTIVE_STICKERS":
          if (r("qex")._("553")) return null;
          ((n = 2238023),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "INELIGIBLE_INTERACTIVE_STICKERS":
          ((n = 2238023),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_REELS_WITH_TAPPABLE_ELEMENTS":
          ((n = 2875039),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_REELS_WITH_CAMERA_EFFECTS":
          ((n = 2875041),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_REELS_WITH_THIRD_PARTY_CAMERA_EFFECTS":
          ((n = 2875080),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "HAS_SELLER_COLLECTIONS":
          ((n = 2238182),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "HAS_PINNED_PRODUCTS":
          ((n = 2238180),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_CLIPS_WITH_COPYRIGHTED_LICENSED_MUSIC":
          ((n = 2875030),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_INVALID_CLIP_VIDEO_DURATION":
          ((n = 2875031),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "IS_REELS_WITH_PRODUCT_TAG":
          if (r("qex")._("553")) return null;
          ((n = 2875034),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        case "ALLOWS_IGTV_ADS":
          ((n = 2238194),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})),
            (a = r("AdsError").Level.NOTIFY));
          break;
        case "HAS_COUNTDOWN_STICKER":
          ((n = 2238023),
            (o = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {})));
          break;
        default:
          return null;
      }
      return new (r("AdsError"))(n, o, { level: a });
    }
    ((l.getCombinedErrorMessage = e),
      (l.getCombinedVideoErrorMessage = m),
      (l.getImageErrorsTitle = p),
      (l.getCarouselErrorTitle = _),
      (l.getCarouselErrorSuggestions = f),
      (l.getWrongVideoDimensionErrorMessage = g),
      (l.getWrongVideoRatioErrorMessage = h),
      (l.isInstagramSpecificError = y),
      (l.getIneligibilityReason = b),
      (l.getBoostIneligibilityError = v));
  },
  226,
);
