__d(
  "adsVideoPaddingQueries",
  [
    "AdsVideoEnhancementUtils",
    "Promise",
    "adsVideoPaddingQueriesPreviewMutation.graphql",
    "adsVideoPaddingQueriesWholeMutation.graphql",
    "clearTimeout",
    "relay-runtime",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this, n) || this),
            (o.name = "VideoPaddingRequestError"),
            (o.reason = t),
            (o.timeoutMs = r != null ? r : null),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      d = ["RATIO_9_16"],
      m = 15e3,
      p = 6e4,
      _ =
        e !== void 0
          ? e
          : (e = n("adsVideoPaddingQueriesPreviewMutation.graphql")),
      f =
        s !== void 0
          ? s
          : (s = n("adsVideoPaddingQueriesWholeMutation.graphql"));
    function g() {
      return o(
        "AdsVideoEnhancementUtils",
      ).shouldDefaultOnVideoPaddingWithoutCropStep()
        ? "PAC_BAU_VIDEO_PADDING"
        : null;
    }
    function h(e) {
      if ((e == null ? void 0 : e.ok) !== !0)
        throw new c("graphql", "video padding mutation returned no result");
      return e.value.results.map(function (e) {
        return {
          aspect_ratio: e.aspect_ratio,
          variants: e.variants.map(function (e) {
            return {
              aspect_ratio: e.aspect_ratio,
              generation_model: e.generation_model,
              original_video_id: e.original_video_id,
              playable_url: e.playable_url,
              refusal_reason: e.refusal_reason,
              should_default_on: e.should_default_on,
              status: e.status,
              thumbnail_url: e.thumbnail_url,
              video_id: e.video_id,
            };
          }),
        };
      });
    }
    function y(e) {
      return e.some(function (e) {
        return e.variants.some(function (e) {
          return (
            e.status === "SUCCESS" &&
            e.playable_url != null &&
            e.playable_url !== ""
          );
        });
      });
    }
    function C(e, t, o) {
      return new (u || (u = n("Promise")))(function (n, a) {
        var i = !1,
          l = r("setTimeout")(function () {
            ((i = !0),
              a(
                new c(
                  "timeout",
                  "video padding mutation exceeded " + e + "ms",
                  e,
                ),
              ));
          }, e);
        o(
          function (e) {
            i ? t == null || t(e) : ((i = !0), r("clearTimeout")(l), n(e));
          },
          function (e) {
            i || ((i = !0), r("clearTimeout")(l), a(e));
          },
        );
      });
    }
    function b(e) {
      return e instanceof c
        ? e
        : new c("graphql", e instanceof Error ? e.message : String(e));
    }
    function v(e, t, n, r) {
      return C(m, r, function (r, a) {
        o("relay-runtime").commitMutation(e, {
          mutation: _,
          onCompleted: function (t) {
            try {
              r(h(t == null ? void 0 : t.xfb_ads_video_composition_preview));
            } catch (e) {
              a(b(e));
            }
          },
          onError: function (t) {
            return a(b(t));
          },
          variables: {
            adAccountID: t,
            enabledFeatures: ["VIDEO_SMART_PADDING"],
            surface: g(),
            targetAspectRatios: d,
            videoIDs: [n],
          },
        });
      });
    }
    function S(e, t, n, r) {
      return C(p, r, function (r, a) {
        o("relay-runtime").commitMutation(e, {
          mutation: f,
          onCompleted: function (t) {
            try {
              r(h(t == null ? void 0 : t.xfb_ads_video_smart_padding));
            } catch (e) {
              a(b(e));
            }
          },
          onError: function (t) {
            return a(b(t));
          },
          variables: {
            adAccountID: t,
            surface: g(),
            targetAspectRatios: d,
            videoIDs: [n],
          },
        });
      });
    }
    ((l.VideoPaddingRequestError = c),
      (l.PREVIEW_TIMEOUT_MS = m),
      (l.WHOLE_TIMEOUT_MS = p),
      (l.isVideoPaddingAnswerPlayable = y),
      (l.fetchVideoPaddingPreview = v),
      (l.fetchVideoPaddingWhole = S));
  },
  98,
);
