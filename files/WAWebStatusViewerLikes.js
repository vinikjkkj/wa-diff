__d(
  "WAWebStatusViewerLikes",
  [
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebLidMigrationUtils",
    "WAWebUserPrefsGeneral",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (
        o("WAWebUserPrefsGeneral").getUserPrivacySettings().readReceipts ===
        "none"
      )
        return [];
      var n = r("compactMap")(
        t.flatMap(function (e) {
          var t = e.reactionSenders;
          return t;
        }),
        u,
      );
      if (n.length === 0) return [];
      var a = new Set(
          e.map(function (e) {
            var t = e.id;
            return t.toString();
          }),
        ),
        i = [];
      for (var l of n) {
        var s = l.id,
          c = l.senderIds,
          d = l.t;
        c.some(function (e) {
          return a.has(e);
        }) ||
          (c.forEach(function (e) {
            return a.add(e);
          }),
          i.push({ id: s, t: d }));
      }
      return i;
    }
    function s(e) {
      if (r("WAWebWid").isNewsletter(e)) return null;
      var t;
      try {
        t = o("WAWebWidFactory").createUserWidOrThrow(e);
      } catch (e) {
        return null;
      }
      var n = t.isLid()
        ? o("WAWebApiContact").getPnIfLidIsLatestMapping(t)
        : o("WAWebApiContact").getAlternateUserWid(t);
      return n == null ? void 0 : n.toString();
    }
    function u(e) {
      var t = e.senderUserJid,
        n = e.timestamp,
        r = d(t);
      if (r == null || o("WAWebUserUtils").isMeAccount(r)) return null;
      var a = s(t);
      return r.isLid() && !c(r, a)
        ? null
        : {
            id: r,
            t: o("WATimeUtils").castMilliSecondsToUnixTime(n),
            senderIds: a == null ? [t] : [t, a],
          };
    }
    function c(e, t) {
      var n;
      return t != null
        ? !0
        : o("WAWebLidMigrationUtils").toPn(e) == null &&
            ((n = o("WAWebContactCollection").ContactCollection.get(e)) == null
              ? void 0
              : n.username) != null;
    }
    function d(e) {
      try {
        return o("WAWebWidFactory").createUserWidOrThrow(e);
      } catch (e) {
        return null;
      }
    }
    ((l.getLikersWithoutReceipt = e), (l.getAlternateSenderId = s));
  },
  98,
);
