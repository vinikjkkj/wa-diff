__d(
  "WAWebVoipVideoFrameSourceRectProbe",
  ["WAWebVoipVideoCaptureOffThread", "WAWebVoipVideoFrameCtor"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      try {
        var e = new OffscreenCanvas(4, 2),
          t = e.getContext("2d");
        if (t == null) return !1;
        ((t.fillStyle = "#ff0000"),
          t.fillRect(0, 0, 2, 2),
          (t.fillStyle = "#0000ff"),
          t.fillRect(2, 0, 2, 2));
        var n = new VideoFrame(e, { timestamp: 0 }),
          r = new OffscreenCanvas(2, 2),
          o = r.getContext("2d");
        if (o == null) return (n.close(), !1);
        (o.drawImage(n, 0, 0, 2, 2, 0, 0, 2, 2), n.close());
        var a = o.getImageData(1, 1, 1, 1).data;
        return a[0] > 200 && a[2] < 50;
      } catch (e) {
        return !1;
      }
    }
    var c = null;
    function d() {
      return (
        c == null &&
          ((c = p()),
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] drawImage visibleRect probe: ",
                "",
              ])),
            c ? "supported" : "broken (padded frames passed through)",
          )),
        c
      );
    }
    function m() {
      c = null;
    }
    function p() {
      var e = r("WAWebVoipVideoFrameCtor")(),
        t = self.OffscreenCanvas;
      if (e == null || typeof t != "function") return !1;
      var n = null,
        a = null;
      try {
        var i = new t(4, 2),
          l = i.getContext("2d"),
          u = new t(2, 2).getContext("2d");
        if (l == null || u == null) return !1;
        ((l.fillStyle = "#ff0000"),
          l.fillRect(0, 0, 2, 2),
          (l.fillStyle = "#0000ff"),
          l.fillRect(2, 0, 2, 2),
          (n = new e(i, { timestamp: 0 })),
          (a = new e(n, { visibleRect: { x: 2, y: 0, width: 2, height: 2 } })),
          u.drawImage(a, 0, 0, 2, 2));
        var c = u.getImageData(0, 1, 1, 1).data;
        return c[2] > 200 && c[0] < 50;
      } catch (e) {
        return (
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] drawImage visibleRect probe failed: ",
                "",
              ])),
            String(e),
          ),
          !1
        );
      } finally {
        var d, m;
        ((d = n) == null || d.close(), (m = a) == null || m.close());
      }
    }
    ((l.probeVideoFrameSourceRectSupport = u),
      (l.isVideoFrameVisibleRectDrawSupported = d),
      (l.resetVisibleRectDrawProbeForTests = m),
      (l.probeVideoFrameVisibleRectDrawSupport = p));
  },
  98,
);
