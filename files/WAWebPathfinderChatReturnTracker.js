__d(
  "WAWebPathfinderChatReturnTracker",
  [],
  function (t, n, r, o, a, i) {
    var e = !1,
      l = null,
      s = new Set(),
      u = new Set(),
      c = "overlay_return";
    function d() {
      _();
    }
    function m() {
      l = null;
    }
    function p(e) {
      e.active === !0 && m();
    }
    function _() {
      ((e = !1), (l = null), s.clear(), u.clear());
    }
    function f(t) {
      t.active !== !0 && (e = !0);
    }
    function g(t, n, r) {
      if (n === "chat") {
        var o = r.realDestinationId;
        e || o !== l
          ? ((e = !1), (l = o === -1 ? null : o), s.add(r.sequence))
          : h(t) && u.add(r.sequence);
      }
    }
    function h(e) {
      return e !== "chat" && e !== "chat-list" && e !== "background";
    }
    function y(e, t, n) {
      var r = u.has(n.sequence);
      b(u, n);
      var o = b(s, n);
      return r && !o && t === "chat" && h(e);
    }
    function C(e, t) {
      return t ? babelHelpers.extends({}, e, { trigger: c }) : e;
    }
    function b(e, t) {
      var n = !1;
      for (var r of e) {
        if (r > t.sequence) break;
        ((n = n || r >= t.firstSequence), e.delete(r));
      }
      return n;
    }
    ((i.noteLoggedOut = d),
      (i.noteChatClosed = m),
      (i.handleChatClosed = p),
      (i.resetChatOpenTracker = _),
      (i.armChatOpen = f),
      (i.bindChatStep = g),
      (i.takeChatStep = y),
      (i.withReturnTrigger = C));
  },
  66,
);
