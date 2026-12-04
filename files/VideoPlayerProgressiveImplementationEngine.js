__d(
  "VideoPlayerProgressiveImplementationEngine",
  [
    "ExecutionEnvironment",
    "FBLogger",
    "Promise",
    "VideoPlayerImplementationEngineAPI",
    "VideoPlayerImplementationEngineVideoElementAPI",
    "VideoPlayerImplementationErrors",
    "VideoPlayerODS",
    "VideoPlayerProgressiveImplementationEngineExtrasAPI",
    "VideoPlayerProgressiveImplementationEngineUtils",
    "VideoPlayerRetryConfig",
    "assignMediaStream",
    "clearTimeout",
    "cr:1680308",
    "cr:4158",
    "err",
    "getErrorNameFromMediaErrorCode",
    "getErrorSafe",
    "getMoreGranularErrorNameFromHTMLVideoElementErrorMessage",
    "gkx",
    "setTimeout",
    "videoUrlUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e) {
      var t = e.getBoundingClientRect(),
        n = window.innerHeight || document.documentElement.clientHeight;
      return t.bottom > 0 && t.top < n;
    }
    function c(e, t, n) {
      var r =
        typeof e == "object" && e != null && typeof e.name == "string"
          ? e.name
          : null;
      return o(
        "VideoPlayerImplementationErrors",
      ).createVideoPlayerErrorFromGenericError(
        ["PROGRESSIVE_JAVASCRIPT_NATIVE", r].filter(Boolean).join("/"),
        e,
        t,
        n,
      );
    }
    function d(t, a) {
      var i,
        l,
        d = t.initialProps,
        f = { current: null },
        g = { current: null },
        h = { current: null },
        y = { current: null },
        C = { current: !1 },
        b = { current: null },
        v = { current: null },
        S = { current: null },
        R = { current: null },
        L = function (t) {
          S.current == null || S.current();
          var e = function () {
              R.current != null ||
                t.paused ||
                ((R.current = t.currentTime),
                B.dispatch({
                  payload: {
                    bufferingType: B.getCurrentState().controlledState
                      .waitingForDomPlaying
                      ? "start/unpause"
                      : "in_play",
                  },
                  type: "buffering_begin_requested",
                }));
            },
            n = function (t) {
              R.current != null &&
                ((R.current = null),
                B.dispatch({
                  payload: { domEventPerfTimestamp: t.timeStamp },
                  type: "buffering_end_requested",
                }));
            },
            r = function () {
              R.current != null && (R.current = t.currentTime);
            },
            o = function (r) {
              var e = R.current;
              e != null && t.currentTime > e && n(r);
            };
          (t.addEventListener("waiting", e),
            t.addEventListener("playing", n),
            t.addEventListener("pause", n),
            t.addEventListener("seeking", r),
            t.addEventListener("timeupdate", o),
            (S.current = function () {
              (t.removeEventListener("waiting", e),
                t.removeEventListener("playing", n),
                t.removeEventListener("pause", n),
                t.removeEventListener("seeking", r),
                t.removeEventListener("timeupdate", o),
                (S.current = null));
            }));
        },
        E = d.loggingMetaData.instanceKey,
        k = function () {
          var t = A(),
            a = g.current;
          if (!(t == null || a == null)) {
            var i = 0,
              l = !1,
              c = null,
              m = !1,
              p = null,
              _ = 0,
              f = function () {
                (i === 0 && (_ = t.currentTime), i++);
                var e =
                  c != null
                    ? c
                    : o("VideoPlayerRetryConfig").computeBackoffMs(i - 1);
                ((c = null),
                  b.current != null && r("clearTimeout")(b.current),
                  (b.current = r("setTimeout")(function () {
                    if (
                      r("gkx")("25633") &&
                      (document.visibilityState === "hidden" || !u(t))
                    ) {
                      ((b.current = null),
                        p != null && O(p.implementationError, p.errorLocation));
                      return;
                    }
                    b.current = null;
                    var e = function () {
                      !C.current &&
                        p != null &&
                        O(p.implementationError, p.errorLocation);
                    };
                    if (r("gkx")("25633")) {
                      var n =
                        (s || (s = r("ExecutionEnvironment"))).canUseDOM &&
                        document.visibilityState === "hidden";
                      if (n || !u(t)) {
                        e();
                        return;
                      }
                    }
                    if (!(C.current || h.current == null)) {
                      v.current != null && (v.current(), (v.current = null));
                      var o = function () {
                        (t.removeEventListener("loadedmetadata", o),
                          (v.current = null),
                          !C.current &&
                            (_ > 0 && (t.currentTime = _),
                            (l = !1),
                            (i = 0),
                            (c = null),
                            (m = !1),
                            (p = null),
                            (_ = 0)));
                      };
                      (t.addEventListener("loadedmetadata", o),
                        (v.current = function () {
                          t.removeEventListener("loadedmetadata", o);
                        }),
                        (l = !0),
                        t.load());
                    }
                  }, e)));
              };
            (t.addEventListener("error", function (a) {
              if (l) {
                if (
                  ((l = !1),
                  r("gkx")("25633") &&
                    m &&
                    i <
                      o("VideoPlayerRetryConfig").PROGRESSIVE_RETRY_CONFIG
                        .retryCount)
                ) {
                  f();
                  return;
                }
                p != null && O(p.implementationError, p.errorLocation);
                return;
              }
              var s = t.error,
                u = s == null ? void 0 : s.code,
                _ = r("getErrorNameFromMediaErrorCode")(u),
                g = s == null ? void 0 : s.message,
                h = g == null || g === "" ? "Unknown media error" : g,
                y = [],
                C =
                  g != null
                    ? r(
                        "getMoreGranularErrorNameFromHTMLVideoElementErrorMessage",
                      )(g)
                    : null,
                b = t.src;
              if (
                (!s &&
                  t.poster != null &&
                  t.poster !== "" &&
                  (h += "(possible_poster_load_failure)"),
                b !== "")
              ) {
                var v = null;
                (e || (e = n("Promise")))
                  .resolve()
                  .then(function () {
                    return d.coreVideoPlayerMetaData
                      .crossOrigin_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOURE_DOING ===
                      "use-credentials" && r("gkx")("19391")
                      ? window.fetch(b, {
                          credentials: "include",
                          method: "GET",
                        })
                      : window.fetch(b);
                  })
                  .then(function (e) {
                    var t,
                      n = e.status,
                      r =
                        (t = e.headers.get("Content-Type")) != null
                          ? t
                          : "unknown";
                    if (
                      ((h =
                        h +
                        ". Fetched video content with Status:" +
                        n +
                        " Content-Type:" +
                        r),
                      (v = "URL_RESPONSE_HTTP_" + n),
                      o(
                        "VideoPlayerRetryConfig",
                      ).isRetriableTransientHttpResponseErrorName(v) &&
                        (c = o("VideoPlayerRetryConfig").parseRetryAfterMs(
                          e.headers.get("Retry-After"),
                        )),
                      n < 200 || n >= 300)
                    )
                      return e.text().then(
                        function (e) {
                          (y.push(e.length.toString()),
                            (h +=
                              " Body:%s:" +
                              e.substr(0, 200) +
                              (e.length > 200 ? "..." : "")));
                        },
                        function () {},
                      );
                  })
                  .catch(function (e) {
                    typeof e == "object" &&
                    e != null &&
                    typeof e.name == "string" &&
                    typeof e.message == "string"
                      ? ((v =
                          v != null
                            ? v
                            : "URL_RESPONSE_FETCH_FAILED/" + e.name),
                        (h =
                          h +
                          ". Failed fetching video content with error: " +
                          e.name +
                          " " +
                          e.message))
                      : ((v = v != null ? v : "URL_RESPONSE_FETCH_FAILED"),
                        (h =
                          h +
                          ". Failed fetching video content with unknown error"));
                  })
                  .finally(function () {
                    var e = r("err").apply(void 0, [h].concat(y));
                    e.name = [_, C, v].filter(Boolean).join("/");
                    var t = "progressive_implementation_error_with_more_info";
                    if (
                      ((p = { errorLocation: t, implementationError: e }),
                      (m = o(
                        "VideoPlayerRetryConfig",
                      ).isRetriableTransientHttpResponseErrorName(v)),
                      r("gkx")("25633") &&
                        m &&
                        i <
                          o("VideoPlayerRetryConfig").PROGRESSIVE_RETRY_CONFIG
                            .retryCount)
                    ) {
                      f();
                      return;
                    }
                    O(e, t);
                  });
              } else {
                var S = r("err").apply(void 0, [h].concat(y));
                ((S.name = [_, C, "VIDEO_ELEMENT_SRC_EMPTY"]
                  .filter(Boolean)
                  .join("/")),
                  O(S, "progressive_implementation_error_with_empty_src"));
              }
            }),
              L(t));
            try {
              var S,
                R = a.graphQLVideoDRMInfo,
                E = a.videoFBID,
                k = R && (S = R.fairplayCert) != null ? S : null;
              if (n("cr:1680308") && R && k != null && E != null)
                if (
                  ((y.current = n("cr:1680308").newIfSupported(
                    k,
                    t,
                    E,
                    R.videoLicenseUriMap,
                  )),
                  y.current == null)
                ) {
                  var I = r("err")("Fairplay not supported");
                  O(I, "progressive_player_fairplay_handler_missing");
                } else
                  y.current.addListener("error", function (e) {
                    var t = r("err")(e.error);
                    O(t, "progressive_player_fairplay_handler_error");
                  });
              var T = r("gkx")("18183")
                ? o("VideoPlayerImplementationEngineAPI").ensureVideoElementAPI(
                    W,
                  )
                : (W.current = o(
                    "VideoPlayerImplementationEngineVideoElementAPI",
                  ).createVideoPlayerImplementationEngineVideoElementAPI(t));
              h.current = a;
              {
                var D = w();
                F({
                  inbandCaptionsAutogeneratedFromManifest:
                    x.getInbandCaptionsAutogeneratedFromManifest(),
                  inbandCaptionsExpectedFromManifest:
                    x.getInbandCaptionsExpectedFromManifest(),
                  inbandCaptionsExpectedFromProps:
                    D == null ? void 0 : D.inbandCaptionsExpectedFromProps,
                  representationCaptionsExpectedFromManifest:
                    x.getRepresentationCaptionsExpectedFromManifest(),
                  sideLoadCaptionsExpectedFromProps:
                    D == null ? void 0 : D.sideLoadCaptionsExpectedFromProps,
                  sideLoadCaptionsUrlFromProps:
                    D == null ? void 0 : D.sideLoadCaptionsUrlFromProps,
                });
              }
              B.dispatch({
                payload: {
                  selectedVideoQuality: x.getUserSelectedVideoQuality(),
                  streamingFormat: x.getStreamType(),
                },
                type: "implementation_engine_initialized",
              });
              var $ = function () {
                T.setPlayheadPosition(d.coreVideoPlayerMetaData.startTimestamp);
              };
              $();
            } catch (e) {
              O(e, "progressive_player_create_exception");
            }
          }
        },
        I = function (t, n) {
          if (n == null) return !0;
          if (t.videoFBID !== n.videoFBID) {
            var e = 14;
            return (
              o("VideoPlayerODS").bumpEntityKey(
                "comet_video_player",
                "ProgressiveImplementation.video_fbid_changed",
                e,
              ),
              !1
            );
          } else if (t.hdSrc !== n.hdSrc || t.sdSrc !== n.sdSrc) {
            var r = 14;
            return (
              o("VideoPlayerODS").bumpEntityKey(
                "comet_video_player",
                "ProgressiveImplementation.src_changed",
                r,
              ),
              !1
            );
          } else return !1;
        },
        T = function (t) {
          var e,
            n,
            a,
            i,
            l = {
              audioOnly: t.coreVideoPlayerMetaData.audioOnly,
              graphQLVideoDRMInfo:
                (e = t.coreVideoPlayerMetaData.graphQLVideoDRMInfo) != null
                  ? e
                  : null,
              hdSrc: t.hdSrc === "" ? null : (n = t.hdSrc) != null ? n : null,
              hdSrcPreferred: t.hdSrcPreferred,
              mediaStream: (a = t.mediaStream) != null ? a : null,
              sdSrc: t.sdSrc === "" ? null : (i = t.sdSrc) != null ? i : null,
              videoFBID: t.coreVideoPlayerMetaData.videoFBID,
            };
          if (!I(l, f.current)) return !1;
          var s = l.mediaStream != null;
          if (!s && l.hdSrc == null && l.sdSrc == null)
            throw r("FBLogger")("comet_video_player").mustfixThrow(
              "Empty hdSrc, sdSrc, and mediaStream",
            );
          return (
            (f.current = l),
            (g.current = o(
              "VideoPlayerProgressiveImplementationEngineUtils",
            ).createResolvedVideoInfoProgressive(l)),
            k(),
            !0
          );
        },
        D = o(
          "VideoPlayerProgressiveImplementationEngineExtrasAPI",
        ).createVideoPlayerProgressiveImplementationEngineExtrasAPI({
          getPlayingVideoInfo: function () {
            if (r("gkx")("440")) {
              var e,
                t = h.current;
              if (!t) return null;
              var n =
                (e = W.current) == null
                  ? void 0
                  : e.getUnderlyingVideoElement().currentSrc;
              return babelHelpers.extends({}, t, {
                playingSrc: n != null && n !== "" ? n : null,
              });
            } else return h.current;
          },
          setUserSelectedVideoQuality: function (t) {
            var e = h.current;
            if (!e)
              throw r("FBLogger")("comet_video_player").mustfixThrow(
                "Attempt to switch quality when playingVideoInfo does not exist",
              );
            var n = o(
                "VideoPlayerImplementationEngineAPI",
              ).ensureVideoElementAPI(W),
              a = n.getUnderlyingVideoElement();
            if (e.mediaStream != null) {
              (_(a, e.mediaStream),
                B.dispatch({ payload: {}, type: "representation_changed" }));
              return;
            }
            h.current = o(
              "VideoPlayerProgressiveImplementationEngineUtils",
            ).updatePlayingVideoInfoProgressiveWithUserSelectedQuality(e, t);
            var i = h.current.targetSrc;
            if (i === null) {
              r("FBLogger")("comet_video_player")
                .addMetadata(
                  "COMET_VIDEO",
                  "VIDEO_ID",
                  d.coreVideoPlayerMetaData.videoFBID,
                )
                .warn(
                  "Received null targetSrc from setUserSelectedVideoQuality, selectedQuality: %s",
                  String(t),
                );
              return;
            }
            m(i, d.coreVideoPlayerMetaData.expiredVideoUrlRefreshHandler)
              .then(function (e) {
                var t, o, l;
                if (((t = h.current) == null ? void 0 : t.targetSrc) === i) {
                  p(
                    a,
                    {
                      crossOrigin:
                        (o =
                          d.coreVideoPlayerMetaData
                            .crossOrigin_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOURE_DOING) !=
                        null
                          ? o
                          : d.coreVideoPlayerMetaData.isSpherical === !0
                            ? "anonymous"
                            : null,
                    },
                    e,
                  );
                  var s =
                    (l =
                      B.getCurrentState().uncontrolledState
                        .videoElementPlayheadPosition) != null
                      ? l
                      : 0;
                  if (
                    (s > 0 && n.setPlayheadPosition(s),
                    B.getCurrentState().controlledState.playbackState ===
                      "playing")
                  ) {
                    var u;
                    (u = n.play()) == null ||
                      u.catch(function (e) {
                        r("FBLogger")("video_playback_www")
                          .catching(r("getErrorSafe")(e))
                          .warn("Failed to play video after quality change");
                      });
                  }
                  B.dispatch({ payload: {}, type: "representation_changed" });
                }
              })
              .catch(function (e) {
                var t;
                if (((t = h.current) == null ? void 0 : t.targetSrc) === i) {
                  var n = r("getErrorSafe")(e);
                  r("FBLogger")("comet_video_player")
                    .addMetadata(
                      "COMET_VIDEO",
                      "VIDEO_ID",
                      d.coreVideoPlayerMetaData.videoFBID,
                    )
                    .catching(n)
                    .warn(
                      "Failed refreshing video URL with original error: %s",
                      String(n),
                    );
                }
              });
          },
        }),
        x =
          a == null
            ? D
            : babelHelpers.extends({}, D, {
                getStreamType: function () {
                  return a.streamingFormat;
                },
              }),
        $ = function () {
          y.current && (y.current.destroy(), (y.current = null));
        },
        P = o(
          "VideoPlayerImplementationEngineAPI",
        ).createVideoPlayerImplementationEngine({
          createDebugAPI: function (t) {
            var e = t.getVideoElementAPI,
              r = t.loggerToVPL;
            return n("cr:4158")
              ? n("cr:4158").createVideoPlayerImplementationDebugAPI({
                  engineExtrasAPI: x,
                  getVideoElementAPI: e,
                  loggerToVPL: r,
                })
              : null;
          },
          createVideoPlayerError: function (t, n) {
            var e;
            return c(t, n, (e = h.current) == null ? void 0 : e.targetSrc);
          },
          destroyEngineParts: function () {
            ((C.current = !0),
              b.current != null &&
                (r("clearTimeout")(b.current), (b.current = null)),
              v.current != null && (v.current(), (v.current = null)),
              S.current == null || S.current(),
              $());
          },
          engineCreateArgs: t,
          engineExtrasAPI: x,
          engineMetadata: {
            isAbrEnabled: !1,
            playerInstanceKey: E,
            playerVersion:
              (i = a == null ? void 0 : a.playerVersion) != null
                ? i
                : "comet_progressive",
            streamingFormat:
              (l = a == null ? void 0 : a.streamingFormat) != null
                ? l
                : "progressive",
          },
          handleVideoElementChanged: function (t) {
            t != null && k();
          },
          handleVideoInfoChange: T,
        }),
        N = P.debugLog,
        M = P.engine,
        w = P.getCaptionsInfo,
        A = P.getVideoElement,
        F = P.handleCaptionsInfoChange,
        O = P.handleFatalImplementationError,
        B = P.machine,
        W = P.videoElementAPIRef;
      return M;
    }
    function m(t, a) {
      return a && o("videoUrlUtils").isCdnUrlExpired(t)
        ? a(t).then(function (t) {
            var o;
            return (o = t.refreshedUrl) != null
              ? o
              : (e || (e = n("Promise"))).reject(
                  r("err")(
                    "Failed refreshing URL" +
                      (t.reason !== null ? " with reason: " + t.reason : ""),
                  ),
                );
          })
        : (e || (e = n("Promise"))).resolve(t);
    }
    function p(e, t, n) {
      var r = t.crossOrigin;
      if (n == null || n === "") e.removeAttribute("src");
      else {
        var o = e.playbackRate;
        e.setAttribute("src", n);
        var a = null;
        if (r != null) {
          try {
            a = new URL(n).origin;
          } catch (e) {}
          if (a != null && location.origin !== a)
            switch (r) {
              case "anonymous":
              case "use-credentials":
                e.setAttribute("crossOrigin", r);
                break;
              default:
                e.removeAttribute("crossOrigin");
                break;
            }
        }
        e.playbackRate = o;
      }
    }
    function _(e, t) {
      r("assignMediaStream")(e, t);
    }
    ((l.isVideoElementOnScreen = u),
      (l.createVideoPlayerProgressiveImplementationEngine = d),
      (l.internal_setHTMLVideoElementSrc = p),
      (l.internal_setHTMLVideoElementSrcObject = _));
  },
  98,
);
