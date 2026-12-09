__d(
  "VideoPlayerNextgendashPlaybackLoop",
  [
    "Promise",
    "VideoPlayerNextgendashABR",
    "VideoPlayerNextgendashDecodeCapabilityMatcher",
    "VideoPlayerNextgendashFetchedResource",
    "VideoPlayerNextgendashHostAPI",
    "VideoPlayerNextgendashManifestParser",
    "VideoPlayerNextgendashMediaUtils",
    "VideoPlayerNextgendashMp4SidxParser",
    "VideoPlayerNextgendashQPL",
    "VideoPlayerNextgendashStateMachine",
    "VideoPlayerNextgendashURLUtils",
    "VideoPlayerNextgendashWebCodecsDimensions",
    "VideoPlayerNextgendashWebmSidxParser",
    "deepEquals",
    "emptyFunction",
    "nextgendasherr",
    "promiseDone",
    "videoUrlUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["nativeSidxParse"],
      s = ["buffer"],
      u = ["buffer"],
      c = [
        "abortIsPendingUpdateEnd",
        "errorIsPendingUpdateEnd",
        "qplSubspanEnd",
      ],
      d = ["buffer"],
      m = [
        "abortIsPendingUpdateEnd",
        "errorIsPendingUpdateEnd",
        "qplSubspanEnd",
      ],
      p = [
        "abortIsPendingUpdateEnd",
        "errorIsPendingUpdateEnd",
        "qplSubspanEnd",
      ],
      _ = ["buffer"],
      f = ["buffer"],
      g = ["predictedURLNumber"],
      h,
      y = [],
      C = new Uint8Array(0);
    function b(e, t) {
      return e === "MSE_TRACK_REUSE" && !t;
    }
    function v(e, t) {
      return (
        e.mediaSinkType === "MSE_TRACK_REUSE" &&
        e.trackReuseOnSharedElement &&
        !t
      );
    }
    function S(e, t) {
      return e.config.optimizeAutoDisposeTraversal
        ? o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(t)
        : t;
    }
    var R = 0.001,
      L = 0.2,
      E = 0.1,
      k = 30,
      I = 0.5,
      T = 6,
      D = 1,
      x = 3,
      $ = 13,
      P = 6e4,
      N = 0.6,
      M = 0.001,
      w = 5e3,
      A = 128,
      F =
        "VideoPlayerNextgendashHostAPISourceBufferAppendBufferQuotaExceededException",
      O =
        /VideoPlayerNextgendashHostAPISourceBufferAppendBufferQuotaExceededException(?:\/|$)/,
      B = 30,
      W = 3,
      q = 6e4,
      U = 1,
      V = 3;
    function H(e, t) {
      return (e == null ? void 0 : e.code) === V && t ? U : W;
    }
    function G(e, t, n) {
      if (
        e.paused ||
        e.playbackRate === 0 ||
        !Number.isFinite(e.playbackRate) ||
        e.readyState < 3
      )
        return e.currentTime;
      var r = (t - e.currentTimeAbsoluteMs) / 1e3,
        o = n != null ? Math.min(Math.max(0, r), n) : Math.max(0, r),
        a = e.currentTime + o * e.playbackRate;
      return typeof e.duration == "number" ? Math.min(a, e.duration) : a;
    }
    function z(e, t) {
      var n,
        r =
          (n = t == null ? void 0 : t.currentTime) != null
            ? n
            : e.config.startTimestampSec;
      return (e.config.isLivePlayback || e.config.vodStartTimestampPending) &&
        r === 0 &&
        e.config.startTimestampSec > 0
        ? e.config.startTimestampSec
        : t != null && e.config.playheadPredictIntervalMs > 0
          ? G(
              t,
              e.host.clockPerfOriginMs + e.host.clock().perfMs,
              e.config.playheadPredictIntervalMs / 1e3,
            )
          : r;
    }
    function j(e, t) {
      if (t != null && e.poolTrackingID != null) {
        var n;
        return (n = t.getFetchState(e.poolTrackingID)) != null
          ? n
          : { state: "submitted_to_pool" };
      } else if (e.responseFetch != null) return e.responseFetch.state;
      return null;
    }
    function K(e, t, n) {
      return e.some(function (e) {
        if (!e.activeDemands.has(t) || e.evictedClock != null) return !1;
        var r = j(e, n);
        return (
          r == null ||
          (r.state !== "failed" &&
            r.state !== "aborted" &&
            r.state !== "__disposed__")
        );
      });
    }
    var Q = {
      audioLang: null,
      audioRole: null,
      videoLang: null,
      videoRole: null,
    };
    function X(e) {
      return e.byteLength;
    }
    function Y(e) {
      switch (e.operationType) {
        case "append_operation": {
          var t = e.appendInfo;
          switch (t.appendInfoType) {
            case "init":
              return "append:init:" + t.representationId;
            case "data":
              return (
                "append:data:" +
                t.representationId +
                ":" +
                ("segment=" + t.segment.segmentId + ":") +
                ("media=" +
                  o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
                    t.segment.mediaTimeRange,
                  ) +
                  ":") +
                ("bytes=" + t.dataByteRangeStart + "+" + t.dataByteRangeLength)
              );
            default:
          }
          break;
        }
        case "remove_operation":
          return (
            "remove:" +
            o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
              e.removeRange,
            )
          );
        default:
      }
      return "unknown";
    }
    function J(e) {
      var t = e.attempt,
        n = e.attemptStartedClock,
        r = e.eventClock,
        a = e.isLivePlayback,
        i = e.isRecovering;
      return (
        a &&
        !i &&
        t > 0 &&
        n != null &&
        o("VideoPlayerNextgendashHostAPI").diffVideoPlayerNextgendashClockstamp(
          r,
          n,
        ).perfMs >= q
      );
    }
    function Z(e, t, n) {
      if (
        (n === void 0 && (n = w),
        e == null || e.operationState !== "wait_updateend")
      )
        return !1;
      var r = e.operationTiming.started;
      return r == null
        ? !1
        : o(
            "VideoPlayerNextgendashHostAPI",
          ).diffVideoPlayerNextgendashClockstamp(t, r).unixMs >= n;
    }
    function ee(e, t) {
      return t.type === "BaseURLByteRange"
        ? o("VideoPlayerNextgendashURLUtils").addByteRangeParamsToURL(
            e,
            t.baseURL,
            t.byteRange,
          )
        : t.type === "BaseURLInitURL"
          ? o("VideoPlayerNextgendashURLUtils").combineSegmentTemplateURL(
              t.baseURL,
              t.initURL,
            )
          : o("VideoPlayerNextgendashURLUtils").combineSegmentTemplateURL(
              t.baseURL,
              t.relativeURL,
            );
    }
    function te(e, t) {
      return function (n, r, o) {
        e({ requestID: t, type: "_fetch_transitioned" }, o);
      };
    }
    var ne = o("VideoPlayerNextgendashStateMachine").defineStateMachine(
      null,
      function (e) {
        var t,
          n = e.args,
          r = n.playerStateFromMain,
          a = n.sendMediaSourceToMain,
          i = e.env,
          l = e.eventClock,
          s = e.sendToSelf,
          u = {
            debugPlaybackLoopRecentChanges: [],
            expectSourceCloseForMediaSourceIndex: null,
            fetchDemands: [],
            loopState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject({
              loopIteration: 0,
              loopReasons: Ve(i, 0, y, "0:initial"),
              loopScheduledToUnixMs: l.unixMs,
              loopTimerDelayMs: null,
              loopTimerID: null,
            }),
            mediaSourceState: We(i, s, a, null, r.dashManifestData),
            playerStateFromMain: r,
            playerWarningDedupMap: S(i, new Map()),
            recoveringFromMediaError: null,
            recoveringFromMediaErrorAttempt: 0,
            recoveringFromMediaErrorAttemptStartedClock: null,
            state: "playing",
            streams: [],
            volatilityState: i.config.enableDynamicBufferWatermarks
              ? S(i, {
                  abrSwitchTimestamps: [],
                  bandwidthSamples: [],
                  lastBandwidthDiagnosticsSignature: null,
                  pendingSpeculativeSidxKeys: new Map(),
                })
              : null,
          };
        return (t = Ge(i, u, u.loopState.loopIteration, e)) != null ? t : u;
      },
      function (t) {
        var n = t.args,
          r = n.sendMediaSourceToMain,
          a = n.sendPlayerWarningToMain,
          i = t.env,
          l = t.event,
          s = t.eventClock,
          u = t.sendToSelf,
          c = t.state;
        function d(e) {
          function t(e, t) {
            e.state === "playing" &&
              e.streams.forEach(function (e) {
                e.sourceBufferState != null &&
                  t(e.sourceBufferState.sourceBufferCleanup);
              });
          }
          c.state !== "playing" &&
            e.loopState.loopTimerID != null &&
            i.host.timers.clearTimeout(e.loopState.loopTimerID);
          var n = new Set();
          (t(e, function (e) {
            n.add(e);
          }),
            c.state !== "__disposed__" &&
              t(c, function (e) {
                n.delete(e);
              }),
            n.forEach(function (e) {
              return e();
            }));
        }
        function m(e, t) {
          var n = e.recoveringFromMediaError,
            l = e.recoveringFromMediaErrorAttempt;
          if (n != null || l >= W) {
            var s = [];
            throw (
              n != null && s.push("already attempting a recovery"),
              l >= W && s.push("already reached max attempts"),
              o("nextgendasherr").nextgendasherrFromCause(
                i,
                t,
                "VideoPlayerNextgendashInvalidStartErrorRecoveryAttempt",
                "Invalid attempt to start error recovery: " + s.join(" and "),
              )
            );
          }
          var c = e,
            d = c,
            m = d.mediaSourceState;
          m.mediaSourceCleanup();
          var p = We(
            i,
            u,
            r,
            m.mediaSourceIndex,
            c.playerStateFromMain.dashManifestData,
          );
          return (
            a(
              o("nextgendasherr").nextgendasherrFromCause(
                i,
                t,
                "VideoPlayerNextgendashPlaybackLoopRecoveringFromError",
                "Replacing MediaSource #%s with #%s",
                m.mediaSourceIndex,
                p.mediaSourceIndex,
              ),
            ),
            (c = babelHelpers.extends({}, c, {
              debugPlaybackLoopRecentChanges: Ue(
                c.debugPlaybackLoopRecentChanges,
                [
                  "recoveringFromError:" + t.name,
                  "mediaSourceState:replace:" +
                    m.mediaSourceIndex +
                    "-->" +
                    p.mediaSourceIndex,
                ],
              ),
              mediaSourceState: p,
              recoveringFromMediaError: t,
              recoveringFromMediaErrorAttempt:
                c.recoveringFromMediaErrorAttempt + 1,
              recoveringFromMediaErrorAttemptStartedClock: i.host.clock(),
              streams: c.streams.map(function (e) {
                return e.sourceBufferState != null
                  ? (e.sourceBufferState.sourceBufferCleanup(),
                    babelHelpers.extends({}, e, {
                      appendState: o(
                        "VideoPlayerNextgendashStateMachine",
                      ).skipAutoDisposeInsideThisObject({
                        appendChain: null,
                        currSourceBufferOperation: null,
                        lastAppendOperation: null,
                        lastRemoveOperation: null,
                        lastSourceBufferOperation: null,
                        pendingAppendOperations: [],
                        pendingRemoveOperations: [],
                        sourceBufferRanges: [],
                        sourceBufferRangesAnnotated: [],
                        workaroundForSegmentBufferedInsufficiently: [],
                      }),
                      sourceBufferState: null,
                    }))
                  : e;
              }),
            })),
            c
          );
        }
        switch (c.state) {
          case "playing":
            switch (l.type) {
              case "__enter": {
                d(l.prevState);
                return;
              }
              case "__exception":
                return;
              case "__dispose":
                return;
              case "_fetch_transitioned":
                return xe(i, t, l.type + ":" + l.requestID, 0, c);
              case "update_player_state_from_main": {
                var p,
                  _,
                  f,
                  g = o(
                    "VideoPlayerNextgendashStateMachine",
                  ).skipAutoDisposeInsideThisObject(l.playerStateFromMain),
                  h = babelHelpers.extends({}, c, { playerStateFromMain: g }),
                  y = h.playerStateFromMain.dashManifestData;
                if (
                  (Be(i, y),
                  i.config.mediaSinkType === "HYBRID" &&
                    c.playerStateFromMain.dashManifestData == null &&
                    y != null &&
                    (c.mediaSourceState.mediaSourceCleanup(),
                    (h = babelHelpers.extends({}, h, {
                      mediaSourceState: We(
                        i,
                        u,
                        r,
                        c.mediaSourceState.mediaSourceIndex,
                        y,
                      ),
                    }))),
                  (y == null ? void 0 : y.createdAt.perfMs) !==
                    ((p = c.playerStateFromMain.dashManifestData) == null
                      ? void 0
                      : p.createdAt.perfMs))
                ) {
                  var C,
                    b,
                    v,
                    S = [],
                    R =
                      (y == null ? void 0 : y.metadata.manifestType) ===
                      "dynamic",
                    L =
                      i.config.isLivePlayback &&
                      i.config.enableLive &&
                      (y == null ? void 0 : y.metadata.manifestType) ===
                        "static" &&
                      ((C = c.playerStateFromMain.dashManifestData) == null
                        ? void 0
                        : C.metadata.manifestType) === "dynamic",
                    E =
                      (b =
                        (v = h.playerStateFromMain.mediaElementSnapshot) == null
                          ? void 0
                          : v.currentTime) != null
                        ? b
                        : null;
                  if (
                    ((h = babelHelpers.extends({}, h, {
                      streams: h.streams.map(function (e) {
                        var t = Pn(i, S, e, y);
                        if (R || L) {
                          var n = {};
                          for (var r of t.playableRepresentations)
                            if (r.segmentsInfo.type === "SegmentTemplate") {
                              var a = r.segmentsInfo,
                                l = i.config.enableLive
                                  ? a.segmentTimelinePredictive
                                  : null,
                                s =
                                  i.config.isLivePlayback &&
                                  i.config
                                    .liveListedSegmentsUsePredictedURLEnabled &&
                                  t.listedSegmentsPredictedURLFailed !== !0
                                    ? vn(_n(a, !0), l)
                                    : _n(a, !0),
                                u = In(i, t.type, r.representationId, s, !0),
                                c =
                                  t.sidxByRepresentationId[r.representationId],
                                d = fn(c != null ? c : [], u);
                              if (L) {
                                n[r.representationId] = gn(
                                  d.type === "merged"
                                    ? d.sidx
                                    : c != null
                                      ? c
                                      : [],
                                );
                                continue;
                              }
                              if (d.type === "timeline_reset")
                                throw o("nextgendasherr").nextgendasherr(
                                  i,
                                  "VideoPlayerNextgendashPlaybackLoopLiveTimelineReset",
                                  "%s:%s - refreshed timeline ends at %s, before the indexed window starts at %s",
                                  t.type,
                                  r.representationId,
                                  d.freshEndSec,
                                  d.existingStartSec,
                                );
                              var m = d.sidx;
                              ((m = hn(m, E, i.config.liveLookbackBufferSec)),
                                (n[r.representationId] =
                                  l != null
                                    ? kn(
                                        l,
                                        m,
                                        a.timescale,
                                        i.config.isLivePlayback &&
                                          i.config
                                            .livePredictiveSegmentFetchKeyByNumber,
                                      )
                                    : m));
                            } else
                              t.sidxByRepresentationId[r.representationId] !=
                                null &&
                                (n[r.representationId] =
                                  t.sidxByRepresentationId[r.representationId]);
                          t = babelHelpers.extends({}, t, {
                            sidxByRepresentationId: o(
                              "VideoPlayerNextgendashStateMachine",
                            ).skipAutoDisposeInsideThisObject(n),
                          });
                        }
                        return t;
                      }),
                    })),
                    (h = babelHelpers.extends({}, h, {
                      debugPlaybackLoopRecentChanges: Ue(
                        h.debugPlaybackLoopRecentChanges,
                        S,
                      ),
                    })),
                    R &&
                      i.config.isLivePlayback &&
                      i.config.liveSetSeekableRangeEnabled &&
                      i.config.mediaSinkType === "MSE")
                  ) {
                    var k = _t(h.streams);
                    k != null &&
                      (i.host.mediaSourceSetLiveSeekableRange == null ||
                        i.host.mediaSourceSetLiveSeekableRange(
                          i,
                          h.mediaSourceState.mediaSource,
                          0,
                          k,
                        ));
                  }
                }
                var I = (_ = g.mediaElementSnapshot) == null ? void 0 : _.error,
                  T = H(I, i.config.fatalErrorOnMediaErrorRecoveryCapReached);
                if (
                  I != null &&
                  !h.recoveringFromMediaError &&
                  h.recoveringFromMediaErrorAttempt < T
                )
                  h = m(
                    h,
                    o("nextgendasherr").nextgendasherrFromMediaError(i, I),
                  );
                else if (
                  h.recoveringFromMediaError &&
                  g.mediaElementSnapshot != null &&
                  g.mediaElementSnapshot.error == null &&
                  g.mediaSourceIndexApplied ===
                    h.mediaSourceState.mediaSourceIndex
                ) {
                  var D = h,
                    x = D.recoveringFromMediaError;
                  (a(
                    o("nextgendasherr").nextgendasherrFromCause(
                      i,
                      x,
                      "VideoPlayerNextgendashPlaybackLoopRecoveredFromMediaError",
                    ),
                  ),
                    (h = babelHelpers.extends({}, h, {
                      debugPlaybackLoopRecentChanges: Ue(
                        h.debugPlaybackLoopRecentChanges,
                        ["recoveringFromMediaError:" + x.name + ":recovered"],
                      ),
                      recoveringFromMediaError: null,
                      streams: h.streams.map(function (e) {
                        return e.streamFatalError != null
                          ? babelHelpers.extends({}, e, {
                              streamFatalError: null,
                            })
                          : e;
                      }),
                    })));
                } else if (
                  I != null &&
                  !h.recoveringFromMediaError &&
                  h.recoveringFromMediaErrorAttempt >= T &&
                  i.config.fatalErrorOnMediaErrorRecoveryCapReached
                )
                  return (
                    u({
                      exception: o("nextgendasherr").nextgendasherrFromCause(
                        i,
                        o("nextgendasherr").nextgendasherrFromMediaError(i, I),
                        "VideoPlayerNextgendashPlaybackLoopMediaErrorRecoveryAttemptsExhausted",
                        "Reached media error recovery attempt cap (%s) with media element still in error",
                        T,
                      ),
                      type: "__exception",
                    }),
                    h
                  );
                return (f = xe(i, t, l.type + ":" + l.reason, 0, h)) != null
                  ? f
                  : h;
              }
              case "notify_deliberate_detach_for_unmount": {
                var $,
                  P = c,
                  N =
                    "DeliberateDetachForUnmount:" +
                    l.mediaSourceIndex +
                    ":" +
                    P.mediaSourceState.mediaSourceIndex;
                return (
                  l.mediaSourceIndex === P.mediaSourceState.mediaSourceIndex
                    ? (P = babelHelpers.extends({}, P, {
                        debugPlaybackLoopRecentChanges: Ue(
                          P.debugPlaybackLoopRecentChanges,
                          [N + "->expectSourceClose"],
                        ),
                        expectSourceCloseForMediaSourceIndex:
                          l.mediaSourceIndex,
                      }))
                    : (P = babelHelpers.extends({}, P, {
                        debugPlaybackLoopRecentChanges: Ue(
                          P.debugPlaybackLoopRecentChanges,
                          [N + "->mediaSourceIndexMismatch"],
                        ),
                      })),
                  ($ = xe(i, t, "" + l.type, 0, P)) != null ? $ : P
                );
              }
              case "request_recovery_from_source_reset": {
                var M,
                  w = c,
                  A =
                    "SourceResetRecoveryRequest:" +
                    l.mediaSourceIndex +
                    ":" +
                    w.mediaSourceState.mediaSourceIndex;
                if (l.mediaSourceIndex !== w.mediaSourceState.mediaSourceIndex)
                  w = babelHelpers.extends({}, w, {
                    debugPlaybackLoopRecentChanges: Ue(
                      w.debugPlaybackLoopRecentChanges,
                      [A + "->mediaSourceIndexMismatch"],
                    ),
                  });
                else if (
                  !w.recoveringFromMediaError &&
                  w.recoveringFromMediaErrorAttempt < W
                )
                  w = m(
                    babelHelpers.extends({}, w, {
                      debugPlaybackLoopRecentChanges: Ue(
                        w.debugPlaybackLoopRecentChanges,
                        [A + "->beginErrorRecoveryDueToElementSourceReset"],
                      ),
                    }),
                    o("nextgendasherr").nextgendasherr(
                      i,
                      "VideoPlayerNextgendashPlaybackLoopElementSourceResetAsError",
                    ),
                  );
                else {
                  var F = [];
                  (w.recoveringFromMediaError &&
                    F.push("StillAttemptingPreviousRecovery"),
                    w.recoveringFromMediaErrorAttempt >= W &&
                      F.push("ReachedRetryCap"),
                    (w = babelHelpers.extends({}, w, {
                      debugPlaybackLoopRecentChanges: Ue(
                        w.debugPlaybackLoopRecentChanges,
                        [A + "->" + F.join(":")],
                      ),
                    })));
                }
                return (M = xe(i, t, "" + l.type, 0, w)) != null ? M : w;
              }
              case "_media_source_event": {
                var O,
                  B = c,
                  q =
                    "mediaSourceEvent:" +
                    l.mediaSourceIndex +
                    ":" +
                    l.mediaSourceEventType;
                if (
                  l.mediaSource !== B.mediaSourceState.mediaSource ||
                  l.mediaSourceIndex !== B.mediaSourceState.mediaSourceIndex
                )
                  B = babelHelpers.extends(
                    {},
                    B,
                    {
                      debugPlaybackLoopRecentChanges: Ue(
                        B.debugPlaybackLoopRecentChanges,
                        [
                          q +
                            "->mediaSourceMismatch:" +
                            B.mediaSourceState.mediaSourceIndex,
                        ],
                      ),
                    },
                    l.mediaSourceEventType === "sourceclose" &&
                      B.expectSourceCloseForMediaSourceIndex ===
                        l.mediaSourceIndex
                      ? { expectSourceCloseForMediaSourceIndex: null }
                      : null,
                  );
                else if (
                  B.mediaSourceState.waitingForFirstSourceopen &&
                  l.mediaSourceEventType === "sourceopen"
                )
                  (i.config.isLiveStreamingFromProduct &&
                    o("VideoPlayerNextgendashQPL")
                      .qplStartPlayingApi(i)
                      .point("worker_media_source_open"),
                    (B = babelHelpers.extends({}, B, {
                      debugPlaybackLoopRecentChanges: Ue(
                        B.debugPlaybackLoopRecentChanges,
                        [q + "->first"],
                      ),
                      expectSourceCloseForMediaSourceIndex: null,
                      mediaSourceState: babelHelpers.extends(
                        {},
                        B.mediaSourceState,
                        { waitingForFirstSourceopen: !1 },
                      ),
                    })));
                else if (l.mediaSourceEventType === "sourceclose")
                  if (
                    B.expectSourceCloseForMediaSourceIndex != null &&
                    B.expectSourceCloseForMediaSourceIndex ===
                      l.mediaSourceIndex
                  )
                    B = babelHelpers.extends({}, B, {
                      debugPlaybackLoopRecentChanges: Ue(
                        B.debugPlaybackLoopRecentChanges,
                        [q + "->expectedDetachForUnmount"],
                      ),
                      expectSourceCloseForMediaSourceIndex: null,
                    });
                  else if (
                    !B.recoveringFromMediaError &&
                    B.recoveringFromMediaErrorAttempt < W
                  )
                    B = m(
                      babelHelpers.extends({}, B, {
                        debugPlaybackLoopRecentChanges: Ue(
                          B.debugPlaybackLoopRecentChanges,
                          [q + "->beginErrorRecoveryBeforeSeeingMediaError"],
                        ),
                      }),
                      o("nextgendasherr").nextgendasherr(
                        i,
                        "VideoPlayerNextgendashPlaybackLoopSourceCloseEventAsError",
                      ),
                    );
                  else {
                    var U = [];
                    if (
                      (B.recoveringFromMediaError &&
                        U.push("StillAttemptingPreviousRecovery"),
                      B.recoveringFromMediaErrorAttempt >= W &&
                        U.push("ReachedRetryCap"),
                      (B = babelHelpers.extends({}, B, {
                        debugPlaybackLoopRecentChanges: Ue(
                          B.debugPlaybackLoopRecentChanges,
                          [q + "->" + U.join(":")],
                        ),
                      })),
                      !B.recoveringFromMediaError &&
                        B.recoveringFromMediaErrorAttempt >= W &&
                        i.config.fatalErrorOnMediaErrorRecoveryCapReached)
                    )
                      return (
                        u({
                          exception: o("nextgendasherr").nextgendasherr(
                            i,
                            "VideoPlayerNextgendashPlaybackLoopSourceCloseRecoveryAttemptsExhausted",
                            "MediaSource closed after reaching recovery attempt cap (%s)",
                            W,
                          ),
                          type: "__exception",
                        }),
                        B
                      );
                  }
                else
                  B = babelHelpers.extends(
                    {},
                    B,
                    {
                      debugPlaybackLoopRecentChanges: Ue(
                        B.debugPlaybackLoopRecentChanges,
                        [q],
                      ),
                    },
                    l.mediaSourceEventType === "sourceopen"
                      ? { expectSourceCloseForMediaSourceIndex: null }
                      : null,
                  );
                return (O = xe(
                  i,
                  t,
                  l.type + ":" + l.mediaSourceEventType,
                  0,
                  B,
                )) != null
                  ? O
                  : B;
              }
              case "_native_sidx_result": {
                var V,
                  G,
                  z = l.parse,
                  j = z.representation,
                  K = c.streams.find(function (e) {
                    return e.nativeSidxParse === z;
                  });
                if (
                  K == null ||
                  z.mediaSourceIndex !== c.mediaSourceState.mediaSourceIndex
                )
                  return;
                var Q = K.nativeSidxParse,
                  X = babelHelpers.objectWithoutPropertiesLoose(K, e),
                  ee = X,
                  te = [];
                if (l.result === "failed") {
                  var ne = c.playerStateFromMain.dashManifestData;
                  ne != null &&
                    (ee = Nn(i, a, te, ee, ne, j.representationId, l.error));
                } else {
                  var re,
                    oe,
                    ae,
                    ie,
                    le,
                    se = l.items,
                    ue = i.config
                      .sidxDisableShiftingMediaTimeRangesByEarliestPresentationTime
                      ? 0
                      : ((re = (oe = se[0]) == null ? void 0 : oe.startTicks) !=
                        null
                          ? re
                          : 0) /
                        ((ae = (ie = se[0]) == null ? void 0 : ie.timescale) !=
                        null
                          ? ae
                          : 1),
                    ce = In(
                      i,
                      ee.type,
                      j.representationId,
                      se.map(function (e, t) {
                        return {
                          isEndingSegment: t === se.length - 1,
                          mediaFileByteRange: {
                            byteLength: e.byteLength,
                            byteOffset: e.byteOffset,
                          },
                          mediaTimeRange: [
                            e.startTicks / e.timescale - ue,
                            (e.startTicks + e.durationTicks) / e.timescale - ue,
                          ],
                          segmentId: t,
                        };
                      }),
                      !1,
                    );
                  ((ee = babelHelpers.extends({}, ee, {
                    sidxByRepresentationId: o(
                      "VideoPlayerNextgendashStateMachine",
                    ).skipAutoDisposeInsideThisObject(
                      babelHelpers.extends(
                        {},
                        ee.sidxByRepresentationId,
                        ((le = {}), (le[j.representationId] = ce), le),
                      ),
                    ),
                  })),
                    te.push(
                      ee.type +
                        ":" +
                        j.representationId +
                        ":sidx/native:" +
                        se.length +
                        ":" +
                        ce.length,
                    ));
                }
                var de = babelHelpers.extends({}, c, {
                  debugPlaybackLoopRecentChanges: Ue(
                    c.debugPlaybackLoopRecentChanges,
                    te,
                  ),
                  fetchDemands:
                    (V = Ft(
                      c.fetchDemands,
                      function (e) {
                        return e === et(j);
                      },
                      t.args.fetchPoolAPI,
                    )) != null
                      ? V
                      : c.fetchDemands,
                  streams: c.streams.map(function (e) {
                    return e === K ? ee : e;
                  }),
                });
                return ee.streamFatalError != null && K.streamFatalError == null
                  ? (u({
                      exception: o(
                        "nextgendasherr",
                      ).nextgendasherrFromMultipleCauses(
                        i,
                        de.streams
                          .map(function (e) {
                            return e.streamFatalError != null
                              ? [e.type, e.streamFatalError]
                              : null;
                          })
                          .filter(Boolean),
                        "VideoPlayerNextgendashPlaybackLoopStreamFatalErrors",
                      ),
                      type: "__exception",
                    }),
                    de)
                  : (G = xe(i, t, l.type, 0, de)) != null
                    ? G
                    : de;
              }
              case "_source_buffer_event": {
                var me = c.streams.find(function (e) {
                    var t;
                    return (
                      ((t = e.sourceBufferState) == null
                        ? void 0
                        : t.sourceBuffer) === l.sourceBuffer
                    );
                  }),
                  pe =
                    me == null
                      ? void 0
                      : me.appendState.currSourceBufferOperation;
                if (me != null && pe != null) {
                  var _e = !1,
                    fe = [],
                    ge = c.streams.map(function (e) {
                      var t, n;
                      if (e !== me) return e;
                      var r = Xt(
                        i,
                        a,
                        e,
                        fe,
                        l,
                        s,
                        (t =
                          (n = c.playerStateFromMain.mediaElementSnapshot) ==
                          null
                            ? void 0
                            : n.currentTime) != null
                          ? t
                          : 0,
                        function () {
                          return Kt(i, e.sourceBufferState);
                        },
                      );
                      return r != null
                        ? ((_e = !0), babelHelpers.extends({}, e, r))
                        : e;
                    }),
                    he = babelHelpers.extends({}, c, {
                      debugPlaybackLoopRecentChanges: Ue(
                        c.debugPlaybackLoopRecentChanges,
                        fe,
                      ),
                      streams: ge,
                    });
                  if (_e) {
                    var ye;
                    return (ye = xe(
                      i,
                      t,
                      l.type +
                        ":" +
                        l.sourceBufferEventType +
                        ":" +
                        pe.operationState +
                        ":stateHasChanged",
                      0,
                      he,
                    )) != null
                      ? ye
                      : he;
                  } else
                    return i.config.disablePlaybackLoopSchedulingOnTimer
                      ? c
                      : xe(
                          i,
                          t,
                          l.type +
                            ":" +
                            l.sourceBufferEventType +
                            ":" +
                            pe.operationState +
                            ":!stateHasChanged",
                          Ie,
                          c,
                        );
                } else
                  return i.config.disablePlaybackLoopSchedulingOnTimer
                    ? c
                    : xe(
                        i,
                        t,
                        l.type +
                          ":" +
                          l.sourceBufferEventType +
                          ":null_currSourceBufferOperation",
                        Ie,
                        c,
                      );
              }
              case "_observe_and_act": {
                var Ce = J({
                    attempt: c.recoveringFromMediaErrorAttempt,
                    attemptStartedClock:
                      c.recoveringFromMediaErrorAttemptStartedClock,
                    eventClock: s,
                    isLivePlayback: i.config.isLivePlayback,
                    isRecovering: c.recoveringFromMediaError != null,
                  })
                    ? babelHelpers.extends({}, c, {
                        recoveringFromMediaErrorAttempt: 0,
                      })
                    : c,
                  be =
                    i.config.isLivePlayback &&
                    Ce.recoveringFromMediaError == null
                      ? Ce.streams.find(function (e) {
                          return Z(e.appendState.currSourceBufferOperation, s);
                        })
                      : null,
                  ve =
                    be == null
                      ? void 0
                      : be.appendState.currSourceBufferOperation;
                if (
                  be != null &&
                  ve != null &&
                  ve.operationState === "wait_updateend"
                ) {
                  var Se,
                    Re,
                    Le,
                    Ee = ve.operationTiming,
                    ke = Ee.started;
                  if (ke == null) return Ge(i, Ce, l.loopIteration, t);
                  var Te = o(
                      "VideoPlayerNextgendashHostAPI",
                    ).diffVideoPlayerNextgendashClockstamp(s, ke).unixMs,
                    De = o("nextgendasherr").nextgendasherr(
                      i,
                      "VideoPlayerNextgendashPlaybackLoopLiveSourceBufferOperationTimedOut",
                      "%s:%s SourceBuffer operation stuck in wait_updateend for %sms: %s",
                      be.type,
                      (Se = be.targetRepresentationId) != null
                        ? Se
                        : "no_target_representation",
                      Te,
                      Y(ve),
                    ),
                    $e =
                      "liveSourceBufferOperationTimedOut:" +
                      be.type +
                      ":" +
                      ((Re = be.targetRepresentationId) != null
                        ? Re
                        : "no_target_representation") +
                      ":" +
                      Te +
                      "ms";
                  if (Ce.recoveringFromMediaErrorAttempt < W) {
                    var Pe,
                      Ne = babelHelpers.extends({}, Ce, {
                        debugPlaybackLoopRecentChanges: Ue(
                          Ce.debugPlaybackLoopRecentChanges,
                          [$e + "->beginErrorRecovery:" + Y(ve)],
                        ),
                      }),
                      Me = m(Ne, De);
                    return (Pe = xe(
                      i,
                      t,
                      l.type + ":liveSourceBufferOperationTimedOut",
                      0,
                      Me,
                    )) != null
                      ? Pe
                      : Me;
                  }
                  var we = babelHelpers.extends({}, Ce, {
                    debugPlaybackLoopRecentChanges: Ue(
                      Ce.debugPlaybackLoopRecentChanges,
                      [
                        "liveSourceBufferOperationTimedOut:" +
                          be.type +
                          ":" +
                          ((Le = be.targetRepresentationId) != null
                            ? Le
                            : "no_target_representation") +
                          "->ReachedRetryCap",
                      ],
                    ),
                  });
                  return (
                    u({
                      exception: o("nextgendasherr").nextgendasherrFromCause(
                        i,
                        De,
                        "VideoPlayerNextgendashPlaybackLoopLiveSourceBufferOperationTimeoutRecoveryAttemptsExhausted",
                        "Reached media error recovery attempt cap (%s) with SourceBuffer operation still stuck in wait_updateend",
                        W,
                      ),
                      type: "__exception",
                    }),
                    we
                  );
                }
                return Ge(i, Ce, l.loopIteration, t);
              }
              default:
                l.type;
                return;
            }
          case "__disposed__": {
            switch (l.type) {
              case "__enter": {
                (d(l.prevState),
                  i.config.enableDisposalResourceCleanup &&
                    l.prevState.mediaSourceState.mediaSourceCleanup());
                return;
              }
            }
            return;
          }
          default:
            c.state;
            return;
        }
      },
    );
    function re(e, t, n, r, a) {
      var i = a.templateNumber,
        l = a.templateTime,
        s = r;
      for (var u of [
        ["Number", i],
        ["Time", l],
      ]) {
        var c = u[0],
          d = u[1],
          m = new RegExp("\\$" + c + "\\$", "g");
        if (m.test(s)) {
          if (d == null)
            throw o("nextgendasherr").nextgendasherr(
              e,
              "VideoPlayerNextgendashPlaybackLoopSegmentURLTemplateMissingValue/" +
                c,
              "%s:%s - Unable to build URL for segment data#%s: missing value for $" +
                c +
                "$",
              t,
              n,
              a.segmentId,
            );
          s = s.replace(m, String(d));
        }
      }
      return s;
    }
    function oe(e, t, n, r, o) {
      var a = r.segmentTimelinePredictive;
      return a != null && o.isPredictiveSegment === !0
        ? re(e, t, n, a.segmentURLTemplate, o)
        : a != null && o.predictedURLNumber != null
          ? re(
              e,
              t,
              n,
              a.segmentURLTemplate,
              babelHelpers.extends({}, o, {
                templateNumber: o.predictedURLNumber,
              }),
            )
          : re(e, t, n, r.segmentURLTemplate, o);
    }
    function ae(e, t) {
      return e.slice().sort(function (e, n) {
        var r = t.indexOf(e.representationId);
        r === -1 && (r = Number.POSITIVE_INFINITY);
        var o = t.indexOf(n.representationId);
        return (
          o === -1 && (o = Number.POSITIVE_INFINITY),
          r < o
            ? -1
            : r > o
              ? 1
              : e.demandedAtClock.perfMs - n.demandedAtClock.perfMs < 0.001
                ? e.fetchDemandOrder - n.fetchDemandOrder
                : e.demandedAtClock.perfMs - n.demandedAtClock.perfMs
        );
      });
    }
    function ie(e) {
      for (var t of e.dataKeyToResponseByteRange.keys())
        if (!t.startsWith("init-") && !t.startsWith("sidx-")) return !1;
      return !0;
    }
    function le(e, t, n, r, o, a) {
      for (var i = 0; i < t.length; ++i) {
        var l = t[i],
          s = j(l, a);
        if (s != null) {
          var u = null;
          if (s.state !== "failed")
            if (s.state === "aborted" || s.state === "__disposed__")
              u = "EvictedAbortedOrInvalid";
            else if (
              s.state === "submitted_to_pool" ||
              s.state === "__null__" ||
              s.state === "waiting_start" ||
              s.state === "waiting_retry_or_failed" ||
              s.state === "waiting_start_from_retry" ||
              s.state === "waiting_headers" ||
              s.state === "waiting_data"
            ) {
              var c = ie(l);
              if (c) {
                var d;
                n.set(
                  l.streamType,
                  ((d = n.get(l.streamType)) != null ? d : 0) + 1,
                );
              } else {
                var m;
                r.set(
                  l.streamType,
                  ((m = r.get(l.streamType)) != null ? m : 0) + 1,
                );
              }
            } else s.state === "completed" || s.state;
          u != null &&
            (o.push(
              "evictedFetch:" +
                Array.from(l.dataKeyToResponseByteRange.keys()).join("+") +
                ":" +
                u,
            ),
            a != null &&
              l.poolTrackingID != null &&
              a.disposeFetch(l.poolTrackingID),
            (t[i] = babelHelpers.extends({}, l, {
              evictedClock: e.host.clock(),
              evictedReason: u,
              poolTrackingID: null,
              responseFetch: null,
            })));
        }
      }
    }
    var se = 5 * 1e3;
    function ue(e, t) {
      if (e.config.isLivePlayback) return !1;
      var n = o("videoUrlUtils").parseCdnUrlParams(t).expirationDate;
      return n != null && n.getTime() - se <= e.host.clock().unixMs;
    }
    function ce(e, t) {
      return (
        !e.config.enableLive ||
        o("VideoPlayerNextgendashURLUtils").isAbsoluteUrl(t)
      );
    }
    function de(e, t) {
      return (
        ue(e, t.baseURL) ||
        (t.type === "BaseURLInitURL" && ce(e, t.initURL) && ue(e, t.initURL))
      );
    }
    function me(e, t) {
      for (var n = 0; n < e.length; n++) {
        var r = e[n];
        if (r[0] <= t && t <= r[1]) return (r[1] - t) * 1e3;
      }
      return 0;
    }
    function pe(e, t) {
      return e > 0 ? e : t;
    }
    function _e(e, t) {
      for (var n = 0; n < e.length; n++) {
        var r = e[n];
        if (r[0] <= t && t <= r[1]) return Math.max(t, r[1]);
      }
      return t;
    }
    function fe(e, t, n) {
      return e !== void 0 && t < n && dn(e, [t, n], L);
    }
    function ge(e, t, n) {
      return e !== void 0 && t >= n && dn(e, [n, t], L);
    }
    var he = 2;
    function ye(e, t, n, r) {
      if ((r === void 0 && (r = !1), t == null || n == null)) return !0;
      var o = e.segmentsInfo;
      if (o.type !== "SegmentTemplate") return !0;
      var a = _e(t, n),
        i = _n(o, !0),
        l = i.find(function (e) {
          return e.mediaTimeRange[1] > a - M;
        }),
        s = o.segmentTimelinePredictive,
        u = i[i.length - 1];
      if (l == null && r && s != null && s.endNumber != null && u != null) {
        var c =
          s.segmentAverageDuration != null
            ? s.segmentAverageDuration / o.timescale
            : u.mediaTimeRange[1] - u.mediaTimeRange[0];
        return u.mediaTimeRange[1] + he * c >= a - L;
      }
      return l != null && l.mediaTimeRange[0] <= a + L;
    }
    function Ce(e, t) {
      return t ? (e < 2e3 ? 3 : e < 5e3 ? 2 : 1) : 1;
    }
    function be(e, t, n) {
      n === void 0 && (n = 3e4);
      var r = e.filter(function (e) {
        return t - e < n;
      });
      return Math.min(r.length / 3, 1);
    }
    function ve(e, t, n) {
      n === void 0 && (n = P);
      var r = e.filter(function (e) {
        return t - e.timestamp < n;
      });
      if (r.length < 3) return 0;
      var o =
        r.reduce(function (e, t) {
          return e + t.bandwidth;
        }, 0) / r.length;
      if (o === 0) return 0;
      var a =
          r.reduce(function (e, t) {
            return e + Math.pow(t.bandwidth - o, 2);
          }, 0) / r.length,
        i = Math.sqrt(a) / o;
      return Math.min(Math.max((i - 0.1) / 0.4, 0), 1);
    }
    function Se(e, t, n, r) {
      var o = e,
        a = t;
      n != null &&
        n.bandwidthEstimate > 0 &&
        (t == null ||
          n.bandwidthEstimate !== t.bandwidthEstimate ||
          n.bandwidthTotalWeight !== t.bandwidthTotalWeight) &&
        ((o = [].concat(o, [{ bandwidth: n.bandwidthEstimate, timestamp: r }])),
        (a = {
          bandwidthEstimate: n.bandwidthEstimate,
          bandwidthTotalWeight: n.bandwidthTotalWeight,
        }));
      var i = r - P;
      return (
        o.some(function (e) {
          return e.timestamp <= i;
        }) &&
          (o = o.filter(function (e) {
            return e.timestamp > i;
          })),
        { bandwidthSamples: o, lastBandwidthDiagnosticsSignature: a }
      );
    }
    function Re(e, t, n) {
      n === void 0 && (n = 1e4);
      var r = e
        .filter(function (e) {
          return t - e.timestamp < n;
        })
        .sort(function (e, t) {
          return e.timestamp - t.timestamp;
        });
      if (r.length < 3)
        return { confidence: 0, slopePerSecond: 0, trend: "stable" };
      var o = r.length,
        a =
          r.reduce(function (e, t) {
            return e + t.timestamp;
          }, 0) / o,
        i =
          r.reduce(function (e, t) {
            return e + t.bandwidth;
          }, 0) / o,
        l = 0,
        s = 0;
      for (var u of r) {
        var c = u.timestamp - a;
        ((l += c * (u.bandwidth - i)), (s += c * c));
      }
      var d = s !== 0 ? l / s : 0,
        m = d * 1e3,
        p = i * 0.05,
        _;
      m > p ? (_ = "increasing") : m < -p ? (_ = "decreasing") : (_ = "stable");
      var f = r[o - 1].timestamp - r[0].timestamp,
        g = Math.min(f / 1e4, 1),
        h = Math.min(o / 10, 1),
        y = (g + h) / 2;
      return { confidence: y, slopePerSecond: m, trend: _ };
    }
    function Le(e, t, n, r, o) {
      if (t.length <= 1) return null;
      var a = Re(n, o),
        i = a.confidence,
        l = a.slopePerSecond,
        s = a.trend;
      if (i < 0.5 || s === "stable") return null;
      var u = 10,
        c = r + l * u,
        d = c * 0.9,
        m = [].concat(t).sort(function (e, t) {
          return e.bandwidth - t.bandwidth;
        }),
        p = m[0];
      for (var _ of m)
        if (_.bandwidth <= d) p = _;
        else break;
      return p.representationId === e
        ? null
        : { confidence: i, representation: p, trend: s };
    }
    function Ee(e, t, n, r, o, a, i, l) {
      for (var s = 2, u = 1, c = 1, d = 0; d < t.length; ++d) {
        var m = t[d];
        if (!(m.responseFetch != null || m.poolTrackingID != null)) {
          if (e.config.enableCdnUrlRefresh && de(e, m.requestInfoArgs)) {
            m.isAwaitingUrlRefresh ||
              (t[d] = babelHelpers.extends({}, m, {
                isAwaitingUrlRefresh: !0,
              }));
            continue;
          }
          var p = ie(m),
            _ =
              e.config.enableCombinedInitSidxFetch ||
              (!p && e.config.enableAdaptiveConcurrentSegmentFetching),
            f = void 0,
            g = void 0;
          if (_) {
            var h, y;
            if (
              ((f = p
                ? (h = n.get(m.streamType)) != null
                  ? h
                  : 0
                : (y = r.get(m.streamType)) != null
                  ? y
                  : 0),
              p)
            )
              g = s;
            else if (e.config.enableAdaptiveConcurrentSegmentFetching) {
              var C,
                b,
                v = (C = i.get(m.streamType)) != null ? C : 0,
                S = (b = l.get(m.streamType)) != null ? b : !1;
              g = Ce(v, S);
            } else g = u;
          } else {
            var R,
              L,
              E =
                ((R = n.get(m.streamType)) != null ? R : 0) +
                ((L = r.get(m.streamType)) != null ? L : 0);
            ((f = E), (g = c));
          }
          if (f < g) {
            if (p) {
              var k;
              n.set(
                m.streamType,
                ((k = n.get(m.streamType)) != null ? k : 0) + 1,
              );
            } else {
              var I;
              r.set(
                m.streamType,
                ((I = r.get(m.streamType)) != null ? I : 0) + 1,
              );
            }
            var T = o(m);
            (a.push(
              "newFetch:" +
                Array.from(m.dataKeyToResponseByteRange.keys()).join("+"),
            ),
              typeof T == "string"
                ? (t[d] = babelHelpers.extends({}, m, {
                    evictedClock: null,
                    evictedReason: null,
                    poolTrackingID: T,
                    responseFetch: null,
                  }))
                : (t[d] = babelHelpers.extends({}, m, {
                    evictedClock: null,
                    evictedReason: null,
                    poolTrackingID: null,
                    responseFetch: T,
                  })));
          }
        }
      }
    }
    function ke(e, t, n, r, a, i, l) {
      var s = new Map(),
        u = new Map();
      le(e, n, s, u, r, t.args.fetchPoolAPI);
      var c =
        e.config.trackScrollPosition && e.config.qplEnabled ? new Map() : null;
      function d(n) {
        if (c != null && a != null && a.distanceToViewport !== 0) {
          var r = a.scrollDirection,
            i =
              (a.distanceToViewport > 0 && r === "up") ||
              (a.distanceToViewport < 0 && r === "down");
          if (i) {
            var l,
              s = Math.abs(a.distanceToViewport),
              u =
                s < 0.5 ? "near" : s < 1.5 ? "mid" : s < 3 ? "far" : "very_far";
            c.set(u, ((l = c.get(u)) != null ? l : 0) + 1);
          }
        }
        var d = t.args,
          m = t.makeChildSm,
          p = t.sendToOther,
          _ = t.sendToSelf,
          f = ee(e, n.requestInfoArgs),
          g =
            e.host.nativeMedia != null
              ? {
                  nativeExpectedBodyBytes:
                    n.requestInfoArgs.type === "BaseURLByteRange"
                      ? n.requestInfoArgs.byteRange.byteLength
                      : null,
                }
              : null;
        if (d.fetchPoolAPI != null) {
          var h = d.fetchPoolAPI.submitFetchRequest(
            babelHelpers.extends({}, n.requestDraft, g, { requestInfo: f }),
            e.config.releasePastStateMachineStates
              ? te(_, n.requestDraft.requestID)
              : function (e, t, r) {
                  _(
                    {
                      requestID: n.requestDraft.requestID,
                      type: "_fetch_transitioned",
                    },
                    r,
                  );
                },
          );
          return h;
        } else {
          var y = m(
            "fetch-" + n.requestDraft.requestID,
            o("VideoPlayerNextgendashFetchedResource")
              .VideoPlayerNextgendashFetchedResourceSM,
            {
              onTransitioned: e.config.releasePastStateMachineStates
                ? te(_, n.requestDraft.requestID)
                : function (e, t, r) {
                    _(
                      {
                        requestID: n.requestDraft.requestID,
                        type: "_fetch_transitioned",
                      },
                      r,
                    );
                  },
              request: babelHelpers.extends({}, n.requestDraft, g, {
                requestCreatedClock: e.host.clock(),
                requestInfo: f,
              }),
            },
          );
          return (p(y, { type: "start" }), y);
        }
      }
      if ((Ee(e, n, s, u, d, r, i, l), c != null && c.size > 0)) {
        var m,
          p,
          _,
          f,
          g = o("VideoPlayerNextgendashQPL").qplStartPlayingApi(e);
        g.point("fetch_offscreen_scrolling_away", {
          int: {
            countFar: (m = c.get("far")) != null ? m : 0,
            countMid: (p = c.get("mid")) != null ? p : 0,
            countNear: (_ = c.get("near")) != null ? _ : 0,
            countVeryFar: (f = c.get("very_far")) != null ? f : 0,
          },
        });
      }
      return n;
    }
    var Ie = 1e3,
      Te = 20;
    function De(e, t, n) {
      return Math.max(0, e, t ? n : 0);
    }
    function xe(e, t, a, i, l, s) {
      s === void 0 && (s = 0);
      var u = t.args.sendPlayerWarningToMain,
        c = t.sendToSelf,
        d = e.host.clock().unixMs,
        m = d + i,
        p = l.loopState;
      if (p.loopScheduledToUnixMs == null || m < p.loopScheduledToUnixMs) {
        var _ = p.loopTimerID;
        _ != null && (e.host.timers.clearTimeout(_), (_ = null));
        var f = De(
            m - d,
            e.config.isLivePlayback,
            e.config.liveObserveAndActMinDelayMs,
          ),
          g = l.loopState.loopIteration + 1,
          y = l.debugPlaybackLoopRecentChanges,
          C =
            g +
            ":" +
            a +
            ":" +
            (f <= 0 ? "immediately" : "new_timer=" + f + "ms"),
          b = function () {
            try {
              c({ loopIteration: g, reason: C, type: "_observe_and_act" });
            } catch (t) {
              u(
                o("nextgendasherr").nextgendasherrFromCause(
                  e,
                  t,
                  "VideoPlayerNextgendashPlaybackLoopScheduleObserveAndActUnexpectedException",
                  'Caught exception from sendToSelf({loopIteration:%s,reason:"%s"})',
                  g,
                  C,
                  "debugPlaybackLoopRecentChanges:\n " + y.join("\n "),
                ),
              );
            }
          },
          v = babelHelpers.extends({}, l, {
            loopState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends({}, p, {
                loopReasons: Ve(e, p.loopIteration, p.loopReasons, C),
                loopScheduledToUnixMs: d + f,
                loopTimerDelayMs: f,
                loopTimerID: f > 0 ? e.host.timers.setTimeout(b, f) : null,
              }),
            ),
          });
        return f > 0
          ? v
          : s >= Te
            ? (u(
                o("nextgendasherr").nextgendasherr(
                  e,
                  "VideoPlayerNextgendashPlaybackLoopScheduleObserveAndActRecursion",
                  "Too many recursive iterations: %s %s %s",
                  s,
                  "loopReasons=" + v.loopState.loopReasons.join(","),
                  "debugPlaybackLoopRecentChanges:\n " +
                    v.debugPlaybackLoopRecentChanges.join("\n "),
                ),
              ),
              (h || (h = n("Promise")))
                .resolve()
                .then(b)
                .catch(r("emptyFunction")),
              v)
            : Ge(e, v, g, t, s);
      } else return;
    }
    var $e = " ** ",
      Pe = /^(.*)[ ][*][*][ ](\d+)$/;
    function Ne(e) {
      var t = [],
        n = null,
        r = 0;
      for (var o of e) {
        var a = o.includes($e) ? Pe.exec(o) : null,
          i = 1;
        if (a != null) {
          var l = parseInt(a[2], 10);
          isNaN(l) || (i = l);
        }
        var s = (a != null ? a[1] : "") || o;
        if (n === s) {
          r += i;
          continue;
        }
        (Me(t, n, r), (n = s), (r = i));
      }
      return (Me(t, n, r), t);
    }
    function Me(e, t, n) {
      t != null && e.push("" + t + (n === 1 ? "" : " ** " + n));
    }
    function we(e, t, n, r) {
      return n ? e : Math.max(0, t - r);
    }
    function Ae(e, t, n, r) {
      var a;
      if (
        !e.host.mediaSourceEndOfStreamCallIsExpectedToBeSafeAndNotNoop(
          e,
          t.mediaSourceState.mediaSource,
          t.playerStateFromMain.mediaElementSnapshot,
        )
      ) {
        n.push(
          "endOfStream skipped: !mediaSourceEndOfStreamCallIsExpectedToBeSafeAndNotNoop",
        );
        return;
      }
      var i =
          (a = t.playerStateFromMain.dashManifestData) == null
            ? void 0
            : a.metadata.manifestType,
        l =
          e.config.liveEndedTransitionOnStallEnabled &&
          e.config.isLivePlayback &&
          e.config.enableLive &&
          i === "static",
        s = r || l,
        u = [],
        c = [];
      t.streams.forEach(function (t) {
        if (!(t.type !== "video" && t.type !== "audio")) {
          if (t.targetRepresentationId == null || t.sourceBufferState == null) {
            var n = [];
            (t.targetRepresentationId == null &&
              n.push("NullTargetRepresentationId"),
              t.sourceBufferState == null && n.push("NullSourceBufferState"));
            var a = n.join("And");
            throw o("nextgendasherr").nextgendasherr(
              e,
              "VideoPlayerNextgendashEndOfStreamRequiredStreamNotSetup/" + a,
              "%s:%s - Unable to endOfStream() for required stream that is not setup: %s",
              t.type,
              t.targetRepresentationId,
              n.join(" and "),
            );
          }
          var i = !1,
            l,
            c = t.appendState.sourceBufferRanges,
            d =
              t.targetRepresentationId != null
                ? t.sidxByRepresentationId[t.targetRepresentationId]
                : null;
          if (d != null) {
            var m;
            ((l = d.findLast(function (e) {
              return e.isEndingSegment;
            })),
              l == null &&
                s &&
                (l = d.findLast(function (e) {
                  return e.isPredictiveSegment !== !0;
                })));
            var p = (m = l) == null ? void 0 : m.mediaTimeRange;
            if (p != null) {
              var _ = l,
                f =
                  r ||
                  (s &&
                    _ != null &&
                    t.appendState.workaroundForSegmentBufferedInsufficiently.some(
                      function (e) {
                        return (
                          e.representationId === t.targetRepresentationId &&
                          ot(e.segment, _)
                        );
                      },
                    )),
                g = we(p[0], p[1], f, e.config.endOfStreamBufferToleranceSec);
              c.some(function (e) {
                return o("VideoPlayerNextgendashMediaUtils").isWithinRange(
                  e,
                  g,
                );
              }) && (i = !0);
            }
          }
          u.push(i);
        }
      });
      var d =
        u.length > 0 &&
        u.every(function (e) {
          return e;
        });
      d
        ? (e.host.mediaSourceEndOfStream(
            e,
            t.mediaSourceState.mediaSource,
            t.playerStateFromMain.mediaElementSnapshot,
          ),
          n.push("endOfStream call attempted"))
        : n.push("endOfStream skipped: !shouldCallEndOfStreamAll");
    }
    var Fe = 2e3;
    function Oe(e, t, n, r, a) {
      var i, l;
      if (
        (t.recoveringFromMediaError &&
          !v(e.config, t.playerStateFromMain.mediaElementSnapshot != null)) ||
        r.streamFatalError != null
      )
        return { abortFurtherStreamProcessing: !0, stream: r };
      var s = r.appendState.lastSourceBufferOperation,
        u = s != null && s.operationState === "errored" ? s.error : null,
        c =
          (i =
            s != null && s.operationState === "errored"
              ? s.waitForMediaElementErrorUntilUnixMs
              : null) != null
            ? i
            : 0,
        d =
          (l = t.playerStateFromMain.mediaElementSnapshot) == null
            ? void 0
            : l.error;
      if (u && !d) {
        var m;
        if (n.unixMs < c) {
          var p;
          return (
            a.push(
              r.type +
                ":" +
                ((p = r.targetRepresentationId) != null
                  ? p
                  : "no_target_representation") +
                ":lastSourceBufferOperationErrorWaitForMediaError:" +
                (c - n.unixMs) +
                "ms",
            ),
            { abortFurtherStreamProcessing: !0, stream: r }
          );
        }
        var _ = e.host.mediaSourceCollectSnapshot(
          e,
          t.mediaSourceState.mediaSource,
        ).readyState;
        if (_ !== "open") {
          var f;
          return (
            a.push(
              r.type +
                ":" +
                ((f = r.targetRepresentationId) != null
                  ? f
                  : "no_target_representation") +
                ":lastSourceBufferOperationErrorSuppressed:mediaSourceReadyState=" +
                _,
            ),
            { abortFurtherStreamProcessing: !0, stream: r }
          );
        }
        return (
          a.push(
            r.type +
              ":" +
              ((m = r.targetRepresentationId) != null
                ? m
                : "no_target_representation") +
              ":streamFatalError:" +
              u.name,
          ),
          {
            abortFurtherStreamProcessing: !0,
            stream: babelHelpers.extends({}, r, { streamFatalError: u }),
          }
        );
      }
      if (d) {
        var g,
          h,
          y = o("nextgendasherr").nextgendasherrFromMediaError(e, d),
          C =
            u && y
              ? o("nextgendasherr").nextgendasherrFromCause.apply(
                  void 0,
                  [e, u, y.name, y.messageFormat].concat(y.messageParams),
                )
              : (g = u != null ? u : y) != null
                ? g
                : o("nextgendasherr").nextgendasherr(
                    e,
                    "VideoPlayerNextgendashPlaybackLoopUnknownStreamFatalError",
                  );
        return (
          a.push(
            r.type +
              ":" +
              ((h = r.targetRepresentationId) != null
                ? h
                : "no_target_representation") +
              ":streamFatalError:" +
              C.name,
          ),
          {
            abortFurtherStreamProcessing: !0,
            stream: babelHelpers.extends({}, r, { streamFatalError: C }),
          }
        );
      }
      return { abortFurtherStreamProcessing: !1, stream: r };
    }
    function Be(e, t) {
      if (
        !(e.host.nativeMedia == null || t == null) &&
        (t.metadata.manifestType === "dynamic" ||
          ["video", "audio"].some(function (e) {
            return t.manifestRepresentations[e].some(function (e) {
              return (
                e.segmentsInfo.type !== "SegmentBase" ||
                e.mimeCodecsParsed.containerType !== "mp4"
              );
            });
          }))
      )
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopNativeManifestUnsupported",
          "Native playback requires MP4 SegmentBase VOD",
        );
    }
    function We(e, t, n, r, a) {
      Be(e, a);
      var i = [];
      e.config.mediaSinkType === "HYBRID" &&
        a != null &&
        (a.manifestRepresentations.video.length > 0 && i.push("video"),
        a.manifestRepresentations.audio.length > 0 && i.push("audio"));
      var l = r != null ? r + 1 : 0,
        s = e.host.mediaSourceCreate(
          e,
          function (e) {
            var n = e.domEventType,
              r = e.eventTarget;
            t({
              mediaSource: r,
              mediaSourceEventType: n,
              mediaSourceIndex: l,
              type: "_media_source_event",
            });
          },
          e.config.mediaSinkType === "HYBRID"
            ? { expectedTrackKinds: i }
            : void 0,
        ),
        u = s[0],
        c = s[1];
      return (
        e.config.isLiveStreamingFromProduct &&
          l === 0 &&
          o("VideoPlayerNextgendashQPL")
            .qplStartPlayingApi(e)
            .point("worker_media_source_created"),
        n(u, l),
        o("VideoPlayerNextgendashStateMachine").skipAutoDisposeInsideThisObject(
          {
            mediaSource: u,
            mediaSourceCleanup: c,
            mediaSourceIndex: l,
            waitingForFirstSourceopen: !0,
          },
        )
      );
    }
    var qe = 60;
    function Ue(e, t) {
      return t.length === 0
        ? e
        : o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(
            [].concat(e.slice(0, -1), Ne([].concat(e.slice(-1), t))).slice(-qe),
          );
    }
    function Ve(e, t, n, r) {
      return e.config.logStallDetailsAsPlayerWarning ||
        e.config.debugViz ||
        e.config.debugLog
        ? (r != null ? n.concat([r]) : n).filter(function (e) {
            return (
              e.startsWith(String(t + 1) + ":") ||
              e.startsWith(String(t) + ":") ||
              e.startsWith(String(t - 1) + ":") ||
              e.startsWith(String(t - 2) + ":")
            );
          })
        : y;
    }
    function He(e, t) {
      return new Set(
        t
          .filter(function (e) {
            return e.isAwaitingUrlRefresh;
          })
          .map(function (t) {
            var n = [t.requestInfoArgs.baseURL];
            return (
              t.requestInfoArgs.type === "BaseURLInitURL" &&
                ce(e, t.requestInfoArgs.initURL) &&
                n.push(t.requestInfoArgs.initURL),
              n
            );
          })
          .flat(),
      );
    }
    function Ge(e, t, n, r, a) {
      var i, l;
      a === void 0 && (a = 0);
      var s = r.eventClock,
        u = r.sendToSelf,
        c = r.args.requestUrlRefresh;
      if (!(n < t.loopState.loopIteration)) {
        var d = t.loopState.loopTimerID;
        d != null && (e.host.timers.clearTimeout(d), (d = null));
        var m = t.playerStateFromMain.dashManifestData;
        Be(e, m);
        var p = 10,
          _ = 10,
          f = [],
          g = [],
          h = 0,
          y = s,
          C = y,
          b = e.config.enableCdnUrlRefresh ? He(e, t.fetchDemands) : null,
          v = t.fetchDemands,
          R = t.streams,
          L = R,
          E = !1,
          x = !1,
          $ = function () {
            (++h, (L = R), (E = !1), (x = !1), (g.length = 0));
            try {
              if (m) {
                var a = z(e, t.playerStateFromMain.mediaElementSnapshot),
                  i = xt({
                    enableLive: e.config.enableLive,
                    fellBehindWindowSec: k,
                    followEdgeActive: e.config.liveFollowEdgeActive,
                    isLivePlayback: e.config.isLivePlayback,
                    pairedRefetchEnabled:
                      e.config.liveFellBehindPairedRefetchEnabled &&
                      !It(
                        e.config.livePausedEdgeRefetchSuspendEnabled,
                        t.playerStateFromMain.mediaElementSnapshot,
                      ),
                    playheadMediaTimeSec: a,
                    proactiveDriftSec:
                      e.config.liveFellBehindEdgeReseekDriftSec,
                    refetchBehindEdgeSec: T,
                    refetchEnabled:
                      e.config.liveFellBehindWindowRefetchEnabled &&
                      !It(
                        e.config.livePausedEdgeRefetchSuspendEnabled,
                        t.playerStateFromMain.mediaElementSnapshot,
                      ),
                    starvationBufferAheadSec: I,
                    streams: L.filter(function (e) {
                      return e.type === "video" || e.type === "audio";
                    }).map(function (e) {
                      var t =
                        e.targetRepresentationId != null
                          ? e.sidxByRepresentationId[e.targetRepresentationId]
                          : null;
                      return {
                        bufferedAheadSec: Et(
                          e.appendState.sourceBufferRanges,
                          a,
                        ),
                        confirmedLiveEdgeMediaTimeSec: pt(t),
                      };
                    }),
                  }),
                  l = null,
                  s = ["video", "audio"]
                    .map(function (s, u) {
                      var c = L.find(function (e) {
                        return e.type === s;
                      });
                      if (c != null && c.streamFatalError != null) return c;
                      var d =
                          s === "video"
                            ? m.manifestRepresentations.video.length > 0 &&
                              !m.audioOnly
                            : s === "audio"
                              ? m.manifestRepresentations.audio.length > 0 ||
                                m.audioOnly
                              : !1,
                        p = d ? c : void 0;
                      p == null &&
                        d &&
                        (s === "video"
                          ? ((p = {
                              appendState: o(
                                "VideoPlayerNextgendashStateMachine",
                              ).skipAutoDisposeInsideThisObject({
                                appendChain: null,
                                currSourceBufferOperation: null,
                                lastAppendOperation: null,
                                lastRemoveOperation: null,
                                lastSourceBufferOperation: null,
                                pendingAppendOperations: [],
                                pendingRemoveOperations: [],
                                sourceBufferRanges: [],
                                sourceBufferRangesAnnotated: [],
                                workaroundForSegmentBufferedInsufficiently: [],
                              }),
                              blockedRepresentations: S(e, {}),
                              manifestRepresentationsCount: 0,
                              playableRepresentations: [],
                              predictiveTemplateNumberLastFailed: null,
                              prevSelectedMediaVariant: null,
                              prevSelectedVideoQualityDisplayLabel: null,
                              quotaExceededBufferTargetRatio: 1,
                              quotaExceededLastRewardedCreatedMs: 0,
                              sidxByRepresentationId: {},
                              sourceBufferState: null,
                              streamFatalError: null,
                              targetRepresentationId: null,
                              targetRepresentationReason: null,
                              targetVariantRepresentationIds: S(e, []),
                              type: "video",
                              videoABRState: null,
                              videoABRStateClock: null,
                              videoABRSwitchClock: null,
                            }),
                            (p = Pn(e, g, p, m)))
                          : s === "audio" &&
                            ((p = {
                              appendState: o(
                                "VideoPlayerNextgendashStateMachine",
                              ).skipAutoDisposeInsideThisObject({
                                appendChain: null,
                                currSourceBufferOperation: null,
                                lastAppendOperation: null,
                                lastRemoveOperation: null,
                                lastSourceBufferOperation: null,
                                pendingAppendOperations: [],
                                pendingRemoveOperations: [],
                                sourceBufferRanges: [],
                                sourceBufferRangesAnnotated: [],
                                workaroundForSegmentBufferedInsufficiently: [],
                              }),
                              blockedRepresentations: S(e, {}),
                              manifestRepresentationsCount: 0,
                              playableRepresentations: [],
                              predictiveTemplateNumberLastFailed: null,
                              prevSelectedMediaVariant: null,
                              prevSelectedVideoQualityDisplayLabel: null,
                              quotaExceededBufferTargetRatio: 1,
                              quotaExceededLastRewardedCreatedMs: 0,
                              sidxByRepresentationId: {},
                              sourceBufferState: null,
                              streamFatalError: null,
                              targetRepresentationId: null,
                              targetRepresentationReason: null,
                              targetVariantRepresentationIds: S(e, []),
                              type: "audio",
                            }),
                            (p = Pn(e, g, p, m))));
                      var _ =
                        c == null && p != null
                          ? "added"
                          : c != null && p == null
                            ? "removed"
                            : p !== c
                              ? "replaced"
                              : null;
                      if (
                        (_ != null &&
                          ((E = !0),
                          g.push(
                            s +
                              ":" +
                              _ +
                              ":manifestRepresentations=" +
                              Gt(m.manifestRepresentations[s]),
                          )),
                        p != null)
                      ) {
                        var f = p,
                          y = g.length;
                        try {
                          var C,
                            b,
                            R = Qe(
                              e,
                              t,
                              m,
                              r,
                              p,
                              v,
                              n * 1e4 + u * 100 + h - 1,
                              i,
                              s === "audio"
                                ? Dt({
                                    audioBufferedRangesSec:
                                      p.appendState.sourceBufferRanges,
                                    enabled:
                                      e.config.emssSeekPrerollAudioFetch &&
                                      l != null,
                                    isLivePlayback: e.config.isLivePlayback,
                                    playheadMediaTimeSec: a,
                                    seeking:
                                      ((C =
                                        t.playerStateFromMain
                                          .mediaElementSnapshot) == null
                                        ? void 0
                                        : C.seeking) === !0,
                                    videoSegments:
                                      ((b = l) == null
                                        ? void 0
                                        : b.targetRepresentationId) != null
                                        ? l.sidxByRepresentationId[
                                            l.targetRepresentationId
                                          ]
                                        : null,
                                  })
                                : null,
                              g,
                            );
                          ((v = R.fetchDemands),
                            (p = R.stream),
                            s === "video" && (l = p));
                        } catch (t) {
                          var k = o("nextgendasherr").nextgendasherrFromCause(
                            e,
                            t,
                            "VideoPlayerNextgendashPlaybackLoopObserveAndActException",
                          );
                          (g.push(p.type + ":streamFatalError:" + k.name),
                            (p = babelHelpers.extends({}, p, {
                              streamFatalError: k,
                            })));
                        }
                        if (
                          p.streamFatalError != null &&
                          p.streamFatalError !== f.streamFatalError
                        ) {
                          var I;
                          ((x = !0),
                            e.logging.log(e, {
                              error: p.streamFatalError,
                              format: "%s:%s - new streamFatalError",
                              params: [
                                p.type,
                                (I = p.targetRepresentationId) != null
                                  ? I
                                  : "no_target_representation",
                              ],
                              type: "generic_error",
                            }));
                        }
                        if (p !== f && ((E = !0), g.length === y)) {
                          var T = Object.keys(f)
                            .map(function (e) {
                              return p != null && p[e] !== f[e] ? e : null;
                            })
                            .filter(Boolean);
                          g.push(
                            p.type + ":changeWithoutReason:" + T.join(","),
                          );
                        }
                      }
                      return p;
                    })
                    .filter(Boolean);
                E && (R = s);
              } else {
                if (L.length > 0)
                  throw o("nextgendasherr").nextgendasherr(
                    e,
                    "VideoPlayerNextgendashPlaybackLoopManifestDataDisappeared",
                  );
                return 1;
              }
            } finally {
              ((C = e.host.clock()), R !== L && f.push.apply(f, g));
            }
          };
        e: do if ($()) break e;
        while (
          E &&
          !x &&
          h < p &&
          o(
            "VideoPlayerNextgendashHostAPI",
          ).diffVideoPlayerNextgendashClockstamp(C, y).perfMs < _
        );
        var M = [];
        if (!x) {
          var w = ae(
            v,
            e.config.fetchInitSidxOfAllRepresentations
              ? R.map(function (e) {
                  return e.targetRepresentationId;
                }).filter(Boolean)
              : [],
          );
          e.config.enableCdnUrlRefresh &&
            (w = w.map(function (e) {
              if (!e.isAwaitingUrlRefresh) return e;
              var t = m.manifestRepresentations[e.streamType].find(
                function (t) {
                  return t.representationId === e.representationId;
                },
              );
              if (t == null) return e;
              var n;
              return (
                e.requestInfoArgs.type === "BaseURLInitURL" &&
                t.segmentsInfo.initURL != null
                  ? (n = babelHelpers.extends({}, e.requestInfoArgs, {
                      baseURL: t.segmentsInfo.baseURL,
                      initURL: t.segmentsInfo.initURL,
                    }))
                  : (n = babelHelpers.extends({}, e.requestInfoArgs, {
                      baseURL: t.segmentsInfo.baseURL,
                    })),
                babelHelpers.extends({}, e, { requestInfoArgs: n })
              );
            }));
          var A = new Map(),
            F = new Map(),
            O = t.playerStateFromMain.mediaElementSnapshot,
            B = z(e, O);
          for (var W of R) {
            var q = me(W.appendState.sourceBufferRanges, B);
            (A.set(W.type, q),
              F.set(W.type, W.appendState.appendChain != null));
          }
          if (
            ((v = ke(
              e,
              r,
              w,
              M,
              t.playerStateFromMain.scrollPositionInfo,
              A,
              F,
            )),
            e.config.enableCdnUrlRefresh)
          ) {
            var U = Array.from(He(e, v)).filter(function (e) {
              return b != null && !b.has(e);
            });
            U.length > 0 &&
              c(
                U.map(function (e) {
                  return { url: e };
                }),
              );
          }
        }
        var V = t.volatilityState,
          H = t.volatilityState;
        if (e.config.enableDynamicBufferWatermarks && H != null) {
          var G = s.unixMs,
            j = G - P,
            K = H.abrSwitchTimestamps,
            Q = H.bandwidthSamples,
            X = !1,
            Y = function (n) {
              var e = t.streams.find(function (e) {
                return e.type === n.type;
              });
              e != null &&
                n.targetRepresentationId != null &&
                e.targetRepresentationId != null &&
                n.targetRepresentationId !== e.targetRepresentationId &&
                (n.targetRepresentationReason === "abr_switch" ||
                  n.targetRepresentationReason === "selected_switch") &&
                ((K = [].concat(K, [G])), (X = !0));
            };
          for (var J of R) Y(J);
          var Z = e.host.networkDiagnosticsReadBandwidth(
              e.config.enableBandwidthDiagnosticsFallback,
              e.config.bandwidthDiagnosticsFallbackDefaultEstimate,
            ),
            ee = Se(Q, H.lastBandwidthDiagnosticsSignature, Z, G),
            te = ee.lastBandwidthDiagnosticsSignature;
          ((ee.bandwidthSamples !== Q ||
            te !== H.lastBandwidthDiagnosticsSignature) &&
            ((Q = ee.bandwidthSamples), (X = !0)),
            K.some(function (e) {
              return e <= j;
            }) &&
              ((K = K.filter(function (e) {
                return e > j;
              })),
              (X = !0)),
            X &&
              (V = S(e, {
                abrSwitchTimestamps: K,
                bandwidthSamples: Q,
                lastBandwidthDiagnosticsSignature: te,
                pendingSpeculativeSidxKeys: H.pendingSpeculativeSidxKeys,
              })));
        }
        if (e.config.enablePredictiveSidxPrefetch && V != null && m != null) {
          var ne = e.host.networkDiagnosticsReadBandwidth(
            e.config.enableBandwidthDiagnosticsFallback,
            e.config.bandwidthDiagnosticsFallbackDefaultEstimate,
          );
          if (ne != null && ne.bandwidthEstimate > 0) {
            var re = null,
              oe = function () {
                var t = le.type;
                if (t !== "video" && t !== "audio") return 0;
                var r = le.playableRepresentations;
                if (r.length <= 1) return 0;
                var o = le.targetRepresentationId;
                if (o == null) return 0;
                var a = Le(
                  o,
                  r,
                  V.bandwidthSamples,
                  ne.bandwidthEstimate,
                  s.unixMs,
                );
                if (a != null && a.confidence > N) {
                  var i = a.representation;
                  if (i.segmentsInfo.type === "SegmentBase") {
                    var l = et(i),
                      u = le.sidxByRepresentationId[i.representationId] != null,
                      c = v.some(function (e) {
                        return e.activeDemands.has(l);
                      });
                    if (!u && !c) {
                      var d,
                        m,
                        p =
                          (d = (m = re) == null ? void 0 : m.get(t)) != null
                            ? d
                            : V.pendingSpeculativeSidxKeys.get(t);
                      if (p != null && p !== l) {
                        var _ = v.some(function (e) {
                          return (
                            e.activeDemands.has(p) &&
                            e.activeDemands.size === 1 &&
                            e.responseFetch == null
                          );
                        });
                        if (_) {
                          var f = Ft(v, function (e) {
                            return e === p;
                          });
                          f != null && (v = f);
                        }
                      }
                      var g = n * 1e4 + 1e6;
                      ((v = [].concat(v, [tt(e, g, i)])),
                        re == null &&
                          (re = new Map(V.pendingSpeculativeSidxKeys)),
                        re.set(t, l));
                    }
                  }
                }
              },
              ie;
            for (var le of R) ie = oe();
            re != null &&
              (V = S(
                e,
                babelHelpers.extends({}, V, { pendingSpeculativeSidxKeys: re }),
              ));
          }
        }
        var se =
            (i = t.playerStateFromMain.mediaElementSnapshot) == null
              ? void 0
              : i.currentTime,
          ue = null;
        if (
          e.config.liveEndedTransitionOnStallEnabled &&
          e.config.isLivePlayback &&
          e.config.enableLive &&
          se != null
        ) {
          var ce = !1,
            de = !0,
            pe = null;
          for (var _e of R)
            if (!(_e.type !== "video" && _e.type !== "audio")) {
              ce = !0;
              var fe =
                  _e.targetRepresentationId != null
                    ? _e.sidxByRepresentationId[_e.targetRepresentationId]
                    : null,
                ge = ft({
                  playheadMediaTimeSec: se,
                  sidx: fe,
                  toleranceSec: D,
                });
              if (ge == null) {
                de = !1;
                break;
              }
              pe = pe == null ? ge : Math.min(pe, ge);
            }
          ue = ce && de ? pe : null;
        }
        var he = gt({
            confirmSec: e.config.liveEndedStallConfirmSec,
            drainedTailEndSec: ue,
            enabled: e.config.liveEndedTransitionOnStallEnabled,
            enableLive: e.config.enableLive,
            isLivePlayback: e.config.isLivePlayback,
            manifestType:
              (l = t.playerStateFromMain.dashManifestData) == null
                ? void 0
                : l.metadata.manifestType,
            nowUnixMs: e.host.clock().unixMs,
            prev: t.liveEndedStallState,
          }),
          ye = he.confirmed,
          Ce = he.next,
          be = babelHelpers.extends({}, t, {
            debugPlaybackLoopRecentChanges: Ue(
              t.debugPlaybackLoopRecentChanges,
              f.concat(M),
            ),
            fetchDemands: v,
            liveEndedStallState: Ce,
            loopState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends({}, t.loopState, {
                loopIteration: n,
                loopReasons: Ve(e, n, t.loopState.loopReasons),
                loopScheduledToUnixMs: null,
                loopTimerDelayMs: null,
                loopTimerID: d,
              }),
            ),
            streams: R,
            volatilityState: V,
          }),
          ve = [],
          Re = !1,
          Ee = !1;
        if (
          (be.streams.forEach(function (e) {
            (e.type !== "video" && e.type !== "audio") ||
              ((e.appendState.currSourceBufferOperation != null ||
                e.appendState.pendingAppendOperations.length !== 0 ||
                e.appendState.pendingRemoveOperations.length !== 0) &&
                (Re = !0),
              e.streamFatalError != null && (Ee = !0));
          }),
          Re || Ee || be.recoveringFromMediaError != null)
        )
          ve.push(
            "endOfStream skipped: " +
              [
                Re ? "current or pending operation" : null,
                Ee ? "pending stream fatal error(s)" : null,
                be.recoveringFromMediaError != null
                  ? "recovering from MediaError " +
                    be.recoveringFromMediaError.name
                  : null,
              ]
                .filter(Boolean)
                .join(", "),
          );
        else
          try {
            Ae(e, be, ve, ye);
          } catch (t) {
            return (
              u({
                exception: o("nextgendasherr").nextgendasherrFromCause(
                  e,
                  t,
                  "VideoPlayerNextgendashPlaybackLoopCheckAndCallEndOfStreamError",
                  "%s",
                  "debugPlaybackLoopRecentChanges:\n " +
                    be.debugPlaybackLoopRecentChanges.join("\n "),
                  "endOfStreamDebugReasons:\n " + ve.join("\n "),
                ),
                type: "__exception",
              }),
              be
            );
          }
        ve.length === 0 && ve.push("endOfStream: checked, unknown result");
        var Te = babelHelpers.extends({}, be, {
          debugPlaybackLoopRecentChanges: Ue(
            be.debugPlaybackLoopRecentChanges,
            ve,
          ),
        });
        if (x)
          return (
            u({
              exception: o("nextgendasherr").nextgendasherrFromMultipleCauses(
                e,
                Te.streams
                  .map(function (e) {
                    return e.streamFatalError != null
                      ? [e.type, e.streamFatalError]
                      : null;
                  })
                  .filter(Boolean),
                "VideoPlayerNextgendashPlaybackLoopStreamFatalErrors",
                "%s",
                "debugPlaybackLoopRecentChanges:\n " +
                  Te.debugPlaybackLoopRecentChanges
                    .concat(
                      Te.recoveringFromMediaErrorAttempt > 0
                        ? [
                            "recoveringFromMediaErrorAttempt:" +
                              Te.recoveringFromMediaErrorAttempt,
                          ]
                        : [],
                    )
                    .join("\n "),
              ),
              type: "__exception",
            }),
            Te
          );
        if (Te.streams !== t.streams) {
          var De;
          return (De = xe(
            e,
            r,
            "streamsChanged:(" + f.join(",") + ")",
            0,
            Te,
            a + 1,
          )) != null
            ? De
            : Te;
        } else {
          var $e;
          return e.config.disablePlaybackLoopSchedulingOnTimer
            ? Te
            : ($e = xe(e, r, "!streamsChanged", 10 * Ie, Te, a + 1)) != null
              ? $e
              : Te;
        }
      }
    }
    function ze(e, t, n) {
      var r = e,
        a = r.sourceBufferState;
      if (a != null && t !== a.mediaSourceIndex) {
        var i;
        (n.push(
          r.type +
            ":" +
            ((i = r.targetRepresentationId) != null
              ? i
              : "no_target_representation") +
            ":sourceBufferState:reset:" +
            a.mediaSourceIndex +
            "-->" +
            t,
        ),
          a.sourceBufferCleanup(),
          (a = null),
          (r = babelHelpers.extends({}, r, {
            appendState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject({
              appendChain: null,
              currSourceBufferOperation: null,
              lastAppendOperation: null,
              lastRemoveOperation: null,
              lastSourceBufferOperation: null,
              pendingAppendOperations: [],
              pendingRemoveOperations: [],
              sourceBufferRanges: [],
              sourceBufferRangesAnnotated: [],
              workaroundForSegmentBufferedInsufficiently: [],
            }),
            sourceBufferState: null,
          })));
      }
      return r;
    }
    function je(e, t, n, r, a, i, l, s, u) {
      var c,
        d,
        m = t,
        p = n,
        _ = r,
        f = a.representationId,
        g = Je(a);
      if (
        e.host.nativeMedia != null &&
        ((c = m.appendState.appendChain) == null
          ? void 0
          : c.representationId) === f
      ) {
        var h;
        return {
          abortFurtherProcessing: !1,
          fetchDemandOrderNext: _,
          fetchDemands:
            (h = Ft(
              p,
              function (e) {
                return e === g;
              },
              s,
            )) != null
              ? h
              : p,
          initBuffer: null,
          stream: m,
        };
      }
      var y = wt(p, g, s, !0),
        C = y == null ? void 0 : y.fetchState,
        b = y == null || (d = y.responseInfo) == null ? void 0 : d.buffer;
      if (b == null && C != null && C.state === "completed")
        return (
          (m = Nn(
            e,
            l,
            u,
            m,
            i,
            f,
            o("nextgendasherr").nextgendasherr(
              e,
              "VideoPlayerNextgendashPlaybackLoopInitFetchBufferExtractionFailed",
              "%s:%s - Failed to extract init buffer from the completed response; mimeCodecs=%s",
              m.type,
              f,
              a.mimeCodecsParsed.mimeCodecs,
            ),
          )),
          {
            abortFurtherProcessing: !0,
            fetchDemandOrderNext: _,
            fetchDemands: p,
            initBuffer: null,
            stream: m,
          }
        );
      if (C != null && C.state === "failed") {
        var v,
          S = o("nextgendasherr").nextgendasherrFromCause(
            e,
            C.error,
            "VideoPlayerNextgendashPlaybackLoopInitFetchFailed",
            "%s:%s - Failed to fetch init; mimeCodecs=%s",
            m.type,
            f,
            a.mimeCodecsParsed.mimeCodecs,
          ),
          R = e.host.clock().unixMs,
          L = (v = m.liveSegmentFetchFailingSinceUnixMs) != null ? v : R;
        if (
          lt({
            enableLive: e.config.enableLive,
            errorName: S.name,
            failingSinceUnixMs: L,
            isLastPlayableRepresentation: m.playableRepresentations.length <= 1,
            isLivePlayback: e.config.isLivePlayback,
            nowUnixMs: R,
            retryIndefinitely:
              e.config.liveSegmentFetchRetryNetworkFailuresIndefinitely,
            toleranceMs: e.config.liveSegmentFetchNetworkFailureToleranceMs,
          })
        ) {
          var E;
          return (
            u.push(m.type + ":" + f + ":live_init_fetch_failed_retry"),
            {
              abortFurtherProcessing: !0,
              fetchDemandOrderNext: _,
              fetchDemands:
                (E = Ft(
                  p,
                  function (e) {
                    return e === g;
                  },
                  s,
                )) != null
                  ? E
                  : p,
              initBuffer: null,
              stream: babelHelpers.extends({}, m, {
                liveOutageFailedRepresentationIds: ut(
                  m.liveOutageFailedRepresentationIds,
                  f,
                ),
                liveSegmentFetchFailingSinceUnixMs: L,
              }),
            }
          );
        }
        return (
          (m = Nn(e, l, u, m, i, f, S)),
          {
            abortFurtherProcessing: !0,
            fetchDemandOrderNext: _,
            fetchDemands: p,
            initBuffer: null,
            stream: m,
          }
        );
      } else if (y == null) {
        var k =
          e.config.enableCombinedInitSidxFetch &&
          a.segmentsInfo.type === "SegmentBase" &&
          m.sidxByRepresentationId[f] == null &&
          wt(p, et(a), s, !1) == null;
        k
          ? (p = [].concat(p, [nt(e, ++_, a)]))
          : (p = [].concat(p, [Ze(e, ++_, a)]));
      }
      return {
        abortFurtherProcessing: !1,
        fetchDemandOrderNext: _,
        fetchDemands: p,
        initBuffer: b,
        stream: m,
      };
    }
    function Ke(e, t, n, r, a, i) {
      var l = t,
        s = l.sourceBufferState;
      if (s == null)
        try {
          var u = e.host.mediaSourceAddSourceBuffer(
            e,
            n.mediaSource,
            r,
            function (e) {
              var t = e.domEventType,
                n = e.eventTarget;
              a({
                debugStreamType: l.type,
                sourceBuffer: n,
                sourceBufferEventType: t,
                type: "_source_buffer_event",
              });
            },
            n.waitingForFirstSourceopen,
          );
          if (u != null) {
            var c = u[0],
              d = u[1];
            ((s = {
              lastAppendedInitBuffer: null,
              mediaSourceIndex: n.mediaSourceIndex,
              sourceBuffer: c,
              sourceBufferCleanup: d,
              sourceBufferMimeCodecsParsed: r.mimeCodecsParsed,
            }),
              i.push(
                l.type +
                  ":" +
                  r.representationId +
                  ":sourceBufferState:new:" +
                  o(
                    "VideoPlayerNextgendashMediaUtils",
                  ).debugStringifyMimeCodecs(s.sourceBufferMimeCodecsParsed),
              ),
              (l = babelHelpers.extends({}, l, { sourceBufferState: s })));
          }
        } catch (t) {
          throw o("nextgendasherr").nextgendasherrFromCause(
            e,
            t,
            "VideoPlayerNextgendashPlaybackLoopAddSourceBufferException",
          );
        }
      return l;
    }
    function Qe(e, t, n, a, i, l, s, u, c, d) {
      var m,
        p,
        _,
        f,
        g,
        h,
        y,
        v,
        S,
        R,
        D,
        x,
        P,
        N,
        M = a.args,
        w = M.prefetchResult,
        A = M.sendPlayerWarningToMain,
        F = a.eventClock,
        O = a.sendToSelf,
        W = l,
        q = s * 1e4,
        U = Oe(e, t, F, i, d),
        V = U.abortFurtherStreamProcessing,
        H = U.stream;
      if (H.streamFatalError != null || V)
        return { fetchDemands: W, stream: H };
      H = ze(H, t.mediaSourceState.mediaSourceIndex, d);
      var G = H.appendState.sourceBufferRanges,
        Y = null,
        J = n.manifestRepresentations[H.type].find(function (e) {
          return e.representationId === H.targetRepresentationId;
        }),
        Z = H.targetRepresentationReason,
        ee = !1;
      if (J != null)
        switch (H.type) {
          case "video": {
            var te,
              ne = t.playerStateFromMain.selectedMediaVariant;
            ee = an(
              ne,
              ne != null ? ne : Q,
              (te = H.prevSelectedMediaVariant) != null ? te : Q,
              t.playerStateFromMain.selectedVideoQualityDisplayLabel,
              H.prevSelectedVideoQualityDisplayLabel,
            );
            break;
          }
          case "audio": {
            var re,
              oe = t.playerStateFromMain.selectedMediaVariant;
            ee = ln(
              oe,
              oe != null ? oe : Q,
              (re = H.prevSelectedMediaVariant) != null ? re : Q,
            );
            break;
          }
        }
      if (J == null || ee) {
        var ae = un(
          e,
          A,
          t.playerWarningDedupMap,
          F,
          t.playerStateFromMain,
          n,
          w,
          G,
          H,
          d,
        );
        ((Y = ae.prevTargetRepresentation),
          (H = ae.stream),
          (J = ae.targetRepresentation),
          (Z = ae.targetRepresentationReason));
      }
      var ie = Y,
        le = J,
        se = Z,
        ue = le.representationId;
      H = Ke(e, H, t.mediaSourceState, le, O, d);
      var ce = H.sourceBufferState,
        de = je(e, H, W, q, le, n, A, a.args.fetchPoolAPI, d);
      if (de != null && de.abortFurtherProcessing)
        return { fetchDemands: de.fetchDemands, stream: de.stream };
      de != null &&
        ((H = de.stream), (W = de.fetchDemands), (q = de.fetchDemandOrderNext));
      var me = de == null ? void 0 : de.initBuffer,
        _e = H.sidxByRepresentationId[ue],
        fe = le.segmentsInfo,
        ge = et(le),
        he = wt(W, ge, a.args.fetchPoolAPI, !0),
        ye = he == null ? void 0 : he.fetchState,
        Ce = he == null ? void 0 : he.responseInfo,
        Se = Ce == null ? void 0 : Ce.buffer;
      if (_e == null && (Ce == null ? void 0 : Ce.kind) === "native") {
        var Re, Le;
        if (fe.type !== "SegmentBase")
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopNativeSidxUnsupported",
          );
        if (
          ((Re = H.nativeSidxParse) == null ? void 0 : Re.representation) !==
            le ||
          ((Le = H.nativeSidxParse) == null ? void 0 : Le.mediaSourceIndex) !==
            t.mediaSourceState.mediaSourceIndex
        ) {
          var Ee = {
            mediaSourceIndex: t.mediaSourceState.mediaSourceIndex,
            representation: le,
          };
          H = babelHelpers.extends({}, H, { nativeSidxParse: Ee });
          var ke = Ce.buffer;
          r("promiseDone")(
            ke.body.parseIndex({
              byteLength: ke.byteLength,
              byteOffset: ke.byteOffset,
              fileOffset: fe.indexByteRange.byteOffset,
            }),
            function (e) {
              return O({
                items: e,
                parse: Ee,
                result: "parsed",
                type: "_native_sidx_result",
              });
            },
            function (t) {
              return O({
                error: o("nextgendasherr").nextgendasherrFromCause(
                  e,
                  t,
                  "VideoPlayerNextgendashPlaybackLoopSidxParseFailed",
                ),
                parse: Ee,
                result: "failed",
                type: "_native_sidx_result",
              });
            },
          );
        }
      } else if (_e == null && Se instanceof Uint8Array) {
        var Ie = le.mimeCodecsParsed.containerType,
          Te = null;
        try {
          switch (Ie) {
            case "mp4": {
              var De =
                fe.type === "SegmentBase" ? fe.indexByteRange.byteOffset : null;
              if (De == null)
                throw o("nextgendasherr").nextgendasherr(
                  e,
                  "VideoPlayerNextgendashPlaybackLoopSidxParseMp4MissingSidxByteOffset",
                );
              Te = o("VideoPlayerNextgendashMp4SidxParser").parseMp4Sidx(
                e,
                Se,
                De,
              );
              break;
            }
            case "webm": {
              me instanceof Uint8Array
                ? (Te = o("VideoPlayerNextgendashWebmSidxParser").parseWebmSidx(
                    e,
                    Se,
                    me,
                  ))
                : (Te = null);
              break;
            }
            default:
              throw o("nextgendasherr").nextgendasherr(
                e,
                "VideoPlayerNextgendashPlaybackLoopSidxParseUnexpectedContainerType",
                "Unexpected container type for sidx parsing: %s",
                Ie,
              );
          }
        } catch (t) {
          return (
            (H = Nn(
              e,
              A,
              d,
              H,
              n,
              ue,
              o("nextgendasherr").nextgendasherrFromCause(
                e,
                t,
                "VideoPlayerNextgendashPlaybackLoopSidxParseFailed",
                "%s:%s - Failed to parse sidx; mimeCodecs=%s",
                H.type,
                ue,
                le.mimeCodecsParsed.mimeCodecs,
              ),
            )),
            { fetchDemands: W, stream: H }
          );
        }
        var xe = Te;
        if (xe != null) {
          var $e, Pe;
          ((_e = In(
            e,
            H.type,
            ue,
            xe.map(function (e, t) {
              return {
                isEndingSegment: t === xe.length - 1,
                mediaFileByteRange: e.mediaFileByteRange,
                mediaTimeRange: e.mediaTimeRange,
                segmentId: t,
              };
            }),
            !1,
          )),
            d.push(
              H.type + ":" + ue + ":sidx/buffer:" + xe.length + ":" + _e.length,
            ),
            (H = babelHelpers.extends({}, H, {
              sidxByRepresentationId: o(
                "VideoPlayerNextgendashStateMachine",
              ).skipAutoDisposeInsideThisObject(
                babelHelpers.extends(
                  {},
                  H.sidxByRepresentationId,
                  (($e = {}), ($e[ue] = _e), $e),
                ),
              ),
            })),
            (W =
              (Pe = Ft(
                W,
                function (e) {
                  return e === ge;
                },
                a.args.fetchPoolAPI,
              )) != null
                ? Pe
                : W));
        }
      } else {
        if (Se == null && ye != null && ye.state === "completed")
          return (
            (H = Nn(
              e,
              A,
              d,
              H,
              n,
              ue,
              o("nextgendasherr").nextgendasherr(
                e,
                "VideoPlayerNextgendashPlaybackLoopSidxFetchBufferExtractionFailed",
                "%s:%s - Failed to extract sidx buffer from the completed response; mimeCodecs=%s",
                H.type,
                ue,
                le.mimeCodecsParsed.mimeCodecs,
              ),
            )),
            { fetchDemands: W, stream: H }
          );
        if (_e == null && ye != null && ye.state === "failed")
          return (
            (H = Nn(
              e,
              A,
              d,
              H,
              n,
              ue,
              o("nextgendasherr").nextgendasherrFromCause(
                e,
                ye.error,
                "VideoPlayerNextgendashPlaybackLoopSidxFetchFailed",
                "%s:%s - Failed to fetch sidx; mimeCodecs=%s",
                H.type,
                ue,
                le.mimeCodecsParsed.mimeCodecs,
              ),
            )),
            { fetchDemands: W, stream: H }
          );
        if (_e == null && fe.type === "SegmentTemplate") {
          var Ne,
            Me = n.metadata.manifestType === "dynamic",
            we = e.config.enableLive ? fe.segmentTimelinePredictive : null,
            Ae =
              Me &&
              e.config.liveListedSegmentsUsePredictedURLEnabled &&
              H.listedSegmentsPredictedURLFailed !== !0
                ? vn(_n(fe, Me), we)
                : _n(fe, Me);
          _e = In(e, H.type, ue, Ae, Me || e.config.isLivePlayback);
          var Fe =
            we != null
              ? kn(
                  we,
                  _e,
                  fe.timescale,
                  e.config.isLivePlayback &&
                    e.config.livePredictiveSegmentFetchKeyByNumber,
                )
              : _e;
          (d.push(
            H.type +
              ":" +
              ue +
              ":sidx/template" +
              (we != null ? "/predictive" : "") +
              ":" +
              Ae.length +
              ":" +
              Fe.length,
          ),
            (H = babelHelpers.extends({}, H, {
              sidxByRepresentationId: o(
                "VideoPlayerNextgendashStateMachine",
              ).skipAutoDisposeInsideThisObject(
                babelHelpers.extends(
                  {},
                  H.sidxByRepresentationId,
                  ((Ne = {}), (Ne[ue] = Fe), Ne),
                ),
              ),
            })));
        } else if (_e == null && he == null) {
          var Be;
          W = [].concat(
            (Be = Ft(
              W,
              function (e) {
                return e !== ge && e.startsWith("sidx-" + le.type + "-");
              },
              a.args.fetchPoolAPI,
            )) != null
              ? Be
              : W,
            [tt(e, ++q, le)],
          );
        }
      }
      var We = _e,
        qe = t.playerStateFromMain.mediaElementSnapshot,
        Ue = z(e, qe);
      if (
        H.appendState.appendChain != null &&
        (H.appendState.appendChain.mediaTail != null ||
          e.config.resetAppendChainWithoutMediaTailOnSeekBack)
      ) {
        var Ve = Dn(
          e,
          H.type,
          ue,
          H.appendState.appendChain,
          Ue,
          G,
          t.mediaSourceState.mediaSource,
          d,
        );
        Ve !== H.appendState.appendChain &&
          (H = babelHelpers.extends({}, H, {
            appendState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends({}, H.appendState, { appendChain: Ve }),
            ),
          }));
      }
      var He =
        ie != null &&
        (((m = le.role) != null ? m : null) !==
          ((p = ie.role) != null ? p : null) ||
          ((_ = le.lang) != null ? _ : null) !==
            ((f = ie.lang) != null ? f : null));
      if (
        ie != null &&
        ue !== ie.representationId &&
        (se === "selected_switch" || He)
      ) {
        var Ge = 5,
          Qe = He ? 0 : Ue + Ge,
          rt = [Qe, Number.POSITIVE_INFINITY],
          at = {
            operationState: "wait_start",
            operationTiming: { created: e.host.clock() },
            operationType: "remove_operation",
            removeRange: rt,
          };
        (d.push(
          H.type +
            ":" +
            ue +
            ":pendingRemoveOperations:newRemoveOperation:" +
            o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
              at.removeRange,
            ),
        ),
          (H = babelHelpers.extends({}, H, {
            appendState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends({}, H.appendState, {
                pendingAppendOperations: [],
                pendingRemoveOperations: [].concat(
                  H.appendState.pendingRemoveOperations,
                  [at],
                ),
              }),
            ),
          })));
      }
      var it = e.config.mediaSinkType === "HYBRID" && !e.config.isLivePlayback,
        st = it
          ? e.config.nativeBackBufferRetentionSec
          : e.config.isLivePlayback
            ? e.config.liveBackBufferRetentionSec
            : 0;
      if (
        st > 0 &&
        H.sourceBufferState != null &&
        H.appendState.currSourceBufferOperation == null &&
        H.appendState.pendingAppendOperations.length === 0 &&
        H.appendState.pendingRemoveOperations.length === 0
      ) {
        var _t = kt(
          G,
          Ue,
          st,
          it ? e.config.nativeBackBufferMinRemovableSec : B,
        );
        if (
          _t != null &&
          e.host.mediaSourceCollectSnapshot(e, t.mediaSourceState.mediaSource)
            .readyState === "open"
        ) {
          var ft = {
            operationState: "wait_start",
            operationTiming: { created: e.host.clock() },
            operationType: "remove_operation",
            removeRange: [0, _t],
          };
          (d.push(
            H.type +
              ":" +
              ue +
              ":pendingRemoveOperations:newLiveBackBufferRemoveOperation:" +
              o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
                ft.removeRange,
              ),
          ),
            (H = babelHelpers.extends({}, H, {
              appendState: o(
                "VideoPlayerNextgendashStateMachine",
              ).skipAutoDisposeInsideThisObject(
                babelHelpers.extends({}, H.appendState, {
                  pendingRemoveOperations: [].concat(
                    H.appendState.pendingRemoveOperations,
                    [ft],
                  ),
                }),
              ),
            })));
        }
      }
      var gt =
        (g =
          (h =
            (y =
              H.appendState.pendingAppendOperations[
                H.appendState.pendingAppendOperations.length - 1
              ]) == null
              ? void 0
              : y.appendInfo.representationId) != null
            ? h
            : H.appendState.currSourceBufferOperation != null &&
                H.appendState.currSourceBufferOperation.operationType ===
                  "append_operation"
              ? H.appendState.currSourceBufferOperation.appendInfo
                  .representationId
              : null) != null
          ? g
          : H.appendState.lastAppendOperation != null &&
              H.appendState.lastAppendOperation.operationState === "succeeded"
            ? H.appendState.lastAppendOperation.appendInfo.representationId
            : null;
      if (ce != null && ue !== gt && me != null) {
        var ht = {
          appendInfo: {
            appendInfoType: "init",
            mimeCodecsParsed: le.mimeCodecsParsed,
            representationId: ue,
          },
          buffer: me,
          operationState: "wait_start",
          operationTiming: { created: e.host.clock() },
          operationType: "append_operation",
        };
        (d.push(
          H.type +
            ":" +
            ue +
            ":pendingAppendOperations:initAppendOperation:" +
            qt(ht.appendInfo),
        ),
          (H = babelHelpers.extends({}, H, {
            appendState: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends({}, H.appendState, {
                pendingAppendOperations: [ht],
              }),
            ),
          })));
      }
      var yt = 16.924449682236,
        Ct = e.config.isLivePlayback ? 20 : 22,
        Lt =
          t.playerStateFromMain.mediaElementSnapshot == null
            ? "initial"
            : t.playerStateFromMain.mediaElementSnapshot.paused
              ? "paused"
              : "playing",
        Dt = {
          initial: it
            ? Math.max(
                0,
                e.config.bufferAheadTargetNoMediaElementSec,
                e.config.nativeNextFirstMediaPrewarm
                  ? e.config.nativeNextPrewarmBufferAheadSec
                  : 0,
              )
            : pe(e.config.bufferAheadTargetNoMediaElementSec, yt),
          paused: e.config.bufferAheadTargetPausedSec,
          playing: (v = e.config.bufferAheadTargetPlayingSec) != null ? v : Ct,
        }[Lt],
        xt =
          e.config.enableQuotaExceededRecovery && !it
            ? Math.max(
                e.config.quotaExceededMinBufferTargetSec,
                Dt * H.quotaExceededBufferTargetRatio,
              )
            : Dt,
        $t = xt,
        Ot = t.volatilityState;
      if (
        e.config.enableDynamicBufferWatermarks &&
        !it &&
        Lt === "playing" &&
        Ot != null
      ) {
        var Wt = F.unixMs,
          Ut = be(Ot.abrSwitchTimestamps, Wt),
          Vt = ve(Ot.bandwidthSamples, Wt),
          Ht = Math.max(Ut, Vt),
          Gt = Ht * $,
          zt = e.config.enableQuotaExceededRecovery
            ? Gt * H.quotaExceededBufferTargetRatio
            : Gt;
        $t = xt + zt;
      }
      var jt =
          (S = H.appendState.appendChain) == null
            ? void 0
            : S.playheadMinimumTimeSec,
        Kt = pt(We),
        Qt = It(
          e.config.livePausedEdgeRefetchSuspendEnabled,
          t.playerStateFromMain.mediaElementSnapshot,
        ),
        Xt = Et(G, Ue),
        Yt = Tt({
          bufferedAheadSec: Xt,
          enableLive: e.config.enableLive,
          fellBehindWindowSec: k,
          followEdgeActive: e.config.liveFollowEdgeActive,
          isLivePlayback: e.config.isLivePlayback,
          liveEdgeMediaTimeSec: Kt,
          playheadMediaTimeSec: Ue,
          proactiveDriftSec: e.config.liveFellBehindEdgeReseekDriftSec,
          refetchEnabled: e.config.liveFellBehindWindowRefetchEnabled && !Qt,
          starvationBufferAheadSec: I,
        }),
        Jt =
          e.config.liveFellBehindPairedRefetchEnabled &&
          !Qt &&
          e.config.isLivePlayback &&
          e.config.enableLive &&
          e.config.liveFollowEdgeActive
            ? u
            : null,
        Zt = Xt != null ? Ue + Xt : Ue,
        en = Jt != null && Zt < Jt - L,
        tn = Yt || en,
        nn = Jt != null ? Jt : Kt != null ? Kt - T : null,
        rn =
          tn && nn != null
            ? nn
            : jt != null && jt > Ue
              ? jt - L
              : H.appendState.appendChain != null
                ? Ue - L
                : Ue,
        on = typeof c == "number" ? c : null,
        sn = on != null ? Math.min(rn, on) : rn;
      function dn(e) {
        return (
          on != null && e.mediaTimeRange[1] > on && e.mediaTimeRange[0] < Ue
        );
      }
      var fn = tn && Kt != null ? Kt + $t : Ue + $t,
        gn =
          H.appendState.currSourceBufferOperation != null &&
          H.appendState.currSourceBufferOperation.operationType ===
            "append_operation"
            ? H.appendState.currSourceBufferOperation.appendInfo
                .appendInfoType === "data" &&
              H.appendState.currSourceBufferOperation.appendInfo
                .dataByteRangeLength > 0
              ? H.appendState.currSourceBufferOperation.appendInfo
              : null
            : H.appendState.lastAppendOperation != null &&
                H.appendState.lastAppendOperation.operationState ===
                  "succeeded" &&
                H.appendState.lastAppendOperation.appendInfo.appendInfoType ===
                  "data" &&
                H.appendState.lastAppendOperation.appendInfo
                  .dataByteRangeLength > 0
              ? H.appendState.lastAppendOperation.appendInfo
              : null;
      function hn(t, n) {
        return dn(n)
          ? !1
          : pn(
              H.appendState.appendChain,
              t,
              n,
              e.config.isLivePlayback &&
                e.config.liveTimeBasedAppendAnchorEnabled,
            );
      }
      var Tn = We != null ? We : [],
        Pn =
          it &&
          t.playerStateFromMain.mediaSourceIndexApplied ===
            t.mediaSourceState.mediaSourceIndex &&
          t.playerStateFromMain.mediaElementSnapshot != null,
        An =
          Pn &&
          ((R = t.playerStateFromMain.mediaElementSnapshot) == null
            ? void 0
            : R.seeking) === !0 &&
          Number.isFinite(Ue) &&
          Ue >= 0 &&
          G != null &&
          !G.some(function (e) {
            var t = e[0],
              n = e[1];
            return t <= Ue && Ue < n;
          }),
        Fn = it && $t <= 0,
        On =
          Fn &&
          ((D = t.playerStateFromMain.mediaElementSnapshot) == null
            ? void 0
            : D.paused) === !0 &&
          t.playerStateFromMain.mediaSourceIndexApplied ===
            t.mediaSourceState.mediaSourceIndex,
        Bn =
          On &&
          ((x = t.playerStateFromMain.mediaElementSnapshot) == null
            ? void 0
            : x.seeking) === !0,
        Wn =
          e.config.nativeNextFirstMediaPrewarm && Tn.length > 0
            ? Pt(le, Tn[0])
            : null,
        qn = H.appendState.appendChain,
        Un =
          e.config.nativeNextFirstMediaPrewarm &&
          Lt === "initial" &&
          Fn &&
          !Pn &&
          Ue === 0 &&
          Wn != null &&
          (H.nativeNextFirstMediaKey == null
            ? qn == null ||
              (qn.mediaTail == null &&
                qn.playheadMinimumTimeSec === 0 &&
                qn.representationId === ue)
            : H.nativeNextFirstMediaKey === Wn &&
              K(W, Wn, a.args.fetchPoolAPI)),
        Vn =
          it &&
          e.config.nativeHandoverFetchHold &&
          e.host.mediaSourceCollectSnapshot(e, t.mediaSourceState.mediaSource)
            .nativeFetchHeld === !0,
        Hn = Math.round(Ue * 1e3);
      function Gn(e) {
        return Math.abs(Math.round(e * 1e3) - Hn) <= 1;
      }
      function zn(e) {
        return (
          An &&
          e.segment.mediaTimeRange[0] <= Ue &&
          Ue < e.segment.mediaTimeRange[1] &&
          (e.nativeSeekRetry == null || !Gn(e.nativeSeekRetry.targetSec))
        );
      }
      function jn(e) {
        var t;
        if (
          !Pn ||
          ((t = e.nativeSeekRetry) == null ? void 0 : t.pending) !== !0 ||
          !Gn(e.nativeSeekRetry.targetSec)
        )
          return !1;
        var n = Pt(le, e.segment);
        return W.some(function (e) {
          if (e.isNativeSeek !== !0 || !e.activeDemands.has(n)) return !1;
          var t = j(e, a.args.fetchPoolAPI);
          return t == null
            ? e.evictedClock == null
            : t.state !== "failed" &&
                t.state !== "aborted" &&
                t.state !== "__disposed__";
        });
      }
      var Kn = Tn.filter(function (e) {
          if (c === "defer" || (Vn && !K(W, Pt(le, e), a.args.fetchPoolAPI)))
            return !1;
          if (Fn && !On)
            return (
              Un &&
              e === Tn[0] &&
              !mn(G, e) &&
              !H.appendState.workaroundForSegmentBufferedInsufficiently.some(
                function (t) {
                  return t.representationId === ue && ot(t.segment, e);
                },
              ) &&
              !hn(ue, e)
            );
          if (
            !mn(G, e) &&
            !H.appendState.workaroundForSegmentBufferedInsufficiently.some(
              function (t) {
                return (
                  t.representationId === ue &&
                  ot(t.segment, e) &&
                  !zn(t) &&
                  !jn(t)
                );
              },
            )
          ) {
            if (Fn) {
              var t = Pt(le, e),
                n = W.some(function (e) {
                  return e.isNativeSeek === !0 && e.activeDemands.has(t);
                });
              return (
                (Bn || n) &&
                ((e.mediaTimeRange[0] <= Ue + E && Ue <= e.mediaTimeRange[1]) ||
                  (e.isEndingSegment && Ue > e.mediaTimeRange[1])) &&
                !hn(ue, e)
              );
            }
            if (e.isEndingSegment && Ue > e.mediaTimeRange[1])
              return !hn(ue, e);
            var r = o("VideoPlayerNextgendashMediaUtils").isWithinRange(
              e.mediaTimeRange,
              sn,
            );
            if (r) return !hn(ue, e);
            var i = o("VideoPlayerNextgendashMediaUtils").isWithinRange(
              e.mediaTimeRange,
              fn,
            );
            if (i) return !hn(ue, e);
            var l = sn <= e.mediaTimeRange[0] && e.mediaTimeRange[1] <= fn;
            if (l) return !hn(ue, e);
          }
          return !1;
        }),
        Qn = fe.type === "SegmentTemplate" ? fe : null,
        Xn =
          (P = Qn == null ? void 0 : Qn.segmentTimelinePredictive) != null
            ? P
            : null,
        Yn = We != null && We.length > 0 ? We[We.length - 1] : null,
        Jn = Qn != null ? yn(Qn) : null;
      if (
        e.config.isLivePlayback &&
        e.config.enableLive &&
        Kn.length === 0 &&
        We != null &&
        Qn != null &&
        Xn != null &&
        Yn != null &&
        Cn(Yn, Xn, e.config.liveRollingPdashReseedAfterStripEnabled, Jn, fn) &&
        bn(Yn, Xn) !== H.predictiveTemplateNumberLastFailed
      ) {
        var Zn = Yn.isPredictiveSegment !== !0,
          er = kn(
            Xn,
            We,
            Qn.timescale,
            e.config.isLivePlayback &&
              e.config.livePredictiveSegmentFetchKeyByNumber,
          );
        if (er.length > We.length) {
          var tr;
          ((H = babelHelpers.extends({}, H, {
            sidxByRepresentationId: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends(
                {},
                H.sidxByRepresentationId,
                ((tr = {}), (tr[ue] = er), tr),
              ),
            ),
          })),
            (We = er));
          var nr = er[er.length - 1];
          ((Kn = [nr]),
            d.push(
              H.type +
                ":" +
                ue +
                ":" +
                (Zn ? "rolling_pdash_reseed" : "rolling_pdash") +
                ":" +
                String(nr.templateNumber),
            ));
        }
      }
      var rr = new Set(),
        or = null,
        ar = H.appendState.workaroundForSegmentBufferedInsufficiently.find(
          function (e) {
            return (
              e.representationId === ue &&
              (zn(e) || jn(e)) &&
              Kn.some(function (t) {
                return ot(t, e.segment);
              })
            );
          },
        );
      if (
        !Fn &&
        ar == null &&
        Kn.length > 1 &&
        le.segmentsInfo.type === "SegmentBase"
      ) {
        for (var ir, lr = [], sr = 0; sr < Kn.length; ++sr) {
          var ur = Kn[sr],
            cr = Pt(le, ur);
          rr.add(cr);
          var dr = At(e, or != null ? or : W, cr);
          ((or = dr != null ? dr : or), dr == null && lr.push(ur));
        }
        for (
          var mr =
              w != null && w.prefetchedRepresentationIds.includes(ue)
                ? [0]
                : [],
            pr = Xe(
              lr,
              mr,
              e.host.nativeMedia != null
                ? (ir =
                    e.host.nativeMedia.getMaxBodyBytes == null
                      ? void 0
                      : e.host.nativeMedia.getMaxBodyBytes()) != null
                  ? ir
                  : 16 * 1024 * 1024
                : void 0,
            ),
            _r = 0;
          _r < pr.length;
          ++_r
        ) {
          var fr = pr[_r];
          ((or = or != null ? or : [].concat(W)), or.push(Mt(e, ++q, le, fr)));
        }
      } else
        Kn.forEach(function (t) {
          var n = Pt(le, t);
          rr.add(n);
          var r = At(e, or != null ? or : W, n);
          or = r != null ? r : or;
          var o = Bn || (ar != null && ot(ar.segment, t));
          (o &&
            r != null &&
            (or = r.map(function (e) {
              return e.activeDemands.has(n)
                ? babelHelpers.extends({}, e, { isNativeSeek: !0 })
                : e;
            })),
            r == null &&
              ((or = or != null ? or : [].concat(W)),
              or.push(
                babelHelpers.extends(
                  {},
                  Nt(e, ++q, le, t),
                  o ? { isNativeSeek: !0 } : {},
                ),
              )));
        });
      {
        var gr = new Set();
        ((or != null ? or : W).forEach(function (t) {
          var r = F.perfMs - t.demandedAtClock.perfMs,
            o = 0;
          r < o ||
            t.activeDemands.forEach(function (t) {
              t.startsWith("segment-" + H.type + "-") &&
                !rr.has(t) &&
                ![
                  gn,
                  H.appendState.currSourceBufferOperation != null &&
                  H.appendState.currSourceBufferOperation.operationType ===
                    "append_operation"
                    ? H.appendState.currSourceBufferOperation.appendInfo
                    : null,
                ]
                  .concat(
                    H.appendState.pendingAppendOperations.map(function (e) {
                      return e.appendInfo;
                    }),
                  )
                  .filter(Boolean)
                  .some(function (r) {
                    var o = Ye(
                      e,
                      n.manifestRepresentations[H.type],
                      r.representationId,
                    );
                    switch (r.appendInfoType) {
                      case "init":
                        return t === Je(o);
                      case "data":
                        return t === Pt(o, r.segment);
                      default:
                        r.appendInfoType;
                    }
                  }) &&
                gr.add(t);
            });
        }),
          gr.size > 0 &&
            (or = Ft(
              or != null ? or : W,
              function (e) {
                return gr.has(e);
              },
              a.args.fetchPoolAPI,
            )));
      }
      {
        var hr = or != null ? or : W,
          yr = a.args.fetchPoolAPI,
          Cr = hr.reduce(
            function (e, t) {
              if (t.streamType === H.type && t.activeDemands.size > 0) {
                var n = j(t, yr);
                if (n == null) e.unfulfilledDemandsCountForThisStream += 1;
                else {
                  var r = n.state;
                  r !== "completed" &&
                    r !== "aborted" &&
                    r !== "failed" &&
                    r !== "__null__" &&
                    r !== "__disposed__" &&
                    (e.inflightFetchesCountForThisStream += 1);
                }
              }
              return e;
            },
            {
              inflightFetchesCountForThisStream: 0,
              unfulfilledDemandsCountForThisStream: 0,
            },
          ),
          br =
            e.config.isLivePlayback &&
            e.config.liveAbrDuringSlowSegmentFetchEnabled &&
            H.type === "video" &&
            H.appendState.currSourceBufferOperation == null &&
            Cr.inflightFetchesCountForThisStream > 0
              ? St(
                  hr,
                  yr,
                  H,
                  le,
                  Et(G, Ue),
                  F.perfMs,
                  e.config.liveAbrSlowFetchDownswitchHoldEnabled,
                )
              : null,
          vr =
            br != null
              ? Rt(
                  H.playableRepresentations,
                  H.targetVariantRepresentationIds,
                  t.playerStateFromMain.selectedVideoQualityDisplayLabel !=
                    null,
                  le.bandwidth,
                  br.bandwidthSample,
                )
              : null;
        if (br != null && vr != null) {
          var Sr;
          br.hasReportedBandwidthSample ||
            e.host.networkDiagnosticsUpdate({
              bandwidthSample: br.bandwidthSample,
              clock: F,
            });
          var Rr = "segment-" + H.type + "-" + ue + "-";
          d.push(
            H.type +
              ":" +
              ue +
              ":live_slow_fetch_downswitch:" +
              vr.representationId,
          );
          var Lr = cn(
            e,
            H,
            d,
            le,
            vr,
            "abr_switch",
            H.targetVariantRepresentationIds,
            H.prevSelectedMediaVariant,
            H.prevSelectedVideoQualityDisplayLabel,
          );
          return {
            fetchDemands:
              (Sr = Ft(
                hr,
                function (e) {
                  var t;
                  return (
                    e.startsWith(Rr) &&
                    ((t = wt(hr, e, yr, !1)) == null ||
                    (t = t.fetchState) == null
                      ? void 0
                      : t.state) !== "completed"
                  );
                },
                yr,
              )) != null
                ? Sr
                : hr,
            stream: babelHelpers.extends({}, Lr, {
              appendState:
                gn != null && gn.representationId === ue
                  ? o(
                      "VideoPlayerNextgendashStateMachine",
                    ).skipAutoDisposeInsideThisObject(
                      babelHelpers.extends({}, H.appendState, {
                        lastAppendOperation: null,
                      }),
                    )
                  : H.appendState,
              liveSlowFetchEvaluatedFetchDataKey: br.fetchDataKey,
              liveSlowFetchEvaluatedReadingStartPerfMs: br.readingStartPerfMs,
              liveSlowFetchUpswitchHoldUntilPerfMs: e.config
                .liveAbrSlowFetchDownswitchHoldEnabled
                ? F.perfMs + bt
                : null,
            }),
          };
        }
        if (
          (br != null &&
            (H = babelHelpers.extends({}, H, {
              liveSlowFetchEvaluatedFetchDataKey: br.fetchDataKey,
              liveSlowFetchEvaluatedReadingStartPerfMs: br.readingStartPerfMs,
            })),
          Cr.inflightFetchesCountForThisStream === 0 &&
            Cr.unfulfilledDemandsCountForThisStream > 0)
        ) {
          var Er,
            kr = un(
              e,
              A,
              t.playerWarningDedupMap,
              F,
              t.playerStateFromMain,
              n,
              w,
              G,
              H,
              d,
            ),
            Ir =
              kr.stream.targetRepresentationId !== H.targetRepresentationId
                ? H.playableRepresentations.find(function (e) {
                    return (
                      e.representationId === kr.stream.targetRepresentationId
                    );
                  })
                : null;
          if (
            !(
              Ir != null &&
              vt({
                fromBandwidth: le.bandwidth,
                holdUntilPerfMs:
                  (Er = H.liveSlowFetchUpswitchHoldUntilPerfMs) != null
                    ? Er
                    : null,
                nowPerfMs: F.perfMs,
                toBandwidth: Ir.bandwidth,
              })
            )
          ) {
            if (kr.stream.targetRepresentationId !== H.targetRepresentationId)
              return { fetchDemands: W, stream: kr.stream };
            H = kr.stream;
          }
        }
      }
      if (
        e.config.fetchInitSidxOfAllRepresentations &&
        ue != null &&
        H.playableRepresentations.length > 1 &&
        ((N = t.playerStateFromMain.mediaElementSnapshot) == null
          ? void 0
          : N.bufferedFully) !== !0
      ) {
        for (var Tr of H.playableRepresentations)
          if (Tr.representationId !== ue) {
            var Dr =
                wt(or != null ? or : W, Je(Tr), a.args.fetchPoolAPI, !1) !=
                null,
              xr =
                H.sidxByRepresentationId[Tr.representationId] != null ||
                wt(or != null ? or : W, et(Tr), a.args.fetchPoolAPI, !1) !=
                  null;
            if (!Dr || !xr) {
              var $r =
                e.config.enableCombinedInitSidxFetch &&
                Tr.segmentsInfo.type === "SegmentBase" &&
                !Dr &&
                !xr;
              $r
                ? ((or = or != null ? or : [].concat(W)),
                  or.push(nt(e, ++q, Tr)))
                : (Dr ||
                    ((or = or != null ? or : [].concat(W)),
                    or.push(Ze(e, ++q, Tr))),
                  xr ||
                    ((or = or != null ? or : [].concat(W)),
                    or.push(tt(e, ++q, Tr))));
            }
          }
      }
      ((W = or != null ? or : W),
        Un &&
          H.nativeNextFirstMediaKey == null &&
          Wn != null &&
          K(W, Wn, a.args.fetchPoolAPI) &&
          ((H = babelHelpers.extends({}, H, { nativeNextFirstMediaKey: Wn })),
          d.push(H.type + ":nativeNextFirstMediaDemand")));
      var Pr = H.appendState.workaroundForSegmentBufferedInsufficiently;
      if (
        (Pr.some(function (e) {
          var t;
          return (
            (((t = e.nativeSeekRetry) == null ? void 0 : t.pending) === !0 &&
              !jn(e)) ||
            (e === ar && zn(e))
          );
        }) &&
          (H = babelHelpers.extends({}, H, {
            appendState: babelHelpers.extends({}, H.appendState, {
              workaroundForSegmentBufferedInsufficiently: Pr.map(function (e) {
                var t = e.nativeSeekRetry;
                return e === ar &&
                  zn(e) &&
                  W.some(function (t) {
                    return (
                      t.isNativeSeek === !0 &&
                      t.activeDemands.has(Pt(le, e.segment))
                    );
                  })
                  ? babelHelpers.extends({}, e, {
                      nativeSeekRetry: { pending: !0, targetSec: Hn / 1e3 },
                    })
                  : t != null && t.pending && !jn(e)
                    ? babelHelpers.extends({}, e, {
                        nativeSeekRetry: babelHelpers.extends({}, t, {
                          pending: !1,
                        }),
                      })
                    : e;
              }),
            }),
          })),
        !(
          H.appendState.pendingAppendOperations.length > 0 ||
          H.appendState.currSourceBufferOperation != null
        ))
      ) {
        var Nr = null;
        if (gn != null)
          Nr = {
            dataByteRangeStart: gn.dataByteRangeStart + gn.dataByteRangeLength,
            incompleteChunkedAppendInfo: gn,
            mimeCodecsParsed: gn.mimeCodecsParsed,
            representationId: gn.representationId,
            segment: gn.segment,
          };
        else if (Kn.length > 0) {
          var Mr = Kn[0];
          Nr = {
            dataByteRangeStart: 0,
            incompleteChunkedAppendInfo: null,
            mimeCodecsParsed: le.mimeCodecsParsed,
            representationId: ue,
            segment: Mr,
          };
        }
        var wr = Nr;
        if (wr != null) {
          if (
            H.appendState.appendChain != null &&
            H.appendState.appendChain.representationId === wr.representationId
          ) {
            var Ar = Ye(
                e,
                n.manifestRepresentations[H.type],
                wr.representationId,
              ),
              Fr = Pt(Ar, wr.segment),
              Or = wt(W, Fr, a.args.fetchPoolAPI);
            if (
              Or == null &&
              wr.incompleteChunkedAppendInfo != null &&
              wr.segment.isPredictiveSegment === !0
            )
              return (
                d.push(
                  H.type +
                    ":" +
                    wr.representationId +
                    ":abandon_incomplete_predictive_append:" +
                    String(wr.segment.templateNumber),
                ),
                (H = babelHelpers.extends({}, H, {
                  appendState: o(
                    "VideoPlayerNextgendashStateMachine",
                  ).skipAutoDisposeInsideThisObject(
                    babelHelpers.extends({}, H.appendState, {
                      lastAppendOperation: null,
                    }),
                  ),
                })),
                { fetchDemands: W, stream: H }
              );
            if (Or == null)
              throw o("nextgendasherr").nextgendasherr(
                e,
                wr.incompleteChunkedAppendInfo != null
                  ? "VideoPlayerNextgendashPlaybackLoopMissingFetchDemandForSegmentToContinueChunkedAppend"
                  : "VideoPlayerNextgendashPlaybackLoopMissingFetchDemandForSegmentToAppend",
                "%s:%s - nextAppendInfo=%s segmentFetchDemandKey=%s fetchDemands=%s",
                H.type,
                ue != null ? ue : "no_target_representation",
                JSON.stringify(wr),
                Fr,
                Bt(W),
              );
            var Br = null,
              Wr = Or.fetchState;
            Wr != null && Wr.state === "failed"
              ? (Br = o("nextgendasherr").nextgendasherrFromCause(
                  e,
                  Wr.error,
                  "VideoPlayerNextgendashPlaybackLoopSegmentFetchFailed",
                  "%s:%s - Fetch failed for media segment needed to append; segmentFetchDemandKey=%s nextAppendInfo=%s",
                  H.type,
                  ue,
                  Fr,
                  JSON.stringify(wr),
                ))
              : Wr != null &&
                Wr.state === "aborted" &&
                (Br = o("nextgendasherr").nextgendasherr(
                  e,
                  "VideoPlayerNextgendashPlaybackLoopSegmentFetchAborted",
                  "%s:%s - Fetch aborted for media segment needed to append; segmentFetchDemandKey=%s nextAppendInfo=%s",
                  H.type,
                  ue,
                  Fr,
                  JSON.stringify(wr),
                ));
            var qr = Or == null ? void 0 : Or.responseInfo,
              Ur =
                wr.segment.isPredictiveSegment !== !0 &&
                wr.segment.fetchKeyNumber != null &&
                W.some(function (e) {
                  return (
                    e.requestDraft.requestID === Fr &&
                    e.isPredictiveSegmentFetch === !0
                  );
                }),
              Vr = function (t) {
                return (
                  d.push(
                    H.type + ":" + wr.representationId + ":" + t + ":" + Fr,
                  ),
                  {
                    fetchDemands: W.filter(function (e) {
                      return e.requestDraft.requestID !== Fr;
                    }),
                    stream:
                      wr.incompleteChunkedAppendInfo != null
                        ? babelHelpers.extends({}, H, {
                            appendState: o(
                              "VideoPlayerNextgendashStateMachine",
                            ).skipAutoDisposeInsideThisObject(
                              babelHelpers.extends({}, H.appendState, {
                                lastAppendOperation: null,
                              }),
                            ),
                          })
                        : H,
                  }
                );
              },
              Hr = function (t) {
                var e = {};
                for (var n of Object.keys(H.sidxByRepresentationId)) {
                  var r = H.sidxByRepresentationId[n];
                  e[n] = r == null ? r : En(r);
                }
                H = babelHelpers.extends({}, H, {
                  listedSegmentsPredictedURLFailed: !0,
                  sidxByRepresentationId: o(
                    "VideoPlayerNextgendashStateMachine",
                  ).skipAutoDisposeInsideThisObject(e),
                });
                var i = Vr(t),
                  l = i.fetchDemands,
                  s = i.stream;
                return {
                  fetchDemands: Rn(l, H.type, function (e) {
                    var t;
                    return (t = j(e, a.args.fetchPoolAPI)) == null
                      ? void 0
                      : t.state;
                  }),
                  stream: s,
                };
              },
              Gr = Sn(wr.segment, W, Fr);
            if (Gr && Ln(Wr))
              return Hr("listed_segment_predicted_url_fetch_retrying_refetch");
            if (Br != null) {
              var zr;
              if (Ur)
                return Vr("confirmed_segment_predictive_fetch_failed_refetch");
              if (Gr)
                return Hr("listed_segment_predicted_url_fetch_failed_refetch");
              var jr =
                (zr = H.liveSegmentFetchFailingSinceUnixMs) != null
                  ? zr
                  : F.unixMs;
              if (
                wr.segment.isPredictiveSegment !== !0 &&
                lt({
                  enableLive: e.config.enableLive,
                  errorName: Br.name,
                  failingSinceUnixMs: jr,
                  isLastPlayableRepresentation:
                    H.playableRepresentations.length <= 1,
                  isLivePlayback: e.config.isLivePlayback,
                  nowUnixMs: F.unixMs,
                  retryIndefinitely:
                    e.config.liveSegmentFetchRetryNetworkFailuresIndefinitely,
                  toleranceMs:
                    e.config.liveSegmentFetchNetworkFailureToleranceMs,
                })
              )
                return (
                  d.push(
                    H.type +
                      ":" +
                      wr.representationId +
                      ":live_segment_fetch_failed_retry:" +
                      Fr,
                  ),
                  (H = babelHelpers.extends({}, H, {
                    appendState:
                      wr.incompleteChunkedAppendInfo != null
                        ? o(
                            "VideoPlayerNextgendashStateMachine",
                          ).skipAutoDisposeInsideThisObject(
                            babelHelpers.extends({}, H.appendState, {
                              lastAppendOperation: null,
                            }),
                          )
                        : H.appendState,
                    liveOutageFailedRepresentationIds: ut(
                      H.liveOutageFailedRepresentationIds,
                      wr.representationId,
                    ),
                    liveSegmentFetchFailingSinceUnixMs: jr,
                  })),
                  (W = W.filter(function (e) {
                    return e.requestDraft.requestID !== Fr;
                  })),
                  { fetchDemands: W, stream: H }
                );
              if (wr.segment.isPredictiveSegment === !0) {
                var Kr = H.sidxByRepresentationId[wr.representationId];
                if (Kr != null) {
                  var Qr, Xr;
                  ((H = babelHelpers.extends({}, H, {
                    predictiveTemplateNumberLastFailed:
                      (Qr = wr.segment.templateNumber) != null ? Qr : null,
                    sidxByRepresentationId: o(
                      "VideoPlayerNextgendashStateMachine",
                    ).skipAutoDisposeInsideThisObject(
                      babelHelpers.extends(
                        {},
                        H.sidxByRepresentationId,
                        ((Xr = {}),
                        (Xr[wr.representationId] = Kr.filter(function (e) {
                          return e.isPredictiveSegment !== !0;
                        })),
                        Xr),
                      ),
                    ),
                  })),
                    d.push(
                      H.type +
                        ":" +
                        wr.representationId +
                        ":predictive_segment_fetch_failed",
                    ));
                }
                return (
                  (W = W.filter(function (e) {
                    return e.requestDraft.requestID !== Fr;
                  })),
                  { fetchDemands: W, stream: H }
                );
              }
              return (
                (H = Nn(e, A, d, H, n, ue, Br)),
                { fetchDemands: W, stream: H }
              );
            } else if (qr != null) {
              if (H.liveSegmentFetchFailingSinceUnixMs != null) {
                var Yr = ct(
                  H.liveOutageFailedRepresentationIds,
                  wr.representationId,
                );
                ((H = babelHelpers.extends({}, H, {
                  liveOutageFailedRepresentationIds: null,
                  liveSegmentFetchFailingSinceUnixMs: null,
                })),
                  Yr && (H = dt(e, d, H, n)));
              }
              if (
                Ur &&
                mt(
                  babelHelpers.extends({}, wr.segment, {
                    isPredictiveSegment: !0,
                  }),
                  wr.dataByteRangeStart,
                  qr,
                )
              )
                return Vr("confirmed_segment_predictive_fetch_empty_refetch");
              if (
                Gr &&
                mt(
                  babelHelpers.extends({}, wr.segment, {
                    isPredictiveSegment: !0,
                  }),
                  wr.dataByteRangeStart,
                  qr,
                )
              )
                return Hr("listed_segment_predicted_url_fetch_empty_refetch");
              if (mt(wr.segment, wr.dataByteRangeStart, qr)) {
                var Jr = H.sidxByRepresentationId[wr.representationId];
                if (Jr != null) {
                  var Zr, eo;
                  ((H = babelHelpers.extends({}, H, {
                    predictiveTemplateNumberLastFailed:
                      (Zr = wr.segment.templateNumber) != null ? Zr : null,
                    sidxByRepresentationId: o(
                      "VideoPlayerNextgendashStateMachine",
                    ).skipAutoDisposeInsideThisObject(
                      babelHelpers.extends(
                        {},
                        H.sidxByRepresentationId,
                        ((eo = {}),
                        (eo[wr.representationId] = Jr.filter(function (e) {
                          return e.isPredictiveSegment !== !0;
                        })),
                        eo),
                      ),
                    ),
                  })),
                    d.push(
                      H.type +
                        ":" +
                        wr.representationId +
                        ":predictive_segment_fetch_empty",
                    ));
                }
                return (
                  (W = W.filter(function (e) {
                    return e.requestDraft.requestID !== Fr;
                  })),
                  { fetchDemands: W, stream: H }
                );
              }
              var to = wr.segment.mediaFileByteRange.byteLength,
                no =
                  qr.isFetchComplete ||
                  (qr.responseByteRange.byteLength != null &&
                    qr.chunksByteLength >=
                      qr.responseByteRange.byteOffset +
                        qr.responseByteRange.byteLength),
                ro = 6,
                oo = 1e5,
                ao = no
                  ? null
                  : e.config.dataAppendOperationMinBytes === "ozplayer-like"
                    ? ro > 0 && to != null && to > 0
                      ? Math.ceil(to / ro)
                      : oo > 0
                        ? oo
                        : null
                    : e.config.dataAppendOperationMinBytes,
                io = qr.responseByteRange.byteOffset + wr.dataByteRangeStart,
                lo =
                  qr.responseByteRange.byteLength != null
                    ? qr.responseByteRange.byteLength - wr.dataByteRangeStart
                    : null,
                so =
                  qr.kind === "native"
                    ? null
                    : xn(
                        qr.chunks,
                        io,
                        ao != null ? (lo != null ? Math.min(lo, ao) : ao) : lo,
                      ),
                uo = b(e.config.mediaSinkType, no),
                co = null;
              if (!uo && qr.kind === "native") {
                var mo = qr.buffer.body;
                if (
                  lo == null ||
                  !Number.isSafeInteger(lo) ||
                  lo < 0 ||
                  !Number.isSafeInteger(io) ||
                  io < 0 ||
                  io + lo > mo.byteLength
                )
                  throw o("nextgendasherr").nextgendasherr(
                    e,
                    "VideoPlayerNextgendashPlaybackLoopNativeAppendRangeInvalid",
                  );
                co =
                  lo === 0
                    ? C
                    : {
                        body: mo,
                        byteLength: lo,
                        byteOffset: io,
                        kind: "native",
                      };
              } else if (
                !uo &&
                qr.kind !== "native" &&
                so != null &&
                (ao === null || so.copyTotalBytesCount >= ao)
              ) {
                if (((co = $n(qr.chunks, so)), co == null))
                  throw o("nextgendasherr").nextgendasherr(
                    e,
                    "VideoPlayerNextgendashPlaybackLoopFailedToCombineChunksToAppend",
                    "%s/data#%s - Failed to copy %sB from chunks #%s(%sB)..#%s(%sB) into an append buffer (out of %s chunks of total %sB).",
                    wr.representationId,
                    wr.segment.segmentId,
                    so.copyTotalBytesCount,
                    so.startChunkIndex,
                    so.startChunkByteOffset,
                    so.endChunkIndex,
                    so.endChunkBytesCount,
                    qr.chunks.length,
                    qr.chunksByteLength,
                  );
              } else no && (co = C);
              if (co != null) {
                var po = {
                    appendInfoType: "data",
                    dataByteRangeLength: X(co),
                    dataByteRangeStart: wr.dataByteRangeStart,
                    mimeCodecsParsed: wr.mimeCodecsParsed,
                    representationId: wr.representationId,
                    segment: wr.segment,
                  },
                  _o = {
                    appendInfo: po,
                    buffer: co,
                    operationState: "wait_start",
                    operationTiming: { created: e.host.clock() },
                    operationType: "append_operation",
                  };
                (d.push(
                  H.type +
                    ":" +
                    ue +
                    ":pendingAppendOperations:dataAppendOperation:" +
                    qt(po),
                ),
                  (H = babelHelpers.extends({}, H, {
                    appendState: o(
                      "VideoPlayerNextgendashStateMachine",
                    ).skipAutoDisposeInsideThisObject(
                      babelHelpers.extends({}, H.appendState, {
                        pendingAppendOperations: [].concat(
                          H.appendState.pendingAppendOperations,
                          [_o],
                        ),
                      }),
                    ),
                  })));
              }
            } else if (
              e.host.nativeMedia != null &&
              (Wr == null ? void 0 : Wr.state) === "completed"
            )
              throw o("nextgendasherr").nextgendasherr(
                e,
                "VideoPlayerNextgendashPlaybackLoopNativeSegmentRangeInvalid",
              );
          }
        }
      }
      var fo = Mn(e, A, H, d, le, t.mediaSourceState.mediaSource, Ue);
      fo != null && (H = babelHelpers.extends({}, H, fo));
      var go = wn(
        e,
        A,
        H,
        d,
        le,
        Ue,
        t.mediaSourceState.mediaSource,
        a.args.captureMP4Append,
      );
      go != null && (H = babelHelpers.extends({}, H, go));
      var ho = H.appendState.lastSourceBufferOperation;
      if (
        e.config.enableQuotaExceededRecovery &&
        H.quotaExceededBufferTargetRatio < 1 &&
        ho != null &&
        ho.operationState === "succeeded" &&
        ho.operationType === "append_operation" &&
        ho.operationTiming.created.unixMs !==
          H.quotaExceededLastRewardedCreatedMs
      ) {
        var yo = Math.min(
          1,
          H.quotaExceededBufferTargetRatio +
            e.config.quotaExceededBufferTargetReward,
        );
        H = babelHelpers.extends({}, H, {
          quotaExceededBufferTargetRatio: yo,
          quotaExceededLastRewardedCreatedMs: ho.operationTiming.created.unixMs,
        });
      }
      return { fetchDemands: W, stream: H };
    }
    function Xe(e, t, n) {
      for (var r = [], o = 0; o < e.length; ++o) {
        var a = e[o];
        if (r.length === 0) r.push([a]);
        else {
          var i = r[r.length - 1],
            l = i[i.length - 1],
            s =
              l.mediaFileByteRange.byteLength != null &&
              a.mediaFileByteRange.byteOffset ===
                l.mediaFileByteRange.byteOffset +
                  l.mediaFileByteRange.byteLength &&
              (n == null ||
                (a.mediaFileByteRange.byteLength != null &&
                  a.mediaFileByteRange.byteOffset +
                    a.mediaFileByteRange.byteLength -
                    i[0].mediaFileByteRange.byteOffset <=
                    n)) &&
              !t.includes(l.segmentId);
          s ? i.push(a) : r.push([a]);
        }
      }
      return r;
    }
    function Ye(e, t, n) {
      var r = t.find(function (e) {
        return e.representationId === n;
      });
      if (r == null)
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopUnableToFindRepresentation",
          'In %s manifestRepresentations, missing one with ID "%s"',
          t.length,
          n,
        );
      return r;
    }
    function Je(e) {
      return "init-" + e.type + "-" + e.representationId;
    }
    function Ze(e, t, n) {
      var r = Je(n),
        a =
          n.segmentsInfo.type === "SegmentBase"
            ? {
                byteLength: n.segmentsInfo.initByteRange.byteLength,
                byteOffset: 0,
              }
            : { byteLength: null, byteOffset: 0 },
        i = o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Map([[r, a]]));
      return {
        activeDemands: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Set(i.keys())),
        dataKeyToResponseByteRange: i,
        demandedAtClock: e.host.clock(),
        evictedClock: null,
        evictedReason: null,
        fetchDemandOrder: t,
        poolTrackingID: null,
        representationId: n.representationId,
        requestDraft: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject({
          qplName: n.type + "_init",
          reportToBandwidthEstimator: !0,
          requestID: r,
          responseMode: "buffer",
        }),
        requestInfoArgs:
          n.segmentsInfo.type === "SegmentBase"
            ? {
                baseURL: n.segmentsInfo.baseURL,
                byteRange: n.segmentsInfo.initByteRange,
                type: "BaseURLByteRange",
              }
            : {
                baseURL: n.segmentsInfo.baseURL,
                initURL: n.segmentsInfo.initURL,
                type: "BaseURLInitURL",
              },
        responseFetch: null,
        streamType: n.type,
      };
    }
    function et(e) {
      return "sidx-" + e.type + "-" + e.representationId;
    }
    function tt(e, t, n) {
      var r = n.segmentsInfo;
      if (r.type !== "SegmentBase")
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopSidxFetchUnknown",
          "%s:%s - sidx fetch unknown (" + r.type + ")",
          n.type,
          n.representationId,
        );
      var a = et(n),
        i = { byteLength: r.indexByteRange.byteLength, byteOffset: 0 },
        l = o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Map([[a, i]]));
      return {
        activeDemands: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Set(l.keys())),
        dataKeyToResponseByteRange: l,
        demandedAtClock: e.host.clock(),
        evictedClock: null,
        evictedReason: null,
        fetchDemandOrder: t,
        poolTrackingID: null,
        representationId: n.representationId,
        requestDraft: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject({
          qplName: n.type + "_sidx",
          reportToBandwidthEstimator: !0,
          requestID: a,
          responseMode: "buffer",
        }),
        requestInfoArgs: {
          baseURL: r.baseURL,
          byteRange: r.indexByteRange,
          type: "BaseURLByteRange",
        },
        responseFetch: null,
        streamType: n.type,
      };
    }
    function nt(e, t, n) {
      var r = n.segmentsInfo;
      if (r.type !== "SegmentBase")
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopCombinedInitSidxFetchUnknown",
          "%s:%s - combined init+sidx fetch unknown (" + r.type + ")",
          n.type,
          n.representationId,
        );
      var a = Je(n),
        i = et(n),
        l = r.initByteRange,
        s = r.indexByteRange,
        u = Math.min(l.byteOffset, s.byteOffset),
        c = l.byteOffset + l.byteLength,
        d = s.byteOffset + s.byteLength,
        m = Math.max(c, d),
        p = m - u,
        _ = o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(
          new Map([
            [a, { byteLength: l.byteLength, byteOffset: l.byteOffset - u }],
            [i, { byteLength: s.byteLength, byteOffset: s.byteOffset - u }],
          ]),
        );
      return {
        activeDemands: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Set(_.keys())),
        dataKeyToResponseByteRange: _,
        demandedAtClock: e.host.clock(),
        evictedClock: null,
        evictedReason: null,
        fetchDemandOrder: t,
        poolTrackingID: null,
        representationId: n.representationId,
        requestDraft: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject({
          qplName: n.type + "_init_sidx_combined",
          reportToBandwidthEstimator: !0,
          requestID: "init_sidx-" + n.type + "-" + n.representationId,
          responseMode: "buffer",
        }),
        requestInfoArgs: {
          baseURL: r.baseURL,
          byteRange: { byteLength: p, byteOffset: u },
          type: "BaseURLByteRange",
        },
        responseFetch: null,
        streamType: n.type,
      };
    }
    function rt(e) {
      return e.fetchKeyNumber != null
        ? "n" + e.fetchKeyNumber
        : e.templateTime != null
          ? "t" + e.templateTime
          : "" + e.segmentId;
    }
    function ot(e, t) {
      return e.fetchKeyNumber != null && t.fetchKeyNumber != null
        ? e.fetchKeyNumber === t.fetchKeyNumber
        : e.templateTime != null && t.templateTime != null
          ? e.templateTime === t.templateTime
          : e.segmentId === t.segmentId;
    }
    var at = 600 * 1e3;
    function it(e) {
      var t = e.match(/FetchHTTP(\d{3})/);
      return t != null
        ? Number(t[1]) >= 500
          ? "server_error"
          : null
        : /FetchedResource(FetchFailure|Offline|NativeRejection|NativeOffline|FetchException)|FetchResponseStreamReader/.test(
              e,
            )
          ? "without_response"
          : null;
    }
    function lt(e) {
      if (!e.isLivePlayback || !e.enableLive || e.toleranceMs <= 0) return !1;
      var t = it(e.errorName);
      if (t == null) return !1;
      var n = e.nowUnixMs - e.failingSinceUnixMs;
      return n <= e.toleranceMs
        ? !0
        : e.retryIndefinitely
          ? t === "without_response" ||
            (e.isLastPlayableRepresentation && n <= at)
          : !1;
    }
    function st(e) {
      return Object.keys(e).filter(function (t) {
        var n = e[t];
        return n != null && it(n.name) != null;
      });
    }
    function ut(e, t) {
      var n = e != null ? e : [];
      return n.includes(t) ? n : [].concat(n, [t]);
    }
    function ct(e, t) {
      var n;
      return (n = e == null ? void 0 : e.includes(t)) != null ? n : !1;
    }
    function dt(e, t, n, r) {
      var a =
        e.config.isLivePlayback &&
        e.config.liveSegmentFetchRetryNetworkFailuresIndefinitely &&
        n.playableRepresentations.length <= 1
          ? st(n.blockedRepresentations)
          : [];
      if (a.length === 0) return n;
      var i = babelHelpers.extends({}, n.blockedRepresentations);
      for (var l of a) delete i[l];
      return (
        t.push(
          n.type +
            ":blockedRepresentations-" +
            a.join(",") +
            ":live_outage_recovered",
        ),
        Pn(
          e,
          t,
          babelHelpers.extends({}, n, {
            blockedRepresentations: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(i),
          }),
          r,
        )
      );
    }
    function mt(e, t, n) {
      return (
        e.isPredictiveSegment === !0 &&
        t === 0 &&
        n.isFetchComplete &&
        n.chunksByteLength === 0
      );
    }
    function pt(e) {
      if (e == null) return null;
      for (var t = e.length - 1; t >= 0; t--) {
        var n = e[t];
        if (n.isPredictiveSegment !== !0) return n.mediaTimeRange[1];
      }
      return null;
    }
    function _t(e) {
      var t = null;
      for (var n of e) {
        var r = pt(
          n.targetRepresentationId != null
            ? n.sidxByRepresentationId[n.targetRepresentationId]
            : null,
        );
        if (r == null) return null;
        t = t == null ? r : Math.min(t, r);
      }
      return t;
    }
    function ft(e) {
      var t = e.playheadMediaTimeSec,
        n = e.sidx,
        r = e.toleranceSec,
        o = pt(n);
      return o == null ? null : t >= o - r ? o : null;
    }
    function gt(e) {
      var t = e.confirmSec,
        n = e.drainedTailEndSec,
        r = e.enabled,
        o = e.enableLive,
        a = e.isLivePlayback,
        i = e.manifestType,
        l = e.nowUnixMs,
        s = e.prev;
      if (
        !r ||
        !a ||
        !o ||
        (i !== "dynamic" && i !== "static") ||
        t <= 0 ||
        n == null
      )
        return { confirmed: !1, next: null };
      var u = i === "static" ? Math.min(t, x) : t,
        c =
          s != null && s.tailEndSec === n
            ? s
            : { sinceUnixMs: l, tailEndSec: n },
        d = l - c.sinceUnixMs >= u * 1e3;
      return { confirmed: d, next: c };
    }
    var ht = 3e3,
      yt = 1,
      Ct = 0.8,
      bt = 2e4;
    function vt(e) {
      var t = e.fromBandwidth,
        n = e.holdUntilPerfMs,
        r = e.nowPerfMs,
        o = e.toBandwidth;
      return n != null && r < n && o > t;
    }
    function St(e, t, n, r, o, a, i) {
      if (
        o == null ||
        o >= yt ||
        !n.playableRepresentations.some(function (e) {
          return e.bandwidth < r.bandwidth;
        })
      )
        return null;
      var l = "segment-" + n.type + "-" + r.representationId + "-";
      for (var s of e) {
        var u = s.requestDraft.requestID;
        if (
          !(
            s.streamType !== n.type ||
            !u.startsWith(l) ||
            (!i && u === n.liveSlowFetchEvaluatedFetchDataKey)
          )
        ) {
          var c = j(s, t);
          if (!(c == null || c.state !== "waiting_data")) {
            var d = c.responseData.state;
            if (d.state === "reading_stream") {
              var m = d.startedReadingClock.perfMs;
              if (
                !(
                  i &&
                  u === n.liveSlowFetchEvaluatedFetchDataKey &&
                  m === n.liveSlowFetchEvaluatedReadingStartPerfMs
                )
              ) {
                var p = a - m;
                if (!(p < ht)) {
                  var _ = { bytes: d.dataBytesLengthTotal, timeInMs: p },
                    f = d.predictiveResponseChunkBytes,
                    g = d.predictiveResponseChunkArrivedPerfMs;
                  if (
                    (f != null &&
                      g != null &&
                      (_ = { bytes: f, timeInMs: g - m }),
                    _.timeInMs > 0 &&
                      (_.bytes * 8e3) / _.timeInMs < r.bandwidth * Ct)
                  )
                    return {
                      bandwidthSample: _,
                      fetchDataKey: u,
                      hasReportedBandwidthSample: d.hasReportedBandwidthSample,
                      readingStartPerfMs: m,
                    };
                }
              }
            }
          }
        }
      }
      return null;
    }
    function Rt(e, t, n, r, o) {
      if (n) return null;
      var a = o.timeInMs > 0 ? (o.bytes * 8e3) / o.timeInMs : 0,
        i = null,
        l = null;
      for (var s of e)
        s.bandwidth >= r ||
          (t.length > 0 && !t.includes(s.representationId)) ||
          ((i == null || s.bandwidth < i.bandwidth) && (i = s),
          s.bandwidth <= a * Ct &&
            (l == null || s.bandwidth > l.bandwidth) &&
            (l = s));
      return l != null ? l : i;
    }
    function Lt(e) {
      return (
        e.enableBandwidthDiagnosticsFallback ||
        (e.isLivePlayback && e.liveBandwidthDiagnosticsFallbackEnabled)
      );
    }
    function Et(e, t) {
      if (e == null) return null;
      for (var n of e) if (n[0] <= t && t <= n[1]) return n[1] - t;
      return 0;
    }
    function kt(e, t, n, r) {
      var o;
      if (n <= 0 || e == null) return null;
      var a = (o = e[0]) == null ? void 0 : o[0];
      if (a == null) return null;
      var i = t - n;
      return i - a >= r ? i : null;
    }
    function It(e, t) {
      return e && (t == null || t.paused);
    }
    function Tt(e) {
      var t = e.bufferedAheadSec,
        n = e.enableLive,
        r = e.fellBehindWindowSec,
        o = e.followEdgeActive,
        a = o === void 0 ? !0 : o,
        i = e.isLivePlayback,
        l = e.liveEdgeMediaTimeSec,
        s = e.playheadMediaTimeSec,
        u = e.proactiveDriftSec,
        c = u === void 0 ? 0 : u,
        d = e.refetchEnabled,
        m = e.starvationBufferAheadSec;
      if (!d || !i || !n || l == null || t == null) return !1;
      var p = l - s;
      return c > 0 && a && p > c ? !0 : t > m ? !1 : p > r;
    }
    function Dt(e) {
      var t = e.audioBufferedRangesSec,
        n = e.enabled,
        r = e.isLivePlayback,
        o = e.playheadMediaTimeSec,
        a = e.seeking,
        i = e.videoSegments;
      if (!n || r || !a || !(o > 0)) return null;
      if (i == null) return "defer";
      var l = i.find(function (e) {
        var t = e.mediaTimeRange,
          n = t[0],
          r = t[1];
        return n <= o && o < r;
      });
      if (l == null || l.mediaTimeRange[0] >= o) return null;
      var s = l.mediaTimeRange[0],
        u = (t != null ? t : []).some(function (e) {
          var t = e[0],
            n = e[1];
          return t <= s && n >= o;
        });
      return u ? null : Math.max(0, s - L);
    }
    function xt(e) {
      var t = e.enableLive,
        n = e.fellBehindWindowSec,
        r = e.followEdgeActive,
        o = e.isLivePlayback,
        a = e.pairedRefetchEnabled,
        i = e.playheadMediaTimeSec,
        l = e.proactiveDriftSec,
        s = e.refetchBehindEdgeSec,
        u = e.refetchEnabled,
        c = e.starvationBufferAheadSec,
        d = e.streams;
      if (!a || !o || !t) return null;
      var m = null;
      for (var p of d) {
        var _ = p.confirmedLiveEdgeMediaTimeSec;
        if (
          _ != null &&
          Tt({
            bufferedAheadSec: p.bufferedAheadSec,
            enableLive: t,
            fellBehindWindowSec: n,
            followEdgeActive: r,
            isLivePlayback: o,
            liveEdgeMediaTimeSec: _,
            playheadMediaTimeSec: i,
            proactiveDriftSec: l,
            refetchEnabled: u,
            starvationBufferAheadSec: c,
          })
        ) {
          var f = _ - s;
          m = m == null ? f : Math.min(m, f);
        }
      }
      return m;
    }
    function $t(e, t) {
      var n = e.findIndex(function (e) {
          return (
            e.representationId === t.representationId &&
            ot(e.segment, t.segment)
          );
        }),
        r = n >= 0 ? e[n].nativeSeekRetry : null,
        o =
          n < 0
            ? [].concat(e, [t])
            : (r == null ? void 0 : r.pending) === !0
              ? e.map(function (e, t) {
                  return t === n
                    ? babelHelpers.extends({}, e, {
                        nativeSeekRetry: babelHelpers.extends({}, r, {
                          pending: !1,
                        }),
                      })
                    : e;
                })
              : e;
      return o.length > A ? o.slice(o.length - A) : o;
    }
    function Pt(e, t) {
      return "segment-" + e.type + "-" + e.representationId + "-" + rt(t);
    }
    function Nt(e, t, n, r) {
      var a = n.segmentsInfo,
        i = Pt(n, r),
        l =
          n.segmentsInfo.type === "SegmentBase"
            ? { byteLength: r.mediaFileByteRange.byteLength, byteOffset: 0 }
            : { byteLength: null, byteOffset: 0 },
        s = o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Map([[i, l]]));
      return babelHelpers.extends(
        {
          activeDemands: o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(new Set(s.keys())),
          dataKeyToResponseByteRange: s,
          demandedAtClock: e.host.clock(),
          evictedClock: null,
          evictedReason: null,
          fetchDemandOrder: t,
        },
        r.isPredictiveSegment === !0
          ? { isPredictiveSegmentFetch: !0 }
          : r.predictedURLNumber != null &&
              a.type === "SegmentTemplate" &&
              a.segmentTimelinePredictive != null
            ? { isListedSegmentPredictedURLFetch: !0 }
            : null,
        {
          poolTrackingID: null,
          representationId: n.representationId,
          requestDraft: o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject({
            bandwidthSampleServerPacedBitsPerSecond:
              r.isPredictiveSegment === !0 &&
              e.config.isLivePlayback &&
              e.config.liveBandwidthSampleRequiresContinuousTransfer
                ? n.bandwidth
                : null,
            qplName: n.type + "_segment",
            reportToBandwidthEstimator: !0,
            requestID: i,
            responseMode: "stream",
          }),
          requestInfoArgs:
            a.type === "SegmentBase"
              ? {
                  baseURL: a.baseURL,
                  byteRange: r.mediaFileByteRange,
                  type: "BaseURLByteRange",
                }
              : {
                  baseURL: a.baseURL,
                  relativeURL: oe(e, n.type, n.representationId, a, r),
                  type: "BaseURLRelativeURL",
                },
          responseFetch: null,
          streamType: n.type,
        },
      );
    }
    function Mt(e, t, n, r) {
      if (r.length === 0)
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopGroupOfSegmentsFetchEmptySegments",
          "%s:%s - Group of segments fetch empty segments",
          n.type,
          n.representationId,
        );
      if (r.length === 1) return Nt(e, t, n, r[0]);
      var a = n.segmentsInfo;
      if (a.type !== "SegmentBase")
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopGroupOfSegmentsFetchUnsupported",
          "%s:%s - Group of segments fetch unsupported (" + a.type + ")",
          n.type,
          n.representationId,
        );
      var i = r[0].mediaFileByteRange,
        l = r[r.length - 1].mediaFileByteRange,
        s = o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(
          new Map(
            r.map(function (e) {
              return [
                Pt(n, e),
                {
                  byteLength: e.mediaFileByteRange.byteLength,
                  byteOffset: e.mediaFileByteRange.byteOffset - i.byteOffset,
                },
              ];
            }),
          ),
        );
      return {
        activeDemands: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(new Set(s.keys())),
        dataKeyToResponseByteRange: s,
        demandedAtClock: e.host.clock(),
        evictedClock: null,
        evictedReason: null,
        fetchDemandOrder: t,
        poolTrackingID: null,
        representationId: n.representationId,
        requestDraft: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject({
          qplName: n.type + "_segment_group",
          reportToBandwidthEstimator: !0,
          requestID:
            "segment-" +
            n.type +
            "-" +
            n.representationId +
            "-" +
            r
              .map(function (e) {
                return e.segmentId;
              })
              .join(","),
          responseMode: "stream",
        }),
        requestInfoArgs: {
          baseURL: a.baseURL,
          byteRange: {
            byteLength:
              l.byteLength != null
                ? l.byteOffset +
                  l.byteLength -
                  (e.host.nativeMedia != null ||
                  e.config.enableExactSegmentGroupByteRange
                    ? i.byteOffset
                    : 0)
                : null,
            byteOffset: i.byteOffset,
          },
          type: "BaseURLByteRange",
        },
        responseFetch: null,
        streamType: n.type,
      };
    }
    function wt(e, t, n, r) {
      r === void 0 && (r = !1);
      for (var o = !1, a = null, i = 0; i < e.length; ++i) {
        var l = e[i],
          s = l.dataKeyToResponseByteRange.get(t);
        if (s != null) {
          o = !0;
          var u = j(l, n);
          if (u != null) {
            a = {
              fetchState: u,
              responseByteRange: s,
              responseFetchDataState:
                u.state === "waiting_data" || u.state === "completed"
                  ? u.responseData.state
                  : null,
            };
            break;
          }
        }
      }
      if (a == null) return o ? { fetchState: null, responseInfo: null } : null;
      var c = a,
        d = c.fetchState,
        m = c.responseByteRange,
        p = c.responseFetchDataState;
      if ((p == null ? void 0 : p.state) === "done_native") {
        var _ = p.nativeBody,
          f = m.byteLength;
        return f == null ||
          !Number.isSafeInteger(f) ||
          f < 0 ||
          !Number.isSafeInteger(m.byteOffset) ||
          m.byteOffset < 0 ||
          m.byteOffset + f > _.byteLength
          ? { fetchState: d, responseInfo: null }
          : {
              fetchState: d,
              responseInfo: {
                buffer: {
                  body: _,
                  byteLength: f,
                  byteOffset: m.byteOffset,
                  kind: "native",
                },
                chunksByteLength: _.byteLength,
                isFetchComplete: !0,
                kind: "native",
                responseByteRange: m,
              },
            };
      }
      if (
        m != null &&
        p != null &&
        (p.state === "reading_stream" ||
          p.state === "done_stream" ||
          p.state === "done_buffer")
      ) {
        var g = p.state === "done_stream" || p.state === "done_buffer",
          h = p.state === "done_buffer" ? [p.buffer] : p.chunks,
          y = p.state === "done_buffer" ? X(p.buffer) : p.dataBytesLengthTotal,
          C = null;
        if (
          r &&
          (g || (m.byteLength != null && y >= m.byteOffset + m.byteLength))
        ) {
          var b = xn(h, m.byteOffset, m.byteLength);
          C = b != null ? $n(h, b) : null;
        }
        return {
          fetchState: d,
          responseInfo: {
            buffer: C,
            chunks: h,
            chunksByteLength: y,
            isFetchComplete: g,
            responseByteRange: m,
          },
        };
      }
      return { fetchState: d, responseInfo: null };
    }
    function At(e, t, n) {
      for (var r = null, a = 0; a < t.length; ++a) {
        var i = t[a];
        if (i.dataKeyToResponseByteRange.has(n)) {
          var l = i.activeDemands;
          if (!e.config.reduceStateMachineEventOverhead || !l.has(n)) {
            var s = new Set(i.activeDemands);
            (s.add(n),
              (l = o(
                "VideoPlayerNextgendashStateMachine",
              ).skipAutoDisposeInsideThisObject(s)));
          }
          ((r = r != null ? r : [].concat(t)),
            (r[a] = babelHelpers.extends({}, i, {
              activeDemands: l,
              demandedAtClock: e.host.clock(e),
            })));
        }
      }
      return r;
    }
    function Ft(e, t, n) {
      for (var r = null, a = 0; a < e.length; a++) {
        var i = e[a],
          l = null;
        for (var s of i.activeDemands)
          t(s) && ((l = l != null ? l : new Set(i.activeDemands)), l.delete(s));
        if (l == null) {
          var u;
          (u = r) == null || u.push(i);
          continue;
        }
        if (r == null) {
          r = [];
          for (var c = 0; c < a; c++) r.push(e[c]);
        }
        if (l.size === 0) {
          n != null &&
            i.poolTrackingID != null &&
            n.disposeFetch(i.poolTrackingID);
          continue;
        }
        r.push(
          babelHelpers.extends({}, i, {
            activeDemands: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(l),
          }),
        );
      }
      return r;
    }
    function Ot(e, t, n) {
      return e.map(function (e) {
        var r,
          o,
          a = j(e, n),
          i = a == null ? void 0 : a.state,
          l = t
            ? {
                pf:
                  a != null && (r = a.prefetchResultState) != null ? r : void 0,
                rc:
                  a != null &&
                  a.state !== "__null__" &&
                  a.state !== "__disposed__" &&
                  a.state !== "submitted_to_pool"
                    ? a.request.requestCreatedClock
                    : void 0,
                ttfb:
                  (a == null ? void 0 : a.state) === "waiting_data" ||
                  (a == null ? void 0 : a.state) === "completed"
                    ? a.responseHeader.httpHeadersReceivedClock.perfMs -
                      a.requestStartedClock.perfMs
                    : void 0,
                ttlb:
                  (a == null ? void 0 : a.state) === "completed"
                    ? a.requestCompletedClock.perfMs -
                      a.requestStartedClock.perfMs
                    : void 0,
                ttrs:
                  (a == null ? void 0 : a.state) === "waiting_headers" ||
                  (a == null ? void 0 : a.state) === "waiting_data" ||
                  (a == null ? void 0 : a.state) === "completed"
                    ? a.requestStartedClock.perfMs -
                      a.request.requestCreatedClock.perfMs
                    : void 0,
              }
            : void 0,
          s =
            a == null || (o = a.responseData) == null ? void 0 : o.state.state,
          u = Array.from(e.dataKeyToResponseByteRange.entries()).map(
            function (e) {
              var t = e[0],
                n = e[1];
              return [t, Wt(n)];
            },
          );
        return [u, i, s, l];
      });
    }
    function Bt(e, t) {
      return (t === void 0 && (t = !1), JSON.stringify(Ot(e, t)));
    }
    function Wt(e) {
      return (
        "[" +
        e.byteOffset +
        "B.." +
        (e.byteLength != null
          ? e.byteOffset + e.byteLength - 1 + "B=" + e.byteLength + "B"
          : "EOF") +
        "]"
      );
    }
    function qt(e) {
      switch (e.appendInfoType) {
        case "init":
          return (
            e.representationId +
            "/init#" +
            o("VideoPlayerNextgendashMediaUtils").debugStringifyMimeCodecs(
              e.mimeCodecsParsed,
            )
          );
        case "data":
          return (
            e.representationId +
            "/data#" +
            e.segment.segmentId +
            o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
              e.segment.mediaTimeRange,
              e.segment.isEndingSegment,
            ) +
            Wt(e.segment.mediaFileByteRange) +
            "<" +
            (e.segment.mediaFileByteRange.byteOffset + e.dataByteRangeStart) +
            "B" +
            (e.dataByteRangeLength > 0
              ? ".." +
                (e.segment.mediaFileByteRange.byteOffset +
                  e.dataByteRangeStart +
                  e.dataByteRangeLength -
                  1) +
                "B=" +
                e.dataByteRangeLength +
                "B"
              : "X") +
            ">"
          );
        default:
          return (e.appendInfoType, "");
      }
    }
    function Ut(e) {
      var t = e.segment.mediaFileByteRange.byteLength;
      return (
        e.dataByteRangeLength === 0 ||
        (t != null && e.dataByteRangeStart + e.dataByteRangeLength >= t)
      );
    }
    function Vt(e) {
      return e == null
        ? "null"
        : e.representationId +
            "[" +
            e.playheadMinimumTimeSec +
            "s.." +
            (e.mediaTail != null
              ? e.mediaTail.mediaTimeSec +
                "s;data#" +
                e.mediaTail.segmentId +
                "]"
              : "null]");
    }
    function Ht(e) {
      return (
        Object.entries(e)
          .map(function (e) {
            var t = e[0],
              n = e[1];
            return [t, n == null ? void 0 : n.name].join(":");
          })
          .join(",") || "none"
      );
    }
    function Gt(e) {
      return (
        e
          .map(function (e) {
            var t = [e.lang, e.role].filter(Boolean).join("+");
            return (
              e.representationId +
              ":" +
              o("VideoPlayerNextgendashMediaUtils").debugStringifyMimeCodecs(
                e.mimeCodecsParsed,
              ) +
              (t !== "" ? ":" + t : "")
            );
          })
          .join(",") || "none"
      );
    }
    function zt(e) {
      return (
        e
          .map(function (e) {
            var t, n;
            return (
              e.representationId +
              ":" +
              ((t = e.lang) != null ? t : "null") +
              "+" +
              ((n = e.role) != null ? n : "null")
            );
          })
          .join(",") || "none"
      );
    }
    function jt(e) {
      return (
        e
          .map(function (e) {
            var t, n;
            return (
              e.representationId +
              ":" +
              ((t = e.lang) != null ? t : "null") +
              "+" +
              ((n = e.role) != null ? n : "null")
            );
          })
          .join(",") || "none"
      );
    }
    function Kt(e, t) {
      return t != null
        ? e.host.sourceBufferSnapshotBuffered(e, t.sourceBuffer)
        : void 0;
    }
    function Qt(e) {
      return (
        "MSreadyState:" +
        e.readyState +
        ",MSduration:" +
        e.duration +
        ",SBSUpdating:[" +
        (e.sourceBuffersUpdating
          ? e.sourceBuffersUpdating
              .map(function (e) {
                return e ? "T" : "F";
              })
              .join("")
          : "") +
        "]" +
        (e.exception != null ? "MSexception:" + e.exception.name : "")
      );
    }
    function Xt(e, t, n, r, a, i, l, g) {
      var h = n.appendState,
        y = h.currSourceBufferOperation;
      if (y == null) return null;
      var C = null,
        b = null,
        v = null,
        S = (function () {
          function r(t) {
            t === void 0 && (t = "");
            var n =
              "VideoPlayerNextgendashPlaybackLoopUnexpectedSourceBufferEvent[" +
              y.operationState +
              "]<--" +
              a.sourceBufferEventType +
              t;
            throw a.exception != null
              ? o("nextgendasherr").nextgendasherrFromCause(e, a.exception, n)
              : o("nextgendasherr").nextgendasherr(e, n);
          }
          switch (y.operationState) {
            case "wait_start": {
              var l = function (r) {
                if (e.config.qplEnabled) {
                  var t =
                      y.operationType === "append_operation"
                        ? y.appendInfo
                        : null,
                    a = o("VideoPlayerNextgendashQPL").qplStartPlayingApi(e),
                    i = a.subspan(
                      y.operationType === "append_operation"
                        ? "mse_append_" +
                            n.type +
                            "_" +
                            y.appendInfo.appendInfoType
                        : y.operationType === "remove_operation"
                          ? "mse_remove_" + n.type
                          : "mse_" + y.operationType,
                      y.operationType === "append_operation" && t != null
                        ? t.appendInfoType === "data"
                          ? {
                              int: {
                                byteLength: X(y.buffer),
                                dataByteRangeLength: t.dataByteRangeLength,
                                dataByteRangeStart: t.dataByteRangeStart,
                                segmentId: t.segment.segmentId,
                              },
                            }
                          : { int: { byteLength: X(y.buffer) } }
                        : y.operationType === "remove_operation"
                          ? {
                              string: {
                                removeRange: o(
                                  "VideoPlayerNextgendashMediaUtils",
                                ).debugStringifyTimeRange(y.removeRange),
                              },
                            }
                          : void 0,
                      o("VideoPlayerNextgendashQPL").qplTimestampFromClockstamp(
                        e,
                        r,
                      ),
                    );
                  return function (e, t) {
                    return i(
                      o("VideoPlayerNextgendashQPL").qplAnnotationsMerge(
                        {
                          string: {
                            sourceBufferRangesAfterFinish: b
                              ? o(
                                  "VideoPlayerNextgendashMediaUtils",
                                ).debugStringifyTimeRanges(b)
                              : void 0,
                          },
                        },
                        e,
                      ),
                      t,
                    );
                  };
                }
              };
              switch (a.sourceBufferEventType) {
                case "_started": {
                  var h = babelHelpers.extends({}, y.operationTiming, {
                      started: i,
                    }),
                    S = l(h.started);
                  return babelHelpers.extends({}, y, {
                    debugSourceBufferRangesAfterStart: void 0,
                    operationState: "wait_updateend",
                    operationTiming: h,
                    qplSubspanEnd: S,
                  });
                }
                case "_exception": {
                  b = g();
                  var R = babelHelpers.extends({}, y.operationTiming, {
                      ended: i,
                      started: i,
                    }),
                    L = o("nextgendasherr").nextgendasherrFromCause(
                      e,
                      a.exception,
                      "VideoPlayerNextgendashPlaybackLoopSourceBufferException",
                    ),
                    E = l(R.started);
                  E &&
                    E(
                      o("VideoPlayerNextgendashQPL").qplAnnotationsForError(L),
                      o("VideoPlayerNextgendashQPL").qplTimestampFromClockstamp(
                        e,
                        R.ended,
                      ),
                    );
                  var k = babelHelpers.extends({}, y, {
                    error: L,
                    operationState: "errored",
                    operationTiming: R,
                    waitForMediaElementErrorUntilUnixMs: i.unixMs + Fe,
                  });
                  if (k.operationType === "append_operation") {
                    var I = k.buffer,
                      T = babelHelpers.objectWithoutPropertiesLoose(k, s);
                    return babelHelpers.extends({}, T, {
                      buffer: I instanceof Uint8Array ? I : void 0,
                    });
                  }
                  return k;
                }
                case "_finished": {
                  var D, x;
                  if (
                    y.operationType !== "append_operation" ||
                    y.appendInfo.appendInfoType !== "data" ||
                    y.appendInfo.dataByteRangeLength > 0
                  )
                    throw r("NotDataEndSegmentAppendOperation");
                  var $ = y.appendInfo.segment,
                    P = y.buffer,
                    N = babelHelpers.objectWithoutPropertiesLoose(y, u);
                  if (((b = g()), b != null && !mn(b, $))) {
                    var M;
                    ((C = {
                      representationId: y.appendInfo.representationId,
                      segment: $,
                    }),
                      t(
                        o("nextgendasherr").nextgendasherr(
                          e,
                          "VideoPlayerNextgendashPlaybackLoopSegmentBufferedInsufficiently",
                          "%s:%s - After finishing append of %s its media time range %s is missing from SourceBuffer: %s",
                          n.type,
                          (M = n.targetRepresentationId) != null
                            ? M
                            : "no_target_representation",
                          qt(y.appendInfo),
                          JSON.stringify($.mediaTimeRange),
                          JSON.stringify(b),
                        ),
                      ));
                  }
                  N.operationType === "append_operation" &&
                    N.appendInfo.appendInfoType === "data" &&
                    (v = N.appendInfo);
                  var w = babelHelpers.extends({}, y.operationTiming, {
                      ended: i,
                      started: i,
                    }),
                    A = l(w.started);
                  return (
                    A &&
                      A(
                        void 0,
                        o(
                          "VideoPlayerNextgendashQPL",
                        ).qplTimestampFromClockstamp(e, w.ended),
                      ),
                    babelHelpers.extends({}, N, {
                      debugSourceBufferRangesAfterFinish: void 0,
                      debugSourceBufferRangesAfterStart: void 0,
                      operationState: "succeeded",
                      operationTiming: w,
                    })
                  );
                }
                default:
                  throw (a.sourceBufferEventType, r());
              }
            }
            case "wait_updateend":
              switch (a.sourceBufferEventType) {
                case "_exception": {
                  var F = y.abortIsPendingUpdateEnd,
                    O = y.errorIsPendingUpdateEnd,
                    B = y.qplSubspanEnd,
                    W = babelHelpers.objectWithoutPropertiesLoose(y, c);
                  b = g();
                  var q =
                      "VideoPlayerNextgendashPlaybackLoopSourceBufferExceptionWhileAwaitingUpdateEnd" +
                      (F ? "AfterAbort" : ""),
                    U = O
                      ? o("nextgendasherr").nextgendasherrFromMultipleCauses(
                          e,
                          [
                            ["InitialError", O],
                            ["LaterError", a.exception],
                          ],
                          q,
                        )
                      : o("nextgendasherr").nextgendasherrFromCause(
                          e,
                          a.exception,
                          q,
                        ),
                    V = babelHelpers.extends({}, y.operationTiming, {
                      ended: i,
                    });
                  B &&
                    B(
                      o("VideoPlayerNextgendashQPL").qplAnnotationsForError(U),
                      o("VideoPlayerNextgendashQPL").qplTimestampFromClockstamp(
                        e,
                        V.ended,
                      ),
                    );
                  var H = babelHelpers.extends({}, W, {
                    error: U,
                    operationState: "errored",
                    operationTiming: V,
                    waitForMediaElementErrorUntilUnixMs: i.unixMs + Fe,
                  });
                  if (H.operationType === "append_operation") {
                    var G = H.buffer,
                      z = babelHelpers.objectWithoutPropertiesLoose(H, d);
                    return babelHelpers.extends({}, z, {
                      buffer: G instanceof Uint8Array ? G : void 0,
                    });
                  }
                  return H;
                }
                case "_finished": {
                  var j, K;
                  if (y.operationType !== "remove_operation")
                    throw r("NotRemoveOperation");
                  var Q = y.abortIsPendingUpdateEnd,
                    Y = y.errorIsPendingUpdateEnd,
                    J = y.qplSubspanEnd,
                    Z = babelHelpers.objectWithoutPropertiesLoose(y, m);
                  b = g();
                  var ee = babelHelpers.extends({}, Z.operationTiming, {
                    ended: i,
                  });
                  return (
                    J &&
                      J(
                        void 0,
                        o(
                          "VideoPlayerNextgendashQPL",
                        ).qplTimestampFromClockstamp(e, ee.ended),
                      ),
                    babelHelpers.extends({}, Z, {
                      debugSourceBufferRangesAfterFinish: void 0,
                      debugSourceBufferRangesAfterStart: void 0,
                      operationState: "succeeded",
                      operationTiming: ee,
                    })
                  );
                }
                case "updateend": {
                  var te = y.abortIsPendingUpdateEnd,
                    ne = y.errorIsPendingUpdateEnd,
                    re = y.qplSubspanEnd,
                    oe = babelHelpers.objectWithoutPropertiesLoose(y, p),
                    ae =
                      oe.operationType === "append_operation" &&
                      oe.appendInfo.appendInfoType === "init" &&
                      e.config.isLivePlayback &&
                      n.type === "video" &&
                      n.targetRepresentationReason === "abr_switch_live_tail";
                  (te || ne || oe.operationType === "remove_operation" || ae) &&
                    (b = g());
                  var ie = babelHelpers.extends({}, y.operationTiming, {
                    ended: i,
                  });
                  if (ne) {
                    re &&
                      re(
                        o("VideoPlayerNextgendashQPL").qplAnnotationsForError(
                          ne,
                        ),
                        o(
                          "VideoPlayerNextgendashQPL",
                        ).qplTimestampFromClockstamp(e, ie.ended),
                      );
                    var le = babelHelpers.extends({}, oe, {
                      debugSourceBufferRangesAfterFinish: void 0,
                      error: ne,
                      operationState: "errored",
                      operationTiming: ie,
                      waitForMediaElementErrorUntilUnixMs: i.unixMs + Fe,
                    });
                    if (le.operationType === "append_operation") {
                      var se = le.buffer,
                        ue = babelHelpers.objectWithoutPropertiesLoose(le, _);
                      return babelHelpers.extends({}, ue, {
                        buffer: se instanceof Uint8Array ? se : void 0,
                      });
                    }
                    return le;
                  }
                  var ce = oe.buffer,
                    de = babelHelpers.objectWithoutPropertiesLoose(oe, f);
                  if (te) {
                    var me = o("nextgendasherr").nextgendasherr(
                      e,
                      "VideoPlayerNextgendashPlaybackLoopSourceBufferOperationAborted",
                    );
                    return (
                      re &&
                        re(
                          o("VideoPlayerNextgendashQPL").qplAnnotationsForError(
                            me,
                          ),
                          o(
                            "VideoPlayerNextgendashQPL",
                          ).qplTimestampFromClockstamp(e, ie.ended),
                        ),
                      babelHelpers.extends({}, de, {
                        debugSourceBufferRangesAfterFinish: void 0,
                        operationState: "aborted",
                        operationTiming: ie,
                      })
                    );
                  }
                  return (
                    y.operationType === "append_operation" &&
                      y.appendInfo.appendInfoType === "data" &&
                      (v = y.appendInfo),
                    re &&
                      re(
                        void 0,
                        o(
                          "VideoPlayerNextgendashQPL",
                        ).qplTimestampFromClockstamp(e, ie.ended),
                      ),
                    babelHelpers.extends({}, de, {
                      debugSourceBufferRangesAfterFinish: void 0,
                      operationState: "succeeded",
                      operationTiming: ie,
                    })
                  );
                }
                case "error": {
                  if (y.errorIsPendingUpdateEnd) throw r("SecondErrorEvent");
                  if (y.abortIsPendingUpdateEnd) throw r("ErrorAfterAbort");
                  return babelHelpers.extends({}, y, {
                    errorIsPendingUpdateEnd: o("nextgendasherr").nextgendasherr(
                      e,
                      "VideoPlayerNextgendashPlaybackLoopSourceBufferErrorEvent",
                    ),
                  });
                }
                case "abort": {
                  if (y.abortIsPendingUpdateEnd) throw r("SecondAbortEvent");
                  if (y.errorIsPendingUpdateEnd) throw r("AbortAfterError");
                  return babelHelpers.extends({}, y, {
                    abortIsPendingUpdateEnd: !0,
                  });
                }
                default:
                  throw (a.sourceBufferEventType, r());
              }
            default:
              throw (y.operationState, r());
          }
        })(),
        R = C,
        E =
          S.operationState === "succeeded" ||
          S.operationState === "errored" ||
          S.operationState === "aborted",
        k = S !== y ? (E ? null : S) : h.currSourceBufferOperation,
        I = S !== y && E ? S : h.lastSourceBufferOperation;
      if (
        k !== h.currSourceBufferOperation ||
        I !== h.lastSourceBufferOperation
      ) {
        var T,
          D,
          x,
          $ =
            I != null && I.operationType === "append_operation"
              ? I
              : h.lastAppendOperation,
          P =
            I != null && I.operationType === "remove_operation"
              ? I
              : h.lastRemoveOperation,
          N = h.appendChain,
          M =
            I != null &&
            I.operationType === "append_operation" &&
            I.operationState === "succeeded"
              ? I.appendInfo.appendInfoType === "init"
                ? {
                    playheadMinimumTimeSec:
                      e.config.isLivePlayback &&
                      n.type === "video" &&
                      n.targetRepresentationReason === "abr_switch_live_tail" &&
                      b != null
                        ? _e(b, l)
                        : l,
                    representationId: I.appendInfo.representationId,
                  }
                : Ut(I.appendInfo)
                  ? N != null &&
                    N.playheadMinimumTimeSec >
                      I.appendInfo.segment.mediaTimeRange[1] + L
                    ? {
                        playheadMinimumTimeSec: l,
                        representationId: I.appendInfo.representationId,
                      }
                    : N != null
                      ? I.appendInfo.segment.isPredictiveSegment === !0
                        ? N
                        : {
                            mediaTail: {
                              mediaTimeSec:
                                I.appendInfo.segment.mediaTimeRange[1],
                              segmentId: I.appendInfo.segment.segmentId,
                            },
                            playheadMinimumTimeSec: N.playheadMinimumTimeSec,
                            representationId: N.representationId,
                          }
                      : N
                  : N
              : N,
          w = Yt(
            h.sourceBufferRangesAnnotated,
            b,
            (T = v) == null ? void 0 : T.segment.mediaTimeRange,
            (D = v) == null ? void 0 : D.representationId,
            n.manifestRepresentationsCount,
          ),
          A =
            "" +
            y.operationType +
            (y.operationType === "append_operation"
              ? "/" + qt(y.appendInfo)
              : "") +
            ":" +
            y.operationState +
            "--" +
            a.sourceBufferEventType +
            (a.sourceBufferEventType === "_exception"
              ? "/" + a.exception.name
              : "") +
            "-->" +
            S.operationState +
            (S.operationState === "wait_updateend"
              ? (S.errorIsPendingUpdateEnd ? ",errorIsPendingUpdateEnd" : "") +
                (S.abortIsPendingUpdateEnd ? ",abortIsPendingUpdateEnd" : "")
              : S.operationState === "errored"
                ? ",waitForMediaElementError"
                : "") +
            (R != null ? ",SegmentBufferedInsufficiently" : ""),
          F =
            n.type +
            ":" +
            ((x = n.targetRepresentationId) != null
              ? x
              : "no_target_representation") +
            ":";
        (r.push(F + "handleSourceBufferEvent:" + A),
          $ !== h.lastAppendOperation &&
            r.push(
              F +
                "...:lastAppendOperation:" +
                ($ != null ? qt($.appendInfo) : "null"),
            ),
          P !== h.lastRemoveOperation &&
            r.push(
              F +
                "...:lastRemoveOperation:" +
                (P != null
                  ? o(
                      "VideoPlayerNextgendashMediaUtils",
                    ).debugStringifyTimeRange(P.removeRange)
                  : "null"),
            ),
          M !== N && r.push(F + "...:appendChain:" + Vt(N) + "-->" + Vt(M)));
        var O =
          R != null
            ? $t(h.workaroundForSegmentBufferedInsufficiently, R)
            : h.workaroundForSegmentBufferedInsufficiently;
        if (
          E &&
          S.operationType === "append_operation" &&
          S.appendInfo.appendInfoType === "data" &&
          (S.appendInfo.dataByteRangeLength === 0 ||
            S.operationState !== "succeeded")
        ) {
          var B = S.appendInfo;
          O.some(function (e) {
            var t;
            return (
              ((t = e.nativeSeekRetry) == null ? void 0 : t.pending) === !0 &&
              e.representationId === B.representationId &&
              ot(e.segment, B.segment)
            );
          }) &&
            (O = O.map(function (e) {
              var t = e.nativeSeekRetry;
              return t != null &&
                t.pending &&
                e.representationId === B.representationId &&
                ot(e.segment, B.segment)
                ? babelHelpers.extends({}, e, {
                    nativeSeekRetry: babelHelpers.extends({}, t, {
                      pending: !1,
                    }),
                  })
                : e;
            }));
        }
        return {
          appendState: o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(
            babelHelpers.extends({}, h, {
              appendChain: M,
              currSourceBufferOperation: k,
              lastAppendOperation: $,
              lastRemoveOperation: P,
              lastSourceBufferOperation: I,
              sourceBufferRanges: b != null ? b : h.sourceBufferRanges,
              sourceBufferRangesAnnotated:
                w != null ? w : h.sourceBufferRangesAnnotated,
              workaroundForSegmentBufferedInsufficiently: O,
            }),
          ),
        };
      }
      return null;
    }
    function Yt(e, t, n, r, o) {
      if (t == null) return null;
      var a = e[0],
        i = a != null ? a[2] : null,
        l = Math.max(
          o,
          r != null || i != null ? (r != null && i != null ? 2 : 1) : 0,
        );
      if (l === 1 && t.length > 0) {
        var s;
        return (
          (i = (s = i != null ? i : r) != null ? s : null),
          t.map(function (e) {
            var t = e[0],
              n = e[1];
            return [t, n, i];
          })
        );
      } else if (l > 1 && t.length > 0) {
        var u = new Set(),
          c,
          d,
          m;
        for (c = 0, d = t.length; c < d; ++c)
          ((m = t[c]), u.add(m[0]), u.add(m[1]));
        for (c = 0, d = e.length; c < d; ++c)
          ((m = e[c]), u.add(m[0]), u.add(m[1]));
        n != null && (u.add(n[0]), u.add(n[1]));
        var p = Array.from(u).sort(function (e, t) {
            return e - t;
          }),
          _ = [],
          f,
          g,
          h;
        for (c = 0, d = p.length - 1; c < d; ++c)
          if (
            ((f = p[c]),
            (g = p[c + 1]),
            t.some(function (e) {
              return e[0] <= f && g <= e[1];
            }))
          ) {
            var y, C;
            ((h = (f + g) / 2),
              (i =
                (y =
                  (C = e.find(function (e) {
                    return e[0] <= h && h <= e[1];
                  })) == null
                    ? void 0
                    : C[2]) != null
                  ? y
                  : null),
              i == null && n != null && r != null && (i = r),
              (a = _[_.length - 1]),
              i == null && a != null && a[1] === f
                ? (_[_.length - 1] = [a[0], g, a[2]])
                : a != null && a[1] === f && a[2] === i
                  ? (_[_.length - 1] = [a[0], g, i])
                  : _.push([f, g, i]));
          }
        return _;
      } else return e.length > 0 ? [] : null;
    }
    function Jt(e) {
      var t = new Map();
      for (var n of e) {
        var r = o(
          "VideoPlayerNextgendashManifestParser",
        ).getDisplayLabelFromVideoRepresentation(n);
        t.has(r) || t.set(r, n);
      }
      return Array.from(t.values());
    }
    function Zt(e, t, n) {
      var r = function (n, r) {
          return e.filter(function (e) {
            return e.lang === n && e.role === r;
          });
        },
        o = [],
        a = r(t, n);
      if (a.length === 0) {
        var i = (t != null ? t : "null") + "+" + (n != null ? n : "null"),
          l = e.map(function (e) {
            return e.lang;
          });
        (l.includes(t) && l.unshift(t), (l = Array.from(new Set(l))));
        for (
          var s = Array.from(
              new Set(
                e.map(function (e) {
                  return e.role;
                }),
              ),
            ),
            u = 0;
          a.length === 0 && u < l.length;
          ++u
        )
          for (var c = l[u], d = 0; a.length === 0 && d < s.length; ++d) {
            var m = s[d];
            (c !== t || m !== n) &&
              (o.push(
                (c === t ? "sameLang" : "lang#" + u) +
                  "+" +
                  (m === n ? "sameRole" : "role#" + d) +
                  ";" +
                  i +
                  "-->" +
                  (c != null ? c : "null") +
                  "+" +
                  (m != null ? m : "null"),
              ),
              (a = r(c, m)));
          }
        var p = e[0];
        if (a.length === 0 && p != null) {
          var _, f;
          (o.push(
            "firstRepresentation;" +
              i +
              "-->" +
              p.representationId +
              ":" +
              ((_ = p.lang) != null ? _ : "null") +
              "+" +
              ((f = p.role) != null ? f : "null"),
          ),
            (a = [p]));
        }
      }
      return { debugFallbacksTried: o, filteredRepresentations: a };
    }
    function en(e, t) {
      var n = Zt(e, t.videoLang, t.videoRole),
        r = n.debugFallbacksTried,
        o = n.filteredRepresentations;
      return { debugFallbacksTried: r, representationsByVariant: Jt(o) };
    }
    function tn(e, t) {
      var n = e.some(function (e) {
          return (
            t == null ||
            o(
              "VideoPlayerNextgendashManifestParser",
            ).getDisplayLabelFromVideoRepresentation(e) === t
          );
        }),
        r = e.filter(function (e) {
          return n
            ? t == null ||
                o(
                  "VideoPlayerNextgendashManifestParser",
                ).getDisplayLabelFromVideoRepresentation(e) === t
            : !0;
        });
      return r;
    }
    function nn(e, t) {
      var n = Zt(e, t.audioLang, t.audioRole),
        r = n.debugFallbacksTried,
        o = n.filteredRepresentations;
      return { debugFallbacksTried: r, representationsByVariant: o };
    }
    function rn(e, t, n) {
      if (!(!e.config.qplEnabled || n.outcome === "no_candidates")) {
        var r = "smart_player_static_capability_filter:" + n.outcome;
        t.has(r) ||
          (t.set(r, 1),
          o("VideoPlayerNextgendashQPL")
            .qplStartPlayingApi(e)
            .point("smart_player_static_capability_filter_" + n.outcome, {
              int: {
                candidateCount: n.candidateCount,
                matchedCount: n.matchedCount,
                retainedCount: n.representations.length,
              },
              string: { outcome: n.outcome },
            }));
      }
    }
    function on(e, t, n, a, i, l, s, u, c, d, m, p, _, f, g, h, y, C, b, v) {
      var R,
        L = e.config.enableSmartPlayerStaticCapabilityFiltering,
        E = l,
        k = s;
      if (L) {
        E = o(
          "VideoPlayerNextgendashDecodeCapabilityMatcher",
        ).filterVideoPlayerNextgendashRepresentationsByDecodeCapabilitiesWithResult(
          e.config.smartPlayerVideoDecodeCapabilities,
          l,
        ).representations;
        var I = o(
          "VideoPlayerNextgendashDecodeCapabilityMatcher",
        ).filterVideoPlayerNextgendashRepresentationsByDecodeCapabilitiesWithResult(
          e.config.smartPlayerVideoDecodeCapabilities,
          s,
        );
        ((k = I.representations), rn(e, n, I));
      }
      var T =
          (R = l.find(function (e) {
            return e.representationId === c;
          })) != null
            ? R
            : null,
        D,
        x = T != null && E.includes(T) ? T : null,
        $ = g,
        P = h,
        N = y,
        M = p != null ? p : Q,
        w = en(k, M),
        A = w.debugFallbacksTried,
        F = w.representationsByVariant,
        O = S(
          e,
          F.map(function (e) {
            return e.representationId;
          }),
        ),
        B = tn(F, _);
      if (
        (A.length > 0 &&
          !A.every(function (e) {
            return e.startsWith("lang#0+sameRole;null+null-->");
          })) ||
        B.length === 0
      ) {
        var W,
          q = [
            "video",
            k.length,
            M.videoLang,
            M.videoRole,
            M.audioLang,
            M.audioRole,
            _,
          ].join(":"),
          U = 1 + ((W = n.get(q)) != null ? W : 0);
        if ((n.set(q, U), U === 1)) {
          var V = zt(l),
            H = zt(k),
            G = zt(F),
            z = zt(B);
          t(
            o("nextgendasherr").nextgendasherr(
              e,
              B.length === 0
                ? "VideoPlayerNextgendashPlaybackLoopRepresentationAllFiltered[video]"
                : "VideoPlayerNextgendashPlaybackLoopRepresentationFallback[video]",
              "%s:%s - No representations for variant, " +
                (B.length === 0 ? "all filtered" : "fallback applied") +
                ". %s %s %s %s %s %s %s %s",
              "video",
              c != null ? c : "no_target_representation",
              "selectedVariant=" + JSON.stringify(p),
              "targetVariant=" + (M === p ? "same" : JSON.stringify(M)),
              "manifestRepresentations=" + V,
              "playableRepresentations=" + (H === V ? "same" : H),
              "blockedRepresentations=" + Ht(u),
              "targetVariantRepresentations=" + G,
              "filteredRepresentations=" + (z === G ? "same" : z),
              "fallbacksTried=" + A.join(";"),
            ),
          );
        }
      }
      var j = d != null ? d : Q,
        K = an(p, M, j, _, m);
      if (B.length > 0) {
        var X = null;
        if (g == null && f != null) {
          var Y = B.filter(function (e) {
            var t;
            return (t = f.prefetchedRepresentationIds.includes(
              e.representationId,
            )) != null
              ? t
              : !1;
          });
          if (Y.length > 0) {
            var J = Y[0];
            (($ = S(e, {
              bestRepresentationId: J.representationId,
              bestRepresentationIsPrefetched: !0,
              hasMadeInitialDecision: !1,
              lastEvaluationReason: null,
            })),
              (P =
                e.config.mediaSinkType === "WEBCODECS" ||
                e.config.mediaSinkType === "HYBRID"
                  ? a
                  : f.prefetchStartedAt),
              (X = J),
              (x = J),
              (D = "prefetch"));
          }
        } else {
          var Z;
          X =
            (Z = B.find(function (e) {
              return (
                e.representationId ===
                (g == null ? void 0 : g.bestRepresentationId)
              );
            })) != null
              ? Z
              : null;
        }
        var ee = 5e3,
          te = 1e3,
          ne = 5e3,
          re = e.config.enableSplitAbrEvalSwitchIntervals,
          oe = re ? te : ee,
          ae = ne,
          ie =
            h != null &&
            o(
              "VideoPlayerNextgendashHostAPI",
            ).diffVideoPlayerNextgendashClockstamp(a, h).unixMs > oe,
          le =
            !re ||
            y == null ||
            o(
              "VideoPlayerNextgendashHostAPI",
            ).diffVideoPlayerNextgendashClockstamp(a, y).unixMs > ae,
          se = K || x == null || X == null || (ie && le);
        if (se) {
          var ue,
            ce = i(e, B, g),
            de = ce.bestRepresentation,
            me = !r("deepEquals")(ce.nextABRState, g);
          if (
            (me && ($ = S(e, ce.nextABRState)),
            (re || me || e.config.enableStableAbrEvaluationCooldown) &&
              (P = e.host.clock()),
            de != null &&
              de.representationId !==
                ((ue = x) == null ? void 0 : ue.representationId))
          ) {
            var pe = !K && x != null && de.bandwidth > x.bandwidth,
              _e = C && pe,
              fe =
                !_e ||
                ye(
                  de,
                  v,
                  b,
                  e.config.liveAbrTailSwitchAllowPredictiveContinuation,
                );
            fe
              ? ((x = de),
                re && (N = e.host.clock()),
                K
                  ? (D = "selected_switch")
                  : _e
                    ? (D = "abr_switch_live_tail")
                    : (D = "abr_switch"))
              : x != null
                ? (D = "abr_keep")
                : (D = "null_no_representation_from_abr");
          } else
            x != null
              ? K
                ? (D = "selected_keep")
                : (D = "abr_keep")
              : K
                ? (D = "selected_keep")
                : x != null
                  ? (D = "keep_prev_no_representation_from_abr")
                  : (D = "null_no_representation_from_abr");
        } else D == null && (D = "abr_skip");
      } else
        x != null
          ? (D = "keep_prev")
          : l.length > 0
            ? (D = "null_no_representations_for_variant")
            : (D = "null_no_representations_in_manifest");
      return {
        prevTargetRepresentation: T,
        targetRepresentation: x,
        targetRepresentationReason: D,
        targetVariantRepresentationIds: O,
        videoABRState: $,
        videoABRStateClock: P,
        videoABRSwitchClock: N,
      };
    }
    function an(e, t, n, r, o) {
      return (
        (e != null &&
          (t.videoLang !== n.videoLang || t.videoRole !== n.videoRole)) ||
        (r != null && r !== o)
      );
    }
    function ln(e, t, n) {
      return (
        e != null &&
        (t.audioLang !== n.audioLang || t.audioRole !== n.audioRole)
      );
    }
    function sn(e, t, n, r, a, i, l, s, u) {
      var c,
        d =
          (c = r.find(function (e) {
            return e.representationId === l;
          })) != null
            ? c
            : null,
        m,
        p = d,
        _ = u != null ? u : Q,
        f = nn(a, _),
        g = f.debugFallbacksTried,
        h = f.representationsByVariant,
        y = S(
          e,
          h.map(function (e) {
            return e.representationId;
          }),
        ),
        C = h;
      if (
        (g.length > 0 &&
          !g.every(function (e) {
            return e.startsWith("lang#0+sameRole;null+null-->");
          })) ||
        C.length === 0
      ) {
        var b,
          v = [
            "audio",
            a.length,
            _.videoLang,
            _.videoRole,
            _.audioLang,
            _.audioRole,
          ].join(":"),
          R = 1 + ((b = n.get(v)) != null ? b : 0);
        if ((n.set(v, R), R === 1)) {
          var L = jt(r),
            E = jt(a),
            k = jt(h),
            I = jt(C);
          t(
            o("nextgendasherr").nextgendasherr(
              e,
              C.length === 0
                ? "VideoPlayerNextgendashPlaybackLoopRepresentationAllFiltered[audio]"
                : "VideoPlayerNextgendashPlaybackLoopRepresentationFallback[audio]",
              "%s:%s - No representations for variant, " +
                (C.length === 0 ? "all filtered" : "fallback applied") +
                ". %s %s %s %s %s %s %s %s",
              "audio",
              l != null ? l : "no_target_representation",
              "selectedVariant=" + JSON.stringify(u),
              "targetVariant=" + (_ === u ? "same" : JSON.stringify(_)),
              "manifestRepresentations=" + L,
              "playableRepresentations=" + (E === L ? "same" : E),
              "blockedRepresentations=" + Ht(i),
              "targetVariantRepresentations=" + k,
              "filteredRepresentations=" + (I === k ? "same" : I),
              "fallbacksTried=" + g.join(";"),
            ),
          );
        }
      }
      var T = s != null ? s : Q,
        D = ln(u, _, T);
      if (C.length > 0) {
        var x,
          $ = C.slice()
            .sort(function (e, t) {
              return t.bandwidth - e.bandwidth;
            })
            .find(function (e) {
              return !0;
            });
        $ != null &&
        $.representationId !== ((x = p) == null ? void 0 : x.representationId)
          ? ((p = $), D ? (m = "selected_switch") : (m = "abr_switch"))
          : p != null
            ? D
              ? (m = "selected_keep")
              : (m = "abr_keep")
            : D
              ? (m = "selected_keep")
              : p != null
                ? (m = "keep_prev_no_representation_from_abr")
                : (m = "null_no_representation_from_abr");
      } else
        p != null
          ? (m = "keep_prev")
          : r.length > 0
            ? (m = "null_no_representations_for_variant")
            : (m = "null_no_representations_in_manifest");
      return {
        prevTargetRepresentation: d,
        targetRepresentation: p,
        targetRepresentationReason: m,
        targetVariantRepresentationIds: y,
      };
    }
    function un(e, t, n, r, a, i, l, s, u, c) {
      var d = u,
        m,
        p,
        _,
        f;
      if (d.type === "video") {
        var g,
          h,
          y,
          C = z(e, a.mediaElementSnapshot),
          b = on(
            e,
            t,
            n,
            r,
            function (t, n, r) {
              var i,
                u,
                c =
                  t.config.mediaSinkType === "WEBCODECS"
                    ? o(
                        "VideoPlayerNextgendashWebCodecsDimensions",
                      ).filterVideoPlayerNextgendashWebCodecsRepresentations(n)
                    : n;
              return o(
                "VideoPlayerNextgendashABR",
              ).evaluateVideoPlayerNextgendashABRForVideo(c, {
                abrConfig: a.abrConfig,
                bandwidthDiagnostics: e.host.networkDiagnosticsReadBandwidth(
                  Lt(e.config),
                  e.config.bandwidthDiagnosticsFallbackDefaultEstimate,
                ),
                cacheQualityScoreInRepresentation:
                  e.config.cacheQualityScoreInRepresentation,
                devicePixelRatio: a.devicePixelRatio,
                isDocumentHidden: a.isDocumentHidden,
                isLookAheadFromPlayhead:
                  e.config.isLivePlayback &&
                  e.config.liveAbrLookAheadFromPlayhead,
                mediaDurationSec:
                  (i =
                    (u = a.mediaElementSnapshot) == null
                      ? void 0
                      : u.duration) != null
                    ? i
                    : "NOT_A_NUMBER",
                playerDimensions: o(
                  "VideoPlayerNextgendashABR",
                ).getVideoPlayerNextgendashABRPlayerDimensions(
                  a.playerViewportDimensions,
                  e.config.abrUseDefaultPlayerDimensionsForZeroSize,
                ),
                playheadMediaTimeSec: C,
                prefetchResult: l,
                sourceBufferBufferedRangesSec: s,
                useSimpleBandwidthEstimate: e.config.useSimpleBandwidthEstimate,
              });
            },
            i.manifestRepresentations.video,
            d.playableRepresentations,
            d.blockedRepresentations,
            d.targetRepresentationId,
            d.prevSelectedMediaVariant,
            d.prevSelectedVideoQualityDisplayLabel,
            a.selectedMediaVariant,
            a.selectedVideoQualityDisplayLabel,
            l,
            d.videoABRState,
            d.videoABRStateClock,
            d.videoABRSwitchClock,
            e.config.isLivePlayback,
            C,
            s,
          );
        if (
          ((m = b.prevTargetRepresentation),
          (_ = b.targetRepresentation),
          (p = b.targetRepresentationReason),
          (f = b.targetVariantRepresentationIds),
          (g = b.videoABRState),
          (h = b.videoABRStateClock),
          (y = b.videoABRSwitchClock),
          g !== d.videoABRState ||
            h !== d.videoABRStateClock ||
            y !== d.videoABRSwitchClock)
        ) {
          var v, R, L, E, k, I, T, D;
          (c.push(
            d.type +
              ":" +
              ((v = d.targetRepresentationId) != null
                ? v
                : "no_target_representation") +
              ":videoABRState:" +
              (((R = g) == null ? void 0 : R.bestRepresentationId) !==
              ((L = d.videoABRState) == null ? void 0 : L.bestRepresentationId)
                ? (E = (k = g) == null ? void 0 : k.bestRepresentationId) !=
                  null
                  ? E
                  : "no_best_representation"
                : "best_representation_unchanged") +
              (((I = g) == null ? void 0 : I.bestRepresentationIsPrefetched) ===
              !0
                ? "(prefetched)"
                : "") +
              ":" +
              ((T = (D = g) == null ? void 0 : D.lastEvaluationReason) != null
                ? T
                : "?"),
          ),
            (d = babelHelpers.extends({}, d, {
              videoABRState: g,
              videoABRStateClock: h,
              videoABRSwitchClock: y,
            })));
        }
      } else if (d.type === "audio") {
        var x = sn(
          e,
          t,
          n,
          i.manifestRepresentations.audio,
          d.playableRepresentations,
          d.blockedRepresentations,
          d.targetRepresentationId,
          d.prevSelectedMediaVariant,
          a.selectedMediaVariant,
        );
        ((m = x.prevTargetRepresentation),
          (_ = x.targetRepresentation),
          (p = x.targetRepresentationReason),
          (f = x.targetVariantRepresentationIds));
      } else {
        var $, P;
        (d.type,
          (p = "unexpected_stream_type"),
          (f = S(
            e,
            ($ =
              (P = i.manifestRepresentations[d.type]) == null
                ? void 0
                : P.map(function (e) {
                    return e.representationId;
                  })) != null
              ? $
              : [],
          )));
      }
      if (_ == null) {
        var N;
        throw (
          d.type === "video"
            ? (N = i.manifestRepresentations.video)
            : d.type === "audio"
              ? (N = i.manifestRepresentations.audio)
              : d.type,
          (N = N != null ? N : []),
          o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopNoTargetRepresentation[" +
              d.type +
              "]",
            "%s:%s - Unable to select representation (" + p + "). %s",
            d.type,
            m != null ? m.representationId : "no_target_representation",
            "manifestRepresentations=" +
              (N.map(function (e) {
                return e.representationId;
              }).join(",") || "none"),
            "blockedRepresentations=" + Ht(d.blockedRepresentations),
          )
        );
      }
      return {
        prevTargetRepresentation: m,
        stream: cn(
          e,
          d,
          c,
          m,
          _,
          p,
          f,
          a.selectedMediaVariant,
          a.selectedVideoQualityDisplayLabel,
        ),
        targetRepresentation: _,
        targetRepresentationReason: p,
      };
    }
    function cn(e, t, n, r, a, i, l, s, u) {
      if (a != null && a.type !== t.type)
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopRepresentationTypeMismatch",
          "Unexpected representation type " +
            a.type +
            " for stream of type " +
            t.type,
        );
      if (
        (a == null ? void 0 : a.representationId) !==
        (r == null ? void 0 : r.representationId)
      ) {
        var c, d, m, p;
        return (
          n.push(
            t.type +
              ":" +
              ((c = t.targetRepresentationId) != null
                ? c
                : "no_target_representation") +
              ":switchRepresentation:" +
              i +
              ":" +
              ((d = r == null ? void 0 : r.representationId) != null
                ? d
                : "null") +
              "->" +
              ((m = a == null ? void 0 : a.representationId) != null
                ? m
                : "null"),
          ),
          babelHelpers.extends({}, t, {
            prevSelectedMediaVariant: s,
            prevSelectedVideoQualityDisplayLabel: u,
            targetRepresentationId:
              (p = a == null ? void 0 : a.representationId) != null ? p : null,
            targetRepresentationReason: i,
            targetVariantRepresentationIds: l,
          })
        );
      } else return t;
    }
    function dn(e, t, n) {
      for (var r = 0, a = e.length; r < a; ++r) {
        var i = e[r];
        if (
          o("VideoPlayerNextgendashMediaUtils").isWithinRange(i, t[0], n) &&
          o("VideoPlayerNextgendashMediaUtils").isWithinRange(i, t[1], n)
        )
          return !0;
      }
      return !1;
    }
    function mn(e, t) {
      return (
        dn(e, t.mediaTimeRange, 0.05) ||
        (t.isEndingSegment && dn(e, t.mediaTimeRange, 0.05))
      );
    }
    function pn(e, t, n, r) {
      return e == null || t !== e.representationId || e.mediaTail == null
        ? !1
        : r
          ? n.mediaTimeRange[1] <= e.mediaTail.mediaTimeSec + M
          : n.segmentId <= e.mediaTail.segmentId;
    }
    function _n(e, t) {
      for (
        var n = [],
          r = e.segmentTimeline,
          a = e.startNumber,
          i = e.timescale,
          l = r.every(function (e) {
            return e.id != null;
          }),
          s = r.length,
          u = 0;
        u < s;
        ++u
      )
        for (var c = r[u], d = c.r + 1, m = 0; m < d; ++m) {
          var p = n.length,
            _ = l && c.id != null ? c.id - (c.r - m) : (a != null ? a : 0) + p,
            f = c.t + m * c.d;
          n.push({
            isEndingSegment: u === s - 1 && m === d - 1 && !t,
            mediaFileByteRange: o("VideoPlayerNextgendashMediaUtils")
              .ZERO_TO_EOF_OPEN_ENDED_BYTE_RANGE,
            mediaTimeRange: [(c.t + m * c.d) / i, (c.t + (m + 1) * c.d) / i],
            segmentId: p,
            templateNumber: _,
            templateTime: f,
          });
        }
      return n;
    }
    function fn(e, t) {
      var n = e.filter(function (e) {
        return e.isPredictiveSegment !== !0;
      });
      if (t.length === 0) return { sidx: n, type: "merged" };
      var r = e.filter(function (e) {
          return e.isPredictiveSegment === !0;
        }),
        o = function (t, n) {
          var e = r[n],
            o = e == null ? void 0 : e.fetchKeyNumber;
          if (e == null || o == null) return t;
          var a =
            0.5 *
            Math.min(
              t.mediaTimeRange[1] - t.mediaTimeRange[0],
              e.mediaTimeRange[1] - e.mediaTimeRange[0],
            );
          return Math.abs(t.mediaTimeRange[0] - e.mediaTimeRange[0]) <= a
            ? babelHelpers.extends({}, t, { fetchKeyNumber: o })
            : t;
        },
        a = e[e.length - 1];
      if (n.length === 0)
        return a == null
          ? { sidx: t, type: "merged" }
          : {
              sidx: t.map(function (e, t) {
                return babelHelpers.extends({}, o(e, t), {
                  segmentId: a.segmentId + 1 + t,
                });
              }),
              type: "merged",
            };
      var i = n[0].mediaTimeRange[0],
        l = t[t.length - 1].mediaTimeRange[1];
      if (l < i - M)
        return { existingStartSec: i, freshEndSec: l, type: "timeline_reset" };
      var s = n[n.length - 1],
        u = s.mediaTimeRange[1],
        c = [];
      for (var d of t)
        d.mediaTimeRange[0] >= u - M &&
          c.push(
            babelHelpers.extends({}, o(d, c.length), {
              segmentId: s.segmentId + 1 + c.length,
            }),
          );
      return { sidx: [].concat(n, c), type: "merged" };
    }
    function gn(e) {
      var t = e.filter(function (e) {
        return e.isPredictiveSegment !== !0;
      });
      return t.length === 0
        ? e
        : t.map(function (e, n) {
            var r = n === t.length - 1;
            return e.isEndingSegment === r
              ? e
              : babelHelpers.extends({}, e, { isEndingSegment: r });
          });
    }
    function hn(e, t, n) {
      if (n <= 0 || t == null || e.length <= 1) return e;
      for (
        var r = t - n, o = 0;
        o < e.length - 1 && e[o].mediaTimeRange[1] <= r;
      )
        o++;
      return o === 0 ? e : e.slice(o);
    }
    function yn(e) {
      var t = e.segmentTimeline,
        n = e.timescale;
      if (t.length === 0) return null;
      var r = t[t.length - 1];
      return (r.t + (r.r + 1) * r.d) / n;
    }
    function Cn(e, t, n, r, o) {
      return e.mediaTimeRange[1] > o + M
        ? !1
        : e.isPredictiveSegment === !0
          ? !0
          : n &&
            t.endNumber != null &&
            r != null &&
            e.mediaTimeRange[1] >= r - M;
    }
    function bn(e, t) {
      return e.isPredictiveSegment === !0 && e.templateNumber != null
        ? e.templateNumber + 1
        : t.endNumber != null
          ? t.endNumber + 1
          : null;
    }
    function vn(e, t) {
      var n,
        r = t == null ? void 0 : t.endNumber;
      if (r == null || e.length === 0) return e;
      for (
        var o = (n = t == null ? void 0 : t.startNumber) != null ? n : 0,
          a = e.slice(),
          i = a.length - 1;
        i >= 0;
        --i
      ) {
        var l = r - (a.length - 1 - i),
          s = a[i + 1];
        if (
          l < o ||
          (s != null &&
            Math.abs(a[i].mediaTimeRange[1] - s.mediaTimeRange[0]) > R)
        )
          break;
        a[i] = babelHelpers.extends({}, a[i], { predictedURLNumber: l });
      }
      return a;
    }
    function Sn(e, t, n) {
      if (e.isPredictiveSegment === !0) return !1;
      var r = t.find(function (e) {
        return e.requestDraft.requestID === n;
      });
      return r != null
        ? r.isListedSegmentPredictedURLFetch === !0
        : e.predictedURLNumber != null;
    }
    function Rn(e, t, n) {
      return e.filter(function (e) {
        return (
          e.streamType !== t ||
          e.isListedSegmentPredictedURLFetch !== !0 ||
          n(e) === "completed"
        );
      });
    }
    function Ln(e) {
      if (e == null) return !1;
      switch (e.state) {
        case "waiting_retry_or_failed":
        case "waiting_start_from_retry":
          return !0;
        case "waiting_start":
        case "waiting_headers":
          return e.retryLogic != null;
        default:
          return !1;
      }
    }
    function En(e) {
      return e.some(function (e) {
        return e.predictedURLNumber != null;
      })
        ? e.map(function (e) {
            if (e.predictedURLNumber == null) return e;
            var t = e.predictedURLNumber,
              n = babelHelpers.objectWithoutPropertiesLoose(e, g);
            return n;
          })
        : e;
    }
    function kn(e, t, n, r) {
      r === void 0 && (r = !1);
      var a = t[t.length - 1];
      if (a == null || e.endNumber == null) return t;
      var i = bn(a, e);
      if (i == null) return t;
      var l = a.mediaTimeRange[1] - a.mediaTimeRange[0],
        s = e.segmentAverageDuration != null ? e.segmentAverageDuration / n : l,
        u = a.mediaTimeRange[1],
        c = Math.round(u * n);
      return t.concat([
        babelHelpers.extends({}, r ? { fetchKeyNumber: i } : null, {
          isEndingSegment: !1,
          isPredictiveSegment: !0,
          mediaFileByteRange: o("VideoPlayerNextgendashMediaUtils")
            .ZERO_TO_EOF_OPEN_ENDED_BYTE_RANGE,
          mediaTimeRange: [u, u + s],
          segmentId: a.segmentId + 1,
          templateNumber: i,
          templateTime: c,
        }),
      ]);
    }
    function In(e, t, n, r, a) {
      var i = a ? Tn(r) : r,
        l = void 0,
        s = void 0,
        u = function (t, n) {
          return Math.abs(t - n) > 0.001;
        };
      return i.filter(function (r, c) {
        if (s !== void 0 && r.segmentId <= s)
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopBadSegmentIdSequenceInSidx",
            "%s:%s - sidx segmentId %s duplicates or decreases from previous %s",
            t,
            n,
            r.segmentId,
            s,
          );
        if (((s = r.segmentId), r.mediaTimeRange[1] < r.mediaTimeRange[0]))
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopFoundNegativeSegmentDurationFromSidx",
            "%s:%s - sidx segmentId %s for time %ss - %ss has negative duration %s",
            t,
            n,
            r.segmentId,
            r.mediaTimeRange[0],
            r.mediaTimeRange[1],
            r.mediaTimeRange[1] - r.mediaTimeRange[0],
          );
        if (l !== void 0 && u(r.mediaTimeRange[0], l))
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopFoundNonContinuousMediaTimeRangesFromSidx",
            "%s:%s - sidx segmentId %s start time %s too far from previous segment's end time %s",
            t,
            n,
            r.segmentId,
            r.mediaTimeRange[0],
            l,
          );
        l = r.mediaTimeRange[1];
        var d = r.mediaTimeRange[1] <= 0;
        if (d && r.isEndingSegment)
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopFoundNonPositiveRepresentationEndTimeFromSidx",
            "%s:%s - sidx segmentId %s isEndingSegment with non-positive end time %s",
            t,
            n,
            r.segmentId,
            r.mediaTimeRange[1],
          );
        if (!a && r.isEndingSegment !== (c === i.length - 1))
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopSidxHasBadEndingSegmentFlag",
            "%s:%s - sidx with segment count %s has segmentId %s incorrectly marked as " +
              (r.isEndingSegment ? "ending" : "not ending"),
            t,
            n,
            i.length,
            r.segmentId,
          );
        return !d;
      });
    }
    function Tn(e) {
      for (
        var t = e.length > 0 ? e.length - 1 : 0, n = e.length - 1;
        n > 0;
        n--
      ) {
        var r = e[n - 1],
          o = e[n];
        if (Math.abs(o.mediaTimeRange[0] - r.mediaTimeRange[1]) > 0.001) break;
        t = n - 1;
      }
      return t === 0 ? e : e.slice(t);
    }
    function Dn(e, t, n, r, a, i, l, s) {
      if (r.mediaTail == null) {
        if (
          !e.config.resetAppendChainWithoutMediaTailOnSeekBack ||
          e.config.isLivePlayback ||
          !(a < r.playheadMinimumTimeSec)
        )
          return r;
        var u = {
          playheadMinimumTimeSec: a,
          representationId: r.representationId,
        };
        return (
          s.push(
            t +
              ":" +
              n +
              ":appendChain:" +
              Vt(r) +
              "-->" +
              Vt(u) +
              "(playhead_before_start)",
          ),
          u
        );
      }
      var c = r.playheadMinimumTimeSec,
        d = r.mediaTail.mediaTimeSec;
      if (c > d + L)
        throw o("nextgendasherr").nextgendasherr(
          e,
          "VideoPlayerNextgendashPlaybackLoopIncoherentAppendChain",
          "%s:%s - appendChain.playheadMinimumTimeSec %ss > appendChain.mediaTail.mediaTimeSec %ss",
          t,
          n,
          c,
          d,
        );
      if (!o("VideoPlayerNextgendashMediaUtils").isWithinRange([c, d + L], a)) {
        if (
          e.config.isLivePlayback &&
          (fe(i, a, c) ||
            (e.config.liveAppendChainForwardCoveredEscapeEnabled &&
              ge(i, a, d)))
        )
          return r;
        var m = {
          playheadMinimumTimeSec: a,
          representationId: r.representationId,
        };
        return (
          s.push(
            t +
              ":" +
              n +
              ":appendChain:" +
              Vt(r) +
              "-->" +
              Vt(m) +
              "(playhead_outside)",
          ),
          m
        );
      }
      if (Math.abs(d - c) > L) {
        var p = [c, Math.max(a, d - L)];
        if (i === void 0 || !dn(i, p, 0)) {
          var _ = {
            playheadMinimumTimeSec: a,
            representationId: r.representationId,
          };
          return (
            s.push(
              t +
                ":" +
                n +
                ":appendChain:" +
                Vt(r) +
                "-->" +
                Vt(_) +
                "(GapFoundIn" +
                o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
                  p,
                ) +
                ":ActualBuffered" +
                (i != null
                  ? o(
                      "VideoPlayerNextgendashMediaUtils",
                    ).debugStringifyTimeRanges(i)
                  : "Unavailable") +
                ":MSEstate=" +
                Qt(e.host.mediaSourceCollectSnapshot(e, l)) +
                ")",
            ),
            _
          );
        }
      }
      return r;
    }
    function xn(e, t, n) {
      for (
        var r = null,
          o = null,
          a = null,
          i = null,
          l = null,
          s = 0,
          u = e.length,
          c = 0;
        s < u;
        ++s
      ) {
        var d = e[s],
          m = c + d.byteLength;
        if (
          (r == null && t >= c && t < m && ((r = s), (o = t - c)),
          r != null && o != null)
        ) {
          a = s;
          var p = n != null ? Math.min(t + n, m) : m;
          if (((l = p - t), (i = p - Math.max(t, c)), n != null && l >= n))
            break;
        }
        c = m;
      }
      return r == null ||
        o == null ||
        a == null ||
        i == null ||
        l == null ||
        l === 0
        ? null
        : {
            copyTotalBytesCount: l,
            endChunkBytesCount: i,
            endChunkIndex: a,
            startChunkByteOffset: o,
            startChunkIndex: r,
          };
    }
    function $n(e, t) {
      var n = t.startChunkByteOffset,
        r = t.startChunkIndex,
        o = t.copyTotalBytesCount,
        a = t.endChunkBytesCount,
        i = t.endChunkIndex,
        l = null;
      if (i === r)
        return (
          (l =
            n === 0 && a === e[r].byteLength ? e[r] : e[r].subarray(n, n + a)),
          l
        );
      for (; l == null && i > r; )
        try {
          l = new Uint8Array(new ArrayBuffer(o));
        } catch (t) {
          ((l = null),
            (o -= a),
            i--,
            (a = e[i].byteLength - (i === r ? n : 0)));
        }
      if (l != null)
        for (var s = 0, u = r; u <= i; ++u) {
          var c = e[u],
            d =
              u === r || u === i
                ? c.subarray(u === r ? n : 0, u === i ? a : c.byteLength)
                : c;
          (l.set(d, s), (s += d.byteLength));
        }
      return l;
    }
    function Pn(e, t, n, r, a) {
      var i,
        l,
        s,
        u =
          (i = r == null ? void 0 : r.manifestRepresentations[n.type]) != null
            ? i
            : [],
        c =
          (l =
            u == null
              ? void 0
              : u.filter(function (e) {
                  return n.blockedRepresentations[e.representationId] == null;
                })) != null
            ? l
            : [],
        d = null;
      if (u.length > 0 && c.length === 0) {
        var m,
          p = Gt(u),
          _ = Gt(c),
          f = [
            "VideoPlayerNextgendashPlaybackLoopBlockedAllRepresentations[" +
              n.type +
              "]",
            "%s:%s - Blocked all representations: %s %s %s",
            n.type,
            (m = n.targetRepresentationId) != null
              ? m
              : "no_target_representation",
            "manifestRepresentations=" + p,
            "playableRepresentations=" + (_ === p ? "same" : _),
            "blockedRepresentations=" + Ht(n.blockedRepresentations),
          ];
        d =
          a != null
            ? o("nextgendasherr").nextgendasherrFromCause.apply(
                void 0,
                [e, a].concat(f),
              )
            : o("nextgendasherr").nextgendasherr.apply(void 0, [e].concat(f));
      }
      if (
        (t.push(
          n.type +
            ":" +
            ((s = n.targetRepresentationId) != null
              ? s
              : "no_target_representation") +
            ":playableRepresentations:" +
            c.length +
            "-of-" +
            u.length,
        ),
        d != null)
      ) {
        var g;
        t.push(
          n.type +
            ":" +
            ((g = n.targetRepresentationId) != null
              ? g
              : "no_target_representation") +
            ":streamFatalError:" +
            d.name,
        );
      }
      var h = {
        targetRepresentationId: n.targetRepresentationId,
        targetRepresentationReason: n.targetRepresentationReason,
      };
      if (
        e.config.resetTargetRepresentationWhenItGetsBlocked &&
        n.targetRepresentationId != null &&
        n.blockedRepresentations[n.targetRepresentationId] != null
      ) {
        var y;
        (t.push(
          n.type +
            ":" +
            ((y = n.targetRepresentationId) != null
              ? y
              : "no_target_representation") +
            ":targetRepresentationId:blocked",
        ),
          (h = {
            targetRepresentationId: null,
            targetRepresentationReason: "null_blocked_representation",
          }));
      }
      return babelHelpers.extends({}, n, h, {
        manifestRepresentationsCount: u.length,
        playableRepresentations: o(
          "VideoPlayerNextgendashStateMachine",
        ).skipAutoDisposeInsideThisObject(c),
        streamFatalError: d != null ? d : n.streamFatalError,
      });
    }
    function Nn(e, t, n, r, a, i, l) {
      var s,
        u,
        c = r.blockedRepresentations[i];
      return (
        t(
          e.config.resetTargetRepresentationWhenItGetsBlocked
            ? o("nextgendasherr").nextgendasherrFromCause(
                e,
                l,
                c != null
                  ? "VideoPlayerNextgendashPlaybackLoopRepresentationBlockedAgain"
                  : "VideoPlayerNextgendashPlaybackLoopRepresentationBlocked",
                c != null
                  ? "%s:%s - Previously: " + c.name + " %s"
                  : "%s:%s - %s",
                r.type,
                i,
                "blockedRepresentations=" + Ht(r.blockedRepresentations),
              )
            : l,
        ),
        n.push(
          r.type +
            ":" +
            ((s = r.targetRepresentationId) != null
              ? s
              : "no_target_representation") +
            ":blockedRepresentations+" +
            i +
            ":" +
            l.name,
        ),
        Pn(
          e,
          n,
          babelHelpers.extends({}, r, {
            blockedRepresentations: o(
              "VideoPlayerNextgendashStateMachine",
            ).skipAutoDisposeInsideThisObject(
              babelHelpers.extends(
                {},
                r.blockedRepresentations,
                ((u = {}), (u[i] = l), u),
              ),
            ),
          }),
          a,
          l,
        )
      );
    }
    function Mn(e, t, n, r, a, i, l) {
      var s = n.appendState,
        u = s.pendingRemoveOperations,
        c = u[0],
        d = n.sourceBufferState;
      if (
        s.currSourceBufferOperation == null &&
        c != null &&
        c.operationState === "wait_start" &&
        d != null
      ) {
        if (e.config.reopenEndedMediaSourceOnRepresentationSwitch) {
          var m = e.host.mediaSourceCollectSnapshot(e, i);
          if (
            m.readyState === "ended" &&
            d.lastAppendedInitBuffer != null &&
            s.appendChain != null
          ) {
            var p = a.representationId,
              _ = {
                appendInfo: {
                  appendInfoType: "init",
                  mimeCodecsParsed: d.sourceBufferMimeCodecsParsed,
                  representationId: s.appendChain.representationId,
                },
                buffer: d.lastAppendedInitBuffer,
                operationState: "wait_start",
                operationTiming: { created: e.host.clock() },
                operationType: "append_operation",
              };
            return (
              r.push(
                n.type + ":" + p + ":reopenEndedMediaSource:queuedInitAppend",
              ),
              {
                appendState: o(
                  "VideoPlayerNextgendashStateMachine",
                ).skipAutoDisposeInsideThisObject(
                  babelHelpers.extends({}, s, {
                    pendingAppendOperations: [_].concat(
                      s.pendingAppendOperations,
                    ),
                  }),
                ),
              }
            );
          }
        }
        var f = a.representationId,
          g = c.removeRange,
          h = e.host.mediaSourceGetDuration(e, i);
        h !== "NOT_A_NUMBER" &&
          c.removeRange[0] > h &&
          (c = babelHelpers.extends({}, c, {
            removeRange: [0, c.removeRange[1]],
          }));
        var y = {
          appendState: o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(
            babelHelpers.extends({}, s, {
              currSourceBufferOperation: c,
              pendingRemoveOperations: u.slice(1),
            }),
          ),
        };
        r.push(
          n.type +
            ":" +
            f +
            ":pendingRemoveOperations:currSourceBufferOperation:" +
            o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(
              c.removeRange,
            ) +
            (c.removeRange !== g
              ? ":adjustedFrom=" +
                o("VideoPlayerNextgendashMediaUtils").debugStringifyTimeRange(g)
              : ""),
        );
        var C = void 0;
        try {
          var b = Xt(
            e,
            t,
            {
              appendState: y.appendState,
              manifestRepresentationsCount: n.manifestRepresentationsCount,
              targetRepresentationId: n.targetRepresentationId,
              type: n.type,
            },
            r,
            {
              debugStreamType: n.type,
              sourceBuffer: d.sourceBuffer,
              sourceBufferEventType: "_started",
              type: "_source_buffer_event",
            },
            e.host.clock(),
            l,
            function () {
              return Kt(e, d);
            },
          );
          (b != null && (y = babelHelpers.extends({}, y, b)),
            e.host.sourceBufferRemove(e, i, d.sourceBuffer, {
              mimeCodecsParsed: a.mimeCodecsParsed,
              removeRange: c.removeRange,
              representationId: f,
              type: n.type,
            }));
        } catch (a) {
          if (
            ((C = o("nextgendasherr").nextgendasherrFromCause(
              e,
              a,
              "VideoPlayerNextgendashPlaybackLoopSourceBufferRemoveException",
            )),
            C.name ===
              "VideoPlayerNextgendashPlaybackLoopSourceBufferRemoveException/HostAPISourceBufferRemoveNoopNothingBuffered")
          ) {
            C = void 0;
            var v = Xt(
              e,
              t,
              {
                appendState: y.appendState,
                manifestRepresentationsCount: n.manifestRepresentationsCount,
                targetRepresentationId: n.targetRepresentationId,
                type: n.type,
              },
              r,
              {
                debugStreamType: n.type,
                sourceBuffer: d.sourceBuffer,
                sourceBufferEventType: "_finished",
                type: "_source_buffer_event",
              },
              e.host.clock(),
              l,
              function () {
                return Kt(e, d);
              },
            );
            v != null && (y = babelHelpers.extends({}, y, v));
          }
        }
        if (C != null) {
          var S = Xt(
            e,
            t,
            {
              appendState: y.appendState,
              manifestRepresentationsCount: n.manifestRepresentationsCount,
              targetRepresentationId: n.targetRepresentationId,
              type: n.type,
            },
            r,
            {
              debugStreamType: n.type,
              exception: C,
              sourceBuffer: d.sourceBuffer,
              sourceBufferEventType: "_exception",
              type: "_source_buffer_event",
            },
            e.host.clock(),
            l,
            function () {
              return Kt(e, d);
            },
          );
          S != null && (y = babelHelpers.extends({}, y, S));
        }
        return y;
      }
      return null;
    }
    function wn(e, t, n, r, a, i, l, s) {
      var u = n.appendState,
        c = u.pendingRemoveOperations,
        d = u.pendingAppendOperations,
        m = d[0],
        p = n.sourceBufferState,
        _ = a.representationId,
        f = !1;
      if (
        e.config.reopenEndedMediaSourceOnRepresentationSwitch &&
        c.length > 0 &&
        m != null &&
        m.appendInfo.appendInfoType === "init"
      ) {
        var g = e.host.mediaSourceCollectSnapshot(e, l);
        g.readyState === "ended" && (f = !0);
      }
      if (
        u.currSourceBufferOperation == null &&
        (c.length <= 0 || f) &&
        m != null &&
        m.operationState === "wait_start" &&
        p != null
      ) {
        var h,
          y = m.appendInfo;
        if (
          y.appendInfoType !== "init" &&
          ((h = u.appendChain) == null ? void 0 : h.representationId) !==
            y.representationId
        ) {
          var C;
          throw o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashPlaybackLoopDataRepresentationIdMismatchesLastInit",
            "%s: Dequeued append operation appendInfoType %s representationId %s mismatches last init segment representationId %s, targetRepresentationId %s",
            n.type,
            y.appendInfoType,
            y.representationId,
            (C = u.appendChain) == null ? void 0 : C.representationId,
            _,
          );
        }
        var b = {
          appendState: o(
            "VideoPlayerNextgendashStateMachine",
          ).skipAutoDisposeInsideThisObject(
            babelHelpers.extends({}, n.appendState, {
              currSourceBufferOperation: m,
              pendingAppendOperations: d.slice(1),
            }),
          ),
          sourceBufferState: p,
        };
        if (
          (r.push(
            n.type +
              ":" +
              _ +
              ":pendingAppendOperations:currSourceBufferOperation:" +
              qt(m.appendInfo),
          ),
          y.appendInfoType === "data" && y.dataByteRangeLength === 0)
        ) {
          var v = Xt(
            e,
            t,
            {
              appendState: b.appendState,
              manifestRepresentationsCount: n.manifestRepresentationsCount,
              targetRepresentationId: n.targetRepresentationId,
              type: n.type,
            },
            r,
            {
              debugStreamType: n.type,
              sourceBuffer: p.sourceBuffer,
              sourceBufferEventType: "_finished",
              type: "_source_buffer_event",
            },
            e.host.clock(),
            i,
            function () {
              return Kt(e, p);
            },
          );
          v != null && (b = babelHelpers.extends({}, b, v));
        } else {
          var S;
          try {
            var R = Xt(
              e,
              t,
              {
                appendState: b.appendState,
                manifestRepresentationsCount: n.manifestRepresentationsCount,
                targetRepresentationId: n.targetRepresentationId,
                type: n.type,
              },
              r,
              {
                debugStreamType: n.type,
                sourceBuffer: p.sourceBuffer,
                sourceBufferEventType: "_started",
                type: "_source_buffer_event",
              },
              e.host.clock(),
              i,
              function () {
                return Kt(e, p);
              },
            );
            (R != null && (b = babelHelpers.extends({}, b, R)),
              y.appendInfoType === "init" &&
                (r.push(
                  n.type +
                    ":" +
                    _ +
                    ":abort:MSEbefore=" +
                    Qt(e.host.mediaSourceCollectSnapshot(e, l)),
                ),
                e.host.sourceBufferAbort(e, l, p.sourceBuffer, {
                  mimeCodecsParsed: y.mimeCodecsParsed,
                  representationId: y.representationId,
                  type: n.type,
                })));
            var L = y.mimeCodecsParsed,
              E = p.sourceBufferMimeCodecsParsed,
              k = L.contentType !== E.contentType,
              I = L.containerType !== E.containerType,
              T = L.codecFamily !== E.codecFamily;
            ((k || I || T) &&
              (r.push(
                n.type +
                  ":" +
                  _ +
                  ":sourceBufferState:changeType:" +
                  o(
                    "VideoPlayerNextgendashMediaUtils",
                  ).debugStringifyMimeCodecs(p.sourceBufferMimeCodecsParsed) +
                  "-->" +
                  o(
                    "VideoPlayerNextgendashMediaUtils",
                  ).debugStringifyMimeCodecs(y.mimeCodecsParsed) +
                  ":MSEbefore=" +
                  Qt(e.host.mediaSourceCollectSnapshot(e, l)),
              ),
              e.host.sourceBufferChangeType(e, p.sourceBuffer, {
                mimeCodecsParsed: y.mimeCodecsParsed,
                mimeCodecsParsedBeforeChangeType:
                  p.sourceBufferMimeCodecsParsed,
                representationId: y.representationId,
                type: n.type,
              }),
              (p = babelHelpers.extends({}, p, {
                sourceBufferMimeCodecsParsed: y.mimeCodecsParsed,
              })),
              (b = babelHelpers.extends({}, b, { sourceBufferState: p }))),
              r.push(
                n.type +
                  ":" +
                  _ +
                  ":append:MSEbefore=" +
                  Qt(e.host.mediaSourceCollectSnapshot(e, l)),
              ));
            var D = babelHelpers.extends(
                {
                  mimeCodecsParsed: y.mimeCodecsParsed,
                  representationId: y.representationId,
                  type: n.type,
                },
                e.config.mediaSinkType === "MSE_TRACK_REUSE"
                  ? {
                      height: a.type === "video" ? a.height : void 0,
                      isInitializationSegment: y.appendInfoType === "init",
                      mediaTimeRange:
                        y.appendInfoType === "data"
                          ? y.segment.mediaTimeRange
                          : void 0,
                      width: a.type === "video" ? a.width : void 0,
                    }
                  : {},
              ),
              x = m.buffer;
            if (x instanceof Uint8Array) {
              if (e.config.mp4InspectorCaptureSessionId != null)
                try {
                  s == null || s(x, D);
                } catch (e) {}
              e.host.sourceBufferAppendBuffer(e, l, p.sourceBuffer, x, D);
            } else {
              var $ = e.host.sourceBufferAppendNativeBody;
              if ($ == null)
                throw o("nextgendasherr").nextgendasherr(
                  e,
                  "VideoPlayerNextgendashPlaybackLoopNativeAppendUnavailable",
                );
              $(e, l, p.sourceBuffer, x, D);
            }
            y.appendInfoType === "init" &&
              m.buffer instanceof Uint8Array &&
              e.config.reopenEndedMediaSourceOnRepresentationSwitch &&
              ((p = babelHelpers.extends({}, p, {
                lastAppendedInitBuffer: m.buffer,
              })),
              (b = babelHelpers.extends({}, b, { sourceBufferState: p })));
          } catch (a) {
            var P =
              e.config.enableQuotaExceededRecovery &&
              a instanceof Error &&
              (a.name === F ||
                (e.config.enableQuotaExceededRecoveryForCompositeErrors &&
                  O.test(a.name)));
            if (P) {
              t(
                o("nextgendasherr").nextgendasherrFromCause(
                  e,
                  a,
                  "VideoPlayerNextgendashPlaybackLoopSourceBufferAppendQuotaExceededRecovery",
                ),
              );
              var N = e.host.clock(),
                M = Math.max(
                  0,
                  n.quotaExceededBufferTargetRatio -
                    e.config.quotaExceededBufferTargetPenalty,
                ),
                w = [0, Math.max(0, i)];
              return (
                r.push(
                  n.type +
                    ":quotaExceededRecovery:ratio=" +
                    M.toFixed(2) +
                    ":clearBuffer:0-" +
                    i.toFixed(2),
                ),
                (b = {
                  appendState: o(
                    "VideoPlayerNextgendashStateMachine",
                  ).skipAutoDisposeInsideThisObject(
                    babelHelpers.extends({}, n.appendState, {
                      currSourceBufferOperation: null,
                      pendingAppendOperations: [],
                      pendingRemoveOperations: [].concat(
                        n.appendState.pendingRemoveOperations,
                        [
                          {
                            operationState: "wait_start",
                            operationTiming: { created: N },
                            operationType: "remove_operation",
                            removeRange: w,
                          },
                        ],
                      ),
                    }),
                  ),
                  quotaExceededBufferTargetRatio: M,
                  sourceBufferState: p,
                }),
                b
              );
            }
            S = o("nextgendasherr").nextgendasherrFromCause(
              e,
              a,
              "VideoPlayerNextgendashPlaybackLoopSourceBufferAppendException",
            );
          }
          if (S != null) {
            var A = Xt(
              e,
              t,
              {
                appendState: b.appendState,
                manifestRepresentationsCount: n.manifestRepresentationsCount,
                targetRepresentationId: n.targetRepresentationId,
                type: n.type,
              },
              r,
              {
                debugStreamType: n.type,
                exception: S,
                sourceBuffer: p.sourceBuffer,
                sourceBufferEventType: "_exception",
                type: "_source_buffer_event",
              },
              e.host.clock(),
              i,
              function () {
                return Kt(e, p);
              },
            );
            A != null && (b = babelHelpers.extends({}, b, A));
          }
        }
        return b;
      }
      return null;
    }
    ((l.internal_shouldWaitForTrackReuseCompleteSegment = b),
      (l.internal_canProcessStreamsWhileRecovering = v),
      (l.internal_getMediaErrorRecoveryAttemptsCap = H),
      (l.internal_predictPlayhead = G),
      (l.internal_getPlayheadTimeSec = z),
      (l.originalMediaVariant = Q),
      (l.internal_shouldResetLiveRecoveryAttempts = J),
      (l.internal_isSourceBufferOperationTimedOut = Z),
      (l.VideoPlayerNextgendashPlaybackLoopSM = ne),
      (l.internal_substituteParamsInSegmentURLTemplate = re),
      (l.internal_makeSegmentTemplateRelativeURL = oe),
      (l.internal_prioritizeFetchDemands = ae),
      (l.internal_evictFetchDemandsByFetchState = le),
      (l.internal_isInitURLRefreshedSeparately = ce),
      (l.internal_isRequestInfoArgsExpiredOrSoonExpiring = de),
      (l.internal_getNoMediaElementBufferAheadTargetSec = pe),
      (l.internal_getLiveABRTailSwitchAnchorTimeSec = _e),
      (l.internal_isLiveAppendChainAheadOfPlayheadCoveredByBuffer = fe),
      (l.internal_isPlayheadCoveredByBufferAheadOfAppendChainTail = ge),
      (l.internal_canLiveABRTailSwitchAppendAtBufferedTail = ye),
      (l.internal_computeABRVolatility = be),
      (l.internal_computeNetworkVolatility = ve),
      (l.internal_updateBandwidthVolatilitySamples = Se),
      (l.internal_computeBandwidthTrend = Re),
      (l.internal_evaluateSidxPrefetchTarget = Le),
      (l.internal_startFetchRequestsForFetchDemands = Ee),
      (l.internal_fulfillFetchDemands = ke),
      (l.internal_clampObserveAndActDelayMs = De),
      (l.internal_coalesceAdjacentDebugLogLines = Ne),
      (l.internal_getEndOfStreamCheckpointSec = we),
      (l.internal_groupSegmentsToFetch = Xe),
      (l.internal_makeSegmentFetchKeyIdPart = rt),
      (l.internal_isSameSegmentIdentity = ot),
      (l.internal_classifyLiveRetryableFetchError = it),
      (l.internal_shouldRetryLiveSegmentAfterFetchFailure = lt),
      (l.internal_getLiveRepresentationsToUnblockAfterOutage = st),
      (l.internal_withLiveOutageFailedRepresentation = ut),
      (l.internal_isLiveOutageStreamWide = ct),
      (l.internal_isEmptyCompletePredictiveSegmentFetch = mt),
      (l.internal_getConfirmedSidxLiveEdgeTimeSec = pt),
      (l.internal_getLiveSeekableRangeEndSec = _t),
      (l.internal_getStreamDrainedConfirmedTailEndSec = ft),
      (l.internal_updateLiveEndedByStallState = gt),
      (l.internal_isLiveUpswitchHeldAfterSlowFetch = vt),
      (l.internal_findSlowLiveSegmentFetch = St),
      (l.internal_selectLiveSlowFetchDownswitchRepresentation = Rt),
      (l.internal_isABRBandwidthDiagnosticsFallbackEnabled = Lt),
      (l.internal_getBufferedAheadSecForPlayhead = Et),
      (l.internal_getBackBufferRemoveEndSec = kt),
      (l.internal_isLiveEdgeRefetchSuspended = It),
      (l.internal_shouldRefetchAtLiveEdge = Tt),
      (l.internal_computeSeekPrerollAudioAnchorSec = Dt),
      (l.internal_computePairedRefetchAnchorSec = xt),
      (l.internal_addBoundedWorkaroundForSegmentBufferedInsufficiently = $t),
      (l.makeSegmentFetchDataKey = Pt),
      (l.internal_makeGroupOfSegmentsFetchDemand = Mt),
      (l.findDataForDataKey = wt),
      (l.debugPrepareFetchDemands = Ot),
      (l.internal_handleSourceBufferEvent = Xt),
      (l.internal_updateSourceBufferRangesAnnotated = Yt),
      (l.internal_filterVideoRepresentationsByVariant = en),
      (l.internal_filterAudioRepresentationsByVariant = nn),
      (l.internal_selectTargetVideoRepresentation = on),
      (l.internal_selectTargetAudioRepresentation = sn),
      (l.internal_checkRangeBufferedWithoutGap = dn),
      (l.internal_isSegmentBeforeAppendAnchor = pn),
      (l.internal_makeSidxFromSegmentTemplate = _n),
      (l.internal_mergeLiveSidx = fn),
      (l.internal_finalizeLiveSidxAtStaticFlip = gn),
      (l.internal_trimSidxToLiveLookbackBuffer = hn),
      (l.internal_getSegmentTemplateLiveEdgeMediaTimeSec = yn),
      (l.internal_canExtendPredictiveChainFromTail = Cn),
      (l.internal_getNextPredictiveTemplateNumber = bn),
      (l.internal_addPredictedURLNumbersToSidx = vn),
      (l.internal_isListedSegmentFetchedThroughPredictedURL = Sn),
      (l.internal_keepFetchDemandsAfterListedSegmentFallback = Rn),
      (l.internal_isFetchRetryingAfterFailedAttempt = Ln),
      (l.internal_removePredictedURLNumbersFromSidx = En),
      (l.internal_addPredictiveSegmentsToSidx = kn),
      (l.internal_validateAndNormalizeSidx = In),
      (l.internal_updateAppendChainIfNeededBasedOnPlayheadAndBufferedRanges =
        Dn),
      (l.internal_selectDataChunksToAppend = xn),
      (l.internal_combineDataChunksIntoContiguousBuffer = $n),
      (l.internal_blockRepresentationInStream = Nn),
      (l.internal_startPendingRemoveOperation = Mn),
      (l.internal_startPendingAppendOperation = wn));
  },
  98,
);
