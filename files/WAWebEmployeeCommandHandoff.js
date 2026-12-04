__d(
  "WAWebEmployeeCommandHandoff",
  [
    "WALogger",
    "WARandomHex",
    "WAWebBoolFunc",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeeCommandLimits",
    "WAWebEnvironment",
    "WAWebNoop",
    "WAWebSelfReminderGating",
    "WAWebSlashCommandsUsageLogger",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "wa-employee-command",
      c = "wa_web_employee_command_fetch",
      d = "wa_web_employee_command_data",
      m = "wa_web_employee_command_result",
      p = "wa_web_employee_command_ack",
      _ = "popup,width=480,height=640",
      f = 3e5,
      g = 60 * 1e3,
      h = 600 * 1e3,
      y = new Map(),
      C = null;
    function b(e) {
      return !o("WAWebSelfReminderGating").isSelfReminderEnabled() ||
        r("WAWebEnvironment").isWindows
        ? !1
        : (o(
            "WAWebEmployeeCommandExtensionTransport",
          ).prewarmEmployeeCommandExtension(),
          (e !== "thanks" && o("WAWebBoolFunc").returnFalse()) ||
            o(
              "WAWebEmployeeCommandExtensionTransport",
            ).isEmployeeCommandExtensionReady(e));
    }
    function v(e) {
      return (
        r("gkx")("9092") &&
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).isEmployeeCommandExtensionReady(e)
      );
    }
    function S(e) {
      var t = e.getData,
        n = e.kind,
        r = e.nonce,
        a = e.onFailure,
        i = e.onResult,
        l = e.shortLink,
        s = e.startUrl,
        u = e.windowName;
      if (y.has(r)) return !1;
      if (
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).isEmployeeCommandExtensionReady(n) &&
        k({
          getData: t,
          kind: n,
          nonce: r,
          onFailure: a,
          onResult: i,
          shortLink: l,
        })
      )
        return (
          o("WAWebSlashCommandsUsageLogger").noteHandOffTransport(
            n,
            "extension",
          ),
          !0
        );
      if (n === "thanks" || !o("WAWebBoolFunc").returnFalse()) return !1;
      var c = new URL(s);
      return (
        c.searchParams.set("nonce", r),
        c.searchParams.set("wa_origin", window.location.origin),
        window.open(c.toString(), u, _) == null
          ? !1
          : ($(r, {
              kind: n,
              helper: c.origin,
              getData: t,
              onResult: i,
              onFailure: a,
              fetched: !1,
              timeoutId: window.setTimeout(function () {
                return w(r, "timeout");
              }, f),
            }),
            !0)
      );
    }
    function R(e) {
      var t = e.kind,
        n = e.nonce,
        o = e.onResult;
      $(n, {
        kind: t,
        helper: null,
        getData: null,
        onResult: o,
        onFailure: r("WAWebNoop"),
        fetched: !0,
        timeoutId: window.setTimeout(function () {
          return O(n);
        }, h),
      });
    }
    function L() {
      return o("WARandomHex").randomHex(16).toLowerCase();
    }
    function E() {
      var e;
      (o(
        "WAWebEmployeeCommandExtensionTransport",
      ).resetEmployeeCommandExtensionForTesting(),
        y.forEach(function (e) {
          var t = e.timeoutId;
          return window.clearTimeout(t);
        }),
        y.clear(),
        (e = C) == null || e.close(),
        (C = null));
    }
    function k(t) {
      var n = t.getData,
        a = t.kind,
        i = t.nonce,
        l = t.onFailure,
        s = t.onResult,
        u = t.shortLink,
        c;
      try {
        c = n();
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[slash_commands] hand-off data for ",
                  " failed",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("employee-command-handoff-data-failed"),
          l("create_error", !1),
          !0
        );
      }
      var d = x(a, c);
      if (d == null) return !1;
      var m =
          u != null &&
          o(
            "WAWebEmployeeCommandExtensionTransport",
          ).isEmployeeCommandExtensionShortening(a),
        p = m && u === !0;
      return (
        o("WAWebEmployeeCommandExtensionTransport")
          .runInEmployeeCommandExtension(
            a,
            i,
            p ? babelHelpers.extends({}, d, { short_link: "1" }) : d,
          )
          .then(function (e) {
            e.ok && I(a, e, p)
              ? T(e, s, D(m, p, e.shortLink))
              : !e.ok && e.error === "timeout"
                ? l("timeout", !1)
                : l(e.ok ? "invalid_input" : F(e.error), !1);
          }),
        !0
      );
    }
    function I(e, t, n) {
      return (
        o("WAWebEmployeeCommandLimits").isValidHandoffRef(e, t.ref) ||
        (n &&
          t.shortLink === "used" &&
          o("WAWebEmployeeCommandLimits").isValidShortLink(t.ref))
      );
    }
    function T(e, t, n) {
      var r = e.assigned,
        o = e.ref,
        a = e.subscribed;
      t(o, r != null && a != null ? { assigned: r, subscribed: a } : null, n);
    }
    function D(e, t, n) {
      return e ? (t ? (n != null ? n : "failed") : "skipped_external") : null;
    }
    function x(e, t) {
      var n, r;
      if (e !== "thanks") return t;
      var o = ((n = t.phones) != null ? n : "").split(",").filter(function (e) {
        return e !== "";
      });
      return o.length === 1
        ? { phone: o[0], text: (r = t.text) != null ? r : "" }
        : null;
    }
    function $(e, t) {
      (y.set(e, t),
        C == null && ((C = new BroadcastChannel(u)), (C.onmessage = P)));
    }
    function P(e) {
      var t = e.data;
      if (
        !(
          e.origin !== window.location.origin ||
          t == null ||
          typeof t != "object"
        )
      ) {
        var n = t.kind,
          r = t.message,
          o = t.nonce,
          a = typeof o == "string" ? y.get(o) : null;
        a == null ||
          typeof o != "string" ||
          n !== a.kind ||
          (r === c
            ? N(o, a)
            : r === m && a.fetched
              ? M(o, a, t.ref, t.error)
              : r === m && t.error && M(o, a, null, t.error));
      }
    }
    function N(e, t) {
      var n = t.getData,
        a = t.helper,
        i = t.kind;
      if (!(n == null || a == null || t.fetched)) {
        var l;
        try {
          l = n();
        } catch (t) {
          (o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[slash_commands] hand-off data for ",
                  " failed",
                ])),
              i,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("employee-command-handoff-data-failed"),
            w(e, "create_error"));
          return;
        }
        ((t.fetched = !0),
          window.clearTimeout(t.timeoutId),
          (t.timeoutId = window.setTimeout(function () {
            return w(e, "timeout");
          }, g)),
          A({ message: d, kind: i, nonce: e, helper: a, data: l }));
      }
    }
    function M(e, t, n, r) {
      if (
        typeof n == "string" &&
        o("WAWebEmployeeCommandLimits").isValidHandoffRef(t.kind, n)
      ) {
        (A({ message: p, nonce: e, ok: !0 }), O(e), t.onResult(n));
        return;
      }
      (A({ message: p, nonce: e, ok: !1 }),
        O(e),
        t.onFailure(typeof n == "string" ? "invalid_input" : F(r), !1));
    }
    function w(e, t) {
      var n = y.get(e);
      (O(e), n == null || n.onFailure(t, !1));
    }
    function A(e) {
      var t;
      (t = C) == null || t.postMessage(e);
    }
    function F(e) {
      return e === "state_mismatch"
        ? "state_mismatch"
        : e === "expired"
          ? "expired"
          : e === "invalid_input"
            ? "invalid_input"
            : e === "rate_limited"
              ? "rate_limited"
              : e === "disabled"
                ? "disabled"
                : e === "not_employee"
                  ? "not_employee"
                  : e === "duplicate"
                    ? "duplicate"
                    : e === "in_progress"
                      ? "in_progress"
                      : e === "no_recipients"
                        ? "no_recipients"
                        : "create_error";
    }
    function O(e) {
      var t = y.get(e);
      if (
        (t != null && window.clearTimeout(t.timeoutId),
        y.delete(e),
        y.size === 0)
      ) {
        var n;
        ((n = C) == null || n.close(), (C = null));
      }
    }
    ((l.canHandOff = b),
      (l.canOfferHandoff = v),
      (l.startHandoff = S),
      (l.awaitHandoffLink = R),
      (l.createHandoffNonce = L),
      (l.resetHandoffsForTesting = E));
  },
  98,
);
