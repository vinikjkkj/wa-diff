__d(
  "WAWebEmployeePendingActionBusy",
  ["WAWebEmployeePendingActionStore"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t) {
      return e != null
        ? !1
        : ((e = {
            nonce: t,
            timeoutId: window.setTimeout(function () {
              return u(t);
            }, o("WAWebEmployeePendingActionStore").PENDING_ACTION_TTL_MS),
          }),
          !0);
    }
    function u(t) {
      var n = e;
      n == null ||
        n.nonce !== t ||
        (window.clearTimeout(n.timeoutId), (e = null));
    }
    ((l.tryHoldTab = s), (l.releaseTab = u));
  },
  98,
);
