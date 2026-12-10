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
      return (e == null ? void 0 : e.kind) !== "group" || !w(e)
        ? null
        : ((p = null), e);
    }
    function y(e) {
      var t = C();
      return t == null || (e != null && t.nonce !== e) ? null : ((p = null), t);
    }
    function C() {
      var e = p;
      return (e == null ? void 0 : e.kind) === "send" && w(e) ? e : null;
    }
    function b(e) {
      var t = _;
      return (t == null ? void 0 : t.nonce) !== e ? null : ((_ = null), t);
    }
    function v(e) {
      ((_ = e),
        f.forEach(function (e) {
          return e();
        }));
    }
    function S(e) {
      var t = _;
      return t != null && t.groupId.equals(e) && Date.now() - t.createdAt <= m
        ? t
        : null;
    }
    function R(e) {
      var t = S(e);
      return (t != null && (_ = null), t);
    }
    function L() {
      var e;
      return ((e = p) == null ? void 0 : e.kind) === "send" ? p.phone : null;
    }
    function E(t) {
      return t + e - Date.now();
    }
    function k(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function I(e) {
      var t = P(e);
      if (t == null || e.value == null) return null;
      var n = N(t);
      return D({
        kind: n ? "send" : "group",
        nonce: e.value,
        phone: n ? M(t) : null,
        text: e.text,
      });
    }
    function T(e) {
      return e == null ||
        typeof e != "object" ||
        e.type !== "pending_action" ||
        e.v !== 1
        ? null
        : D({ kind: e.kind, nonce: e.nonce, phone: e.phone, text: e.text });
    }
    function D(e) {
      var t = e.kind,
        n = e.nonce,
        r = e.phone,
        o = e.text;
      return typeof n != "string" || !l.test(n)
        ? null
        : t === "group"
          ? x(n, r, o)
          : t === "send" && typeof r == "string" && s.test(r) && $(o)
            ? { kind: t, nonce: n, phone: r, text: o }
            : null;
    }
    function x(e, t, n) {
      return t != null
        ? null
        : n == null || n === ""
          ? { kind: "group", nonce: e }
          : $(n)
            ? { kind: "group", nonce: e, text: n }
            : null;
    }
    function $(e) {
      return typeof e == "string" && e !== "" && Array.from(e).length <= c;
    }
    function P(e) {
      try {
        return new URL(e.href);
      } catch (e) {
        return null;
      }
    }
    function N(e) {
      return e.pathname.replace(/\/+$/, "") === u;
    }
    function M(e) {
      var t;
      return ((t = e.searchParams.get("phone")) != null ? t : "").replace(
        /\D/g,
        "",
      );
    }
    function w(e) {
      return Date.now() - e.capturedAt <= d;
    }
    ((i.DELIVERED_CLAIM_TIMEOUT_MS = e),
      (i.PENDING_ACTION_TTL_MS = d),
      (i.GROUP_MESSAGE_TTL_MS = m),
      (i.setPendingAction = g),
      (i.takePendingGroupAction = h),
      (i.takePendingSendAction = y),
      (i.peekPendingSendAction = C),
      (i.takeUntakenGroupMessage = b),
      (i.setPendingGroupMessage = v),
      (i.peekPendingGroupMessage = S),
      (i.takePendingGroupMessage = R),
      (i.getPendingSendPhone = L),
      (i.getDeliveredTimeLeft = E),
      (i.subscribeToPendingAction = k),
      (i.readLinkAction = I),
      (i.readDeliveredAction = T));
  },
  66,
);
