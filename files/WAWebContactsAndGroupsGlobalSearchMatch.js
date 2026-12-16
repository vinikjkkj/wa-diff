__d(
  "WAWebContactsAndGroupsGlobalSearchMatch",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebContactSearchGatingUtils",
    "WAWebFrontendChatGetters",
    "WAWebL10NAccentFold",
    "WAWebPhoneNumberSearch",
    "WAWebSlicedMatcher",
    "WAWebUnnamedGroupSearch",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebL10NAccentFold").accentFold(e.trim());
      if (t === "") return !1;
      var n = o("WAWebPhoneNumberSearch").numberSearch(t),
        r = o("WAWebChatCollection")
          .ChatCollection.getModelsArray()
          .filter(o("WAWebFrontendChatGetters").getShouldAppearInList),
        a = o("WAWebContactCollection")
          .ContactCollection.getModelsArray()
          .filter(function (e) {
            return o("WAWebContactCollectionUtils").passesContactFilter(e, {
              showMe: !0,
            });
          }),
        i =
          r.some(function (e) {
            return (
              e.contact.searchMatchExact(t, n) != null ||
              o("WAWebUnnamedGroupSearch").searchMatchUnnamedGroupExact(e, t) !=
                null
            );
          }) ||
          a.some(function (e) {
            return e.searchMatchPrefix(t, n) != null;
          });
      return (
        i ||
        s(
          u(
            [].concat(
              r.map(function (e) {
                return e.contact;
              }),
              a,
            ),
          ),
          t,
        )
      );
    }
    function s(e, t) {
      if (
        !o("WAWebContactSearchGatingUtils").canTermsMeetFuzzySearchThreshold(
          t.split(/\s+/).filter(Boolean),
        )
      )
        return !1;
      var n = new (o("WATimeUtils").MonotonicTimer)(),
        r =
          o("WAWebContactSearchGatingUtils").getFuzzySearchTimeoutThreshold() *
          1e3,
        a = !1,
        i = o("WAWebSlicedMatcher").drainMatcherSync({
          candidates: e,
          isTimedOut: function () {
            return ((a = n.elapsed() > r), a);
          },
          limit: 1,
          matchOne: function (n) {
            return n.searchMatchFuzzy(t) != null ? n : null;
          },
        });
      return i.length > 0 ? !0 : a || n.elapsed() > r ? null : !1;
    }
    function u(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = e.id.toString();
          t.has(n) || t.set(n, e);
        }),
        Array.from(t.values())
      );
    }
    l.hasGlobalSearchMatch = e;
  },
  98,
);
