__d(
  "GeoComplexSelectorUtils",
  ["HierarchicalTreeSearchableEntry", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useMemo;
    function d(e, t) {
      return c(
        function () {
          if (!t) return e;
          var n = [],
            r = e.reduce(function (e, t) {
              var r = t.getPathFromRootIDsToString();
              return (
                e[r] == null &&
                  (r === "" ? (n = [r].concat(n)) : n.push(r), (e[r] = [])),
                e[r].push(t),
                e
              );
            }, {}),
            o = [];
          for (var a of n) {
            var i = r[a];
            (a != null && o.push(i[0].getPathFromRoot()), o.push.apply(o, i));
          }
          return o;
        },
        [e, t],
      );
    }
    function m(e, t) {
      return c(
        function () {
          var n = [];
          for (var o of e)
            o instanceof r("HierarchicalTreeSearchableEntry") &&
              !t(o) &&
              n.push(o);
          return n;
        },
        [e, t],
      );
    }
    function p(e) {
      for (var t = null, n = 0; n < e.length; n++) {
        var r = e[n],
          o = r.getPathFromRootIDsToString();
        if (t == null) t = o;
        else if (t !== o) return !1;
      }
      return !0;
    }
    function _(e, t) {
      var n = t[e];
      return n != null ? n.length : 0;
    }
    function f(e, t) {
      var n = function () {
        var e = r.getUniqueID();
        for (var n of Object.keys(t)) {
          var o = t[n];
          o.getPathFromRoot().some(function (t) {
            return t.getUniqueID() === e;
          }) && delete t[n];
        }
      };
      for (var r of e) n();
    }
    function g(e, t, n) {
      t.getCategorySearchSource() != null && (e[t.getUniqueID()] = t);
      var r = t.getPathFromRootIDsToString();
      if (n.has(r)) return e;
      var o = t.getPathFromRoot();
      for (var a of o) {
        var i = a.getUniqueID();
        e[i] == null && (e[i] = a);
      }
      return (n.add(r), e);
    }
    function h(e, t) {
      var n = u(
          function (n) {
            var r = n.callback,
              o = n.categories,
              a = {},
              i = function (o) {
                if (o.length > 0) {
                  var n = o.shift(),
                    l = n.getCategorySearchSource();
                  l != null &&
                    l.getAllChildren().then(function (l) {
                      ((a[n.getUniqueID()] =
                        t === !0
                          ? l.filter(function (t) {
                              return !e(t);
                            })
                          : l),
                        o.length ? i(o) : r(a));
                    });
                } else r(a);
              };
            i(o);
          },
          [e, t],
        ),
        r = u(function (e) {
          return e.reduce(function (e, t) {
            var n = t.getPathFromRoot();
            for (var r of n) {
              var o = r.getUniqueID();
              (e[o] == null && (e[o] = 0), (e[o] += 1));
            }
            return e;
          }, {});
        }, []),
        o = u(function (e) {
          var t = new Set();
          return e.reduce(function (e, n) {
            return g(e, n, t);
          }, {});
        }, []),
        a = u(
          function (t, n, r) {
            for (var o of t) {
              var a = o.getUniqueID();
              for (var i of n[a]) e(i) || (r[i.getUniqueID()] = i);
            }
          },
          [e],
        ),
        i = u(
          function (e, t, n, r, a) {
            if (t.length > 0) {
              for (var i of t)
                for (
                  var l = i.getPathFromRoot(), s = l.length - 1;
                  s >= 0;
                  s--
                ) {
                  var u,
                    c = l[s],
                    d = c.getUniqueID(),
                    m = ((u = n[d]) != null ? u : e(c)) + 1,
                    p = _(d, r);
                  (m === p &&
                    c.getPathFromRoot().forEach(function (t) {
                      var r;
                      n[t.getUniqueID()] =
                        ((r = n[t.getUniqueID()]) != null ? r : e(t)) + 1;
                    }),
                    (n[c.getUniqueID()] = m));
                }
              var f = o(t);
              for (var g of Object.keys(n)) {
                var h = _(g, r),
                  y = n[g];
                if (y === h) {
                  var C = f[g];
                  a[g] = C;
                }
              }
            }
          },
          [o],
        ),
        l = u(function (e, t, n, r) {
          t.length > 0 &&
            (t.forEach(function (t) {
              for (var r = t.getPathFromRoot(), o = r.length - 1; o >= 0; o--) {
                var a,
                  i = r[o],
                  l = ((a = n[i.getUniqueID()]) != null ? a : e(i)) - 1;
                (l === 0 &&
                  i.getPathFromRoot().forEach(function (t) {
                    var r;
                    n[t.getUniqueID()] =
                      ((r = n[t.getUniqueID()]) != null ? r : e(t)) - 1;
                  }),
                  (n[i.getUniqueID()] = l));
              }
            }),
            Object.keys(n).forEach(function (e) {
              var t = n[e];
              t <= 0 &&
                Object.prototype.hasOwnProperty.call(r, e) &&
                delete r[e];
            }));
        }, []),
        s = u(
          function (e, t) {
            var n = Object.keys(e).map(function (t) {
                return e[t];
              }),
              a = r(n),
              i = o(n);
            return Object.keys(i)
              .map(function (e) {
                return i[e];
              })
              .filter(function (e) {
                var n,
                  r = (n = a[e.getUniqueID()]) != null ? n : 0,
                  o = _(e.getUniqueID(), t);
                return r > 0 && r < o;
              });
          },
          [o, r],
        ),
        c = u(
          function (e, t, r, u) {
            var c = e.reduce(function (e, t) {
                return ((e[t.getUniqueID()] = t), e);
              }, {}),
              d = t.reduce(function (e, t) {
                return ((e[t.getUniqueID()] = t), e);
              }, {}),
              m = t.filter(function (e) {
                return (
                  e.getCategorySearchSource() != null &&
                  !Object.prototype.hasOwnProperty.call(c, e.getUniqueID())
                );
              }),
              p = e.filter(function (e) {
                return (
                  e.getCategorySearchSource() != null &&
                  !Object.prototype.hasOwnProperty.call(d, e.getUniqueID())
                );
              }),
              _ = o(t),
              g = [].concat(
                p,
                Object.keys(_).map(function (e) {
                  return _[e];
                }),
              );
            n({
              categories: g,
              callback: (function (e) {
                function t(t) {
                  return e.apply(this, arguments);
                }
                return (
                  (t.toString = function () {
                    return e.toString();
                  }),
                  t
                );
              })(function (t) {
                (a(m, t, d), f(p, d));
                var n = {},
                  o = Object.keys(d)
                    .map(function (e) {
                      return d[e];
                    })
                    .filter(function (e) {
                      return (
                        e.getCategorySearchSource() == null &&
                        !Object.prototype.hasOwnProperty.call(
                          c,
                          e.getUniqueID(),
                        )
                      );
                    });
                i(r, o, n, t, d);
                var _ = e.filter(function (e) {
                  return !Object.prototype.hasOwnProperty.call(
                    d,
                    e.getUniqueID(),
                  );
                });
                l(r, _, n, d);
                var g = s(d, t);
                g.forEach(function (e) {
                  d[e.getUniqueID()] = e;
                });
                var h = Object.keys(d).map(function (e) {
                  return d[e];
                });
                u({ updatedSelectedEntries: h, indeterminateCategories: g });
              }),
            });
          },
          [o, n, s, a, i, l],
        );
      return {
        getCategoriesSelectedChildrenCount: r,
        updateCategoriesSelection: c,
      };
    }
    ((l.useCategorizedWithBreadcrumbs = d),
      (l.useEnabledEntries = m),
      (l.hasSameAncestor = p),
      (l.useSelectedCategories = h));
  },
  98,
);
