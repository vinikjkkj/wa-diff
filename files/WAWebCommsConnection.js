__d(
  "WAWebCommsConnection",
  ["WAComms"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
      s = null,
      u = new WeakSet();
    function c() {
      e++;
    }
    function d() {
      var t;
      return {
        rebuildCount: e,
        socketId: (t = o("WAComms").getComms()) == null ? void 0 : t.socketId,
      };
    }
    function m() {
      return s != null ? s : d();
    }
    function p(e, t, n) {
      var r = s;
      s = n != null ? n : _(e);
      try {
        return t();
      } finally {
        s = r;
      }
    }
    function _(t) {
      if (t <= o("WAComms").DEFAULT_SOCKET_ID) return d();
      var n = { rebuildCount: e, socketId: t };
      return (o("WAComms").getComms() == null && u.add(n), n);
    }
    function f(e) {
      if (
        e == null ||
        e.socketId == null ||
        e.socketId <= o("WAComms").DEFAULT_SOCKET_ID
      )
        return !1;
      var t = o("WAComms").getComms();
      return C(t) ? h(e, d()) : !1;
    }
    function g(t) {
      return t == null ||
        t.socketId == null ||
        t.socketId <= o("WAComms").DEFAULT_SOCKET_ID
        ? !1
        : o("WAComms").getComms() == null
          ? u.has(t)
            ? t.rebuildCount !== e
            : !0
          : !f(t);
    }
    function h(e, t) {
      return (
        e != null &&
        e.rebuildCount === t.rebuildCount &&
        e.socketId === t.socketId
      );
    }
    function y(e) {
      var t;
      return e.rebuildCount + ":" + String((t = e.socketId) != null ? t : "");
    }
    function C(e) {
      return e == null
        ? !1
        : typeof e.isSocketConnected == "function"
          ? e.isSocketConnected()
          : !0;
    }
    ((l.countCommsRebuild = c),
      (l.getCommsConnection = d),
      (l.getInboundCommsConnection = m),
      (l.withInboundStanzaConnection = p),
      (l.isCommsConnectionOpen = f),
      (l.isInboundConnectionStale = g),
      (l.isSameCommsConnection = h),
      (l.getCommsConnectionKey = y));
  },
  98,
);
