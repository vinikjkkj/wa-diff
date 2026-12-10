__d(
  "WAWebEmployeePendingActionBusy",
  ["Promise", "WAWebEmployeePendingActionStore"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = [];
    function c(e) {
      return s != null ? !1 : (_(e), !0);
    }
    function d(e) {
      var t;
      return (
        ((t = s) == null ? void 0 : t.nonce) === e ||
        u.some(function (t) {
          return t.nonce === e;
        })
      );
    }
    function m(t, r) {
      return c(t)
        ? (e || (e = n("Promise"))).resolve(!0)
        : new (e || (e = n("Promise")))(function (e) {
            var n = { nonce: t, resolve: e, timeoutId: 0 };
            ((n.timeoutId = window.setTimeout(function () {
              (u.splice(u.indexOf(n), 1), e(!1));
            }, r)),
              u.push(n));
          });
    }
    function p(e) {
      var t = s;
      if (!(t == null || t.nonce !== e)) {
        (window.clearTimeout(t.timeoutId), (s = null));
        var n = u.shift();
        n != null &&
          (window.clearTimeout(n.timeoutId), _(n.nonce), n.resolve(!0));
      }
    }
    function _(e) {
      s = {
        nonce: e,
        timeoutId: window.setTimeout(function () {
          return f(e);
        }, o("WAWebEmployeePendingActionStore").PENDING_ACTION_TTL_MS),
      };
    }
    function f(e) {
      var t;
      ((t = s) == null ? void 0 : t.nonce) === e &&
        ((s = null),
        u.splice(0).forEach(function (e) {
          (window.clearTimeout(e.timeoutId), e.resolve(!1));
        }));
    }
    ((l.tryHoldTab = c),
      (l.isTabBusyWith = d),
      (l.holdTabWhenFree = m),
      (l.releaseTab = p));
  },
  98,
);
