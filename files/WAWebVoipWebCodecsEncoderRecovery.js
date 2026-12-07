__d(
  "WAWebVoipWebCodecsEncoderRecovery",
  [
    "WAWebVoipQplTimestamp",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipWebCodecsEncoderFallbackPolicy",
    "WAWebVoipWebCodecsEncoderPendingSwitch",
    "WAWebVoipWebCodecsEncoderState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = 3,
      _ = 1e3,
      f = 2,
      g = 2e3,
      h = 3,
      y = 30,
      C = 3e3,
      b = null;
    function v(e, t) {
      var n = t
        ? o("WAWebVoipSoftwareVideoCodecRequest")
            .SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE
        : o("WAWebVoipSoftwareVideoCodecRequest").SOFTWARE_VIDEO_SOURCE_CAMERA;
      ((b = e ? { requestedAtMs: null, source: n } : null),
        o("WAWebVoipWebCodecsEncoderPendingSwitch").releasePendingSwitch());
    }
    function S() {
      ((b = null),
        o("WAWebVoipWebCodecsEncoderPendingSwitch").releasePendingSwitch());
    }
    function R() {
      return j() != null;
    }
    function L(t, n) {
      var r = n.errorName,
        a = n.failedBeforeOutput,
        i = n.logPrefix,
        l = n.reportsFatalError,
        s = l === void 0 ? !0 : l,
        u = j();
      if (u == null) return !1;
      var c = o(
        "WAWebVoipWebCodecsEncoderFallbackPolicy",
      ).decideEncoderFailureAction({
        failedBeforeOutput: a,
        failure: o(
          "WAWebVoipWebCodecsEncoderFallbackPolicy",
        ).classifyEncoderFailure(r),
        preferredHardware:
          !t.preferSoftwareEncoder &&
          o(
            "WAWebVoipWebCodecsEncoderState",
          ).getInitialHardwareAcceleration() === "prefer-hardware",
        realtimeLatency: t.realtimeLatency,
        retries: t.fallbackRetries,
      });
      return (
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " encoder failed with ",
              ": ",
              "",
            ])),
          i,
          r != null ? r : "unknown",
          c,
        ),
        c !== "recreate_uncounted" &&
          B(t, u, r, {
            counted: !o(
              "WAWebVoipWebCodecsEncoderFallbackPolicy",
            ).isHandledRejection(c),
            marksHardFailure: !o(
              "WAWebVoipWebCodecsEncoderFallbackPolicy",
            ).isRetriedRejection(c),
            reportsFatalError: s,
          }),
        W(t, u, c, r != null ? r : "unknown"),
        !0
      );
    }
    function E(e, t) {
      o("WAWebVoipWebCodecsEncoderFallbackPolicy").classifyEncoderFailure(e) !==
        "reclaim" &&
        self.WhatsAppVoipWasmWorkerCompatibleCallbacks.webCodecsEncoderFatalError(
          { isScreenShare: t },
        );
    }
    function k(e, t) {
      return (
        t === void 0 && (t = !0),
        N(e),
        o("WAWebVoipWebCodecsEncoderPendingSwitch").recordPendingSwitchFailure(
          e,
        ),
        e.consecutiveEncoderFailures++,
        (e.lastEncoderFailureTimeMs = self.performance.now()),
        e.bitrateMode === "constant" &&
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] encoder failed in constant bitrate mode, falling back to variable",
              ])),
          ),
        (e.bitrateMode = "variable"),
        t &&
          e.consecutiveEncoderFailures >= f &&
          (e.preferSoftwareEncoder = !0),
        (e.requestKeyframe = !0),
        e.consecutiveEncoderFailures
      );
    }
    function I(e) {
      var t = j();
      return t != null
        ? G(e, t)
        : z(e) ||
            (e.consecutiveEncoderFailures > 0 &&
              e.consecutiveEncoderFailures <= p &&
              self.performance.now() - e.lastEncoderFailureTimeMs >= _);
    }
    function T(e) {
      var t = j(),
        n = e.fallbackRecreateAtMs;
      return (
        t != null &&
        (t.requestedAtMs != null || (n != null && self.performance.now() < n))
      );
    }
    function D(e, t) {
      var n = e.ctx,
        r = e.error,
        a = e.logPrefix,
        i = n.preferSoftwareEncoder,
        l = n.bitrateMode === "constant";
      o("WAWebVoipWebCodecsEncoderPendingSwitch").recordPendingSwitchFailure(n);
      var s = t();
      return (
        w({
          ctx: n,
          errorName: M(r),
          logPrefix: a,
          retryChangesEncoder:
            n.preferSoftwareEncoder !== i ||
            (n.bitrateMode === "constant") !== l,
        }),
        s
      );
    }
    function x(e) {
      if (
        (e.outputWatchdog.recordOutput(),
        (e.fallbackFirstFailureAt = null),
        (e.fallbackHardError = null),
        o("WAWebVoipWebCodecsEncoderPendingSwitch").recordPendingSwitchOutput(
          e,
        ),
        (e.fallbackRetries.reclaimsWithoutOutput = 0),
        e.consecutiveEncoderFailures !== 0)
      ) {
        var t = self.performance.now();
        if (
          (e.successfulOutputsSinceFailure++,
          e.successfulOutputsSinceFailure === 1 &&
            (e.recoveryOutputWindowStartTimeMs = t),
          !e.outputWatchdogEnabled)
        ) {
          $(e);
          return;
        }
        var n = e.successfulOutputsSinceFailure >= O(e.currentFps),
          r =
            e.successfulOutputsSinceFailure >= h &&
            t - e.recoveryOutputWindowStartTimeMs >= g;
        (!n && !r) || $(e);
      }
    }
    function $(e) {
      ((e.consecutiveEncoderFailures = 0),
        (e.successfulOutputsSinceFailure = 0),
        (e.recoveryOutputWindowStartTimeMs = 0),
        (e.lastEncoderFailureTimeMs = 0));
    }
    function P(e) {
      e.fallbackFirstFailureAt = null;
    }
    function N(e) {
      (e.outputWatchdog.reset(),
        e.encodeStartTimes.clear(),
        (e.successfulOutputsSinceFailure = 0),
        (e.recoveryOutputWindowStartTimeMs = 0));
    }
    function M(e) {
      return e instanceof DOMException || e instanceof Error ? e.name : null;
    }
    function w(e) {
      var t = e.ctx,
        n = e.errorName,
        r = e.logPrefix,
        a = e.retryChangesEncoder;
      o("WAWebVoipWebCodecsEncoderState").isFirefoxUserAgent() ||
        (t.realtimeLatency
          ? !a &&
            A(n) &&
            ((t.realtimeLatency = !1),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder failed before any output with latencyMode realtime, retrying without it",
                ])),
              r,
            ),
            F("dropped"))
          : ((t.realtimeLatency = !0),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder also failed before any output without latencyMode realtime, restoring it",
                ])),
              r,
            ),
            F("restored")));
    }
    function A(e) {
      return e === "EncodingError" || e === "NotSupportedError";
    }
    function F(e) {
      self.WhatsAppVoipWasmWorkerCompatibleCallbacks.webCodecsEncoderRealtimeLatencyChanged(
        { change: e },
      );
    }
    function O(e) {
      return Math.max(h, Math.min(y, Math.ceil(Math.max(e, 1) * (g / 1e3))));
    }
    function B(e, t, n, r) {
      var a,
        i = r.counted,
        l = r.marksHardFailure,
        s = r.reportsFatalError;
      ((a = e.fallbackFirstFailureAt) != null ||
        (e.fallbackFirstFailureAt = o(
          "WAWebVoipQplTimestamp",
        ).getQplTimestamp()),
        l &&
          (n == null ||
            !o("WAWebVoipSoftwareVideoCodecRequest").isSoftVideoCodecFailure(
              n,
            )) &&
          (e.fallbackHardError = n != null ? n : "unknown"),
        i &&
          s &&
          E(
            n,
            t.source ===
              o("WAWebVoipSoftwareVideoCodecRequest")
                .SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE,
          ));
    }
    function W(e, t, n, r) {
      e: {
        if (n === "retry_without_realtime") {
          (q(e), V(e, 0));
          break e;
        }
        if (n === "retry_with_software") {
          (U(e),
            V(
              e,
              o("WAWebVoipWebCodecsEncoderFallbackPolicy")
                .SOFTWARE_RETRY_DELAY_MS,
            ));
          break e;
        }
        if (n === "retry_with_software_at_once") {
          ((e.fallbackRetries.hardwareRejected = !0), U(e), V(e, 0));
          break e;
        }
        if (n === "retry_with_hardware_without_realtime") {
          (q(e),
            (e.preferSoftwareEncoder = !1),
            (e.fallbackRetries.softwareRetried = !1),
            V(e, 0));
          break e;
        }
        if (n === "retry_with_software_without_realtime") {
          (q(e),
            U(e),
            V(
              e,
              o("WAWebVoipWebCodecsEncoderFallbackPolicy")
                .SOFTWARE_RETRY_DELAY_MS,
            ));
          break e;
        }
        if (n === "recreate_uncounted") {
          (e.fallbackRetries.reclaimsWithoutOutput++,
            N(e),
            (e.requestKeyframe = !0),
            (e.fallbackRecreateAtMs = self.performance.now()));
          break e;
        }
        if (n === "fallback") {
          (k(e, !1), H(e, t, r));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    function q(e) {
      ((e.fallbackRetries.realtimeRetried = !0),
        (e.realtimeLatency = !1),
        F("dropped"));
    }
    function U(e) {
      ((e.fallbackRetries.softwareRetried = !0),
        (e.preferSoftwareEncoder = !0));
    }
    function V(e, t) {
      (k(e, !1), (e.fallbackRecreateAtMs = self.performance.now() + t));
    }
    function H(e, t, n) {
      var r, a;
      if (
        (o("WAWebVoipWebCodecsEncoderPendingSwitch").addPendingSwitchStream(
          e,
          t.source,
        ),
        t.requestedAtMs == null)
      ) {
        t.requestedAtMs = self.performance.now();
        var i = (r = e.fallbackHardError) != null ? r : n;
        (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [webcodec-encode] requesting OpenH264 for source ",
              " after ",
              ", reported as ",
              "",
            ])),
          t.source,
          n,
          i,
        ),
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.webCodecsEncoderFallbackRequested(
            {
              error: i,
              failureAgeMs: o("WAWebVoipQplTimestamp").getQplAgeMs(
                (a = e.fallbackFirstFailureAt) != null
                  ? a
                  : o("WAWebVoipQplTimestamp").getQplTimestamp(),
              ),
              source: t.source,
            },
          ));
      }
    }
    function G(e, t) {
      return t.requestedAtMs == null && z(e);
    }
    function z(e) {
      var t = e.fallbackRecreateAtMs;
      return t != null && self.performance.now() >= t;
    }
    function j() {
      var e = b,
        t = e == null ? void 0 : e.requestedAtMs;
      return t == null || self.performance.now() - t < C
        ? e
        : (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] the OpenH264 switch did not restart the capture, resuming encoder recovery",
              ])),
          ),
          (b = null),
          null);
    }
    ((l.WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS = p),
      (l.WEBCODECS_ENCODER_RECOVERY_COOLDOWN_MS = _),
      (l.WEBCODECS_ENCODER_SOFTWARE_FALLBACK_THRESHOLD = f),
      (l.startSoftwareCodecFallback = v),
      (l.stopSoftwareCodecFallback = S),
      (l.isSoftwareCodecFallbackEnabled = R),
      (l.handleFailureWithSoftwareCodecFallback = L),
      (l.reportEncoderFatalError = E),
      (l.recordEncoderFailure = k),
      (l.canAttemptEncoderRecovery = I),
      (l.isEncoderRecreateHeldByFallback = T),
      (l.recordFailureBeforeOutput = D),
      (l.recordEncoderOutput = x),
      (l.resetEncoderFailureStreak = $),
      (l.resetFallbackFailureTime = P),
      (l.resetEncoderPendingState = N),
      (l.getErrorName = M));
  },
  98,
);
