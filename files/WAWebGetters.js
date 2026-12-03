__d(
  "WAWebGetters",
  ["WAWebABProps", "err"],
  function (t, n, r, o, a, i, l) {
    var e = -1,
      s = function () {
        var e = u;
        return (u++, e);
      },
      u = 0,
      c = [];
    function d() {
      for (var e = 0, t = 0; t < c.length; t++) {
        var n = c[t];
        ((e += n.size), n.clear());
      }
      return e;
    }
    function m(e) {
      for (var t = T(e), n = 0; n < c.length; n++) c[n].delete(t);
    }
    function p(t) {
      var n = t || {},
        a = n.root,
        i = n.rootEqualityCheck,
        l = n.createCache,
        u = l === void 0 ? I : l,
        d = u();
      c.push(d);
      var m = s(),
        p = function () {
          var e = g;
          return (g++, e);
        },
        g = 0,
        h = [],
        y = !1,
        C = !1,
        b = function () {
          var e = h;
          if (
            e != null &&
            ((h = null),
            (y = o("WAWebABProps").getABPropConfigValue(
              "web_getters_lazy_slot_allocation",
            )),
            (C = y),
            !y)
          )
            for (var t = 0; t < e.length; t++) S(e[t], p());
        },
        v = function () {
          var t = {
            prevResultIndex: e,
            changedAtIndex: e,
            checkedAtIndex: e,
            allocateGetterId: p,
            resolveAllocationOrder: b,
          };
          return (h != null ? h.push(t) : y || S(t, p()), t);
        },
        R =
          a != null
            ? a
            : f({
                getterGroupId: m,
                slots: v(),
                resultEqualityCheck: i != null ? i : k,
                cache: d,
                issuesIncreasingRevisions: function () {
                  return C;
                },
              });
      if (R.kind !== "identity")
        throw r("err")(
          "root must be an identity getter but got kind " + R.kind,
        );
      return {
        field: function (t, n) {
          var e = n || {},
            r = e.default,
            o = e.getDefault,
            a = e.resultEqualityCheck,
            i = a === void 0 ? k : a,
            l;
          return (
            o != null
              ? (l = function (n) {
                  var e,
                    r = n[0];
                  return (e = r[t]) != null ? e : o();
                })
              : r === void 0
                ? (l = function (n) {
                    var e = n[0];
                    return e[t];
                  })
                : (l = function (n) {
                    var e,
                      o = n[0];
                    return (e = o[t]) != null ? e : r;
                  }),
            _({
              getterGroupId: m,
              slots: v(),
              root: R,
              cache: d,
              resultFunc: l,
              resultEqualityCheck: i,
              props: { kind: "field", dependencyKey: t, dependencies: [R] },
            })
          );
        },
        computed: function (t, n, r) {
          var e = r || {},
            o = e.resultEqualityCheck,
            a = o === void 0 ? k : o;
          return _({
            getterGroupId: m,
            slots: v(),
            root: R,
            cache: d,
            resultFunc: t,
            resultEqualityCheck: a,
            props: { kind: "computed", dependencies: n },
          });
        },
        unsafeIdentityGetter: R,
        clearCacheFor: function (t) {
          d.delete(T(t));
        },
      };
    }
    function _(e) {
      var t = e.cache,
        n = e.getterGroupId,
        o = e.props,
        a = e.resultEqualityCheck,
        i = e.resultFunc,
        l = e.root,
        s = e.slots,
        u = o.dependencies,
        c = u.length;
      return g({
        getterGroupId: n,
        slots: s,
        root: l,
        cache: t,
        props: babelHelpers.extends({}, o, { resultFunc: i }),
        recomputeIfNeeded: function (t, o, l) {
          v(s);
          var e = s.changedAtIndex,
            d = s.checkedAtIndex,
            m = s.prevResultIndex,
            p = l[n],
            _ = p[e],
            f = p[d];
          if (f != null && _ != null) {
            if (f === o) return _;
            if (f != null && c > 0) {
              for (var g = !1, h = 0; h < c; h++) {
                var y = u[h],
                  C = y.$$extractChangedAt(l[y.$$getterGroupId]);
                if (((g = C == null || C > f), g)) break;
              }
              if (!g) return ((p[d] = o), _);
            }
          }
          for (var b = new Array(c), S = 0; S < c; S++) {
            var R = u[S],
              E = R.$$extractResult(l[R.$$getterGroupId]);
            if (E === void 0) throw r("err")("No result was stored");
            b[S] = D(E);
          }
          var k = i(b),
            I = p[m];
          return _ != null && I !== void 0 && a(k, D(I))
            ? ((p[d] = o), _)
            : ((p[m] = k === void 0 ? L : k), (p[e] = o), (p[d] = o), o);
        },
      });
    }
    function f(e) {
      var t = e.cache,
        n = e.getterGroupId,
        r = e.issuesIncreasingRevisions,
        o = e.resultEqualityCheck,
        a = e.slots,
        i = 0;
      return g({
        getterGroupId: n,
        slots: a,
        root: null,
        cache: t,
        props: { kind: "identity", dependencies: [] },
        recomputeIfNeeded: function (t, l, s) {
          v(a);
          var e = a.changedAtIndex,
            u = a.checkedAtIndex,
            c = a.prevResultIndex,
            d = s[n],
            m = d[c],
            p = t,
            _ = d[u],
            f = t == null ? 0 : t.revisionNumber || 0;
          if (m !== void 0 && _ === f && o(p, D(m))) return l;
          var g = l + 1;
          return (
            r() && ((g = Math.max(g, i + 1)), (i = g)),
            (d[c] = p === void 0 ? L : p),
            (d[e] = g),
            (d[u] = f),
            g
          );
        },
      });
    }
    function g(e) {
      for (
        var t,
          n = e.cache,
          o = e.getterGroupId,
          a = e.props,
          i = e.recomputeIfNeeded,
          l = e.root,
          s = e.slots,
          u = a.dependencies,
          c = 0,
          d = {},
          m = function (t) {
            v(s);
            var e = T(t),
              n = c === 0 ? d : {};
            c++;
            try {
              return p(t, e, n);
            } finally {
              if ((c--, n === d))
                for (var r = 0; r < b.length; r++) d[b[r]] = E;
            }
          },
          p = function (t, n, a) {
            for (var e = 0; e < b.length; e++) {
              var i = b[e],
                l = C[i],
                u = l.get(n);
              (u == null && ((u = {}), l.set(n, u)), (a[i] = u));
            }
            var c = g.$$recomputeIfNeeded(
                t,
                g.$$extractChangedAt(a[g.$$getterGroupId]) || 0,
                a,
              ),
              d = a[o],
              m = d[s.checkedAtIndex];
            if (m == null || c > m)
              for (var p = 0; p < f.length; p++) {
                for (var _ = m != null, h = f[p], y = 0; y < h.length; y++) {
                  var v = h[y].$$recomputeIfNeeded(t, c, a);
                  (m == null || v > m) && (_ = !1);
                }
                if (_) break;
              }
            var S = d[s.prevResultIndex];
            if (S === void 0) throw r("err")("No result was stored");
            return D(S);
          },
          _ = Object.assign(m, {
            kind: a.kind,
            dependencies: u,
            dependencyKey: a.dependencyKey,
            resultFunc: a.resultFunc,
            $$getterGroupId: o,
            $$root: l || m,
            $$cache: n,
            $$recomputeIfNeeded: i,
            $$extractChangedAt: function (t) {
              return t[s.changedAtIndex];
            },
            $$extractResult: function (t) {
              return t[s.prevResultIndex];
            },
          }),
          f = h(_),
          g = _.$$root,
          y = 0;
        y < u.length;
        y++
      )
        if (u[y].$$root !== g)
          throw r("err")(
            "Getter created with multiple roots. This means you used getters that came from different `createGetterFactories()` calls as dependencies in a `computed()` getter. If you want to do this, you must pass the identity getter created by one of the `createGetterFactories()` calls as the `root` option to the other.",
          );
      for (
        var C = ((t = {}), (t[g.$$getterGroupId] = g.$$cache), t),
          b = [g.$$getterGroupId],
          S = 0;
        S < f.length;
        S++
      )
        for (var R = 0; R < f[S].length; R++) {
          var L = f[S][R],
            k = L.$$cache,
            I = L.$$getterGroupId;
          C[I] == null && (b.push(I), (C[I] = k));
        }
      return _;
    }
    function h(e) {
      for (var t = [e], n = 0; n < t.length; n++) {
        var r = t[n];
        r.dependencies != null && t.push.apply(t, r.dependencies);
      }
      for (
        var o = Array.from(new Set(t.reverse())), a = [], i = [], l = 0;
        l < o.length;
        l++
      ) {
        var s = o[l];
        e: {
          if (s.kind === "identity") break e;
          if (s.kind === "field") {
            a.push(s);
            break e;
          }
          if (s.kind === "computed") {
            i.push(s);
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              s.kind,
          );
        }
      }
      return [a, i].filter(function (e) {
        return e.length > 0;
      });
    }
    var y = function (t) {
        return 3 * t;
      },
      C = function (t) {
        return 3 * t + 1;
      },
      b = function (t) {
        return 3 * t + 2;
      };
    function v(t) {
      t.prevResultIndex === e &&
        (t.resolveAllocationOrder(),
        t.prevResultIndex === e && S(t, t.allocateGetterId()));
    }
    function S(e, t) {
      ((e.prevResultIndex = y(t)),
        (e.changedAtIndex = C(t)),
        (e.checkedAtIndex = b(t)));
    }
    var R = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.toString = function () {
            return "UndefinedSentinel";
          }),
          e
        );
      })(),
      L = new R(),
      E = Object.freeze({});
    function k(e, t) {
      return e === t;
    }
    function I() {
      return new Map();
    }
    function T(e) {
      if (e == null)
        throw r("err")("Getter was called with " + String(e) + " data.");
      var t = e.id;
      if (t == null)
        throw r("err")(
          "Data passed to getter must include an id property (it's how we memoize) but got " +
            String(t),
        );
      return t.toString();
    }
    function D(e) {
      return e === L ? void 0 : e;
    }
    ((l.clearAllGetterCaches = d),
      (l.clearAllGetterCachesFor = m),
      (l.createGetterFactories = p));
  },
  98,
);
