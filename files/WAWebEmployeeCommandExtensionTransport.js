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
      f = 256,
      g = Symbol("timed_out"),
      h = e,
      y = "idle",
      C = null,
      b = [],
      v = [],
      S = [],
      R = [],
      L = [],
      E = "not_checked";
    function k() {
      y === "idle" && I();
    }
    function I() {
      return (
        C == null &&
          (C = W()
            .then(function (e) {
              var t = e.assignIds,
                n = e.extensionIds,
                r = e.pendingActionIds,
                o = e.shortLinkIds,
                a = e.state,
                i = e.thanksIds,
                l = e.timedOut;
              return (
                (b = n),
                (v = i),
                (S = t),
                (R = r),
                (L = o),
                (E = a),
                (y = l ? "idle" : "done"),
                a
              );
            })
            .finally(function () {
              C = null;
            })),
        C
      );
    }
    function T() {
      return E;
    }
    function D() {
      return y === "idle" && E !== "not_checked";
    }
    function x(e) {
      return O(e) != null;
    }
    function $(e) {
      var t = O(e);
      return t != null && L.includes(t);
    }
    function P() {
      var e = O("task");
      return e != null && S.includes(e);
    }
    async function N(e, t, n) {
      var r = O(e);
      if (r == null) return { ok: !1, error: "disabled" };
      var o = await re(
        r,
        babelHelpers.extends({}, n, {
          type: "wa_employee_command",
          v: 1,
          nonce: t,
          command: e,
        }),
        m,
      );
      return ne(e, o);
    }
    function M() {
      return R[0] != null;
    }
    async function w(e, t) {
      t === void 0 && (t = p);
      var n = R[0];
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
        o = await re(n, r, t);
      return j(e.kind, o);
    }
    function A(e) {
      var t,
        n = R[0],
        r = (t = window.chrome) == null ? void 0 : t.runtime;
      if (n == null || typeof (r == null ? void 0 : r.connect) != "function")
        return null;
      try {
        return r.connect(n, { name: e });
      } catch (e) {
        return null;
      }
    }
    function F(t) {
      (t === void 0 && (t = e),
        (h = t),
        (y = "idle"),
        (C = null),
        (b = []),
        (v = []),
        (S = []),
        (R = []),
        (L = []),
        (E = "not_checked"));
    }
    function O(e) {
      return e === "thanks" ? v[0] : b[0];
    }
    function B() {
      var e = r("WAWebEnvironment").getEnvironment() === "dev" ? [s, u] : [s];
      return h === "" ? e : [h].concat(e);
    }
    async function W() {
      var e = B(),
        t = await Promise.all(
          e.map(function (e) {
            return re(e, c, d);
          }),
        ),
        n = function (r, o) {
          return e.filter(function (e, n) {
            return r(t[n]) || (t[n] === g && o.includes(e));
          });
        },
        r = n(V, b);
      return {
        assignIds: n(G, S),
        extensionIds: r,
        shortLinkIds: n(ee, L),
        state: r.length > 0 ? "on" : q(t),
        thanksIds: n(H, v),
        pendingActionIds: n(z, R),
        timedOut: e.some(function (e, n) {
          return t[n] === g && !r.includes(e);
        }),
      };
    }
    function q(e) {
      return e.some(V)
        ? "on"
        : e.includes(g)
          ? "no_answer"
          : e.some(U)
            ? "off"
            : "absent";
    }
    function U(e) {
      return e != null && typeof e == "object";
    }
    function V(e) {
      return (
        e != null &&
        typeof e == "object" &&
        e.ok === !0 &&
        e.v === 1 &&
        e.enabled === !0
      );
    }
    function H(e) {
      return V(e) && e != null && typeof e == "object" && e.thanks === !0;
    }
    function G(e) {
      return V(e) && e != null && typeof e == "object" && e.assign === !0;
    }
    function z(e) {
      return (
        V(e) && e != null && typeof e == "object" && e.pending_actions === !0
      );
    }
    function j(e, t) {
      if (t === g) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "claim_error" };
      if (t.ok !== !0 || t.kind !== e)
        return {
          ok: !1,
          error: typeof t.error == "string" ? t.error : "claim_error",
        };
      if (e === "send") {
        var n = J(t.source);
        return n == null
          ? { ok: !0, kind: "send" }
          : { ok: !0, kind: "send", source: n };
      }
      return K(t);
    }
    function K(e) {
      var t = e.subject,
        n = Z(e.participants);
      return typeof t != "string" || n == null
        ? { ok: !1, error: "claim_error" }
        : {
            ok: !0,
            kind: "group",
            subject: t,
            participants: n,
            names: Q(e.names, n.length),
            missing: X(e.missing),
          };
    }
    function Q(e, t) {
      var n = Array.isArray(e) ? Y(e) : void 0;
      return (n == null ? void 0 : n.length) === t ? n : void 0;
    }
    function X(e) {
      if (!(!Array.isArray(e) || e.length > f)) {
        var t = [];
        for (var n of e) {
          if (n == null || typeof n != "object") return;
          t.push(n.name);
        }
        return Y(t);
      }
    }
    function Y(e) {
      var t = [];
      for (var n of e) {
        if (n != null && typeof n != "string") return;
        t.push(n);
      }
      return t;
    }
    function J(e) {
      return e === "calendar"
        ? "calendar"
        : e === "dialog"
          ? "dialog"
          : e === "profile"
            ? "profile"
            : null;
    }
    function Z(e) {
      if (!Array.isArray(e)) return null;
      var t = [];
      for (var n of e) {
        if (typeof n != "string") return null;
        t.push(n);
      }
      return t;
    }
    function ee(e) {
      return V(e) && e != null && typeof e == "object" && e.short_link === !0;
    }
    function te(e) {
      return e === "used" || e === "failed" || e === "timeout" ? e : null;
    }
    function ne(e, t) {
      if (t === g) return { ok: !1, error: "timeout" };
      if (t == null || typeof t != "object")
        return { ok: !1, error: "disabled" };
      var n = t.ref;
      if (t.ok === !0 && t.command === e && typeof n == "string") {
        var r = t.assigned,
          o = t.subscribed,
          a = te(t.shortLink),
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
    function re(e, t, n) {
      var r = oe();
      return r == null
        ? Promise.resolve(null)
        : new Promise(function (o) {
            var a = window.setTimeout(function () {
                return o(g);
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
    function oe() {
      var e,
        t = (e = window.chrome) == null ? void 0 : e.runtime;
      return typeof (t == null ? void 0 : t.sendMessage) == "function"
        ? t
        : null;
    }
    ((l.prewarmEmployeeCommandExtension = k),
      (l.refreshEmployeeCommandExtension = I),
      (l.getEmployeeCommandExtensionState = T),
      (l.hasEmployeeCommandExtensionTimedOut = D),
      (l.isEmployeeCommandExtensionReady = x),
      (l.isEmployeeCommandExtensionShortening = $),
      (l.isEmployeeCommandExtensionAssigning = P),
      (l.runInEmployeeCommandExtension = N),
      (l.isPendingActionExtensionReady = M),
      (l.claimPendingActionInExtension = w),
      (l.connectToPendingActionExtension = A),
      (l.resetEmployeeCommandExtensionForTesting = F));
  },
  98,
);
