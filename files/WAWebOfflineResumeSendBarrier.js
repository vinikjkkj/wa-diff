__d(
  "WAWebOfflineResumeSendBarrier",
  [
    "Promise",
    "WACustomError",
    "WALogger",
    "WAResolvable",
    "WAWebBackendEventBus",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 6e5,
      d = new Set(),
      m = null,
      p = null;
    function _() {
      var e = Symbol("offline-resume-send");
      d.add(e);
      var t = self.setTimeout(function () {
        return r(!0);
      }, c);
      function r(r) {
        d.delete(e) &&
          (self.clearTimeout(t),
          d.size === 0 &&
            m != null &&
            (u || (u = n("Promise"))).resolve().then(g),
          r && h());
      }
      return function () {
        return r(!1);
      };
    }
    function f() {
      return (
        d.size !== 0 &&
          (m != null || (m = new (o("WAResolvable").Resolvable)())),
        m != null
          ? m.promise
          : p == null
            ? null
            : (u || (u = n("Promise"))).reject(p)
      );
    }
    function g() {
      if (!(d.size !== 0 || m == null)) {
        var e = m;
        ((m = null), p != null ? e.reject(p) : e.resolve());
      }
    }
    function h() {
      (!o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
        p == null &&
        ((p = new (o("WACustomError").TimeoutError)(
          "Offline resume send hold expired",
        )),
        o("WAWebBackendEventBus").BackendEventBus.onceOfflineDeliveryEnd(
          function () {
            p = null;
          },
        )),
        o("WALogger").COUNT(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume] send hold timeout",
            ])),
        ),
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume] user send hold expired",
              ])),
          )
          .sendLogs("offline-resume-send-hold-timeout"));
    }
    ((l.holdUserSendsForOfflineResume = _),
      (l.getOfflineResumeSendBarrier = f));
  },
  98,
);
