__d(
  "WAWebContactsAndGroupsViewFocusHandoff",
  [],
  function (t, n, r, o, a, i) {
    var e = null;
    function l(t) {
      if (t != null) {
        var n = { itemKey: t };
        ((e = n),
          queueMicrotask(function () {
            e === n && (e = null);
          }));
      }
    }
    function s(t) {
      var n = e;
      return n == null || !t(n.itemKey) ? null : ((e = null), n.itemKey);
    }
    ((i.handOffViewFocus = l), (i.takeViewFocus = s));
  },
  66,
);
