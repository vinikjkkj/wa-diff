__d(
  "WAWebEmployeePendingActionStore",
  [],
  function (t, n, r, o, a, i) {
    var e = 14e3,
      l = /^[0-9a-f]{32}$/,
      s = /^[1-9][0-9]{6,14}$/,
      u = "/send",
      c = 4096,
      d = 120 * 1e3,
      m = 60 * 1e3,
      p = null,
      _ = null,
      f = new Set();
    function g(e) {
      ((p = e),
        f.forEach(function (e) {
          return e();
        }));
    }
    function h() {
      var e = p;
      return (e == null ? void 0 : e.kind) !== "group" || !M(e)
        ? null
        : ((p = null), e);
    }
    function y(e) {
      var t = C();
      return t == null || (e != null && t.nonce !== e) ? null : ((p = null), t);
    }
    function C() {
      var e = p;
      return (e == null ? void 0 : e.kind) === "send" && M(e) ? e : null;
    }
    function b(e) {
      ((_ = e),
        f.forEach(function (e) {
          return e();
        }));
    }
    function v(e) {
      var t = _;
      return t != null && t.groupId.equals(e) && Date.now() - t.createdAt <= m
        ? t
        : null;
    }
    function S(e) {
      var t = v(e);
      return (t != null && (_ = null), t);
    }
    function R() {
      var e;
      return ((e = p) == null ? void 0 : e.kind) === "send" ? p.phone : null;
    }
    function L(t) {
      return t + e - Date.now();
    }
    function E(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function k(e) {
      var t = $(e);
      if (t == null || e.value == null) return null;
      var n = P(t);
      return T({
        kind: n ? "send" : "group",
        nonce: e.value,
        phone: n ? N(t) : null,
        text: e.text,
      });
    }
    function I(e) {
      return e == null ||
        typeof e != "object" ||
        e.type !== "pending_action" ||
        e.v !== 1
        ? null
        : T({ kind: e.kind, nonce: e.nonce, phone: e.phone, text: e.text });
    }
    function T(e) {
      var t = e.kind,
        n = e.nonce,
        r = e.phone,
        o = e.text;
      return typeof n != "string" || !l.test(n)
        ? null
        : t === "group"
          ? D(n, r, o)
          : t === "send" && typeof r == "string" && s.test(r) && x(o)
            ? { kind: t, nonce: n, phone: r, text: o }
            : null;
    }
    function D(e, t, n) {
      return t != null
        ? null
        : n == null || n === ""
          ? { kind: "group", nonce: e }
          : x(n)
            ? { kind: "group", nonce: e, text: n }
            : null;
    }
    function x(e) {
      return typeof e == "string" && e !== "" && Array.from(e).length <= c;
    }
    function $(e) {
      try {
        return new URL(e.href);
      } catch (e) {
        return null;
      }
    }
    function P(e) {
      return e.pathname.replace(/\/+$/, "") === u;
    }
    function N(e) {
      var t;
      return ((t = e.searchParams.get("phone")) != null ? t : "").replace(
        /\D/g,
        "",
      );
    }
    function M(e) {
      return Date.now() - e.capturedAt <= d;
    }
    ((i.PENDING_ACTION_TTL_MS = d),
      (i.setPendingAction = g),
      (i.takePendingGroupAction = h),
      (i.takePendingSendAction = y),
      (i.peekPendingSendAction = C),
      (i.setPendingGroupMessage = b),
      (i.peekPendingGroupMessage = v),
      (i.takePendingGroupMessage = S),
      (i.getPendingSendPhone = R),
      (i.getDeliveredTimeLeft = L),
      (i.subscribeToPendingAction = E),
      (i.readLinkAction = k),
      (i.readDeliveredAction = I));
  },
  66,
);
