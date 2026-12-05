__d(
  "WAWebContactsAndGroupsSuggestionDismissals",
  [
    "WAHashStringToNumber",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebEventEmitter",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsDismissedSuggestions",
      s = "h:",
      u = new (r("WAWebEventEmitter"))();
    function c(e, t, n) {
      return d(e.id, t, n);
    }
    function d(e, t, n) {
      return y(L(e, t), n);
    }
    function m(e, t, n) {
      p(e.id, t, n);
    }
    function p(e, t, n) {
      C(L(e, t), n);
    }
    function _(e, t, n) {
      return y(e + ":" + t, n);
    }
    function f(e, t) {
      var n = v();
      return function (r) {
        var o = n[S(e + ":" + r)];
        return o != null && R(o, t);
      };
    }
    function g(e, t, n) {
      C(e + ":" + t, n);
    }
    function h(t) {
      var n = r("WAWebUserPrefsStore").getUser(e);
      if (!(n == null || typeof n != "object")) {
        var o = Object.entries(n).some(function (e) {
          var n = e[0],
            r = e[1];
          return !n.startsWith(s) || typeof r != "number" || !R(r, t);
        });
        o && r("WAWebUserPrefsStore").setUser(e, b(t));
      }
    }
    function y(e, t) {
      var n = v()[S(e)];
      return n != null && R(n, t);
    }
    function C(t, n) {
      var o = b(n);
      ((o[S(t)] = n),
        r("WAWebUserPrefsStore").setUser(e, o),
        u.trigger("change"));
    }
    function b(e) {
      var t = {};
      return (
        Object.entries(v()).forEach(function (n) {
          var r = n[0],
            o = n[1];
          R(o, e) && (t[r] = o);
        }),
        t
      );
    }
    function v() {
      var t = r("WAWebUserPrefsStore").getUser(e),
        n = {};
      return (
        t == null ||
          typeof t != "object" ||
          Object.entries(t).forEach(function (e) {
            var t = e[0],
              r = e[1];
            typeof r == "number" && (n[t.startsWith(s) ? t : S(t)] = r);
          }),
        n
      );
    }
    function S(e) {
      return "" + s + o("WAHashStringToNumber").hashStringToNumber(e);
    }
    function R(e, t) {
      return t - e < o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS;
    }
    function L(e, t) {
      return e.toString() + ":" + t;
    }
    ((l.groupSuggestionDismissals = u),
      (l.isGroupSuggestionDismissed = c),
      (l.isGroupSuggestionDismissedForChatId = d),
      (l.dismissGroupSuggestion = m),
      (l.dismissGroupSuggestionForChatId = p),
      (l.isAttentionItemDismissed = _),
      (l.createAttentionItemDismissedCheck = f),
      (l.dismissAttentionItem = g),
      (l.rewriteStoredDismissals = h));
  },
  98,
);
