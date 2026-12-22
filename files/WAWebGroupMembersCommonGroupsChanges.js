__d(
  "WAWebGroupMembersCommonGroupsChanges",
  [],
  function (t, n, r, o, a, i) {
    var e = new WeakMap(),
      l = 0,
      s = 0;
    function u() {
      return l;
    }
    function c() {
      (l++, (s = l));
    }
    function d(t) {
      (l++,
        t.forEach(function (t) {
          t != null && e.set(t, l);
        }));
    }
    function m(t, n) {
      var r;
      return Math.max(s, (r = e.get(t)) != null ? r : 0) > n;
    }
    ((i.getCommonGroupsChangeCount = u),
      (i.recordCommonGroupsChangeForAll = c),
      (i.recordCommonGroupsChangeFor = d),
      (i.commonGroupsChangedSince = m));
  },
  66,
);
