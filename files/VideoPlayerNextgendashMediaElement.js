__d(
  "VideoPlayerNextgendashMediaElement",
  [
    "VideoPlayerNextgendashMediaUtils",
    "VideoPlayerNextgendashQPL",
    "VideoPlayerNextgendashStateMachine",
    "deepEquals",
    "nextgendasherr",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["currentTime", "seeking"],
      s = ["currentTime", "seeking"],
      u = 200,
      c = new Set([
        "durationchange",
        "play",
        "playing",
        "seeked",
        "seeking",
        "waiting",
      ]);
    function d(e, t, n) {
      return (
        e.some(function (e) {
          return e[0] <= t && t >= e[1] - n && t <= e[1];
        }) &&
        e.some(function (e) {
          return e[0] > t;
        })
      );
    }
    function m(e) {
      var t = e.bufferedRangeCount,
        n = e.ended,
        r = e.frozenMs,
        o = e.hasError,
        a = e.isLivePlayback,
        i = e.paused,
        l = e.seeking,
        s = e.thresholdMs;
      return a && s > 0 && l && !o && !i && !n && t > 0 && r >= s;
    }
    var p = 0.5;
    function _(e, t, n) {
      return e ? n : t;
    }
    function f(e) {
      return e > p;
    }
    var g = 0.02;
    function h(e) {
      var t = e.isLivePlayback,
        n = e.lastNudgeTargetSec,
        r = e.nudged,
        o = e.playheadSec,
        a = e.playheadSecPrev,
        i = e.prevNudges;
      return r
        ? i + 1
        : o === a || (t && n != null && Math.abs(o - n) <= g)
          ? i
          : 0;
    }
    function y(e, t) {
      return e.some(function (e) {
        return o("VideoPlayerNextgendashMediaUtils").isWithinRange(e, t, 0);
      });
    }
    var C = o("VideoPlayerNextgendashStateMachine").defineStateMachine(
      null,
      function () {
        return {
          consecutiveNudges: 0,
          enteredBufferingFromPlayback: !1,
          isBuffering: !1,
          isBufferingInitial: !0,
          lastBufferingEndPerfMs: null,
          lastNonZeroNonErrorCurrentTimeSec: null,
          lastPlayheadSyncPerfMs: null,
          lastStallNudgeTargetSec: null,
          mediaElement: null,
          mediaElementSnapshot: null,
          mediaElementSnapshotBeforeErrorOccurred: null,
          mediaElementSnapshotClock: null,
          mediaElementUnsubscribe: null,
          mediaSource: null,
          mediaSourceHandle: null,
          mediaSourceIndex: null,
          playheadLastMovedClock: null,
          playheadLastObserved: null,
          playheadWatchdogTimer: null,
          state: "idle",
        };
      },
      function (t) {
        var n = t.args,
          a = n.getWorkaroundForSegmentBufferedInsufficientlyMediaTimeRanges,
          i = n.logPlayerWarning,
          l = n.onBufferingChanged,
          d = n.onDeliberateDetachForUnmount,
          m = n.onMediaSourceAttachedChanged,
          p = n.onRequestRecoveryFromSourceReset,
          _ = t.env,
          f = t.event,
          g = t.eventClock,
          h = t.sendToSelf,
          y = t.state,
          C = t.thisName,
          S = t.thisSm,
          R = function () {
            h({ type: "_playhead_watchdog" });
          },
          L = function (t, n, r) {
            var e = y.mediaElement;
            if (e != null) {
              if (_.config.disableBufferGapSkipping) {
                i(
                  o("nextgendasherr").nextgendasherr(
                    _,
                    "VideoPlayerNextgendashMediaElementBufferGapSkipDisabled",
                    "Buffers: %s, playhead: %s, would have skipped to: %s, reason: %s",
                    JSON.stringify(n.buffered),
                    n.currentTime,
                    t,
                    r,
                  ),
                );
                return;
              }
              _.host.mediaElementSetPlayhead(_, e, t);
              var a = t - n.currentTime;
              a >= _.config.gapSkipMinLogThresholdSec &&
                i(
                  o("nextgendasherr").nextgendasherr(
                    _,
                    "VideoPlayerNextgendashMediaElementSkippedBufferGap",
                    "Buffers: %s, playhead: %s, skipped to: %s, reason: %s",
                    JSON.stringify(n.buffered),
                    n.currentTime,
                    t,
                    r,
                  ),
                );
            }
          };
        switch (y.state) {
          case "idle":
            switch (f.type) {
              case "__enter":
                return;
              case "__exception":
                return;
              case "__dispose":
                return;
              case "update_media_element": {
                var E,
                  k = y.mediaElement,
                  I = y.mediaElementUnsubscribe,
                  T = (E = f.mediaElement) != null ? E : null;
                if (T === k) {
                  var D = y.mediaSourceIndex;
                  if (
                    T !== null &&
                    D !== null &&
                    (y.mediaSourceHandle !== null || y.mediaSource !== null)
                  ) {
                    var x = _.host.mediaElementCollectSnapshot(_, T);
                    if (
                      !x.mediaSourceAttached &&
                      (_.host.mediaElementIsSourceAttachPending == null
                        ? void 0
                        : _.host.mediaElementIsSourceAttachPending(_, T)) !== !0
                    ) {
                      (i(
                        o("nextgendasherr").nextgendasherr(
                          _,
                          "VideoPlayerNextgendashMediaElementRequestingSourceRecoveryFromSourceReset",
                        ),
                      ),
                        p(D));
                      return;
                    }
                  }
                  _.logging.log(_, {
                    format:
                      "[" +
                      C +
                      "] Ignored " +
                      f.type +
                      " with the same mediaElement=%s",
                    params: [k],
                    type: "generic_info",
                  });
                  return;
                } else {
                  (I && I(),
                    k != null &&
                      (_.config.enableSkipRecoveryOnDeliberateDetach &&
                        T == null &&
                        y.mediaSourceIndex != null &&
                        (y.mediaSourceHandle !== null ||
                          y.mediaSource !== null) &&
                        d(y.mediaSourceIndex),
                      _.host.mediaElementSetSource(_, k, null)));
                  var $ = null;
                  if (T != null) {
                    $ = _.host.mediaElementSubscribe(
                      _,
                      T,
                      [
                        "durationchange",
                        "ended",
                        "error",
                        "pause",
                        "play",
                        "playing",
                        "progress",
                        "ratechange",
                        "seeked",
                        "seeking",
                        "timeupdate",
                        "volumechange",
                        "waiting",
                      ],
                      function (t) {
                        var n = t.domEventAdjustedClock,
                          a = t.domEventType,
                          i = t.eventTarget;
                        if (
                          (_.config.isLivePlayback &&
                            c.has(a) &&
                            o("VideoPlayerNextgendashQPL")
                              .qplStartPlayingApi(_)
                              .point(
                                "media_" + a,
                                null,
                                o(
                                  "VideoPlayerNextgendashQPL",
                                ).qplTimestampFromClockstamp(_, n),
                              ),
                          _.config.playheadPredictIntervalMs > 0 &&
                            a === "timeupdate")
                        ) {
                          var l = S.state.lastPlayheadSyncPerfMs;
                          if (
                            l != null &&
                            _.host.clock().perfMs - l <
                              _.config.playheadPredictIntervalMs
                          )
                            return;
                        }
                        var u = _.host.mediaElementCollectSnapshot(_, i);
                        if (
                          _.config
                            .mediaElementSkipUpdateIfFullyBufferedAndOnlyPlayheadMoving
                        ) {
                          var d,
                            m = u != null ? u : {},
                            p = m.currentTime,
                            f = m.seeking,
                            g = babelHelpers.objectWithoutPropertiesLoose(m, e),
                            y =
                              (d = S.state.mediaElementSnapshot) != null
                                ? d
                                : {},
                            C = y.currentTime,
                            b = y.seeking,
                            v = babelHelpers.objectWithoutPropertiesLoose(y, s);
                          if (
                            r("deepEquals")(g, v) &&
                            o(
                              "VideoPlayerNextgendashMediaUtils",
                            ).isFullyBuffered(u)
                          )
                            return;
                        }
                        h({
                          domEventAdjustedClock: n,
                          domEventType: a,
                          mediaElementSnapshot: u,
                          type: "_media_element_event",
                        });
                      },
                    );
                    var P =
                      !_.config.skipPlayheadRestoreOnMediaElementChange &&
                      y.lastNonZeroNonErrorCurrentTimeSec != null &&
                      y.lastNonZeroNonErrorCurrentTimeSec !== 0;
                    y.mediaSourceHandle
                      ? _.host.mediaElementSetSource(
                          _,
                          T,
                          { mediaSourceHandle: y.mediaSourceHandle },
                          P
                            ? {
                                playheadMediaTimeSec:
                                  y.lastNonZeroNonErrorCurrentTimeSec,
                              }
                            : void 0,
                        )
                      : y.mediaSource
                        ? _.host.mediaElementSetSource(
                            _,
                            T,
                            { mediaSource: y.mediaSource },
                            P
                              ? {
                                  playheadMediaTimeSec:
                                    y.lastNonZeroNonErrorCurrentTimeSec,
                                }
                              : void 0,
                          )
                        : _.host.mediaElementSetSource(_, T, null);
                  }
                  var N =
                      T != null
                        ? _.host.mediaElementCollectSnapshot(_, T)
                        : null,
                    M = g;
                  return babelHelpers.extends(
                    {},
                    v(_.config, y, g, N, null, l),
                    b(_, y, R, a, L, m, N, M, f.type),
                    { mediaElement: T, mediaElementUnsubscribe: $ },
                  );
                }
              }
              case "update_media_source": {
                var w,
                  A,
                  F,
                  O = y.mediaElement;
                if (O != null) {
                  var B =
                    !_.config.skipPlayheadRestoreOnMediaElementChange &&
                    y.lastNonZeroNonErrorCurrentTimeSec != null &&
                    y.lastNonZeroNonErrorCurrentTimeSec !== 0;
                  f.mediaSourceHandle
                    ? _.host.mediaElementSetSource(
                        _,
                        O,
                        { mediaSourceHandle: f.mediaSourceHandle },
                        B
                          ? {
                              playheadMediaTimeSec:
                                y.lastNonZeroNonErrorCurrentTimeSec,
                            }
                          : void 0,
                      )
                    : f.mediaSource
                      ? _.host.mediaElementSetSource(
                          _,
                          O,
                          { mediaSource: f.mediaSource },
                          B
                            ? {
                                playheadMediaTimeSec:
                                  y.lastNonZeroNonErrorCurrentTimeSec,
                              }
                            : void 0,
                        )
                      : _.host.mediaElementSetSource(_, O, null);
                }
                var W =
                    y.mediaElement != null
                      ? _.host.mediaElementCollectSnapshot(_, y.mediaElement)
                      : null,
                  q = g;
                return babelHelpers.extends(
                  {},
                  v(_.config, y, g, W, null, l),
                  b(_, y, R, a, L, m, W, q, f.type),
                  {
                    mediaSource: (w = f.mediaSource) != null ? w : null,
                    mediaSourceHandle:
                      (A = f.mediaSourceHandle) != null ? A : null,
                    mediaSourceIndex:
                      (F = f.mediaSourceIndex) != null ? F : null,
                  },
                );
              }
              case "_media_element_event": {
                var U,
                  V,
                  H =
                    (U = _.config
                      .mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves
                      ? (V = y.playheadLastObserved) == null
                        ? void 0
                        : V.clock
                      : null) != null
                      ? U
                      : y.mediaElementSnapshotClock;
                if (H != null && f.domEventAdjustedClock.unixMs <= H.unixMs)
                  return;
                var G = f.mediaElementSnapshot,
                  z = f.domEventAdjustedClock;
                return babelHelpers.extends(
                  {},
                  v(_.config, y, g, G, f, l),
                  b(_, y, R, a, L, m, G, z, f.type + ":" + f.domEventType),
                  { lastPlayheadSyncPerfMs: g.perfMs },
                );
              }
              case "_playhead_watchdog": {
                var j = y.mediaElement,
                  K = y.mediaElementSnapshot,
                  Q = y.mediaElementSnapshotClock,
                  X = y.playheadLastObserved;
                if (
                  _.config
                    .mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves &&
                  _.config.playheadPredictIntervalMs > 0 &&
                  _.config.mediaSinkType !== "WEBCODECS" &&
                  j != null &&
                  X != null &&
                  K != null &&
                  Q != null &&
                  K.error == null &&
                  !K.paused &&
                  !K.seeking &&
                  !K.ended &&
                  K.buffered.length > 0 &&
                  K.readyState >= 3 &&
                  !y.isBuffering &&
                  !y.isBufferingInitial &&
                  g.perfMs - Q.perfMs + u < _.config.playheadPredictIntervalMs
                ) {
                  var Y = _.host.mediaElementCollectOnlyPlayheadMediaTimeSec(
                    _,
                    j,
                  );
                  if (Number.isFinite(Y) && Y !== X.mediaTimeSec)
                    return (
                      y.playheadWatchdogTimer != null &&
                        _.host.timers.clearTimeout(y.playheadWatchdogTimer),
                      babelHelpers.extends({}, y, {
                        consecutiveNudges: 0,
                        lastNonZeroNonErrorCurrentTimeSec:
                          Y !== 0 ? Y : y.lastNonZeroNonErrorCurrentTimeSec,
                        playheadLastMovedClock: g,
                        playheadLastObserved: { clock: g, mediaTimeSec: Y },
                        playheadWatchdogTimer: _.host.timers.setTimeout(R, u),
                      })
                    );
                }
                var J =
                    j != null ? _.host.mediaElementCollectSnapshot(_, j) : null,
                  Z = g;
                return babelHelpers.extends(
                  {},
                  v(_.config, y, g, J, null, l),
                  b(_, y, R, a, L, m, J, Z, f.type),
                  {
                    lastPlayheadSyncPerfMs: _.config
                      .mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves
                      ? g.perfMs
                      : y.lastPlayheadSyncPerfMs,
                  },
                );
              }
              default:
                f.type;
                return;
            }
          case "__disposed__":
            switch (f.type) {
              case "__enter": {
                var ee = f.prevState,
                  te = ee.mediaElement,
                  ne = ee.mediaElementUnsubscribe,
                  re = ee.playheadWatchdogTimer;
                (_.config.enableDisposalResourceCleanup &&
                  re != null &&
                  _.host.timers.clearTimeout(re),
                  ne && ne(),
                  te != null && _.host.mediaElementSetSource(_, te, null));
                return;
              }
              default:
                return;
            }
          default:
            y.state;
        }
      },
    );
    function b(e, t, n, r, a, i, l, s, c) {
      var p,
        g,
        C,
        b,
        v,
        R,
        L = t.mediaElement,
        E = t.mediaElementSnapshot,
        k = t.playheadLastMovedClock,
        I = t.playheadLastObserved,
        T = t.playheadWatchdogTimer;
      T != null && e.host.timers.clearTimeout(T);
      var D = (p = l == null ? void 0 : l.currentTime) != null ? p : 0,
        x =
          (g =
            (C = e.config
              .mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves
              ? I == null
                ? void 0
                : I.mediaTimeSec
              : null) != null
              ? C
              : E == null
                ? void 0
                : E.currentTime) != null
            ? g
            : 0,
        $ = 200,
        P =
          e.config.isLivePlayback && e.config.liveGapSkipStallThresholdMs > 0
            ? e.config.liveGapSkipStallThresholdMs
            : $,
        N = D === x,
        M =
          l != null &&
          l.error == null &&
          !l.seeking &&
          !l.paused &&
          !l.ended &&
          l.buffered.length > 0,
        w = e.config.mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves
          ? I != null
          : E != null,
        A = D !== x || (l != null && !w) ? s : null,
        F = null,
        O = r(),
        B =
          l != null &&
          !l.buffered.some(function (t) {
            return S(t, D, e.config.bufferedRangeStartToleranceSec);
          }),
        W =
          e.config.isLivePlayback &&
          e.config.liveGapSkipStuckAtRangeEndToleranceSec > 0 &&
          l != null &&
          d(l.buffered, D, e.config.liveGapSkipStuckAtRangeEndToleranceSec),
        q =
          l != null &&
          k != null &&
          m({
            bufferedRangeCount: l.buffered.length,
            ended: l.ended,
            frozenMs: s.perfMs - k.perfMs,
            hasError: l.error != null,
            isLivePlayback: e.config.isLivePlayback,
            paused: l.paused,
            seeking: l.seeking,
            thresholdMs: e.config.liveGapSkipStuckSeekRecoveryMs,
          });
      if (
        L != null &&
        l != null &&
        O != null &&
        N &&
        k != null &&
        s.perfMs - k.perfMs >= P &&
        (M || q) &&
        (B || W) &&
        (O.some(function (e) {
          return o("VideoPlayerNextgendashMediaUtils").isWithinRange(e, D, 0);
        }) ||
          (e.config.isLivePlayback &&
            l.buffered.some(function (e) {
              return e[0] > D;
            })))
      ) {
        var U,
          V =
            (U = l.buffered.find(function (e) {
              return e[0] > D;
            })) == null
              ? void 0
              : U[0];
        V != null &&
          (F = { reason: c + ":SegmentBufferedInsufficiently", timeSec: V });
      }
      var H = 500,
        G = null,
        z =
          l == null
            ? void 0
            : l.buffered.find(function (e) {
                return o("VideoPlayerNextgendashMediaUtils").isWithinRange(
                  e,
                  D,
                  0,
                );
              }),
        j = z != null ? z[1] - D : 0,
        K =
          e.config.isLivePlayback &&
          (l == null ? void 0 : l.playbackRate) === 0;
      if (
        F == null &&
        _(
          e.config.isLivePlayback,
          e.config.playheadStallRecoveryEnabled,
          e.config.livePlayheadStallRecoveryEnabled,
        ) &&
        L != null &&
        l != null &&
        N &&
        k != null &&
        s.perfMs - k.perfMs >= H &&
        M &&
        l.readyState >= 4 &&
        l.buffered.some(function (e) {
          return o("VideoPlayerNextgendashMediaUtils").isWithinRange(e, D, 0);
        }) &&
        (!e.config.isLivePlayback || f(j)) &&
        !K
      ) {
        var Q =
          t.consecutiveNudges === 0
            ? 0.01
            : t.consecutiveNudges === 1
              ? 0.1
              : 0.5;
        ((F = {
          reason: c + ":StallRecoveryNudge:attempt" + (t.consecutiveNudges + 1),
          timeSec: D + Q,
        }),
          (G = F.timeSec));
      }
      var X = 3e3,
        Y = D + 0.1;
      (F == null &&
        (e.config.segmentStallRecoveryEnabled ||
          (e.config.isLivePlayback && e.config.liveStallRecoveryEnabled)) &&
        L != null &&
        l != null &&
        N &&
        k != null &&
        s.perfMs - k.perfMs >= X &&
        M &&
        l.readyState < 4 &&
        !K &&
        t.lastNonZeroNonErrorCurrentTimeSec != null &&
        y(l.buffered, Y) &&
        (F = { reason: c + ":SegmentStallRecovery", timeSec: Y }),
        F != null && l != null && a(F.timeSec, l, F.reason));
      var J = h({
          isLivePlayback: e.config.isLivePlayback,
          lastNudgeTargetSec: t.lastStallNudgeTargetSec,
          nudged: F != null,
          playheadSec: D,
          playheadSecPrev: x,
          prevNudges: t.consecutiveNudges,
        }),
        Z = G != null ? G : J === 0 ? null : t.lastStallNudgeTargetSec,
        ee =
          e.config.mediaSinkType !== "WEBCODECS" &&
          (M ||
            (N &&
              ((l == null ? void 0 : l.seeking) === !0 ||
                (l == null ? void 0 : l.buffered.length) === 0)))
            ? e.host.timers.setTimeout(n, u)
            : null,
        te = (b = A != null ? A : k) != null ? b : null,
        ne = (v = l == null ? void 0 : l.mediaSourceAttached) != null ? v : !1,
        re = (R = E == null ? void 0 : E.mediaSourceAttached) != null ? R : !1;
      return (
        ne !== re &&
          e.workQueue.enqueueWork(function () {
            i(s, ne);
          }),
        {
          consecutiveNudges: J,
          lastNonZeroNonErrorCurrentTimeSec:
            l != null &&
            l.error == null &&
            l.currentTime != null &&
            l.currentTime !== 0
              ? l.currentTime
              : t.lastNonZeroNonErrorCurrentTimeSec,
          lastStallNudgeTargetSec: Z,
          mediaElementSnapshot: l,
          mediaElementSnapshotBeforeErrorOccurred:
            l == null || E == null
              ? t.mediaElementSnapshotBeforeErrorOccurred
              : E.error == null && l.error != null
                ? E
                : E.error != null && l.error == null
                  ? null
                  : t.mediaElementSnapshotBeforeErrorOccurred,
          mediaElementSnapshotClock: s,
          playheadLastMovedClock: te,
          playheadLastObserved:
            e.config.mediaElementSkipFullWatchdogSnapshotsWhilePlaybackMoves &&
            l != null
              ? { clock: s, mediaTimeSec: D }
              : null,
          playheadWatchdogTimer: ee,
        }
      );
    }
    function v(e, t, n, r, o, a) {
      var i = t.isBuffering,
        l = t.isBufferingInitial,
        s = t.lastBufferingEndPerfMs,
        u = t.enteredBufferingFromPlayback;
      if (t.isBuffering) {
        var c =
            e.isLivePlayback && e.liveBufferingEndBufferAheadSec > 0
              ? e.liveBufferingEndBufferAheadSec
              : e.bufferingEndBufferAheadSec,
          d =
            e.isLivePlayback && e.liveBufferingEndStartUnpauseBufferAheadSec > 0
              ? e.liveBufferingEndStartUnpauseBufferAheadSec
              : e.bufferingEndStartUnpauseBufferAheadSec,
          m = !t.enteredBufferingFromPlayback && d > 0 ? d : c,
          p =
            e.isLivePlayback && e.liveBufferingEndRecentStallBufferAheadSec > 0
              ? e.liveBufferingEndRecentStallBufferAheadSec
              : e.bufferingEndRecentStallBufferAheadSec,
          _ =
            e.isLivePlayback && e.liveBufferingEndRecentStallTimeoutMs > 0
              ? e.liveBufferingEndRecentStallTimeoutMs
              : e.bufferingEndRecentStallTimeoutMs;
        (p > 0 &&
          _ > 0 &&
          t.lastBufferingEndPerfMs != null &&
          n.perfMs - t.lastBufferingEndPerfMs < _ &&
          (m = p),
          (r == null ||
            r.paused ||
            R(r, m, e.bufferedRangeStartToleranceSec)) &&
            ((i = !1),
            (s = n.perfMs),
            l &&
              ((o == null ? void 0 : o.domEventType) === "play" ||
                (o == null ? void 0 : o.domEventType) === "playing" ||
                (r == null ? void 0 : r.paused) === !1) &&
              (l = !1)));
      } else
        r != null &&
          !r.paused &&
          !R(
            r,
            e.bufferingBeginBufferAheadSec,
            e.bufferedRangeStartToleranceSec,
          ) &&
          ((u =
            t.mediaElementSnapshot != null && !t.mediaElementSnapshot.paused),
          (i = !0));
      var f =
        !t.isBuffering && i
          ? "started"
          : t.isBuffering && !i
            ? "stopped"
            : null;
      if (f != null) {
        var g;
        a({
          changeDirection: f,
          domEventAdjustedClock:
            (g = o == null ? void 0 : o.domEventAdjustedClock) != null ? g : n,
          isInitial: t.isBufferingInitial,
        });
      }
      return babelHelpers.extends({}, t, {
        enteredBufferingFromPlayback: u,
        isBuffering: i,
        isBufferingInitial: l,
        lastBufferingEndPerfMs: s,
      });
    }
    function S(e, t, n) {
      return e[0] - n <= t && t <= e[1];
    }
    function R(e, t, n) {
      for (
        var r = 0.2,
          o = e.currentTime,
          a = e.duration,
          i = !e.seeking && e.readyState >= 2 ? n : 0,
          l = null,
          s = 0;
        s < e.buffered.length;
        s++
      ) {
        var u = e.buffered[s];
        if (S(u, o, i)) {
          l = u;
          break;
        }
      }
      var c =
        a !== "NOT_A_NUMBER" &&
        ((l != null && Math.abs(l[1] - a) <= r) || Math.abs(o - a) <= r);
      return c || (l != null && l[1] - Math.max(o, l[0]) > t);
    }
    ((l.internal_isPlayheadStuckAtBufferedRangeEndWithIslandAhead = d),
      (l.internal_isPlayheadStuckInRecoverySeek = m),
      (l.internal_shouldRunPlayheadStallRecovery = _),
      (l.internal_isLiveNudgeBufferPresent = f),
      (l.internal_getNextConsecutiveStallNudges = h),
      (l.internal_isNudgeTargetWithinBuffered = y),
      (l.VideoPlayerNextgendashMediaElementSM = C));
  },
  98,
);
