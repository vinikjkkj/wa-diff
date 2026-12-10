__d(
  "WAWebCustomerManagerVisit",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = 0,
      u = !1,
      c = 0;
    function d() {
      return (
        (e = o("WATimeUtils").monotonicTime()),
        (u = c > 0),
        u || (s += 1),
        !u
      );
    }
    function m() {
      return s;
    }
    function p() {
      c += 1;
      var e = !0;
      return function () {
        e && ((c -= 1), (e = !1));
      };
    }
    function _() {
      c > 0 && (u = !0);
    }
    function f() {
      return u;
    }
    function g() {
      var e = u;
      return ((u = !1), e);
    }
    function h() {
      var t = e;
      return (
        (e = null),
        t == null ? null : o("WATimeUtils").monotonicTimeSince(t)
      );
    }
    ((l.beginCustomerManagerVisit = d),
      (l.getCustomerManagerVisitCount = m),
      (l.mountCustomerManagerRoot = p),
      (l.markCustomerManagerHandOff = _),
      (l.isCustomerManagerHandOffPending = f),
      (l.consumeCustomerManagerHandOff = g),
      (l.endCustomerManagerVisit = h));
  },
  98,
);
