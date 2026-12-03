__d(
  "WARetryPromise",
  ["Promise", "WAAbortError", "WARetryPromiseConfig", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, a) {
      return new (e || (e = n("Promise")))(function (i, l) {
        var s = 0,
          u,
          c = !1,
          d = null;
        if (a) {
          var m = function () {
            (a.removeEventListener("abort", m),
              (c = !0),
              u != null && clearTimeout(u),
              l(new (o("WAAbortError").AbortError)()));
          };
          if (a.aborted) {
            m();
            return;
          }
          (a.addEventListener("abort", m),
            (d = function () {
              return a.removeEventListener("abort", m);
            }));
        }
        function p() {
          var e = d;
          if (e != null) {
            try {
              if (!o("WARetryPromiseConfig").getAbortListenerCleanupGate()())
                return;
            } catch (e) {
              return;
            }
            (e(), (d = null));
          }
        }
        function _() {
          var o = !1,
            a = !1;
          u = null;
          try {
            var d = t({
              retry: function (t) {
                if (!(c || a)) {
                  if (((o = !0), s++, t == null)) {
                    _();
                    return;
                  }
                  u = setTimeout(_, t);
                }
              },
              failCount: s,
            });
            if (!(d instanceof (e || (e = n("Promise")))))
              throw r("err")("TypeError: task must return a promise");
            d.then(function (e) {
              c || o || ((a = !0), p(), i(e));
            }).catch(function (e) {
              c || o || ((a = !0), p(), l(e));
            });
          } catch (e) {
            if (c || o) return;
            (p(), l(e));
          }
        }
        _();
      });
    }
    l.default = s;
  },
  98,
);
