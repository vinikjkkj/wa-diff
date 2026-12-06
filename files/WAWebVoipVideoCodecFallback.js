__d(
  "WAWebVoipVideoCodecFallback",
  [
    "WALogger",
    "WAWebVoipDualStreamScreenShareState",
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipSelfVideoFrameSignal",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipSoftwareVideoCodecStack",
    "WAWebVoipVideoCodecFallbackQpl",
    "WAWebVoipVideoCodecODS",
    "WAWebVoipVideoRenderSource",
    "WAWebVoipWebCodecsCapabilityCache",
    "WAWebVoipWebCodecsDecoderODS",
    "WAWebVoipWebCodecsEncoderBrowserGating",
    "WAWebVoipWebCodecsEncoderODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 0,
      d = {
        camera_encoder: "enc_cam",
        screen_share_encoder: "enc_ss",
        decoder: "dec",
      },
      m = 220080,
      p = 1,
      _ = 670015,
      f = new Map(),
      g = 0,
      h = 0,
      y = !1,
      C = null,
      b = !1,
      v = "none",
      S = new Map(),
      R = new Set(),
      L = new Set(),
      E = new Set(),
      k = "none";
    function I(t) {
      var n = t.error,
        r = t.failedAt,
        a = t.source;
      if (
        !o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled() ||
        !y
      ) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: dropped an encoder fallback request outside a dynamic video codec call",
            ])),
        );
        return;
      }
      if (E.has(a)) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: dropped an encoder fallback request for source ",
              ": an earlier one is unanswered or failed in this call",
            ])),
          a,
        );
        return;
      }
      var i = o("WAWebVoipSoftwareVideoCodecPreference").getEncoderPipeline(a),
        l = o("WAWebVoipVideoCodecFallbackQpl").toVideoCodecFallbackError(n);
      (o("WAWebVoipVideoCodecFallbackQpl").startVideoCodecFallbackQpl(i, {
        browser: o("WAWebVoipWebCodecsEncoderBrowserGating").getBrowserBit(),
        error: l,
        failedAt: r,
      }),
        O(a, i, l));
    }
    function T(e) {
      var t = e.error,
        n = e.failedAt;
      if (
        !o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled() ||
        !b
      )
        return Promise.resolve(!1);
      if (C != null) return C;
      var r = o("WAWebVoipVideoCodecFallbackQpl").toVideoCodecFallbackError(t);
      o("WAWebVoipVideoCodecFallbackQpl").startVideoCodecFallbackQpl(
        "decoder",
        {
          browser: o("WAWebVoipWebCodecsEncoderBrowserGating").getBrowserBit(),
          error: r,
          failedAt: n,
        },
      );
      var a = B(r);
      return ((C = a), a);
    }
    function D() {
      f.has("decoder")
        ? o("WAWebVoipVideoCodecFallbackQpl").holdVideoCodecFallbackQplEnd(
            "decoder",
            o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
              .FIRST_KEYFRAME_RENDERED,
          )
        : U(
            "decoder",
            o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
              .FIRST_KEYFRAME_RENDERED,
          );
    }
    function x(e, t) {
      ((y = !0),
        S.set(
          e,
          t != null
            ? t
            : o(
                "WAWebVoipSoftwareVideoCodecPreference",
              ).isWebCodecsEncoderEnabledForSource(e),
        ),
        R.add(e),
        t === !1 &&
          W(o("WAWebVoipSoftwareVideoCodecPreference").getEncoderPipeline(e)));
    }
    function $(e) {
      R.delete(e);
    }
    function P(e) {
      o(
        "WAWebVoipSoftwareVideoCodecStack",
      ).updateCallConnectionForSoftwareCodecRequests(e);
    }
    function N() {
      (o("WAWebVoipSoftwareVideoCodecStack").endCallForSoftwareCodecRequests(),
        (b = !0),
        (k = "none"),
        (C = null),
        (E = new Set()),
        (v = o(
          "WAWebVoipSoftwareVideoCodecPreference",
        ).prefersSoftwareVideoDecoder()
          ? "earlier_call"
          : "none"));
    }
    function M() {
      (b &&
        (k = j(
          o("WAWebVoipSoftwareVideoCodecRequest").SOFTWARE_VIDEO_SOURCE_CAMERA,
        )),
        (b = !1),
        h++,
        (y = !1),
        (C = null),
        (v = "none"),
        S.clear(),
        L.clear(),
        (E = new Set()),
        f.clear(),
        o("WAWebVoipSoftwareVideoCodecStack").endCallForSoftwareCodecRequests(),
        o("WAWebVoipVideoCodecFallbackQpl").cancelVideoCodecFallbackQpls(),
        o(
          "WAWebVoipSoftwareVideoCodecStack",
        ).retryFailedSoftwareVideoCodecPreferencePush());
    }
    function w(e) {
      return L.has(e) ? "openh264_fallback" : R.has(e) ? j(e) : "none";
    }
    function A() {
      return b
        ? j(
            o("WAWebVoipSoftwareVideoCodecRequest")
              .SOFTWARE_VIDEO_SOURCE_CAMERA,
          )
        : k;
    }
    function F() {
      return v;
    }
    async function O(e, t, n) {
      var r = E;
      r.add(e);
      var a = await V({ codec: "encoder", source: e }, t);
      ((a === c || a === _) && r.delete(e),
        a === c &&
          o("WAWebVoipWebCodecsEncoderODS").logWebCodecsEncoderFallback(
            t === "screen_share_encoder" ? "screen_share" : "camera",
            n,
          ));
    }
    async function B(e) {
      var t = h,
        n = await V({ codec: "decoder" }, "decoder", e !== "stall"),
        r = n === c;
      return (
        r &&
          (o("WAWebVoipWebCodecsDecoderODS").logWebCodecsDecoderFallback(e),
          t === h && (v = "this_call")),
        r || n === p
      );
    }
    function W(e) {
      o("WAWebVoipVideoCodecFallbackQpl").isVideoCodecFallbackQplRunning(e) &&
        (f.delete(e) &&
          o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(
            e,
            o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
              .WASM_SWITCH_APPLIED,
          ),
        o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(
          e,
          o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
            .CAPTURE_RESTARTED,
        ),
        q(e));
    }
    function q(e) {
      var t = h,
        n =
          e === "screen_share_encoder" &&
          o(
            "WAWebVoipDualStreamScreenShareState",
          ).isSelfDualStreamScreenShareActive()
            ? o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream
                .SCREEN_SHARE
            : o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream.CAMERA;
      o("WAWebVoipSelfVideoFrameSignal").onNextSelfVideoFrame(n, function () {
        t === h &&
          U(
            e,
            o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
              .FIRST_SW_FRAME,
          );
      });
    }
    function U(e, t) {
      (o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(e, t),
        o("WAWebVoipVideoCodecFallbackQpl").endVideoCodecFallbackQplSuccess(e));
    }
    async function V(e, t, n) {
      n === void 0 && (n = !0);
      var r = ++g,
        a = h;
      (f.set(t, r),
        o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(
          t,
          o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
            .FALLBACK_REQUESTED,
        ));
      var i = await o(
        "WAWebVoipSoftwareVideoCodecStack",
      ).requestSoftwareCodecOnStack(e);
      return (
        i === c
          ? H(e, t, a === h, n)
          : o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: OpenH264 ",
                  " request status ",
                  "",
                ])),
              e.codec,
              String(i),
            ),
        z(t, r) && G(e.codec, t, i),
        i
      );
    }
    function H(e, t, n, r) {
      (r &&
        (o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
          d[t],
          !1,
        ),
        o(
          "WAWebVoipSoftwareVideoCodecPreference",
        ).addSoftwareVideoCodecPipelines([t]),
        o(
          "WAWebVoipSoftwareVideoCodecStack",
        ).pushSoftwareVideoCodecPreference()),
        e.codec === "encoder" && n && L.add(e.source));
    }
    function G(e, t, n) {
      if (n === c) {
        (o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(
          t,
          o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
            .WASM_SWITCH_APPLIED,
        ),
          o("WAWebVoipVideoCodecFallbackQpl").endVideoCodecFallbackQplAtHeldEnd(
            t,
          ));
        return;
      }
      if (e === "decoder" && (n === m || n === p)) {
        o("WAWebVoipVideoCodecFallbackQpl").cancelVideoCodecFallbackQpl(t);
        return;
      }
      (n != null && o("WAWebVoipVideoCodecODS").logVideoCodecSwitchFailed(e),
        o("WAWebVoipVideoCodecFallbackQpl").endVideoCodecFallbackQplFail(
          t,
          "request_status_" + String(n),
        ));
    }
    function z(e, t) {
      return f.get(e) !== t ? !1 : (f.delete(e), !0);
    }
    function j(e) {
      return (function (e) {
        if (e === !0) return "webcodecs";
        if (e === !1) return "openh264";
        if (e === void 0) return "none";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(S.get(e));
    }
    ((l.onWebCodecsEncoderFallbackRequested = I),
      (l.onWebCodecsDecoderFallbackRequested = T),
      (l.onSoftwareDecodedFrameAfterFallback = D),
      (l.onVideoCaptureStartForCodecFallback = x),
      (l.onVideoCaptureStopForCodecFallback = $),
      (l.onCallConnectionChangedForVideoCodecFallback = P),
      (l.startCallForVideoCodecFallback = N),
      (l.endCallForVideoCodecFallback = M),
      (l.getEncoderInUse = w),
      (l.getCameraEncoderOfCall = A),
      (l.getDecoderFallbackState = F));
  },
  98,
);
