__d(
  "WAWebVoipSelfVideoFrameSignal",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set();
    function l(t, n) {
      e.add({ onFrame: n, stream: t });
    }
    function s(t) {
      for (var n of e) n.stream === t && (e.delete(n), n.onFrame());
    }
    ((i.onNextSelfVideoFrame = l), (i.notifySelfVideoFrame = s));
  },
  66,
);
