__d(
  "WAWebDebugUsync",
  [
    "WAWebContactSyncApi",
    "WAWebContactSyncLogger",
    "WAWebMexContactDiscoveryJob",
    "WAWebMexContactsDeltaSyncJob",
    "WAWebNoop",
    "WAWebUsync",
    "WAWebUsyncUser",
    "WAWebWidFactory",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        t === void 0 && (t = "SEARCH"),
        o("WAWebMexContactDiscoveryJob").mexContactDiscovery({
          contacts: e.map(function (e) {
            return e.startsWith("@")
              ? { kind: "username", rawUsername: e.slice(1) }
              : { kind: "phone", rawPn: e.startsWith("+") ? e : "+" + e };
          }),
          context: t,
        })
      );
    }
    e.doc =
      "Send a MEX contact discovery query for phone numbers and @usernames";
    function s(e) {
      var t = e === void 0 ? {} : e,
        n = t.phoneAdds,
        r = n === void 0 ? [] : n,
        a = t.usernameAdds,
        i = a === void 0 ? [] : a,
        l = t.removes,
        s = l === void 0 ? [] : l;
      return o("WAWebMexContactsDeltaSyncJob").mexContactsDeltaSync({
        phoneAdds: r,
        usernameAdds: i.map(function (e) {
          return o("WAWebWidFactory").createUserLidOrThrow(e, "lid");
        }),
        removes: s.map(function (e) {
          var t = e.lid,
            n = e.normalizedPhone;
          return {
            lid:
              t != null
                ? o("WAWebWidFactory").createUserLidOrThrow(t, "lid")
                : null,
            normalizedPhone: n != null ? n : null,
          };
        }),
        context: "MANUAL",
      });
    }
    s.doc =
      "Send a MEX contacts delta sync with phone number adds, username (LID) adds and removes";
    function u(e) {
      r("vulture")("4LpzggQKCbz4fXTe8-jeYB9H6MM=");
      var t = new (o("WAWebUsync").USyncQuery)().withDeviceProtocol();
      return (
        e.forEach(function (e) {
          r("vulture")("r72wIYeYvQalC4LJiZycn5W1bbE=");
          var n = e.includes("@")
            ? o("WAWebWidFactory").createWid(e)
            : o("WAWebWidFactory").createWid(e + "@lid");
          t.withUser(new (o("WAWebUsyncUser").USyncUser)().withId(n));
        }),
        t.execute().then(r("WAWebNoop"))
      );
    }
    u.doc = "Send an usync devices query to a list of lids";
    function c(e) {
      var t = e.map(function (e) {
        return e.includes("@")
          ? o("WAWebWidFactory").createWid(e)
          : o("WAWebWidFactory").createWid(e + "@lid");
      });
      return o("WAWebContactSyncApi").syncContactList(
        { contactIds: t, shouldSyncDevice: !0, mode: "query" },
        o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.DEBUG_FULL,
      );
    }
    c.doc =
      "Sync contact list for a list of wids (calls syncContactList from WAWebContactSyncApi)";
    var d = {
      sendMexContactDiscovery: e,
      sendMexContactsDeltaSync: s,
      sendUsyncDevicesIq: u,
      debugSyncContactList: c,
      USync: {
        USyncQuery: o("WAWebUsync").USyncQuery,
        USyncUser: o("WAWebUsyncUser").USyncUser,
      },
    };
    l.default = d;
  },
  98,
);
