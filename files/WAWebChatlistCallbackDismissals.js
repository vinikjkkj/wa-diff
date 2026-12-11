__d(
  "WAWebChatlistCallbackDismissals",
  ["WALogger", "WATimeUtils", "WAWebUserPrefsVoip", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = new Set();
    function c(e) {
      return _().has(e);
    }
    function d(e, t) {
      var n = _();
      n.get(e) !== t && (n.set(e, t), f());
    }
    function m(e) {
      _().delete(e) && f();
    }
    function p(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function _() {
      return (
        s == null &&
          (s = new Map(
            Object.entries(
              o("WAWebUserPrefsVoip").getChatlistCallbackDismissals(),
            ),
          )),
        s
      );
    }
    function f() {
      var t = _(),
        n = o("WATimeUtils").unixTime();
      for (var a of t) {
        var i = a[0],
          l = a[1];
        l <= n && t.delete(i);
      }
      try {
        o("WAWebUserPrefsVoip").saveChatlistCallbackDismissals(
          Object.fromEntries(t),
        );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[missed-call-callback] could not store the dismissed buttons",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
      for (var s of Array.from(u)) s();
    }
    ((l.isChatlistCallbackDismissed = c),
      (l.dismissChatlistCallback = d),
      (l.restoreChatlistCallback = m),
      (l.subscribeToChatlistCallbackDismissals = p));
  },
  98,
);
