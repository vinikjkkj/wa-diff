__d(
  "WAWebVoipWebCodecsEncoderCanvasCrop",
  ["WAWebVoipVideoCaptureOffThread", "WAWebVoipVideoFrameCtor"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = null,
      c = null;
    function d() {
      ((u = null), (c = null));
    }
    function m(t) {
      var n,
        r = t.cropH,
        a = t.cropW,
        i = t.cropX,
        l = t.cropY,
        s = t.ctx,
        d = t.frame,
        m = t.srcH,
        p = t.srcW,
        f = t.targetH,
        g = t.targetW,
        h = _(u, c, p, m);
      ((u = h[0]), (c = h[1]));
      var y = _(s.cropCanvas, s.cropCanvasCtx, g, f),
        C = y[0],
        b = y[1];
      ((s.cropCanvas = C), (s.cropCanvasCtx = b));
      var v = c,
        S = b,
        R = u;
      return v == null || S == null || R == null
        ? (o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] cropFrame canvas context unavailable, clearing for retry",
              ])),
          ),
          (u = null),
          (c = null),
          (s.cropCanvas = null),
          (s.cropCanvasCtx = null),
          null)
        : (v.drawImage(d, 0, 0, p, m),
          S.drawImage(R, i, l, a, r, 0, 0, g, f),
          new VideoFrame(C, {
            timestamp: d.timestamp,
            duration: (n = d.duration) != null ? n : void 0,
          }));
    }
    function p(e) {
      var t,
        n = e.ctx,
        a = e.frame,
        i = e.rect,
        l = e.targetH,
        u = e.targetW,
        c = r("WAWebVoipVideoFrameCtor")();
      if (c == null) return null;
      var d = _(n.cropCanvas, n.cropCanvasCtx, u, l),
        m = d[0],
        p = d[1];
      if (p == null)
        return (
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] cropFrame canvas context unavailable, clearing for retry",
              ])),
          ),
          (n.cropCanvas = null),
          (n.cropCanvasCtx = null),
          null
        );
      if (((n.cropCanvas = m), (n.cropCanvasCtx = p), i == null))
        p.drawImage(a, 0, 0, u, l);
      else {
        var f = i.cropH,
          g = i.cropW,
          h = i.cropX,
          y = i.cropY;
        p.drawImage(a, h, y, g, f, 0, 0, u, l);
      }
      return new c(m, {
        timestamp: a.timestamp,
        duration: (t = a.duration) != null ? t : void 0,
      });
    }
    function _(e, t, n, r) {
      if (e != null && e.width === n && e.height === r) return [e, t];
      var o = new OffscreenCanvas(n, r);
      return [o, o.getContext("2d")];
    }
    ((l.resetSourceCanvas = d),
      (l.cropWithCanvasWorkaround = m),
      (l.drawToCropCanvas = p));
  },
  98,
);
