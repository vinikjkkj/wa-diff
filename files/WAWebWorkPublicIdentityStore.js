__d(
  "WAWebWorkPublicIdentityStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebWorkPublicIdentityFetchJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e3,
      u = 100,
      c = new Map(),
      d = new Map(),
      m = new Map(),
      p = new Map(),
      _ = new Set(),
      f = new Map(),
      g = new Set(),
      h = new Set(),
      y = new Map(),
      C = new Map(),
      b = new Set(),
      v = null,
      S = !1;
    function R(e) {
      var t;
      return (t = m.get(e.user)) != null ? t : null;
    }
    function L(e) {
      return (
        b.add(e),
        function () {
          b.delete(e);
        }
      );
    }
    function E(e) {
      var t,
        n = y.get(e.user);
      (y.set(e.user, {
        lid: e,
        count: ((t = n == null ? void 0 : n.count) != null ? t : 0) + 1,
      }),
        I(e, Date.now()));
      var r = !1;
      return function () {
        r || ((r = !0), k(e.user));
      };
    }
    function k(e) {
      var t = y.get(e);
      t == null || t.count <= 1
        ? y.delete(e)
        : y.set(e, babelHelpers.extends({}, t, { count: t.count - 1 }));
    }
    function I(e, t) {
      var n,
        r = c.get(e.user);
      if (r == null || t - r.fetchedAtMs >= o("WATimeUtils").DAY_MILLISECONDS) {
        Z(te(e.user), t) && (f.set(e.user, e), P());
        return;
      }
      var a = (n = r.work) == null ? void 0 : n.orgId;
      a != null && D(a, t);
    }
    function T(e, t) {
      var n = d.get(e),
        r = Date.now();
      (n == null ? void 0 : n.card.logoUrl) !== t ||
        !Z(ne(e), r) ||
        (h.add(e), g.add(e), P());
    }
    function D(e, t) {
      x(e, t) && Z(ne(e), t) && (g.add(e), P());
    }
    function x(e, t) {
      var n = d.get(e);
      return (
        n == null || t - n.fetchedAtMs >= o("WATimeUtils").WEEK_MILLISECONDS
      );
    }
    function $(e, t) {
      var n,
        r = c.get(e.user);
      if (r == null) return !0;
      var o = (n = r.work) == null ? void 0 : n.orgId;
      return o != null && x(o, t);
    }
    function P() {
      v == null &&
        !S &&
        (v = window.setTimeout(function () {
          N().catch(A);
        }, s));
    }
    async function N() {
      ((v = null), (S = !0));
      var e = V(),
        t = H(),
        n = new Set(),
        r = new Set();
      (await Promise.all([
        e.length === 0 ? null : M(e, n, r),
        t.length === 0 ? null : w(t, r),
      ]),
        (S = !1),
        U(e, t),
        (f.size > 0 || g.size > 0) && P(),
        Q(n, r));
    }
    async function M(e, t, n) {
      try {
        var r = Date.now(),
          a = await o(
            "WAWebWorkPublicIdentityFetchJob",
          ).fetchWorkPublicContacts(
            e,
            e.some(function (e) {
              return $(e, r);
            }),
          );
        G(e, a, t, n);
      } catch (t) {
        A(t);
        var i = Date.now();
        e.forEach(function (e) {
          return F(e.user, i);
        });
      }
    }
    async function w(e, t) {
      try {
        var n = await o(
          "WAWebWorkPublicIdentityFetchJob",
        ).fetchWorkPublicOrgCards(e);
        K(e, n, t);
      } catch (t) {
        A(t);
        var r = Date.now();
        e.forEach(function (e) {
          return O(e, r);
        });
      }
    }
    function A(t) {
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[work-public-identity] a batch failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("work-public-identity-batch-failed");
    }
    function F(e, t) {
      W(te(e), t, function () {
        var t,
          n = (t = y.get(e)) == null ? void 0 : t.lid;
        n != null && I(n, Date.now());
      });
    }
    function O(e, t) {
      W(ne(e), t, function () {
        B(e) && Z(ne(e), Date.now()) && (g.add(e), P());
      });
    }
    function B(e) {
      return Array.from(y.keys()).some(function (t) {
        var n;
        return (
          ((n = c.get(t)) == null || (n = n.work) == null
            ? void 0
            : n.orgId) === e
        );
      });
    }
    function W(e, t, n) {
      (ee(e, t), q(e, n));
    }
    function q(e, t) {
      var n, r;
      window.clearTimeout(C.get(e));
      var o =
        ((n = (r = p.get(e)) == null ? void 0 : r.retryAtMs) != null ? n : 0) -
        Date.now();
      C.set(
        e,
        window.setTimeout(
          function () {
            var n, r;
            (C.delete(e),
              Date.now() <
              ((n = (r = p.get(e)) == null ? void 0 : r.retryAtMs) != null
                ? n
                : 0)
                ? q(e, t)
                : t());
          },
          Math.max(o, 0),
        ),
      );
    }
    function U(e, t) {
      for (var n of e) _.delete(te(n.user));
      for (var r of t) _.delete(ne(r));
    }
    function V() {
      var e = Array.from(f.values()).slice(0, u);
      for (var t of e) (f.delete(t.user), _.add(te(t.user)));
      return e;
    }
    function H() {
      var e = Array.from(g).slice(0, u);
      for (var t of e) (g.delete(t), _.add(ne(t)));
      return e;
    }
    function G(e, t, n, r) {
      var o = Date.now(),
        a = new Map(
          (t != null ? t : []).map(function (e) {
            return [e.lid.user, e];
          }),
        );
      for (var i of e) {
        var l = te(i.user);
        _.delete(l);
        var s = t == null ? null : a.get(i.user);
        if (s == null) {
          F(i.user, o);
          continue;
        }
        if (
          (p.delete(l),
          c.set(i.user, { fetchedAtMs: o, work: j(s, c.get(i.user)) }),
          n.add(i.user),
          s.status === "work")
        ) {
          var u = s.card,
            m = s.orgId;
          u != null
            ? (d.set(u.id, { fetchedAtMs: o, card: u }), r.add(u.id), z(u.id))
            : m != null && D(m, o);
        }
      }
    }
    function z(e) {
      var t,
        n,
        r = ne(e);
      ((t = (n = p.get(r)) == null ? void 0 : n.delayMs) != null ? t : 0) !==
        0 && (p.delete(r), window.clearTimeout(C.get(r)), C.delete(r));
    }
    function j(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "work" &&
          "orgId" in e &&
          "schedule" in e
        ) {
          var n = e.orgId,
            r = e.schedule;
          return { orgId: n, schedule: r };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "not-work"
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "unavailable"
        ) {
          var o;
          return (o = t == null ? void 0 : t.work) != null ? o : null;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function K(e, t, n) {
      var r = Date.now(),
        a = new Map(
          (t != null ? t : []).map(function (e) {
            return [e.id, e];
          }),
        );
      for (var i of e) {
        var l = ne(i);
        _.delete(l);
        var s = h.delete(i),
          u = a.get(i);
        if (u == null) {
          O(i, r);
          continue;
        }
        (d.set(i, { fetchedAtMs: r, card: u }),
          n.add(i),
          s
            ? p.set(l, {
                retryAtMs: r + o("WATimeUtils").MINUTE_MILLISECONDS,
                delayMs: 0,
              })
            : p.delete(l));
      }
    }
    function Q(e, t) {
      var n = new Set(e);
      for (var r of c) {
        var o,
          a = r[0],
          i = r[1],
          l = (o = i.work) == null ? void 0 : o.orgId;
        l != null && t.has(l) && n.add(a);
      }
      var s = !1;
      for (var u of n) s = X(u) || s;
      s &&
        b.forEach(function (e) {
          return e();
        });
    }
    function X(e) {
      var t = Y(e),
        n = m.get(e);
      return J(n, t) ? !1 : (t == null ? m.delete(e) : m.set(e, t), !0);
    }
    function Y(e) {
      var t,
        n,
        r = (t = c.get(e)) == null ? void 0 : t.work;
      if (r == null) return null;
      var o =
        r.orgId == null ? null : (n = d.get(r.orgId)) == null ? void 0 : n.card;
      return o == null && r.schedule == null
        ? null
        : { card: o != null ? o : null, schedule: r.schedule };
    }
    function J(e, t) {
      return e == null || t == null
        ? e == null && t == null
        : JSON.stringify(e.card) === JSON.stringify(t.card) &&
            JSON.stringify(e.schedule) === JSON.stringify(t.schedule);
    }
    function Z(e, t) {
      var n = p.get(e);
      return !_.has(e) && (n == null || t >= n.retryAtMs);
    }
    function ee(e, t) {
      var n,
        r,
        a = Math.min(
          Math.max(
            ((n = (r = p.get(e)) == null ? void 0 : r.delayMs) != null
              ? n
              : 0) * 2,
            o("WATimeUtils").MINUTE_MILLISECONDS,
          ),
          o("WATimeUtils").HOUR_MILLISECONDS,
        );
      p.set(e, { retryAtMs: t + a, delayMs: a });
    }
    function te(e) {
      return "contact:" + e;
    }
    function ne(e) {
      return "org:" + e;
    }
    ((l.getWorkPublicIdentity = R),
      (l.subscribeToWorkPublicIdentity = L),
      (l.requestWorkPublicIdentity = E),
      (l.refreshExpiredWorkLogo = T));
  },
  98,
);
