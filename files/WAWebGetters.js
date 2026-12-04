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
      for (var t = D(e), n = 0; n < c.length; n++) c[n].delete(t);
    }
    function p(t) {
      var n = t || {},
        a = n.root,
        i = n.rootEqualityCheck,
        l = n.createCache,
        u = l === void 0 ? T : l,
        d = u();
      c.push(d);
      var m = s(),
        p = function () {
          var e = f;
          return (f++, e);
        },
        f = 0,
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
            for (var t = 0; t < e.length; t++) R(e[t], p());
        },
        v = function () {
          var t = {
            prevResultIndex: e,
            changedAtIndex: e,
            checkedAtIndex: e,
            allocateGetterId: p,
            resolveAllocationOrder: b,
          };
          return (h != null ? h.push(t) : y || R(t, p()), t);
        },
        S =
          a != null
            ? a
            : g({
                getterGroupId: m,
                slots: v(),
                resultEqualityCheck: i != null ? i : I,
                cache: d,
                issuesIncreasingRevisions: function () {
                  return C;
                },
              });
      if (S.kind !== "identity")
        throw r("err")(
          "root must be an identity getter but got kind " + S.kind,
        );
      return {
        field: function (t, n) {
          var e = n || {},
            r = e.default,
            o = e.getDefault,
            a = e.resultEqualityCheck,
            i = a === void 0 ? I : a,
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
              root: S,
              cache: d,
              resultEqualityCheck: i,
              props: {
                kind: "field",
                dependencyKey: t,
                dependencies: [S],
                resultFunc: l,
              },
            })
          );
        },
        computed: function (t, n, r) {
          var e = r || {},
            o = e.resultEqualityCheck,
            a = o === void 0 ? I : o,
            i = { kind: "computed", dependencies: n, resultFunc: t };
          return _({
            getterGroupId: m,
            slots: v(),
            root: S,
            cache: d,
            resultEqualityCheck: a,
            props: i,
          });
        },
        unsafeIdentityGetter: S,
        clearCacheFor: function (t) {
          d.delete(D(t));
        },
      };
    }
    function _(e) {
      var t = e.cache,
        n = e.getterGroupId,
        r = e.props,
        o = e.resultEqualityCheck,
        a = e.root,
        i = e.slots,
        l = r.dependencies,
        s = l.length;
      return h({
        getterGroupId: n,
        slots: i,
        root: a,
        cache: t,
        props: r,
        recomputeIfNeeded: function (t, a, u) {
          S(i);
          var e = i.changedAtIndex,
            c = i.checkedAtIndex,
            d = i.prevResultIndex,
            m = u[n],
            p = m[e],
            _ = m[c];
          if (_ != null && p != null) {
            if (_ === a) return p;
            if (_ != null && s > 0) {
              for (var g = !1, h = 0; h < s; h++) {
                var y = l[h],
                  C = y.$$extractChangedAt(u[y.$$getterGroupId]);
                if (((g = C == null || C > _), g)) break;
              }
              if (!g) return ((m[c] = a), p);
            }
          }
          var b = f(r, s, u),
            v = m[d];
          return p != null && v !== void 0 && o(b, x(v))
            ? ((m[c] = a), p)
            : ((m[d] = b === void 0 ? E : b), (m[e] = a), (m[c] = a), a);
        },
      });
    }
    function f(e, t, n) {
      if (e.kind === "field") {
        var o = e.dependencies[0],
          a = o.$$extractResult(n[o.$$getterGroupId]);
        if (a === void 0) throw r("err")("No result was stored");
        var i = e.resultFunc;
        return i([x(a)]);
      }
      for (var l = e.dependencies, s = new Array(t), u = 0; u < t; u++) {
        var c = l[u],
          d = c.$$extractResult(n[c.$$getterGroupId]);
        if (d === void 0) throw r("err")("No result was stored");
        s[u] = x(d);
      }
      var m = e.resultFunc;
      return m(s);
    }
    function g(e) {
      var t = e.cache,
        n = e.getterGroupId,
        r = e.issuesIncreasingRevisions,
        o = e.resultEqualityCheck,
        a = e.slots,
        i = 0;
      return h({
        getterGroupId: n,
        slots: a,
        root: null,
        cache: t,
        props: { kind: "identity", dependencies: [] },
        recomputeIfNeeded: function (t, l, s) {
          S(a);
          var e = a.changedAtIndex,
            u = a.checkedAtIndex,
            c = a.prevResultIndex,
            d = s[n],
            m = d[c],
            p = t,
            _ = d[u],
            f = t == null ? 0 : t.revisionNumber || 0;
          if (m !== void 0 && _ === f && o(p, x(m))) return l;
          var g = l + 1;
          return (
            r() && ((g = Math.max(g, i + 1)), (i = g)),
            (d[c] = p === void 0 ? E : p),
            (d[e] = g),
            (d[u] = f),
            g
          );
        },
      });
    }
    function h(e) {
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
            S(s);
            var e = D(t),
              n = c === 0 ? d : {};
            c++;
            try {
              return p(t, e, n);
            } finally {
              if ((c--, n === d))
                for (var r = 0; r < b.length; r++) d[b[r]] = k;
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
            return x(S);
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
          f = y(_),
          g = _.$$root,
          h = 0;
        h < u.length;
        h++
      )
        if (u[h].$$root !== g)
          throw r("err")(
            "Getter created with multiple roots. This means you used getters that came from different `createGetterFactories()` calls as dependencies in a `computed()` getter. If you want to do this, you must pass the identity getter created by one of the `createGetterFactories()` calls as the `root` option to the other.",
          );
      for (
        var C = ((t = {}), (t[g.$$getterGroupId] = g.$$cache), t),
          b = [g.$$getterGroupId],
          v = 0;
        v < f.length;
        v++
      )
        for (var R = 0; R < f[v].length; R++) {
          var L = f[v][R],
            E = L.$$cache,
            I = L.$$getterGroupId;
          C[I] == null && (b.push(I), (C[I] = E));
        }
      return _;
    }
    function y(e) {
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
    var C = function (t) {
        return 3 * t;
      },
      b = function (t) {
        return 3 * t + 1;
      },
      v = function (t) {
        return 3 * t + 2;
      };
    function S(t) {
      t.prevResultIndex === e &&
        (t.resolveAllocationOrder(),
        t.prevResultIndex === e && R(t, t.allocateGetterId()));
    }
    function R(e, t) {
      ((e.prevResultIndex = C(t)),
        (e.changedAtIndex = b(t)),
        (e.checkedAtIndex = v(t)));
    }
    var L = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.toString = function () {
            return "UndefinedSentinel";
          }),
          e
        );
      })(),
      E = new L(),
      k = Object.freeze({});
    function I(e, t) {
      return e === t;
    }
    function T() {
      return new Map();
    }
    function D(e) {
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
    function x(e) {
      return e === E ? void 0 : e;
    }
    ((l.clearAllGetterCaches = d),
      (l.clearAllGetterCachesFor = m),
      (l.createGetterFactories = p));
  },
  98,
);
