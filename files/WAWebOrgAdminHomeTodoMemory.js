__d(
  "WAWebOrgAdminHomeTodoMemory",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set(),
      l = null;
    function s() {
      return e;
    }
    function u(t) {
      return ((e = new Set([].concat(Array.from(e), t))), e);
    }
    function c(e) {
      return e === l;
    }
    function d(e, t) {
      l = t ? e : null;
    }
    function m() {
      ((e = new Set()), (l = null));
    }
    ((i.getOrgAdminDismissedHomeTodoIDs = s),
      (i.dismissOrgAdminHomeTodo = u),
      (i.isOrgAdminHomeTodoExpanded = c),
      (i.rememberOrgAdminHomeTodoExpanded = d),
      (i.resetOrgAdminHomeTodoMemory = m));
  },
  66,
);
