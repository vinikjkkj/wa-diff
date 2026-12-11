__d(
  "WAWebHatchAgentDisplayName",
  [
    "fbt",
    "WAWebAIHatchIdentityStore",
    "WAWebBotUtils",
    "WAWebContactCollection",
    "WAWebHatchGating",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      var e,
        t,
        n = [
          (e = o("WAWebContactCollection").ContactCollection.get(
            o("WAWebBotUtils").HATCH_BOT_FBID_WID,
          )) == null
            ? void 0
            : e.name,
          (t = o("WAWebAIHatchIdentityStore").getCachedHatchIdentity()) == null
            ? void 0
            : t.name,
          o("WAWebHatchGating").getHatchBotName(),
        ]
          .map(function (e) {
            var t;
            return (t = e == null ? void 0 : e.trim()) != null ? t : "";
          })
          .find(function (e) {
            return e !== "";
          });
      return n != null ? n : s._(/*BTDS*/ "").toString();
    }
    l.getHatchAgentDisplayName = e;
  },
  226,
);
