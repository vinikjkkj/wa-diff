__d(
  "WAWebPDFNVariables",
  ["WAWebHatchAgentDisplayName"],
  function (t, n, r, o, a, i, l) {
    var e = /\$\[([A-Z_.]+)\]/g,
      s = new Map([
        [
          "USER.MUSE_NAME",
          o("WAWebHatchAgentDisplayName").getHatchAgentDisplayName,
        ],
      ]);
    function u(t) {
      return t.includes("$[")
        ? t.replace(e, function (e, t) {
            var n = s.get(t);
            return n != null ? n() : e;
          })
        : t;
    }
    l.replacePdfnVariables = u;
  },
  98,
);
