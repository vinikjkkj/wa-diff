__d(
  "VideoPlayerNextgendashABR",
  [
    "QualityScoreUtils",
    "SidneeAbrAlgorithm",
    "VideoPlayerNextgendashNetworkDiagnosticsUtils",
    "oz-player/utils/OzBufferingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = Object.freeze({ height: 500, width: 400 });
    function s(e, t, n, r, a, i) {
      var l = a === "csvqm";
      return e.map(function (e) {
        var a, s;
        if (i)
          s = l
            ? e.playbackResolutionCsvqmScoreCurveParsed
            : e.playbackResolutionMosScoreCurveParsed;
        else {
          var u = l
            ? e.playbackResolutionCsvqmScoreCurve
            : e.playbackResolutionMosScoreCurve;
          s = o("QualityScoreUtils").parseQualityScoreCurve(String(u));
        }
        var c =
          s != null
            ? o("QualityScoreUtils").calculateQualityScore(s, t, n, r)
            : 0;
        return {
          bandwidth: e.bandwidth,
          displayLabel: (a = e.qualityLabel) != null ? a : "",
          height: e.height,
          id: e.representationId,
          qualityScore: c,
          uploadQuality: 66,
          width: e.width,
        };
      });
    }
    function u(e, t) {
      var n = e.videoPreferredMinimumSmallestDimension,
        r = t;
      if (t.length > 0 && n > 0) {
        var o = t[0];
        ((r = t.filter(function (e) {
          var t = Math.min(e.width, e.height),
            r = Math.min(o.width, o.height);
          return (t > r && (o = e), t >= n);
        })),
          r.length === 0 && (r = [o]));
      }
      return r;
    }
    var c = 8e3;
    function d(e) {
      if (e.isLookAheadFromPlayhead) {
        var t = 2 * c;
        return {
          isAudioTrack: !1,
          playbackDurationInfo: {
            bufferDurationMs: e.bufferAheadMs,
            playbackPositionMs: e.lookAheadMs,
            videoDurationMs: t,
          },
          totalWindowDurationMs: e.lookAheadMs,
          unbufferedWindowDurationMs: e.lookAheadMs - e.bufferAheadMs,
        };
      }
      var n = e.playheadMediaTimeSec * 1e3,
        r = e.bufferAheadMs + n;
      return {
        isAudioTrack: !1,
        playbackDurationInfo: {
          bufferDurationMs: r,
          playbackPositionMs: n,
          videoDurationMs: e.mediaDurationWithFallbackMs,
        },
        totalWindowDurationMs: e.lookAheadMs,
        unbufferedWindowDurationMs: e.lookAheadMs - r,
      };
    }
    function m(t, n) {
      var r = t.width === 0 || t.height === 0;
      return n && r ? e : t;
    }
    function p(e, t) {
      var n,
        r,
        a,
        i,
        l = t.abrConfig,
        c = t.bandwidthDiagnostics,
        m = t.cacheQualityScoreInRepresentation,
        p = t.devicePixelRatio,
        _ = t.isDocumentHidden,
        f = t.isLookAheadFromPlayhead,
        g = f === void 0 ? !1 : f,
        h = t.mediaDurationSec,
        y = t.playerDimensions,
        C = t.playheadMediaTimeSec,
        b = t.prefetchResult,
        v = t.sourceBufferBufferedRangesSec,
        S = t.useSimpleBandwidthEstimate,
        R = u(l, e),
        L = l.sidneeConfig,
        E = R.every(function (e) {
          return e.playbackResolutionCsvqmScoreCurve != null;
        })
          ? "csvqm"
          : "mos",
        k = s(R, y, L.useDpr, p, E, m),
        I =
          h === "NOT_A_NUMBER" || isNaN(h) || !isFinite(h)
            ? L.defaultVideoDurationMs
            : h * 1e3,
        T =
          o("oz-player/utils/OzBufferingUtils").getBufferAheadFromCurrentTime(
            C,
            (n = v.map(function (e) {
              var t = e[0],
                n = e[1];
              return { endTime: n, startTime: t };
            })) != null
              ? n
              : [],
          ) * 1e3,
        D = d({
          bufferAheadMs: T,
          isLookAheadFromPlayhead: g,
          lookAheadMs: L.lookAheadMs,
          mediaDurationWithFallbackMs: I,
          playheadMediaTimeSec: C,
        }),
        x = o("SidneeAbrAlgorithm").sidneeAbrSelectQualityImpl(
          k,
          L,
          D,
          o(
            "VideoPlayerNextgendashNetworkDiagnosticsUtils",
          ).getBandwidthEstimateFn(c, S),
        ),
        $ =
          (r = R.find(function (e) {
            return e.representationId === x.chosenRepresentation.id;
          })) != null
            ? r
            : null,
        P = {
          bestRepresentationId:
            (a = $ == null ? void 0 : $.representationId) != null ? a : null,
          bestRepresentationIsPrefetched:
            (i =
              b == null
                ? void 0
                : b.prefetchedRepresentationIds.includes(
                    x.chosenRepresentation.id,
                  )) != null
              ? i
              : !1,
          hasMadeInitialDecision: !0,
          lastEvaluationReason: x.decisionReasonDetails,
        };
      return { bestRepresentation: $, nextABRState: P };
    }
    ((l.VIDEO_PLAYER_NEXTGENDASH_ABR_DEFAULT_PLAYER_DIMENSIONS = e),
      (l.filterVideoRepresentationsByVideoPreferredMinimumSmallestDimension =
        u),
      (l.internal_getObservingWindowPlayerInfo = d),
      (l.getVideoPlayerNextgendashABRPlayerDimensions = m),
      (l.evaluateVideoPlayerNextgendashABRForVideo = p));
  },
  98,
);
