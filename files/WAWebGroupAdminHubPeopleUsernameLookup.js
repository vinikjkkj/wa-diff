__d(
  "WAWebGroupAdminHubPeopleUsernameLookup",
  ["WAJids", "WAWebMexUsync", "WAWebUsernameTypes"],
  function (t, n, r, o, a, i, l) {
    var e = 10;
    async function s(t) {
      var n = new Set(t),
        r = new Map();
      if (n.size === 0 || n.size > e) return r;
      var a = await o("WAWebMexUsync").mexUsyncQuery({
          users: Array.from(n.values(), function (e) {
            return { jid: e };
          }),
          telemetry: { context: "INTERACTIVE" },
          fetch: { username: !0 },
          withoutRetry: !0,
        }),
        i = a.response;
      if (i == null) return null;
      var l = new Set();
      for (var s of i) {
        var u = s.jid,
          c = s.username_info,
          d = o("WAJids").interpretAndValidateJid(u);
        if (
          !(d.jidType !== "lidUser" || d.userJid !== u || !n.has(d.userJid))
        ) {
          var m = d.userJid;
          if (l.has(m)) {
            r.delete(m);
            continue;
          }
          l.add(m);
          var p = (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "XWA2Username" &&
              "username" in e
            ) {
              var t = e.username;
              return o("WAWebUsernameTypes").asMaybeUsername(t);
            }
            return null;
          })(c);
          p != null && r.set(m, o("WAWebUsernameTypes").displayUsername(p));
        }
      }
      return r;
    }
    ((l.PEOPLE_USERNAME_BATCH_SIZE = e), (l.fetchPeopleUsernames = s));
  },
  98,
);
