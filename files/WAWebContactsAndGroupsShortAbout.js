__d(
  "WAWebContactsAndGroupsShortAbout",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsGroupInteractions",
    "WAWebContactsAndGroupsSampleData",
    "WAWebTextStatusUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = 4,
      u = 2,
      c = [],
      d = null;
    function m(e) {
      return e.isRegularUser();
    }
    function p(e, t, n, r) {
      var a = t.textStatusEphemeralDuration,
        i = t.textStatusExpiryTs;
      return m(e) &&
        o("WAWebTextStatusUtils").isEphemeralTextStatus(a) &&
        (i == null || i > n) &&
        o("WAWebTextStatusUtils").shouldDisplayTextStatus(t)
        ? { emoji: t.textStatusEmoji, text: t.textStatusString }
        : r
          ? f(e)
          : null;
    }
    function _(e, t) {
      var n = e.textStatusEphemeralDuration,
        r = e.textStatusExpiryTs,
        a =
          o("WAWebTextStatusUtils").isEphemeralTextStatus(n) &&
          r != null &&
          r <= t;
      return !a && o("WAWebTextStatusUtils").hasTextStatusSet(e)
        ? { emoji: e.textStatusEmoji, text: e.textStatusString }
        : null;
    }
    function f(t) {
      var n =
        o("WAWebContactsAndGroupsSampleData").getSampleDataSession() +
        ":" +
        o("WAWebContactCollection").ContactCollection.length;
      d !== n &&
        ((c = o("WAWebContactsAndGroupsSampleData")
          .getSampleContacts()
          .map(function (e) {
            return g(e.id);
          })),
        (d = n));
      var r = c.indexOf(g(t));
      return r < 0 || r % e !== u
        ? null
        : {
            emoji: null,
            isSample: !0,
            text:
              Math.floor(r / e) % 2 === 0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          };
    }
    function g(e) {
      var t;
      return (t = o("WAWebContactsAndGroupsGroupInteractions").getPersonKey(
        e,
      )) != null
        ? t
        : e.toString();
    }
    ((l.canShowShortAbout = m), (l.getShortAbout = p), (l.getOwnAbout = _));
  },
  226,
);
