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
      R = "not_checked";
    function L() {
      h === "idle" && E();
    }
    function E() {
      return (
        y == null &&
          (y = F()
            .then(function (e) {
              var t = e.assignIds,
                n = e.extensionIds,
                r = e.pendingActionIds,
                o = e.state,
                a = e.thanksIds,
                i = e.timedOut;
              return (
                (C = n),
                (b = a),
                (v = t),
                (S = r),
                (R = o),
                (h = i ? "idle" : "done"),
                o
              );
            })
            .finally(function () {
              y = null;
            })),
        y
      );
    }
    function k() {
      return R;
    }
    function I() {
      return h === "idle" && R !== "not_checked";
    }
    function T(e) {
      return w(e) != null;
    }
    function D() {
      var e = w("task");
      return e != null && v.includes(e);
    }
    async function x(e, t, n) {
      var r = w(e);
      if (r == null) return { ok: !1, error: "disabled" };
      var o = await K(
        r,
        babelHelpers.extends({}, n, {
          type: "wa_employee_command",
          v: 1,
          nonce: t,
          command: e,
        }),
        m,
      );
      return j(e, o);
    }
    function $() {
      return S[0] != null;
    }
    async function P(e, t) {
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
        o = await K(n, r, t);
      return H(e.kind, o);
    }
    function N(e) {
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
    function M(t) {
      (t === void 0 && (t = e),
        (g = t),
        (h = "idle"),
        (y = null),
        (C = []),
        (b = []),
        (v = []),
        (S = []),
        (R = "not_checked"));
    }
    function w(e) {
      return e === "thanks" ? b[0] : C[0];
    }
    function A() {
      var e = r("WAWebEnvironment").getEnvironment() === "dev" ? [s, u] : [s];
      return g === "" ? e : [g].concat(e);
    }
    async function F() {
      var e = A(),
        t = await Promise.all(
          e.map(function (e) {
            return K(e, c, d);
          }),
        ),
        n = function (r, o) {
          return e.filter(function (e, n) {
            return r(t[n]) || (t[n] === f && o.includes(e));
          });
        },
        r = n(W, C);
      return {
        assignIds: n(U, v),
        extensionIds: r,
        state: r.length > 0 ? "on" : O(t),
        thanksIds: n(q, b),
        pendingActionIds: n(V, S),
        timedOut: e.some(function (e, n) {
          return t[n] === f && !r.includes(e);
        }),
      };
    }
    function O(e) {
      return e.some(W)
        ? "on"
        : e.includes(f)
          ? "no_answer"
          : e.some(B)
            ? "off"
            : "absent";
    }
    function B(e) {
      return e != null && typeof e == "object";
    }
    function W(e) {
      return (
        e != null &&
        typeof e == "object" &&
        e.ok === !0 &&
        e.v === 1 &&
        e.enabled === !0
      );
    }
    function q(e) {
      return W(e) && e != null && typeof e == "object" && e.thanks === !0;
    }
    function U(e) {
      return W(e) && e != null && typeof e == "object" && e.assign === !0;
    }
    function V(e) {
      return (
        W(e) && e != null && typeof e == "object" && e.pending_actions === !0
      );
    }
    function H(e, t) {
      if (t === f) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "disabled" };
      if (t.ok !== !0 || t.kind !== e)
        return {
          ok: !1,
          error: typeof t.error == "string" ? t.error : "claim_error",
        };
      if (e === "send") {
        var n = G(t.source);
        return n == null
          ? { ok: !0, kind: "send" }
          : { ok: !0, kind: "send", source: n };
      }
      var r = t.subject,
        o = z(t.participants);
      return typeof r == "string" && o != null
        ? { ok: !0, kind: "group", subject: r, participants: o }
        : { ok: !1, error: "claim_error" };
    }
    function G(e) {
      return e === "calendar"
        ? "calendar"
        : e === "dialog"
          ? "dialog"
          : e === "profile"
            ? "profile"
            : null;
    }
    function z(e) {
      if (!Array.isArray(e)) return null;
      var t = [];
      for (var n of e) {
        if (typeof n != "string") return null;
        t.push(n);
      }
      return t;
    }
    function j(e, t) {
      if (t === f) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "disabled" };
      if (t.ok === !0 && t.command === e && typeof t.ref == "string") {
        var n = t.assigned,
          r = t.subscribed;
        return typeof n == "number" && typeof r == "number"
          ? { ok: !0, ref: t.ref, assigned: n, subscribed: r }
          : { ok: !0, ref: t.ref };
      }
      return {
        ok: !1,
        error: typeof t.error == "string" ? t.error : "create_error",
      };
    }
    function K(e, t, n) {
      var r = Q();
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
    function Q() {
      var e,
        t = (e = window.chrome) == null ? void 0 : e.runtime;
      return typeof (t == null ? void 0 : t.sendMessage) == "function"
        ? t
        : null;
    }
    ((l.prewarmEmployeeCommandExtension = L),
      (l.refreshEmployeeCommandExtension = E),
      (l.getEmployeeCommandExtensionState = k),
      (l.hasEmployeeCommandExtensionTimedOut = I),
      (l.isEmployeeCommandExtensionReady = T),
      (l.isEmployeeCommandExtensionAssigning = D),
      (l.runInEmployeeCommandExtension = x),
      (l.isPendingActionExtensionReady = $),
      (l.claimPendingActionInExtension = P),
      (l.connectToPendingActionExtension = N),
      (l.resetEmployeeCommandExtensionForTesting = M));
  },
  98,
);
