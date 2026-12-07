__d(
  "WAWebVoipVideoCodecFallback",
  [
    "WALogger",
    "WAWebVoipDualStreamScreenShareState",
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipSelfVideoFrameSignal",
    "WAWebVoipSoftwareVideoCodecLaterCalls",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipSoftwareVideoCodecStack",
    "WAWebVoipVideoCodecFallbackQpl",
    "WAWebVoipVideoCodecODS",
    "WAWebVoipVideoRenderSource",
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
      d = 220080,
      m = 1,
      p = 670015,
      _ = new Map(),
      f = 0,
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
        (o("WAWebVoipSoftwareVideoCodecStack").holdSoftwareCodecRequest(
          { codec: "encoder", source: a },
          o("WAWebVoipSoftwareVideoCodecStack").SOURCE_CAPTURE_REQUESTER,
        ),
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: no new encoder fallback request for source ",
                ": an earlier one is unanswered or failed in this call",
              ])),
            a,
          ));
        return;
      }
      var i = o("WAWebVoipSoftwareVideoCodecPreference").getEncoderPipeline(a),
        l = o("WAWebVoipVideoCodecFallbackQpl").toVideoCodecFallbackError(n);
      (o("WAWebVoipVideoCodecFallbackQpl").startVideoCodecFallbackQpl(i, {
        browser: o("WAWebVoipWebCodecsEncoderBrowserGating").getBrowserBit(),
        error: l,
        failedAt: r,
      }),
        O(
          a,
          i,
          l,
          o("WAWebVoipSoftwareVideoCodecRequest").isSoftVideoCodecFailure(n),
        ));
    }
    function T(e) {
      var t = e.error,
        n = e.failedAt,
        r = e.requester;
      if (
        !o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled() ||
        !b
      )
        return Promise.resolve(!1);
      var a = C;
      if (a != null)
        return (
          o("WAWebVoipSoftwareVideoCodecStack").holdSoftwareCodecRequest(
            { codec: "decoder" },
            r,
          ),
          a
        );
      var i = o("WAWebVoipVideoCodecFallbackQpl").toVideoCodecFallbackError(t);
      o("WAWebVoipVideoCodecFallbackQpl").startVideoCodecFallbackQpl(
        "decoder",
        {
          browser: o("WAWebVoipWebCodecsEncoderBrowserGating").getBrowserBit(),
          error: i,
          failedAt: n,
        },
      );
      var l = B(
        i,
        o("WAWebVoipSoftwareVideoCodecRequest").isSoftVideoCodecFailure(t),
        r,
      );
      return ((C = l), l);
    }
    function D() {
      _.has("decoder")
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
      (R.delete(e),
        o("WAWebVoipSoftwareVideoCodecStack").withdrawSoftwareCodecRequest({
          codec: "encoder",
          source: e,
        }));
    }
    function P(e) {
      o(
        "WAWebVoipSoftwareVideoCodecStack",
      ).updateCallConnectionForSoftwareCodecRequests(e);
    }
    function N() {
      (o("WAWebVoipSoftwareVideoCodecStack").endCallForSoftwareCodecRequests(),
        h++,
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
        g++,
        h++,
        (y = !1),
        (C = null),
        (v = "none"),
        S.clear(),
        L.clear(),
        (E = new Set()),
        _.clear(),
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
    async function O(e, t, n, r) {
      var a = E;
      a.add(e);
      var i = await V(
        { codec: "encoder", source: e },
        t,
        r,
        o("WAWebVoipSoftwareVideoCodecStack").SOURCE_CAPTURE_REQUESTER,
      );
      ((i === c || i === p) && a.delete(e),
        i === c &&
          o("WAWebVoipWebCodecsEncoderODS").logWebCodecsEncoderFallback(
            t === "screen_share_encoder" ? "screen_share" : "camera",
            n,
          ));
    }
    async function B(e, t, n) {
      var r = g,
        a = await V({ codec: "decoder" }, "decoder", t, n),
        i = a === c;
      return (
        i &&
          (o("WAWebVoipWebCodecsDecoderODS").logWebCodecsDecoderFallback(e),
          r === g && (v = "this_call")),
        a === p && r === g && (C = null),
        i || a === m
      );
    }
    function W(e) {
      o("WAWebVoipVideoCodecFallbackQpl").isVideoCodecFallbackQplRunning(e) &&
        (_.delete(e) &&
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
      var t = g,
        n =
          e === "screen_share_encoder" &&
          o(
            "WAWebVoipDualStreamScreenShareState",
          ).isSelfDualStreamScreenShareActive()
            ? o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream
                .SCREEN_SHARE
            : o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream.CAMERA;
      o("WAWebVoipSelfVideoFrameSignal").onNextSelfVideoFrame(n, function () {
        t === g &&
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
    async function V(e, t, n, r) {
      var a = ++f,
        i = g,
        l = h;
      (_.set(t, a),
        o("WAWebVoipVideoCodecFallbackQpl").videoCodecFallbackQplAddPoint(
          t,
          o("WAWebVoipVideoCodecFallbackQpl").VideoCodecFallbackQplPoint
            .FALLBACK_REQUESTED,
        ));
      var s = await o(
        "WAWebVoipSoftwareVideoCodecStack",
      ).requestSoftwareCodecOnStack(e, r);
      return (
        s === c
          ? H(e, t, { boundaryOfRequest: l, callOfRequest: i, softFailure: n })
          : o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: OpenH264 ",
                  " request status ",
                  "",
                ])),
              e.codec,
              String(s),
            ),
        z(t, a) && G(e.codec, t, s),
        s
      );
    }
    function H(e, t, n) {
      var r = n.boundaryOfRequest,
        a = n.callOfRequest,
        i = n.softFailure;
      (o(
        "WAWebVoipSoftwareVideoCodecLaterCalls",
      ).keepSoftwareVideoCodecForLaterCalls(t, { call: r, softFailure: i }),
        e.codec === "encoder" && a === g && L.add(e.source));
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
      if (n === p || (e === "decoder" && (n === d || n === m))) {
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
      return _.get(e) !== t ? !1 : (_.delete(e), !0);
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
