__d(
  "MAIBABSHCaseConversationCache",
  ["MAIBABSHCaseConversationKey", "WebStorage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 864e5,
      u = new Set(),
      c = new Set();
    function d(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function m(e) {
      return u.has(e);
    }
    function p(e) {
      if (e == null) return null;
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return null;
      }
      return t == null ||
        typeof t != "object" ||
        !("createdAt" in t) ||
        typeof t.createdAt != "number" ||
        !Number.isFinite(t.createdAt) ||
        t.createdAt < 0 ||
        !("externalConversationID" in t) ||
        typeof t.externalConversationID != "string" ||
        t.externalConversationID.trim() === "" ||
        !("linkedAdAccountID" in t) ||
        !(
          t.linkedAdAccountID === null ||
          (typeof t.linkedAdAccountID == "string" &&
            t.linkedAdAccountID !== "" &&
            t.linkedAdAccountID !== "0")
        )
        ? null
        : {
            createdAt: t.createdAt,
            externalConversationID: t.externalConversationID,
            linkedAdAccountID: t.linkedAdAccountID,
          };
    }
    function _(t, n, o) {
      if (t == null) return null;
      var a = o != null && Number.isFinite(o) && o > 0 ? o : s;
      try {
        var i = (e || (e = r("WebStorage"))).getSessionStorageForRead(),
          l = i == null ? void 0 : i.getItem(t);
        if (l == null) return null;
        var u = p(l),
          c = u == null ? null : n - u.createdAt;
        if (u != null && c != null && c >= 0 && c < a) return u;
        (c == null || c < 0 || c >= Math.max(a, s)) &&
          (i == null || i.removeItem(t));
      } catch (e) {}
      return null;
    }
    function f(t, n) {
      if (t != null)
        try {
          var o = JSON.stringify(n);
          if (p(o) == null) return;
          (e || (e = r("WebStorage"))).setItemGuarded(
            e.getSessionStorage(),
            t,
            o,
          );
        } catch (e) {}
    }
    function g(t, n) {
      if (n !== "") {
        u.add(n);
        for (var a of c)
          try {
            a(n);
          } catch (e) {}
      }
      var i =
        o("MAIBABSHCaseConversationKey").BSH_CASE_CONVERSATION_PREFIX +
        JSON.stringify([t]).slice(0, -1) +
        ",";
      try {
        var l = (e || (e = r("WebStorage"))).getSessionStorageForRead();
        if (l == null) return;
        for (var s = l.length - 1; s >= 0; s--) {
          var d = l.key(s);
          if (d != null && d.startsWith(i))
            try {
              var m = p(l.getItem(d));
              (m == null ? void 0 : m.externalConversationID) === n &&
                l.removeItem(d);
            } catch (e) {}
        }
      } catch (e) {}
    }
    ((l.getBSHCaseConversationKey = o(
      "MAIBABSHCaseConversationKey",
    ).getBSHCaseConversationKey),
      (l.onBSHCaseConversationUnavailable = d),
      (l.isBSHCaseConversationUnavailable = m),
      (l.readBSHCaseConversation = _),
      (l.writeBSHCaseConversation = f),
      (l.invalidateBSHCaseConversation = g));
  },
  98,
);
