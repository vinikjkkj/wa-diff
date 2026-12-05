__d(
  "WAWebAnimateStickerOnCanvas",
  ["Promise", "WAAbortError", "WAWebNoop"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var a = t.animationFrames,
        i = t.maxDurationMs,
        l = t.onFrameChange,
        s = t.shouldStop,
        u = t.signal;
      if (u.aborted)
        return (e || (e = n("Promise"))).reject(
          new (o("WAAbortError").AbortError)(),
        );
      if (a.length === 0) return (e || (e = n("Promise"))).resolve();
      var c = Date.now(),
        d,
        m = 0,
        p = c,
        _ = r("WAWebNoop");
      return new (e || (e = n("Promise")))(function (e, t) {
        var n = function () {
          (d != null && window.cancelAnimationFrame(d),
            t(new (o("WAAbortError").AbortError)()));
        };
        (u.addEventListener("abort", n),
          (_ = function () {
            u.removeEventListener("abort", n);
          }));
        var r = function (n) {
          var t = Date.now();
          if (i != null && t - c >= i) {
            (l(a[0].rgbaBuffer), e());
            return;
          }
          if (t < p) {
            d = window.requestAnimationFrame(r);
            return;
          }
          var o = a[m],
            u = o.duration,
            _ = o.rgbaBuffer;
          if ((l(_), (m = (m + 1) % a.length), (p = t + u), m === 1 && s())) {
            e();
            return;
          }
          d = window.requestAnimationFrame(r);
        };
        d = window.requestAnimationFrame(r);
      }).finally(function () {
        _();
      });
    }
    l.default = s;
  },
  98,
);
