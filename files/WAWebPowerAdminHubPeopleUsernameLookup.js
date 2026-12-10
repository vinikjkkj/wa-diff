__d(
  "WAWebPowerAdminHubPeopleUsernameLookup",
  [
    "WAJids",
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebMexUsync",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 10;
    function s(e) {
      var t = e.isSavedContact,
        n = e.wid;
      if (!t || !n.isLid() || o("WAWebUserUtils").isMeAccount(n)) return null;
      var r = o("WAWebContactCollection").ContactCollection.get(n);
      return r == null ||
        !o("WAWebContactCollectionUtils").passesContactFilter(r, {}) ||
        (o("WAWebApiContact").getPhoneNumber(n) != null &&
          o("WAWebApiContact").getPnIfLidIsLatestMapping(n) == null)
        ? null
        : o("WAWebWidToJid").userLidtoLidUserJid(n);
    }
    async function u(t) {
      var n = new Set(t),
        r = new Map();
      if (n.size === 0 || n.size > e) return { type: "answered", answers: r };
      var a = await o("WAWebMexUsync").mexUsyncQuery({
          users: Array.from(n.values(), function (e) {
            return { jid: e };
          }),
          telemetry: { context: "INTERACTIVE" },
          fetch: { username: !0 },
          withoutRetry: !0,
        }),
        i = a.error,
        l = a.response;
      if (l == null) return { type: "failed", error: i };
      n.forEach(function (e) {
        return r.set(e, null);
      });
      var s = new Set();
      for (var u of l) {
        var d = u.jid,
          m = u.username_info,
          p = c(d, n);
        if (p != null) {
          if (s.has(p)) {
            r.set(p, null);
            continue;
          }
          if ((s.add(p), m == null)) {
            r.delete(p);
            continue;
          }
          var _ = (function (e) {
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
          })(m);
          r.set(
            p,
            _ == null ? null : o("WAWebUsernameTypes").displayUsername(_),
          );
        }
      }
      return { type: "answered", answers: r };
    }
    function c(e, t) {
      var n = o("WAJids").interpretAndValidateJid(e);
      return n.jidType === "lidUser" && n.userJid === e && t.has(n.userJid)
        ? n.userJid
        : null;
    }
    ((l.PEOPLE_USERNAME_BATCH_SIZE = e),
      (l.getLookupLid = s),
      (l.fetchPeopleUsernames = u));
  },
  98,
);
