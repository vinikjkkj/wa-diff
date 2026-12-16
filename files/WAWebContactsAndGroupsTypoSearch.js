__d(
  "WAWebContactsAndGroupsTypoSearch",
  [
    "WATimeUtils",
    "WAWebContactSearchGatingUtils",
    "WAWebL10NAccentFold",
    "WAWebSlicedMatcher",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "",
      s = 0,
      u = new Map();
    function c(e, t, n, r, a) {
      var i = e.filter(r),
        l = o("WAWebL10NAccentFold").accentFold(t.trim());
      return i.length > 0 ||
        l === "" ||
        !o("WAWebContactSearchGatingUtils").canTermsMeetFuzzySearchThreshold(
          l.split(/\s+/).filter(Boolean),
        )
        ? i.filter(n)
        : f(e, l, a).filter(n);
    }
    function d(e, t) {
      return e.searchMatchFuzzy(t) != null;
    }
    function m(e, t) {
      return e.contact.searchMatchFuzzy(t) != null;
    }
    function p(e, t) {
      return m(e, t);
    }
    function _() {
      h("");
    }
    function f(t, n, r) {
      e !== n && h(n);
      var a = u.get(r);
      if (a != null) {
        if (g(a.items, t))
          return t.filter(function (e) {
            return a.matches.has(e);
          });
        s = 0;
      }
      var i = new (o("WATimeUtils").MonotonicTimer)(),
        l =
          o("WAWebContactSearchGatingUtils").getFuzzySearchTimeoutThreshold() *
          1e3,
        c = s,
        d = o("WAWebSlicedMatcher").drainMatcherSync({
          candidates: t,
          isTimedOut: function () {
            return c + i.elapsed() > l;
          },
          matchOne: function (t) {
            return r(t, n) ? t : null;
          },
        });
      return (
        (s = c + i.elapsed()),
        u.set(r, { items: new Set(t), matches: new Set(d) }),
        d
      );
    }
    function g(e, t) {
      return (
        e.size === t.length &&
        t.every(function (t) {
          return e.has(t);
        })
      );
    }
    function h(t) {
      ((e = t), (s = 0), (u = new Map()));
    }
    ((l.filterWithTypoFallback = c),
      (l.matchesContactWithTypos = d),
      (l.matchesChatWithTypos = m),
      (l.matchesCommunityWithTypos = p),
      (l.resetTypoSearchForTesting = _));
  },
  98,
);
