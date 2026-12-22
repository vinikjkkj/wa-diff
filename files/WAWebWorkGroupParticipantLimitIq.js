__d(
  "WAWebWorkGroupParticipantLimitIq",
  ["WASmaxParseJid", "WASmaxParseUtils", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    var e = "413";
    function s() {
      if (!o("WAWebWorkFeature").isWork()) return null;
      var t = new Set();
      return {
        onResponse: function (n) {
          t = u(n);
        },
        getError: function (r) {
          return t.has(r) ? e : null;
        },
      };
    }
    function u(t) {
      var n,
        r = new Set();
      if (t.tag !== "iq" || t.attrs.type !== "result") return r;
      var a = o("WASmaxParseUtils").optionalChild(t, "add");
      if (!a.success || a.value == null) return r;
      var i = o("WASmaxParseUtils").maybeChildren(a.value);
      if (!i.success) return r;
      var l = (n = i.value) != null ? n : [],
        s = new Set();
      for (var u of l)
        if (u.tag === "participant") {
          var c = o("WASmaxParseJid").attrUserJid(u, "jid");
          if (c.success) {
            if (s.has(c.value)) {
              r.delete(c.value);
              continue;
            }
            s.add(c.value);
            var d = o("WASmaxParseUtils").attrString(u, "error");
            d.success && d.value === e && r.add(c.value);
          }
        }
      return r;
    }
    l.captureWorkGroupAddParticipantLimit = s;
  },
  98,
);
