__d(
  "WAWebContactsAndGroupsNotSavedApart",
  ["WAWebContactCollection", "WAWebFrontendContactGetters"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return !o("WAWebFrontendContactGetters").getIsMyContact(e);
    }
    function s(e) {
      var t = [],
        n = [];
      return (
        e.forEach(function (e) {
          (d(e) ? n : t).push(e);
        }),
        n.length === 0 ? e : [].concat(t, n)
      );
    }
    function u(t) {
      var n = [],
        r = [];
      if (
        (t.forEach(function (t) {
          t.kind === "contact" && (e(t.contact) ? r : n).push(t);
        }),
        r.length === 0 || n.length === 0)
      )
        return t;
      var o = [].concat(n, r),
        a = 0;
      return t.map(function (e) {
        return e.kind === "contact" ? o[a++] : e;
      });
    }
    function c(e) {
      var t = e[e.length - 1];
      return t == null || !d(t) ? null : d(e[0]) ? "only" : "below";
    }
    function d(t) {
      var n = o("WAWebContactCollection").ContactCollection.get(t);
      return n != null && e(n);
    }
    ((l.isNotSavedContact = e),
      (l.putSavedContactIdsFirst = s),
      (l.putSavedContactEntriesFirst = u),
      (l.getNotSavedPlace = c));
  },
  98,
);
