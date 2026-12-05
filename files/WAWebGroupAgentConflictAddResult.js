__d(
  "WAWebGroupAgentConflictAddResult",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebInitializeBotContact",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "432";
    function u(e) {
      return e
        .filter(function (e) {
          var t = e.code,
            n = e.userWid;
          return c(t, n);
        })
        .map(function (e) {
          var t = e.userWid;
          return t;
        });
    }
    function c(t, n) {
      return t === e && n.isBot();
    }
    function d(e) {
      var t = []
        .concat(e)
        .sort(f)
        .map(g)
        .find(function (e) {
          return e != null;
        });
      return t == null
        ? m(e.length)
        : s._(/*BTDS*/ "", [s._param("agentName", t)]);
    }
    function m(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      var t = g(e);
      return t == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("agentName", t)]);
    }
    function f(e, t) {
      var n = e.toString(),
        r = t.toString();
      return n === r ? 0 : n < r ? -1 : 1;
    }
    function g(e) {
      var t = o("WAWebContactCollection").ContactCollection.get(e);
      if (t == null) return null;
      var n = o("WAWebContactGetters").getName(t);
      if (
        n != null &&
        n !== "" &&
        n !== o("WAWebInitializeBotContact").getBotPlaceholderName()
      )
        return n;
      var r = o("WAWebContactGetters").getNotifyName(t);
      return r != null && r !== "" ? r : null;
    }
    ((l.getAgentConflictRejectedWids = u),
      (l.isAgentConflictRejection = c),
      (l.formatAgentConflictRefusal = d),
      (l.formatGenericAgentAddRefusal = m),
      (l.formatIncompatibleDeviceAddRefusal = p),
      (l.formatMetaAiIncompatibleVersionRefusal = _));
  },
  226,
);
