__d(
  "WAWebOrgAdminCreatedNotAdded",
  [],
  function (t, n, r, o, a, i) {
    var e = [],
      l = new Set(),
      s = new Map(),
      u = new Map();
    function c(t) {
      var n;
      return (n = s.get(t)) != null ? n : e;
    }
    function d(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    function m(e, t) {
      var n = c(e),
        r = function (n) {
          var e = n.id,
            r = n.type;
          return e === t.id && r === t.type;
        };
      g(
        e,
        n.some(r)
          ? n.map(function (e) {
              return r(e) ? t : e;
            })
          : [].concat(n, [t]),
      );
    }
    function p(e, t) {
      return u.get(e + "/" + t);
    }
    function _(e, t, n) {
      (u.set(e + "/" + t, n),
        g(
          e,
          c(e).filter(function (e) {
            var n = e.id,
              r = e.type;
            return n !== t || r !== "group";
          }),
        ));
    }
    function f(e, t, n) {
      var r = c(e),
        o = r.filter(function (e) {
          var r = e.id,
            o = e.type;
          return r !== n || o !== t;
        });
      o.length < r.length && g(e, o);
    }
    function g(e, t) {
      (s.set(e, t),
        l.forEach(function (e) {
          return e();
        }));
    }
    ((i.getOrgAdminCreatedNotAdded = c),
      (i.subscribeToOrgAdminCreatedNotAdded = d),
      (i.rememberOrgAdminCreatedNotAdded = m),
      (i.getOrgAdminGroupAddedLater = p),
      (i.rememberOrgAdminGroupAddedLater = _),
      (i.forgetOrgAdminCreatedNotAdded = f));
  },
  66,
);
