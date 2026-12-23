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
      var o = c(
          e,
          t,
          n,
          function (e) {
            return e instanceof r("WAWebContactModel") ? e.name : null;
          },
          function (e) {
            return e instanceof r("WAWebContactModel") ? d(e) : null;
          },
        ),
        a = o.eligible,
        i = o.hasScores,
        l = o.ordered;
      return {
        original: e,
        displayed: l != null ? l : e,
        eligible: a,
        hasScores: i,
      };
    }
    function c(e, t, n, r, a) {
      var i = o("WAWebL10NAccentFold").accentFold(t.trim()),
        l = new Map();
      e.length > 1 &&
        s(t) &&
        e.forEach(function (e, t) {
          var s,
            u,
            c,
            d = o("WAWebL10NAccentFold")
              .accentFold((s = r(e)) != null ? s : "")
              .trim();
          if (!(d === i || !d.startsWith(i))) {
            var m = a(e);
            if (m != null) {
              var p = /\s/.test(d.charAt(i.length)),
                _ = (u = l.get(p)) != null ? u : [];
              (_.push({
                index: t,
                rank:
                  (c = n == null ? void 0 : n.get(m)) != null
                    ? c
                    : Number.MAX_SAFE_INTEGER,
              }),
                l.set(p, _));
            }
          }
        });
      var u = null,
        c = !1,
        d = !1;
      for (var m of l.values())
        if (
          !(m.length < 2) &&
          ((c = !0),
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
              (u != null || (u = [].concat(e)), (u[g] = e[p[f].index]));
          }
        }
      return { ordered: u, eligible: c, hasScores: d };
    }
    function d(e) {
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
    ((l.isPeopleNameQuery = s),
      (l.orderPeople = u),
      (l.orderPrefixMatches = c),
      (l.getEligibleLid = d));
  },
  98,
);
