__d(
  "WAWebVoipWebCodecsEncoderCrop",
  [
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipVideoFrameCtor",
    "WAWebVoipVideoFrameSourceRectProbe",
    "WAWebVoipWebCodecsEncoderCanvasCrop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 3,
      c = !1;
    function d(e) {
      return e & -2;
    }
    function m() {
      (o("WAWebVoipWebCodecsEncoderCanvasCrop").resetSourceCanvas(), (c = !1));
    }
    function p(e) {
      var t = e.visibleRect;
      return {
        x: t != null ? Math.max(0, Math.floor(t.x)) : 0,
        y: t != null ? Math.max(0, Math.floor(t.y)) : 0,
      };
    }
    function _(e, t) {
      var n = r("WAWebVoipVideoFrameCtor")();
      return n == null ? e : new n(e, t);
    }
    function f(e) {
      var t = e.displayWidth,
        n = e.displayHeight,
        r = p(e),
        o = r.x,
        a = r.y;
      return e.codedWidth === t && e.codedHeight === n && o === 0 && a === 0
        ? e
        : _(e, {
            visibleRect: { x: o, y: a, width: t, height: n },
            displayWidth: t,
            displayHeight: n,
          });
    }
    function g(e, t, n, r, o, a, i) {
      return _(e, {
        visibleRect: { x: t, y: n, width: r, height: o },
        displayWidth: a,
        displayHeight: i,
      });
    }
    function h(e) {
      var t = e.cropMode,
        n = e.encoderCtx,
        r = e.frame,
        a = e.targetH,
        i = e.targetW,
        l = r.displayWidth,
        s = r.displayHeight,
        c = n.consecutiveCropFailures,
        m = C({
          encoderCtx: n,
          frame: r,
          priorFailures: c,
          targetH: a,
          targetW: i,
        });
      if (m == null) return r;
      if (c >= u) return m;
      n.consecutiveCropFailures = 0;
      var p = d(Math.max(i, 2)),
        _ = d(Math.max(a, 2)),
        f = m !== r;
      if (
        f &&
        t === "singleDraw" &&
        !o(
          "WAWebVoipVideoFrameSourceRectProbe",
        ).isVideoFrameVisibleRectDrawSupported()
      )
        return m;
      var g = p / _;
      if (Math.abs(l / s - g) < 0.01)
        return !f || t !== "singleDraw"
          ? m
          : y(m, f, n, c, function () {
              return o("WAWebVoipWebCodecsEncoderCanvasCrop").drawToCropCanvas({
                ctx: n,
                frame: m,
                rect: null,
                targetH: _,
                targetW: p,
              });
            });
      var h = S(l, s, g);
      return h == null
        ? m
        : y(m, f, n, c, function () {
            return R({
              cropMode: t,
              ctx: n,
              frame: m,
              rect: h,
              srcH: s,
              srcW: l,
              targetH: _,
              targetW: p,
            });
          });
    }
    function y(e, t, n, r, a) {
      var i = null;
      try {
        i = a();
      } catch (t) {
        return (
          (n.cropCanvas = null),
          (n.cropCanvasCtx = null),
          o("WAWebVoipWebCodecsEncoderCanvasCrop").resetSourceCanvas(),
          b(n, r, String(t)),
          e
        );
      }
      return i == null ? (b(n, r, "no cropped frame"), e) : (t && e.close(), i);
    }
    function C(e) {
      var t = e.encoderCtx,
        n = e.frame,
        r = e.priorFailures,
        o = e.targetH,
        a = e.targetW;
      if (!v(a, o) || !v(n.displayWidth, n.displayHeight)) return null;
      try {
        return f(n);
      } catch (e) {
        return (b(t, r, String(e)), null);
      }
    }
    function b(t, n, r) {
      ((t.consecutiveCropFailures = n + 1),
        c ||
          ((c = !0),
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] crop failed, encoding the uncropped frame: ",
                "",
              ])),
            r,
          )),
        t.consecutiveCropFailures === u &&
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] crop failed ",
                " times in a row, not cropping this stream for the rest of the capture",
              ])),
            u,
          ));
    }
    function v(e, t) {
      return e > 0 && t > 0;
    }
    function S(e, t, n) {
      var r = e / t > n,
        o = r ? Math.round(t * n) : e,
        a = r ? t : Math.round(e / n),
        i = d(Math.round((e - o) / 2)),
        l = d(Math.round((t - a) / 2)),
        s = Math.min(d(o), e - i),
        u = Math.min(d(a), t - l);
      return s <= 0 || u <= 0
        ? null
        : { cropH: u, cropW: s, cropX: i, cropY: l };
    }
    function R(e) {
      var t = e.cropMode,
        n = e.ctx,
        r = e.frame,
        a = e.rect,
        i = e.srcH,
        l = e.srcW,
        s = e.targetH,
        u = e.targetW;
      return t === "visibleRect"
        ? g(r, a.cropX, a.cropY, a.cropW, a.cropH, u, s)
        : t === "singleDraw"
          ? o("WAWebVoipWebCodecsEncoderCanvasCrop").drawToCropCanvas({
              ctx: n,
              frame: r,
              rect: a,
              targetH: s,
              targetW: u,
            })
          : t === "twoStepDraw"
            ? o("WAWebVoipWebCodecsEncoderCanvasCrop").cropWithCanvasWorkaround(
                babelHelpers.extends({}, a, {
                  ctx: n,
                  frame: r,
                  srcH: i,
                  srcW: l,
                  targetH: s,
                  targetW: u,
                }),
              )
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    ((l.toEven = d),
      (l.resetEncoderCropState = m),
      (l.getFrameVisibleRectOrigin = p),
      (l.cropFrameToEncoderAspectRatio = h));
  },
  98,
);
