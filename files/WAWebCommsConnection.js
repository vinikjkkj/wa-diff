__d(
  "WAWebCommsConnection",
  ["WAComms"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
      s = null,
      u = null,
      c = new WeakSet();
    function d() {
      e++;
    }
    function m() {
      var t;
      return {
        rebuildCount: e,
        socketId: (t = o("WAComms").getComms()) == null ? void 0 : t.socketId,
      };
    }
    function p() {
      return s != null ? s : m();
    }
    function _(e, t, n) {
      var r = s;
      s = n != null ? n : f(e);
      try {
        return t();
      } finally {
        s = r;
      }
    }
    function f(t) {
      if (t <= o("WAComms").DEFAULT_SOCKET_ID) return m();
      var n = { rebuildCount: e, socketId: t };
      return (
        o("WAComms").getComms() == null && c.add(n),
        (u == null || S(n, u)) && (u = n),
        n
      );
    }
    function g(e) {
      if (
        e == null ||
        e.socketId == null ||
        e.socketId <= o("WAComms").DEFAULT_SOCKET_ID
      )
        return !1;
      var t = o("WAComms").getComms();
      return R(t) ? C(e, m()) : !1;
    }
    function h(t) {
      return t == null ||
        t.socketId == null ||
        t.socketId <= o("WAComms").DEFAULT_SOCKET_ID
        ? !1
        : o("WAComms").getComms() == null
          ? c.has(t)
            ? t.rebuildCount !== e
            : !0
          : !g(t);
    }
    function y(t) {
      return t == null ||
        t.socketId == null ||
        t.socketId <= o("WAComms").DEFAULT_SOCKET_ID ||
        g(t)
        ? !1
        : o("WAComms").getComms() == null
          ? c.has(t)
            ? t.rebuildCount !== e
            : !0
          : v(t) || g(m());
    }
    function C(e, t) {
      return (
        e != null &&
        e.rebuildCount === t.rebuildCount &&
        e.socketId === t.socketId
      );
    }
    function b(e) {
      var t;
      return e.rebuildCount + ":" + String((t = e.socketId) != null ? t : "");
    }
    function v(e) {
      return u != null && S(u, e);
    }
    function S(e, t) {
      var n, r;
      return e.rebuildCount !== t.rebuildCount
        ? e.rebuildCount > t.rebuildCount
        : ((n = e.socketId) != null ? n : o("WAComms").DEFAULT_SOCKET_ID) >
            ((r = t.socketId) != null ? r : o("WAComms").DEFAULT_SOCKET_ID);
    }
    function R(e) {
      return e == null
        ? !1
        : typeof e.isSocketConnected == "function"
          ? e.isSocketConnected()
          : !0;
    }
    ((l.countCommsRebuild = d),
      (l.getCommsConnection = m),
      (l.getInboundCommsConnection = p),
      (l.withInboundStanzaConnection = _),
      (l.isCommsConnectionOpen = g),
      (l.isInboundConnectionStale = h),
      (l.isInboundConnectionReplaced = y),
      (l.isSameCommsConnection = C),
      (l.getCommsConnectionKey = b));
  },
  98,
);
