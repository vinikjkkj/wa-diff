__d(
  "WAWebOrgAdminCreatedNotAdded",
  [],
  function (t, n, r, o, a, i) {
    var e = [],
      l = new Set(),
      s = new Map();
    function u(t) {
      var n;
      return (n = s.get(t)) != null ? n : e;
    }
    function c(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    function d(e, t) {
      var n = u(e);
      n.some(function (e) {
        var n = e.id,
          r = e.type;
        return n === t.id && r === t.type;
      }) || p(e, [].concat(n, [t]));
    }
    function m(e, t, n) {
      var r = u(e),
        o = r.filter(function (e) {
          var r = e.id,
            o = e.type;
          return r !== n || o !== t;
        });
      o.length < r.length && p(e, o);
    }
    function p(e, t) {
      (s.set(e, t),
        l.forEach(function (e) {
          return e();
        }));
    }
    ((i.getOrgAdminCreatedNotAdded = u),
      (i.subscribeToOrgAdminCreatedNotAdded = c),
      (i.rememberOrgAdminCreatedNotAdded = d),
      (i.forgetOrgAdminCreatedNotAdded = m));
  },
  66,
);
