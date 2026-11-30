__d(
  "adsPreloadVideoEnhancementData",
  [
    "AdsPACRelaxationUtils",
    "AdsSetVideoEnhancementResultsAction",
    "adsNormalizeVideoPaddingVariants",
    "adsVideoEnhancementRequestDedup",
    "adsVideoPaddingClientAction",
    "adsVideoPaddingLateAdoption",
    "adsVideoPaddingLogger",
    "adsVideoPaddingQueries",
    "adsVideoPaddingWholeRenderListeners",
    "immutable",
    "performanceNow",
    "setTimeout",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        preview: {
          deadlineMs: 3e4,
          endpoint: "video_padding_preview",
          failed: {
            previewPlayableURL: "",
            previewStatus: "error",
            previewVideoID: "",
          },
          fetch: o("adsVideoPaddingQueries").fetchVideoPaddingPreview,
          isProcessing: function (t) {
            return t.previewStatus === "processing";
          },
          settleAsError: function (t) {
            return babelHelpers.extends({}, t, { previewStatus: "error" });
          },
        },
        whole: {
          deadlineMs: 12e4,
          endpoint: "video_padding_whole",
          failed: {
            playableURL: "",
            status: "error",
            thumbnailURL: "",
            videoID: "",
          },
          fetch: o("adsVideoPaddingQueries").fetchVideoPaddingWhole,
          isProcessing: function (t) {
            return t.status === "processing";
          },
          settleAsError: function (t) {
            return babelHelpers.extends({}, t, { status: "error" });
          },
        },
      },
      u = 2e3,
      c = 1e4,
      d = ["FULLSCREEN_VERTICAL"];
    function m(e) {
      return new Promise(function (t) {
        r("setTimeout")(t, e);
      });
    }
    function p(e, t) {
      return e.some(function (e) {
        return t.isProcessing(e);
      });
    }
    var _ = -1,
      f = new Map();
    function g(e, t, n) {
      return String(e) + ":" + String(t) + ":" + n;
    }
    function h(e) {
      return e.reduce(function (e, t) {
        return e + t.variants.length;
      }, 0);
    }
    function y(e) {
      return e instanceof Error ? e.message : null;
    }
    function C(e) {
      var t =
        e instanceof o("adsVideoPaddingQueries").VideoPaddingRequestError
          ? e.timeoutMs
          : null;
      return {
        failureType:
          e instanceof o("adsVideoPaddingQueries").VideoPaddingRequestError &&
          e.reason === "timeout"
            ? "timeout"
            : "graphql_error",
        timedOut: t != null,
        timeoutMs: t,
      };
    }
    function b(e, t, n, r) {
      var a = r.kind === "answered" ? r.raw : null;
      o("adsVideoPaddingLogger").logVideoPaddingResponse(
        babelHelpers.extends({}, e.fields, {
          answerKind: a == null ? "failed" : h(a) > 0 ? "returned" : "empty",
          attempt: t,
          errorMessage: r.kind === "failed" ? y(r.error) : null,
          failure: r.kind === "failed" ? C(r.error) : null,
          latencyMs: n,
          servedFromCache:
            t === 0 && a != null
              ? o("adsVideoPaddingQueries").isVideoPaddingAnswerPlayable(a)
              : null,
          variants:
            a == null
              ? null
              : a.flatMap(function (e) {
                  return e.variants.map(function (e) {
                    var t;
                    return {
                      aspect_ratio: String(e.aspect_ratio),
                      client_action: o(
                        "adsVideoPaddingClientAction",
                      ).getVideoPaddingClientAction(e),
                      has_playable_url:
                        e.playable_url != null && e.playable_url !== "",
                      has_thumbnail_url:
                        e.thumbnail_url != null && e.thumbnail_url !== "",
                      refusal_reason: (t = e.refusal_reason) != null ? t : null,
                      should_default_on: e.should_default_on,
                      status: String(e.status),
                      video_id: e.video_id,
                    };
                  });
                }),
        }),
      );
    }
    function v(t, n, a, i, l) {
      o("adsVideoPaddingLogger").logVideoPaddingResolved(
        babelHelpers.extends({}, t.fields, {
          afterTimeout: t.afterTimeout,
          attempts: a,
          outcome: n,
          totalLatencyMs: (e || (e = r("performanceNow")))() - t.startedAt,
          unresolvedAspectRatios:
            l != null
              ? l
              : i
                  .filter(function (e) {
                    return s[t.track].isProcessing(e);
                  })
                  .keySeq()
                  .toArray(),
        }),
      );
    }
    async function S(t, n, o) {
      var a = n.fields;
      try {
        var i = await s[n.track].fetch(t, a.adAccountID, a.videoID, o);
        return (
          b(n, 0, (e || (e = r("performanceNow")))() - n.startedAt, {
            kind: "answered",
            raw: i,
          }),
          i
        );
      } catch (t) {
        throw (
          b(n, 0, (e || (e = r("performanceNow")))() - n.startedAt, {
            error: t,
            kind: "failed",
          }),
          v(n, "settled", 1, r("immutable").Map(), d),
          t
        );
      }
    }
    async function R(t, n, o, a, i, l) {
      await m(Math.min(l, Math.max(0, i - (e || (e = r("performanceNow")))())));
      var u = e(),
        d = o;
      try {
        var _ = await s[n.track].fetch(
          t,
          n.fields.adAccountID,
          n.fields.videoID,
        );
        (b(n, a, (e || (e = r("performanceNow")))() - u, {
          kind: "answered",
          raw: _,
        }),
          (d = o.merge(r("adsNormalizeVideoPaddingVariants")(_, n.track))));
      } catch (t) {
        b(n, a, (e || (e = r("performanceNow")))() - u, {
          error: t,
          kind: "failed",
        });
      }
      return p(d, s[n.track])
        ? (e || (e = r("performanceNow")))() >= i
          ? (v(n, "deadline_exhausted", a + 1, d), { attempt: a, results: d })
          : R(t, n, d, a + 1, i, Math.min(l * 2, c))
        : (v(n, "settled", a + 1, d), { attempt: a, results: d });
    }
    function L(t, n, o, a) {
      var i = r("adsNormalizeVideoPaddingVariants")(o, n.track);
      return p(i, s[n.track])
        ? R(
            t,
            n,
            i,
            1,
            (e || (e = r("performanceNow")))() + s[n.track].deadlineMs,
            u,
          )
        : (v(n, "settled", 1, i), Promise.resolve({ attempt: a, results: i }));
    }
    async function E(e, t, n) {
      return (
        o("adsVideoPaddingLogger").logVideoPaddingRequested(
          babelHelpers.extends({}, t.fields, {
            accountSegment: o("AdsPACRelaxationUtils").getAccountSegment(
              "silent",
            ),
            duplicationCopyIDs: t.duplicationCopyIDs,
            nTargetAspectRatios: 1,
          }),
        ),
        L(e, t, await S(e, t, n), 0)
      );
    }
    function k(e, t) {
      var n = s[t];
      return e.map(function (e) {
        return n.isProcessing(e) ? n.settleAsError(e) : e;
      });
    }
    function I(e, t, n, o) {
      r("AdsSetVideoEnhancementResultsAction").dispatch(
        {
          attempt: o,
          paddingResults: r("immutable").Map(
            d.map(function (e) {
              return [e, s[t].failed];
            }),
          ),
          requestFields: n,
          track: t,
          videoID: e,
        },
        {
          line: "413",
          module: "adsPreloadVideoEnhancementData.js",
          moduleID: i.id,
        },
      );
    }
    function T(e, t, n) {
      t === "whole" &&
        (o("adsVideoPaddingLateAdoption").settleVideoPaddingWholeRender(e, n),
        o(
          "adsVideoPaddingWholeRenderListeners",
        ).notifyVideoPaddingWholeRenderSettled(e, n));
    }
    function D(t, n, o) {
      var a = babelHelpers.extends({}, n, { afterTimeout: !0 }),
        l = a.fields,
        s = l.adAccountID,
        u = l.requestID,
        c = l.videoID,
        d = g(s, c, a.track),
        m = function () {
          return f.get(d) === u;
        };
      if (
        (b(a, _, (e || (e = r("performanceNow")))() - a.startedAt, {
          kind: "answered",
          raw: o,
        }),
        !m())
      ) {
        v(a, "disposed", 1, r("immutable").Map());
        return;
      }
      L(t, a, o, _).then(function (e) {
        var t = e.attempt,
          n = e.results;
        n.size === 0 ||
          !m() ||
          r("AdsSetVideoEnhancementResultsAction").dispatch(
            {
              attempt: t,
              paddingResults: k(n, a.track),
              requestFields: a.fields,
              track: a.track,
              videoID: c,
            },
            {
              line: "473",
              module: "adsPreloadVideoEnhancementData.js",
              moduleID: i.id,
            },
          );
      });
    }
    function x(t, n, a, l, u) {
      var c,
        d = r("uuidv4")(),
        m = {
          adAccountID: String(n),
          endpoint: s[l].endpoint,
          requestID: d,
          source: u.source,
          trigger: u.trigger,
          videoID: String(a),
        };
      if (
        !o("adsVideoEnhancementRequestDedup").shouldSkipVideoEnhancementRequest(
          n,
          a,
          l,
          m,
        )
      ) {
        f.set(g(n, a, l), d);
        var p = {
          afterTimeout: !1,
          duplicationCopyIDs: (c = u.duplicationCopyIDs) != null ? c : null,
          fields: m,
          startedAt: (e || (e = r("performanceNow")))(),
          track: l,
        };
        E(t, p, function (e) {
          return D(t, p, e);
        })
          .then(function (e) {
            var t = e.attempt,
              s = e.results;
            if (
              (o(
                "adsVideoEnhancementRequestDedup",
              ).clearVideoEnhancementRequest(n, a, l),
              s.size === 0)
            ) {
              (I(a, l, m, t), T(a, l, null));
              return;
            }
            var u = k(s, l);
            (r("AdsSetVideoEnhancementResultsAction").dispatch(
              {
                attempt: t,
                paddingResults: u,
                requestFields: m,
                track: l,
                videoID: a,
              },
              {
                line: "526",
                module: "adsPreloadVideoEnhancementData.js",
                moduleID: i.id,
              },
            ),
              T(a, l, u));
          })
          .catch(function () {
            (o("adsVideoEnhancementRequestDedup").clearVideoEnhancementRequest(
              n,
              a,
              l,
            ),
              I(a, l, m, 0),
              T(a, l, null));
          });
      }
    }
    function $(e, t, n, r) {
      (x(e, t, n, "preview", r), x(e, t, n, "whole", r));
    }
    l.default = $;
  },
  98,
);
