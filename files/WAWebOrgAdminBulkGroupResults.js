__d(
  "WAWebOrgAdminBulkGroupResults",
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
      p(e, [t].concat(u(e)));
    }
    function m(e, t) {
      p(
        e,
        u(e).filter(function (e) {
          return e !== t;
        }),
      );
    }
    function p(e, t) {
      (s.set(e, t),
        l.forEach(function (e) {
          return e();
        }));
    }
    ((i.getOrgAdminBulkGroupResults = u),
      (i.subscribeToOrgAdminBulkGroupResults = c),
      (i.addOrgAdminBulkGroupResult = d),
      (i.removeOrgAdminBulkGroupResult = m));
  },
  66,
);
