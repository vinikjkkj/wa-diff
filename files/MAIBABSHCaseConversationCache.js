__d(
  "MAIBABSHCaseConversationCache",
  ["MAIBABSHCaseConversationKey", "WebStorage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 864e5;
    function u(e) {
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
    function c(t, n) {
      if (t == null) return null;
      try {
        var o = (e || (e = r("WebStorage"))).getSessionStorageForRead(),
          a = o == null ? void 0 : o.getItem(t);
        if (a == null) return null;
        var i = u(a),
          l = i == null ? null : n - i.createdAt;
        if (i != null && l != null && l >= 0 && l < s) return i;
        o == null || o.removeItem(t);
      } catch (e) {}
      return null;
    }
    function d(t, n) {
      if (t != null)
        try {
          var o = JSON.stringify(n);
          if (u(o) == null) return;
          (e || (e = r("WebStorage"))).setItemGuarded(
            e.getSessionStorage(),
            t,
            o,
          );
        } catch (e) {}
    }
    function m(t, n) {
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
              var c = u(i.getItem(s));
              (c == null ? void 0 : c.externalConversationID) === n &&
                i.removeItem(s);
            } catch (e) {}
        }
      } catch (e) {}
    }
    ((l.getBSHCaseConversationKey = o(
      "MAIBABSHCaseConversationKey",
    ).getBSHCaseConversationKey),
      (l.readBSHCaseConversation = c),
      (l.writeBSHCaseConversation = d),
      (l.invalidateBSHCaseConversation = m));
  },
  98,
);
