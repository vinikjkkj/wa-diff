__d(
  "WAWebIntegrityUserGroupHash",
  ["WABase64", "WAWebUserPrefsKeys", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    async function u(e, t) {
      var n = new TextEncoder().encode(e.toString() + t.toString() + c()),
        r = await self.crypto.subtle.digest("SHA-1", n);
      return o("WABase64").encodeB64(r);
    }
    function c() {
      var t = r("WAWebUserPrefsStore").getUser(
        o("WAWebUserPrefsKeys").UserPrefs.IntegrityGroupHashSalt,
      );
      if (typeof t == "string" && t.length === e) return t;
      var n = Array.from(
        self.crypto.getRandomValues(new Uint8Array(e)),
        function (e) {
          return s[e % s.length];
        },
      ).join("");
      return (
        r("WAWebUserPrefsStore").setUser(
          o("WAWebUserPrefsKeys").UserPrefs.IntegrityGroupHashSalt,
          n,
        ),
        n
      );
    }
    l.getIntegrityUserGroupHash = u;
  },
  98,
);
