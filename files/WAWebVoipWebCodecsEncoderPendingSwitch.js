__d(
  "WAWebVoipWebCodecsEncoderPendingSwitch",
  ["WAWebVoipVideoCaptureOffThread"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 2e3,
      u = null;
    function c() {
      var e = u;
      ((u = null), e != null && _(e.source, "the capture stopped"));
    }
    function d(e, t) {
      var n = u != null ? u : { source: t, streams: new Map() };
      (n.streams.set(e, null), (u = n));
    }
    function m(e) {
      var t = u;
      t != null && t.streams.has(e) && t.streams.set(e, null);
    }
    function p(e) {
      var t,
        n = u;
      if (!(n == null || !n.streams.has(e))) {
        var r = self.performance.now(),
          o = (t = n.streams.get(e)) != null ? t : r;
        if (r - o < s) {
          n.streams.set(e, o);
          return;
        }
        (n.streams.delete(e),
          !(n.streams.size > 0) &&
            ((u = null), _(n.source, "its encoder recovered")));
      }
    }
    function _(t, n) {
      (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [webcodec-encode] releasing the OpenH264 request of source ",
            ": ",
            "",
          ])),
        t,
        n,
      ),
        self.WhatsAppVoipWasmWorkerCompatibleCallbacks.webCodecsEncoderFallbackReleased(
          { source: t },
        ));
    }
    ((l.releasePendingSwitch = c),
      (l.addPendingSwitchStream = d),
      (l.recordPendingSwitchFailure = m),
      (l.recordPendingSwitchOutput = p));
  },
  98,
);
