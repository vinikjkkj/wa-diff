__d(
  "PermissionTasksImplicationHelpers",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.action,
        n = e.currentSelectedTaskIDs,
        r = e.getHardImpliedTaskIDs,
        o = e.getSoftImpliedTaskIDs,
        a = e.taskID,
        i = Array.from(n);
      switch (t) {
        case "add":
          i = [].concat(i, Array.from(r(a)), Array.from(o(a)), [a]);
          break;
        case "remove":
          i = i.filter(function (e) {
            var t = e === a || r(a).has(e) || o(a).has(e);
            return !t;
          });
          break;
      }
      return (
        (i = [].concat(
          i,
          i
            .filter(function (e) {
              return e !== a;
            })
            .flatMap(function (e) {
              return Array.from(r(e));
            }),
        )),
        new Set(i)
      );
    }
    function l(e) {
      var t = e.currentSelectedTaskIDs,
        n = e.getHardImpliedTaskIDs,
        r = e.taskID;
      if (!t.has(r)) return { isDisabled: !1, parentTaskID: null };
      var o = 0,
        a = null;
      for (var i of t) {
        var l = n(i);
        l.has(r) && l.size > o && ((o = l.size), (a = i));
      }
      if (a == null) return { isDisabled: !1, parentTaskID: null };
      var s = n(r).has(a);
      return s
        ? { isDisabled: !1, parentTaskID: null }
        : { isDisabled: !0, parentTaskID: a };
    }
    ((i.getSelectedTaskIDsWithImplications = e),
      (i.getIsTaskDisabledDueToImplication = l));
  },
  66,
);
