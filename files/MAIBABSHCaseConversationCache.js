__d(
  "MAIBABSHCaseConversationCache",
  ["MAIBABSHCaseConversationKey", "WebStorage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 864e5,
      u = new Set();
    function c(e) {
      return u.has(e);
    }
    function d(e) {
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
    function m(t, n, o) {
      if (t == null) return null;
      var a = o != null && Number.isFinite(o) && o > 0 ? o : s;
      try {
        var i = (e || (e = r("WebStorage"))).getSessionStorageForRead(),
          l = i == null ? void 0 : i.getItem(t);
        if (l == null) return null;
        var u = d(l),
          c = u == null ? null : n - u.createdAt;
        if (u != null && c != null && c >= 0 && c < a) return u;
        (c == null || c < 0 || c >= Math.max(a, s)) &&
          (i == null || i.removeItem(t));
      } catch (e) {}
      return null;
    }
    function p(t, n) {
      if (t != null)
        try {
          var o = JSON.stringify(n);
          if (d(o) == null) return;
          (e || (e = r("WebStorage"))).setItemGuarded(
            e.getSessionStorage(),
            t,
            o,
          );
        } catch (e) {}
    }
    function _(t, n) {
      n !== "" && u.add(n);
      var a =
        o("MAIBABSHCaseConversationKey").BSH_CASE_CONVERSATION_PREFIX +
        JSON.stringify([t]).slice(0, -1) +
        ",";
      try {
        var i = (e || (e = r("WebStorage"))).getSessionStorageForRead();
        if (i == null) return;
        for (var l = i.length - 1; l >= 0; l--) {
          var s = i.key(l);
          if (s != null && s.startsWith(a))
            try {
              var c = d(i.getItem(s));
              (c == null ? void 0 : c.externalConversationID) === n &&
                i.removeItem(s);
            } catch (e) {}
        }
      } catch (e) {}
    }
    ((l.getBSHCaseConversationKey = o(
      "MAIBABSHCaseConversationKey",
    ).getBSHCaseConversationKey),
      (l.isBSHCaseConversationUnavailable = c),
      (l.readBSHCaseConversation = m),
      (l.writeBSHCaseConversation = p),
      (l.invalidateBSHCaseConversation = _));
  },
  98,
);
