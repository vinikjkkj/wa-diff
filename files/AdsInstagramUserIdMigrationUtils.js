__d(
  "AdsInstagramUserIdMigrationUtils",
  ["ODS", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "igid_v2_migration",
      u = void 0;
    function c(e) {
      return e;
    }
    function d(e) {
      return e;
    }
    function m(e) {
      return e != null && e !== "" && e !== "0";
    }
    function p(e) {
      return e != null && e !== "";
    }
    function _(e) {
      if (e == null) return null;
      var t = String(e);
      return t === "" || t === "0" ? null : t;
    }
    function f(e) {
      return e != null && String(e) === "0";
    }
    function g(e) {
      return e != null && h(e) == null;
    }
    function h(e) {
      return e == null || e === "" || e === "0" ? null : e;
    }
    function y(e) {
      var t = e != null && _(e) == null;
      if (!t) return e;
    }
    function C(e) {
      return e;
    }
    function b(e, t) {
      return !r("gkx")("9636") || m(e) ? e : h(t);
    }
    function v(e) {
      return e;
    }
    function S(e, t) {
      return t == null || !m(t) || !r("gkx")("9636")
        ? { instagramAccountID: e }
        : { instagramAccountID: e, instagramUserID: t };
    }
    function R(e, t) {
      if (e == null) return { instagramAccountID: e };
      var n = m(e);
      return n ? S(e, q({ v1: e, v2: null }, t)) : { instagramAccountID: e };
    }
    function L(e) {
      return m(e) && r("gkx")("9636") ? e : null;
    }
    function E(e) {
      var t;
      return r("gkx")("9636") && (t = h(e)) != null ? t : void 0;
    }
    function k(e) {
      var t = e.creative,
        n = t == null ? void 0 : t.object_story_spec,
        r = h(n == null ? void 0 : n.instagram_user_id),
        o = h(t == null ? void 0 : t.instagram_user_id),
        a = t == null ? void 0 : t.instagram_actor_id;
      return p(a) && o != null
        ? o
        : m(a)
          ? (n == null ? void 0 : n.instagram_actor_id) === a
            ? r
            : null
          : m(n == null ? void 0 : n.instagram_actor_id) || r != null
            ? r
            : o;
    }
    function I(e, t, n) {
      var o;
      if (!r("gkx")("9636")) return t;
      var a =
        m(e) && (n == null ? void 0 : n.id) === e
          ? h(n == null ? void 0 : n.id_v2)
          : null;
      return (o = a != null ? a : h(t)) != null ? o : void 0;
    }
    function T(e, t, n, o) {
      var a;
      if (!r("gkx")("9636")) return o;
      if (!m(t)) {
        var i;
        return (i = h(o)) != null ? i : void 0;
      }
      var l = k(e),
        s = (a = e.creative) == null ? void 0 : a.instagram_actor_id;
      if (p(s) && s !== t) {
        var u;
        l = h(
          (u = e.creative) == null || (u = u.object_story_spec) == null
            ? void 0
            : u.instagram_user_id,
        );
      }
      return I(t, l, n);
    }
    function D(e, t, n) {
      var r,
        o,
        a = n;
      if (!m(t) && !m(a)) return !1;
      var i = (r = e.creative) == null ? void 0 : r.instagram_actor_id,
        l = (o = e.creative) == null ? void 0 : o.instagram_user_id,
        s = p(i) && ((p(t) && i !== t) || (!m(t) && l !== a));
      return (m(l) && l !== a) || s;
    }
    function x(e, t, n) {
      if (!r("gkx")("9636")) {
        var o, a;
        return (
          ((o = e.v1) != null ? o : null) === ((a = t.v1) != null ? a : null)
        );
      }
      var i = $(e),
        l = $(t),
        s = i.v1 == null && i.v2 == null && l.v1 == null && l.v2 == null;
      return s || w(i, l, n);
    }
    function $(e) {
      var t = e.v1 == null || String(e.v1) === "" ? null : String(e.v1),
        n = h(_(e.v2));
      return { v1: t, v2: m(t) && n === t ? null : n };
    }
    function P(e, t) {
      return _(e) != null || _(t) != null;
    }
    function N(e, t) {
      var n = $(e),
        r = _(n.v1);
      if (r != null) return { namespace: "v1", id: r };
      var o = n.v2;
      if (o == null) return { namespace: "none" };
      var a = te(o, t);
      if (a.status === "loaded") {
        var i = _(a.record.id);
        if (i != null && i !== o) return { namespace: "v1", id: i };
        if (f(a.record.id))
          return { namespace: "v2", id: o, status: "confirmed_v2_only" };
      }
      return { namespace: "v2", id: o, status: "unavailable" };
    }
    function M(e, t, n, r) {
      return t.namespace === "none" || r.namespace === "none"
        ? !1
        : (t.namespace === "v1" && r.namespace === "v1") ||
            (t.namespace === "v2" && r.namespace === "v2")
          ? t.id === r.id
          : t.namespace === "v2"
            ? t.status === "unavailable" && t.id === n.v2
            : r.namespace === "v2" &&
              r.status === "unavailable" &&
              r.id === e.v2;
    }
    function w(e, t, n) {
      if (t == null) return !1;
      var r = $(e),
        o = $(t);
      return M(r, N(r, n), o, N(o, n));
    }
    function A(e, t, n) {
      var r = P(e.v1, e.v2) || P(t.v1, t.v2);
      return r && !w(e, t, n);
    }
    function F(e, t) {
      var n = e.getUnifiedCreativeAPIFieldMapping.bind(e),
        r = n(t).instagramActorID;
      return (r == null ? void 0 : r.length) === 2 &&
        r[0] === "creative" &&
        r[1] === "instagram_actor_id"
        ? "root"
        : (r == null ? void 0 : r.length) === 3 &&
            r[0] === "creative" &&
            r[1] === "object_story_spec" &&
            r[2] === "instagram_actor_id"
          ? "object_story_spec"
          : null;
    }
    function O(e, t, n, r) {
      var o,
        a,
        i = F(t, r);
      if (i == null) return { v1: null, v2: null };
      var l = $({
          v1: e == null ? void 0 : e.instagram_actor_id,
          v2: e == null ? void 0 : e.instagram_user_id,
        }),
        s = $({
          v1:
            e == null || (o = e.object_story_spec) == null
              ? void 0
              : o.instagram_actor_id,
          v2:
            e == null || (a = e.object_story_spec) == null
              ? void 0
              : a.instagram_user_id,
        }),
        u = i === "root" ? l : s,
        c = i === "root" ? s : l;
      return N(u, n).namespace !== "none"
        ? u
        : N(c, n).namespace !== "none"
          ? c
          : { v1: null, v2: null };
    }
    function B(e, t, n, o) {
      var a,
        i,
        l,
        s,
        u,
        c = {
          v1: e == null ? void 0 : e.instagram_actor_id,
          v2: e == null ? void 0 : e.instagram_user_id,
        },
        d = {
          v1:
            e == null || (a = e.object_story_spec) == null
              ? void 0
              : a.instagram_actor_id,
          v2:
            e == null || (i = e.object_story_spec) == null
              ? void 0
              : i.instagram_user_id,
        },
        m = o === "root" ? c : d,
        p = o === "root" ? d : c,
        _ = {
          v1: (l = m.v1) != null ? l : p.v1,
          v2: (s = m.v2) != null ? s : p.v2,
        };
      if (!r("gkx")("9636")) return _;
      var f = o;
      if (t != null) {
        var g;
        f = (g = F(t, n)) != null ? g : o;
      }
      var h = f === "root" ? c : d,
        y = f === "root" ? d : c,
        C = P(h.v1, h.v2),
        b = C ? h : y;
      return P(b.v1, b.v2)
        ? { v1: W(b.v1), v2: (u = $(b).v2) != null ? u : void 0 }
        : _;
    }
    function W(e) {
      var t = e != null && e !== "";
      return t ? String(e) : e;
    }
    function q(e, t) {
      var n = $({ v1: e.v1, v2: t }).v2;
      return n != null ? n : _(e.v1) != null ? null : h(_(e.v2));
    }
    var U = function (t) {
      return null;
    };
    function V(e, t, n) {
      var r = $(t),
        o = !P(r.v1, r.v2) || w(e, r, n),
        a = Q(t.v1) || Q(t.v2),
        i = h(_(t.v2)),
        l = _(e.v1),
        s = l != null && i != null && J(i, l, n),
        u = new Set(
          [e.v1, r.v1].filter(function (e) {
            return e != null;
          }),
        ),
        c = new Set(
          [e.v2, i].filter(function (e) {
            return e != null;
          }),
        );
      return o && !a && !s && u.size <= 1 && c.size <= 1;
    }
    function H(e, t, n) {
      var o,
        a = F(e, t);
      if (a == null) return { type: "no_owner" };
      var i = X(n),
        l = i,
        s = t.creative,
        u = O(s, e, l, t);
      if (!P(u.v1, u.v2)) return { type: "no_account" };
      var c = a === "root",
        d = s == null ? void 0 : s.object_story_spec,
        m = c ? s : d,
        p = c ? d : s,
        f = P(
          m == null ? void 0 : m.instagram_actor_id,
          m == null ? void 0 : m.instagram_user_id,
        ),
        g = f ? m : p,
        h = g == null ? void 0 : g.instagram_actor_id;
      if (h == null) return { type: "no_v1" };
      var y = _(h) != null;
      if (!r("gkx")("9636")) {
        var C = f && y;
        return C
          ? {
              type: "reset",
              payload: babelHelpers.extends({}, S(h, null), {
                isOwnAccountReset: !0,
              }),
            }
          : { type: "keep" };
      }
      var b = g == null ? void 0 : g.instagram_user_id,
        v = h === "0" || h === "",
        R = [h, b].some(Q),
        L = y || v;
      if (R || !L) return { type: "keep" };
      var E = $({ v1: h, v2: b }),
        k = Y(E, i, l);
      if (k.type === "other_account_v2") return { type: "other_account" };
      var I = String(h),
        T = z(a, s),
        D = T.deletedCopy,
        x = T.keptCopy,
        N = (o = k.instagramUserID) != null ? o : j(E, D, l),
        M =
          x != null &&
          !V(
            { v1: E.v1, v2: N },
            { v1: x.instagram_actor_id, v2: x.instagram_user_id },
            l,
          );
      return M
        ? { type: "other_account" }
        : {
            type: "reset",
            payload: babelHelpers.extends({}, S(I, N), {
              isOwnAccountReset: !0,
            }),
          };
    }
    function G(e) {
      return e != null && e !== "" && e !== 0;
    }
    function z(e, t) {
      var n = t == null ? void 0 : t.object_story_spec;
      if (e === "root") return { deletedCopy: null, keptCopy: n };
      var r =
        G(n == null ? void 0 : n.page_id) ||
        G(n == null ? void 0 : n.instagram_actor_id);
      return r
        ? { deletedCopy: t, keptCopy: null }
        : { deletedCopy: null, keptCopy: t };
    }
    function j(e, t, n) {
      var r = _(e.v1),
        o =
          !Q(t == null ? void 0 : t.instagram_actor_id) &&
          !Q(t == null ? void 0 : t.instagram_user_id),
        a = $({
          v1: t == null ? void 0 : t.instagram_actor_id,
          v2: t == null ? void 0 : t.instagram_user_id,
        }),
        i = a.v2;
      if (r == null || i == null || !o) return null;
      var l = w({ v1: r, v2: null }, a, n) && !J(i, r, n);
      return l ? i : null;
    }
    function K(e, t, n, r) {
      var o = F(e, t);
      if (o == null) return !1;
      var a = z(o, t.creative),
        i = a.keptCopy;
      return (
        i == null ||
        V(
          $({ v1: n.instagramAccountID, v2: n.instagramUserID }),
          { v1: i.instagram_actor_id, v2: i.instagram_user_id },
          X(r),
        )
      );
    }
    function Q(e) {
      return typeof e == "number" && !Number.isSafeInteger(e);
    }
    function X(e) {
      return function (t) {
        var n = e(t),
          r = Q(n == null ? void 0 : n.id) || Q(n == null ? void 0 : n.id_v2);
        return r ? null : n;
      };
    }
    function Y(e, t, n) {
      var r = _(e.v1);
      if (r == null) return { type: "send", instagramUserID: e.v2 };
      var o = t(r),
        a = (o == null ? void 0 : o.loadState) === "LOADED" && _(o.id) === r,
        i = a ? $({ v1: r, v2: o == null ? void 0 : o.id_v2 }).v2 : null,
        l = i != null && !J(i, r, n);
      if (l) return { type: "send", instagramUserID: i };
      var s = e.v2 != null && J(e.v2, r, n);
      return s
        ? { type: "other_account_v2" }
        : { type: "send", instagramUserID: e.v2 };
    }
    function J(e, t, n) {
      var r = N({ v1: null, v2: e }, n),
        o = r.namespace === "v1" && r.id !== t,
        a = r.namespace === "v2" && r.status === "confirmed_v2_only";
      return o || a;
    }
    function Z(e, t) {
      var n;
      if (e.length === 0) return null;
      var r = e.map($),
        o = r.map(function (e) {
          return N(e, t);
        }),
        a = new Set(
          o.flatMap(function (e) {
            return e.namespace === "v1" ? [e.id] : [];
          }),
        );
      if (a.size > 1) return null;
      var i = o.findIndex(function (e) {
          return e.namespace === "v1";
        }),
        l = i === -1 ? 0 : i;
      if (
        r.some(function (e, t) {
          return !M(r[l], o[l], e, o[t]);
        })
      )
        return null;
      var s = r
          .map(function (e) {
            return _(e.v1);
          })
          .find(function (e) {
            return e != null;
          }),
        u = new Set(
          r.flatMap(function (e) {
            return e.v2 != null ? [e.v2] : [];
          }),
        );
      return s == null && u.size !== 1
        ? null
        : $({
            v1:
              s != null
                ? s
                : r.some(function (e) {
                      return e.v1 === "0";
                    })
                  ? "0"
                  : null,
            v2:
              u.size === 1 && (n = u.values().next().value) != null ? n : null,
          });
    }
    function ee(e, t) {
      var n = _(e);
      if (n == null || t == null) return { v1: null, v2: null };
      var r = $({ v1: t.id, v2: t.id_v2 });
      return _(r.v1) === n || r.v2 === n ? r : { v1: null, v2: null };
    }
    function te(e, t) {
      var n = h(_(e));
      if (n == null) return { status: "missing" };
      var r = t(n);
      return r == null || r.loadState !== "LOADED"
        ? { status: "pending" }
        : _(r.id_v2) !== n
          ? { status: "missing" }
          : { status: "loaded", record: r };
    }
    function ne(e, t) {
      var n = r("gkx")("9636") && r("gkx")("15865");
      return n
        ? t != null && t !== ""
          ? t
          : (e != null && e !== "" && re(t), e)
        : e;
    }
    function re(t) {
      var n =
        t === void 0 ? "v2_undefined" : t === null ? "v2_null" : "v2_empty";
      (e || (e = o("ODS"))).bumpEntityKey(68, s, "read_path.v1_fallback." + n);
    }
    ((l.PLACEHOLDER_IGID_V2 = u),
      (l.convertIGIDV1FromStringToStrongType = c),
      (l.convertIGIDV2FromStringToStrongType = d),
      (l.isInstagramID = m),
      (l.hasIGIDV1 = p),
      (l.normalizeLoadedIGID = _),
      (l.isPlaceholderLoadedIGID = f),
      (l.isBlankIGIDV2 = g),
      (l.parseIGIDV2 = h),
      (l.dropBlankIGIDV2 = y),
      (l.convertIGIDV2FromStrongTypeToString = C),
      (l.getInstagramAccountLookupID = b),
      (l.convertIGIDV1OrIGIDV2ToFBID = v),
      (l.getInstagramAccountActionPayload = S),
      (l.getSameSourceInstagramAccountActionPayload = R),
      (l.getDoubleWriteIGIDV2 = L),
      (l.getDoubleWriteGatedDefaultInstagramUserID = E),
      (l.getInstagramUserIDForInstagramActorID = k),
      (l.getLoadedAccountV2OrInstagramUserID = I),
      (l.getInstagramUserIDForRebuiltAdgroup = T),
      (l.hasOtherAccountOnRoot = D),
      (l.isSameInstagramAccountForTestimonial = x),
      (l.hasInstagramAccount = P),
      (l.getInstagramAccountIdentity = N),
      (l.isSameInstagramAccount = w),
      (l.didInstagramAccountChange = A),
      (l.getInstagramAccountOwner = F),
      (l.getCreativeInstagramAccount = O),
      (l.getCarriedInstagramAccount = B),
      (l.resolveInstagramUserID = q),
      (l.readNoLoadedInstagramAccountRecord = U),
      (l.getInstagramAccountReset = H),
      (l.canSeedInstagramAccount = K),
      (l.isUnsafeIGIDNumber = Q),
      (l.getExactInstagramAccountRecordReader = X),
      (l.getUniformInstagramAccount = Z),
      (l.getIGIDPairForV2Field = ee),
      (l.getLoadedInstagramAccountRecord = te),
      (l.getInstagramActorIdOrUserId = ne));
  },
  98,
);
