__d(
  "WAWebContactsAndGroupsAboutLoader",
  [
    "WAWebContactCollection",
    "WAWebContactsAndGroupsSession",
    "WAWebFrontendContactGetters",
    "WAWebIdleTaskRunner",
    "WAWebTextStatusAction",
    "WAWebTextStatusUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map(),
      s = new Map(),
      u = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      c = null;
    function d(t) {
      var n,
        r = t.toString();
      (e.set(r, ((n = e.get(r)) != null ? n : 0) + 1),
        f().has(r) || (s.set(r, t), p()));
      var o = !0;
      return function () {
        o && ((o = !1), m(r));
      };
    }
    function m(t) {
      var n,
        r = ((n = e.get(t)) != null ? n : 0) - 1;
      if (r > 0) {
        e.set(t, r);
        return;
      }
      (e.delete(t), s.delete(t));
    }
    function p() {
      (c == null || !o("WAWebIdleTaskRunner").UIBusyTasks.isInQueue(c)) &&
        (c = o("WAWebIdleTaskRunner").UIBusyTasks.enqueue(_));
    }
    function _() {
      var e = f(),
        t = function () {
          var t = n[0],
            r = n[1];
          s.delete(t);
          var a = o("WAWebFrontendContactGetters").getTextStatusLastUpdateTime(
            o("WAWebContactCollection").ContactCollection.gadd(r),
          );
          !e.has(t) &&
            o("WAWebTextStatusUtils").isTextStatusNotFetched(a) &&
            (e.add(t),
            o("WAWebTextStatusAction")
              .getTextStatus(r, a)
              .finally(function () {
                e.delete(t);
              }));
        };
      for (var n of s) t();
    }
    function f() {
      var e = u.get();
      if (e != null) return e;
      var t = new Set();
      return (u.set(t), t);
    }
    l.wantAbout = d;
  },
  98,
);
