__d(
  "WAWebNewsletterStarCountLocalChange",
  [
    "WAJids",
    "WAWebBackendApi",
    "WAWebModelStorageUtils",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterStarCountLocalState",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      return !(await o("WAWebNewsletterDBUtils").hasAdminOrOwnerMembership(
        o("WAJids").toNewsletterJid(e.toJid()),
      )) ||
        !o(
          "WAWebNewsletterCommonGatingUtils",
        ).isNewsletterMessageInsightsEnabled()
        ? []
        : o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["message"],
              async function (e) {
                var r = e[0],
                  a = await r.bulkGet(
                    t.map(function (e) {
                      return e.id.toString();
                    }),
                  ),
                  i = c(a, t, n),
                  l = i.applied,
                  s = i.moved;
                return (
                  s.size !== 0 && (await r.bulkCreateOrMerge(b(s))),
                  o("WAWebNewsletterStarCountLocalState").onStarsCountCommit(
                    function () {
                      (l.forEach(_), v(s));
                    },
                  ),
                  l.map(function (e) {
                    var t = e.change;
                    return t;
                  })
                );
              },
              "applyLocalStarsCountChange",
            );
    }
    function s(e) {
      e.forEach(f);
    }
    async function u(e) {
      (e.forEach(h),
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["message"],
            async function (t) {
              var n = t[0],
                r = new Set(
                  e.filter(y).map(function (e) {
                    return e.update.id.toString();
                  }),
                ),
                a = await n.bulkGet(Array.from(r)),
                i = C(r),
                l = m(a);
              (l.size !== 0 && (await n.bulkCreateOrMerge(b(l))),
                o("WAWebNewsletterStarCountLocalState").onStarsCountCommit(
                  function () {
                    (g(i), v(l));
                  },
                ));
            },
            "revertLocalStarsCountChange",
          ));
    }
    function c(e, t, n) {
      var r = [],
        a = new Map();
      return (
        e.forEach(function (e, i) {
          var l;
          if (e != null) {
            var s = (l = e.starsCount) != null ? l : 0,
              u = o(
                "WAWebNewsletterStarCountLocalState",
              ).trackedStarsCounts.get(e.id),
              c = d(u, s, n),
              m =
                (u == null ? void 0 : u.awaitsServerCount) === !0
                  ? s
                  : o("WAWebNewsletterStarCountLocalState").changeStarsCount(
                      c,
                      n,
                    ).count;
            (m !== s && a.set(e.id, m),
              (m !== s || u != null) &&
                r.push({ before: c, change: { update: t[i], delta: n } }));
          }
        }),
        { applied: r, moved: a }
      );
    }
    function d(e, t, n) {
      return e == null
        ? { count: t, hasOwnStar: n === -1 }
        : e.changes.size !== 0
          ? p(e)
          : { count: t, hasOwnStar: e.base.hasOwnStar };
    }
    function m(e) {
      var t = new Map();
      for (var n of e)
        if (n != null) {
          var r = o(
            "WAWebNewsletterStarCountLocalState",
          ).trackedStarsCounts.get(n.id);
          if (r != null && !r.awaitsServerCount) {
            var a,
              i = p(r),
              l = i.count;
            l !== ((a = n.starsCount) != null ? a : 0) && t.set(n.id, l);
          }
        }
      return t;
    }
    function p(e) {
      var t = e.base;
      for (var n of e.changes) {
        var r = n[0],
          a = n[1];
        a !== "failed" &&
          (t = o("WAWebNewsletterStarCountLocalState").changeStarsCount(
            t,
            r.delta,
          ));
      }
      return t;
    }
    function _(e) {
      var t,
        n = e.before,
        r = e.change,
        a = r.update.id.toString(),
        i =
          (t = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(
            a,
          )) != null
            ? t
            : {
                base: n,
                isStarred: !1,
                awaitsServerCount: !1,
                changes: new Map(),
              };
      (i.changes.size === 0 && (i.base = n),
        (i.isStarred = r.delta === 1),
        i.changes.set(r, "pending"),
        o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.set(a, i));
    }
    function f(e) {
      var t = e.update.id.toString(),
        n = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(t);
      n != null &&
        n.changes.get(e) === "pending" &&
        (n.changes.set(e, "settled"),
        o("WAWebNewsletterStarCountLocalState").foldSettledChanges(t, n));
    }
    function g(e) {
      for (var t of e) {
        var n = t.update.id.toString(),
          r = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(n);
        r != null &&
          r.changes.delete(t) &&
          o("WAWebNewsletterStarCountLocalState").foldSettledChanges(n, r);
      }
    }
    function h(e) {
      var t = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(
        e.update.id.toString(),
      );
      t != null && t.changes.get(e) === "pending" && t.changes.set(e, "failed");
    }
    function y(e) {
      var t;
      return (
        ((t = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(
          e.update.id.toString(),
        )) == null
          ? void 0
          : t.changes.get(e)) === "failed"
      );
    }
    function C(e) {
      var t = new Set();
      for (var n of e)
        for (var r of (a =
          (i = o("WAWebNewsletterStarCountLocalState").trackedStarsCounts.get(
            n,
          )) == null
            ? void 0
            : i.changes) != null
          ? a
          : []) {
          var a,
            i,
            l = r[0],
            s = r[1];
          s === "failed" && t.add(l);
        }
      return t;
    }
    function b(e) {
      return Array.from(e, function (e) {
        var t = e[0],
          n = e[1];
        return { id: t, starsCount: n };
      });
    }
    function v(e) {
      e.size !== 0 &&
        o("WAWebBackendApi").frontendFireAndForget(
          "updateNewsletterStarsCounts",
          { starsCounts: e },
        );
    }
    ((l.applyLocalStarsCountChange = e),
      (l.settleLocalStarsCountChange = s),
      (l.revertLocalStarsCountChange = u));
  },
  98,
);
