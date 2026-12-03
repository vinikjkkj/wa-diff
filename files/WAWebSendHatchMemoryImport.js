__d(
  "WAWebSendHatchMemoryImport",
  ["fbt", "WAWebSendHatchMuseChatText"],
  function (t, n, r, o, a, i, l, s) {
    var e = 40960;
    function u(t) {
      var n = t.trim();
      if (n === "") return null;
      var r = s._(/*BTDS*/ "").toString(),
        o =
          r +
          `

---
` +
          n +
          `
---`;
      return new TextEncoder().encode(o).length > e ? null : o;
    }
    async function c(e, t) {
      var n = u(e);
      return n == null
        ? null
        : o("WAWebSendHatchMuseChatText").sendHatchMuseChatText(
            n,
            "hatchImportMemoryDrawer",
            t,
          );
    }
    ((l.buildHatchMemoryImportMessage = u), (l.sendHatchMemoryImport = c));
  },
  226,
);
