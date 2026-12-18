__d(
  "WAWebChatInstantHoldingChats",
  ["WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    var e = new Set(),
      s = new (r("WAWebEventEmitter"))(),
      u = !1;
    function c(t) {
      return e.has(t.toString());
    }
    function d(e) {
      return (
        s.on("change", e),
        function () {
          s.off("change", e);
        }
      );
    }
    function m(t) {
      var n = t.toString();
      e.has(n) || (e.add(n), s.trigger("change"));
    }
    function p() {
      return u;
    }
    function _() {
      u || ((u = !0), s.trigger("change"));
    }
    ((l.chatMayHoldInstant = c),
      (l.subscribeToChatsHoldingInstants = d),
      (l.noteChatHoldingInstant = m),
      (l.haveChatsHoldingInstantsBeenListed = p),
      (l.markChatsHoldingInstantsListed = _));
  },
  98,
);
