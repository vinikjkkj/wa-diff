__d(
  "WAWebEmployeeCommandExtensionTransport",
  ["WAWebEnvironment"],
  function (t, n, r, o, a, i, l) {
    var e = "jbneipphgmlkbfjleofhfbcnmekklnmm",
      s = "ihmoieleadakeabgjjkmmeccgmkmddgk",
      u = "badbdnpmlpcpdeijdlcdcfnhcjaehljf",
      c = { type: "wa_employee_command_ping", v: 1 },
      d = 300,
      m = 60 * 1e3,
      p = 60 * 1e3,
      _ = "claim_pending_action",
      f = Symbol("timed_out"),
      g = e,
      h = "idle",
      y = null,
      C = [],
      b = [],
      v = [],
      S = [],
      R = [],
      L = "not_checked";
    function E() {
      h === "idle" && k();
    }
    function k() {
      return (
        y == null &&
          (y = B()
            .then(function (e) {
              var t = e.assignIds,
                n = e.extensionIds,
                r = e.pendingActionIds,
                o = e.shortLinkIds,
                a = e.state,
                i = e.thanksIds,
                l = e.timedOut;
              return (
                (C = n),
                (b = i),
                (v = t),
                (S = r),
                (R = o),
                (L = a),
                (h = l ? "idle" : "done"),
                a
              );
            })
            .finally(function () {
              y = null;
            })),
        y
      );
    }
    function I() {
      return L;
    }
    function T() {
      return h === "idle" && L !== "not_checked";
    }
    function D(e) {
      return F(e) != null;
    }
    function x(e) {
      var t = F(e);
      return t != null && R.includes(t);
    }
    function $() {
      var e = F("task");
      return e != null && v.includes(e);
    }
    async function P(e, t, n) {
      var r = F(e);
      if (r == null) return { ok: !1, error: "disabled" };
      var o = await J(
        r,
        babelHelpers.extends({}, n, {
          type: "wa_employee_command",
          v: 1,
          nonce: t,
          command: e,
        }),
        m,
      );
      return Y(e, o);
    }
    function N() {
      return S[0] != null;
    }
    async function M(e, t) {
      t === void 0 && (t = p);
      var n = S[0];
      if (n == null) return { ok: !1, error: "disabled" };
      var r =
          e.kind === "send"
            ? {
                type: _,
                v: 1,
                nonce: e.nonce,
                kind: e.kind,
                recipient: e.recipient,
                text_sha256: e.textSha256,
              }
            : babelHelpers.extends(
                { type: _, v: 1, nonce: e.nonce, kind: e.kind },
                e.textSha256 != null ? { text_sha256: e.textSha256 } : {},
              ),
        o = await J(n, r, t);
      return z(e.kind, o);
    }
    function w(e) {
      var t,
        n = S[0],
        r = (t = window.chrome) == null ? void 0 : t.runtime;
      if (n == null || typeof (r == null ? void 0 : r.connect) != "function")
        return null;
      try {
        return r.connect(n, { name: e });
      } catch (e) {
        return null;
      }
    }
    function A(t) {
      (t === void 0 && (t = e),
        (g = t),
        (h = "idle"),
        (y = null),
        (C = []),
        (b = []),
        (v = []),
        (S = []),
        (R = []),
        (L = "not_checked"));
    }
    function F(e) {
      return e === "thanks" ? b[0] : C[0];
    }
    function O() {
      var e = r("WAWebEnvironment").getEnvironment() === "dev" ? [s, u] : [s];
      return g === "" ? e : [g].concat(e);
    }
    async function B() {
      var e = O(),
        t = await Promise.all(
          e.map(function (e) {
            return J(e, c, d);
          }),
        ),
        n = function (r, o) {
          return e.filter(function (e, n) {
            return r(t[n]) || (t[n] === f && o.includes(e));
          });
        },
        r = n(U, C);
      return {
        assignIds: n(H, v),
        extensionIds: r,
        shortLinkIds: n(Q, R),
        state: r.length > 0 ? "on" : W(t),
        thanksIds: n(V, b),
        pendingActionIds: n(G, S),
        timedOut: e.some(function (e, n) {
          return t[n] === f && !r.includes(e);
        }),
      };
    }
    function W(e) {
      return e.some(U)
        ? "on"
        : e.includes(f)
          ? "no_answer"
          : e.some(q)
            ? "off"
            : "absent";
    }
    function q(e) {
      return e != null && typeof e == "object";
    }
    function U(e) {
      return (
        e != null &&
        typeof e == "object" &&
        e.ok === !0 &&
        e.v === 1 &&
        e.enabled === !0
      );
    }
    function V(e) {
      return U(e) && e != null && typeof e == "object" && e.thanks === !0;
    }
    function H(e) {
      return U(e) && e != null && typeof e == "object" && e.assign === !0;
    }
    function G(e) {
      return (
        U(e) && e != null && typeof e == "object" && e.pending_actions === !0
      );
    }
    function z(e, t) {
      if (t === f) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "claim_error" };
      if (t.ok !== !0 || t.kind !== e)
        return {
          ok: !1,
          error: typeof t.error == "string" ? t.error : "claim_error",
        };
      if (e === "send") {
        var n = j(t.source);
        return n == null
          ? { ok: !0, kind: "send" }
          : { ok: !0, kind: "send", source: n };
      }
      var r = t.subject,
        o = K(t.participants);
      return typeof r == "string" && o != null
        ? { ok: !0, kind: "group", subject: r, participants: o }
        : { ok: !1, error: "claim_error" };
    }
    function j(e) {
      return e === "calendar"
        ? "calendar"
        : e === "dialog"
          ? "dialog"
          : e === "profile"
            ? "profile"
            : null;
    }
    function K(e) {
      if (!Array.isArray(e)) return null;
      var t = [];
      for (var n of e) {
        if (typeof n != "string") return null;
        t.push(n);
      }
      return t;
    }
    function Q(e) {
      return U(e) && e != null && typeof e == "object" && e.short_link === !0;
    }
    function X(e) {
      return e === "used" || e === "failed" || e === "timeout" ? e : null;
    }
    function Y(e, t) {
      if (t === f) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "disabled" };
      var n = t.ref;
      if (t.ok === !0 && t.command === e && typeof n == "string") {
        var r = t.assigned,
          o = t.subscribed,
          a = X(t.shortLink),
          i = { ok: !0, ref: n };
        return (
          typeof r == "number" &&
            typeof o == "number" &&
            ((i.assigned = r), (i.subscribed = o)),
          a != null && (i.shortLink = a),
          i
        );
      }
      return {
        ok: !1,
        error: typeof t.error == "string" ? t.error : "create_error",
      };
    }
    function J(e, t, n) {
      var r = Z();
      return r == null
        ? Promise.resolve(null)
        : new Promise(function (o) {
            var a = window.setTimeout(function () {
                return o(f);
              }, n),
              i = function (t) {
                (window.clearTimeout(a), o(t));
              };
            try {
              r.sendMessage(e, t, function (e) {
                return i(r.lastError == null ? e : null);
              });
            } catch (e) {
              i(null);
            }
          });
    }
    function Z() {
      var e,
        t = (e = window.chrome) == null ? void 0 : e.runtime;
      return typeof (t == null ? void 0 : t.sendMessage) == "function"
        ? t
        : null;
    }
    ((l.prewarmEmployeeCommandExtension = E),
      (l.refreshEmployeeCommandExtension = k),
      (l.getEmployeeCommandExtensionState = I),
      (l.hasEmployeeCommandExtensionTimedOut = T),
      (l.isEmployeeCommandExtensionReady = D),
      (l.isEmployeeCommandExtensionShortening = x),
      (l.isEmployeeCommandExtensionAssigning = $),
      (l.runInEmployeeCommandExtension = P),
      (l.isPendingActionExtensionReady = N),
      (l.claimPendingActionInExtension = M),
      (l.connectToPendingActionExtension = w),
      (l.resetEmployeeCommandExtensionForTesting = A));
  },
  98,
);
