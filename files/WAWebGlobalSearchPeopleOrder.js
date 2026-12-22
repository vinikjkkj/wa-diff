__d(
  "WAWebGlobalSearchPeopleOrder",
  [
    "WAWebChatCollection",
    "WAWebContactGetters",
    "WAWebContactModel",
    "WAWebL10NAccentFold",
    "WAWebLidMigrationUtils",
    "WAWebSuggestibleContact",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new RegExp("\\p{L}", "u");
    function s(t) {
      return !t.trim().startsWith("@") && e.test(t);
    }
    function u(e, t, n) {
      var a = o("WAWebL10NAccentFold").accentFold(t.trim()),
        i = new Map();
      e.length > 1 &&
        s(t) &&
        e.forEach(function (e, t) {
          var l, s, u;
          if (e instanceof r("WAWebContactModel")) {
            var d = o("WAWebL10NAccentFold")
              .accentFold((l = e.name) != null ? l : "")
              .trim();
            if (!(d === a || !d.startsWith(a))) {
              var m = c(e);
              if (m != null) {
                var p = /\s/.test(d.charAt(a.length)),
                  _ = (s = i.get(p)) != null ? s : [];
                (_.push({
                  index: t,
                  rank:
                    (u = n == null ? void 0 : n.get(m)) != null
                      ? u
                      : Number.MAX_SAFE_INTEGER,
                }),
                  i.set(p, _));
              }
            }
          }
        });
      var l = null,
        u = !1,
        d = !1;
      for (var m of i.values())
        if (
          !(m.length < 2) &&
          ((u = !0),
          !!m.some(function (e) {
            return e.rank !== Number.MAX_SAFE_INTEGER;
          }))
        ) {
          d = !0;
          var p = [].concat(m).sort(function (e, t) {
            return e.rank - t.rank;
          });
          for (var _ of m.entries()) {
            var f = _[0],
              g = _[1].index;
            g !== p[f].index &&
              (l != null || (l = [].concat(e)), (l[g] = e[p[f].index]));
          }
        }
      return {
        original: e,
        displayed: l != null ? l : e,
        eligible: u,
        hasScores: d,
      };
    }
    function c(e) {
      var t;
      return !e.id.isRegularUser() ||
        !o("WAWebContactGetters").getIsWAContact(e) ||
        !e.isActive() ||
        !o("WAWebSuggestibleContact").isSuggestibleContact(e) ||
        ((t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
          e.id,
        )) == null
          ? void 0
          : t.isLocked) === !0
        ? null
        : o("WAWebLidMigrationUtils").toUserLid(e.id);
    }
    ((l.isPeopleNameQuery = s), (l.orderPeople = u), (l.getEligibleLid = c));
  },
  98,
);
