__d(
  "WAWebHatchPaymentVerification",
  [
    "WALogger",
    "WAWebHatchPaymentPage",
    "WAWebHatchPaymentStartAnswer",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "WAWebNullFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 6,
      d = [1e3, 2e3, 4e3, 8e3],
      m = 4e4;
    async function p(t, n) {
      var r = {
          generation: o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
          signal: n,
        },
        a = o("WAWebHatchPaymentPage").isHatchPaymentVerificationId(t)
          ? await _(t, r, 1, 0).catch(function () {
              return C("threw");
            })
          : C("bad_approval_id");
      return (
        a.kind === "no_page" &&
          a.reason !== "cancelled" &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-payment-verification: no page reason=",
                  "",
                ])),
              a.reason,
            )
            .sendLogs("hatch-payment-verification-no-page"),
        a
      );
    }
    async function _(e, t, n, r) {
      var a,
        i,
        l = (a = f(t)) != null ? a : await g(e, t),
        u = (i = f(t)) != null ? i : l;
      return u.kind === "page" || u.kind === "no_page"
        ? u
        : n >= c
          ? C("exhausted")
          : u.kind === "ask_again"
            ? _(e, t, n + 1, r)
            : (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-payment-verification: start failed reason=",
                    "",
                  ])),
                u.reason,
              ),
              await h(y(r), t.signal),
              _(e, t, n + 1, r + 1));
    }
    function f(e) {
      return e.signal.aborted
        ? C("cancelled")
        : o("WAWebHatchVmConnection").getHatchVmAccountGeneration() !==
            e.generation
          ? C("account_changed")
          : null;
    }
    async function g(e, t) {
      var n = await o("WAWebHatchVmConnection")
          .connectHatchVmApiWithResult(t.signal)
          .catch(o("WAWebNullFunc").returnNull),
        r = f(t);
      if (r != null) return r;
      if ((n == null ? void 0 : n.kind) !== "ready") {
        var a, i;
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-payment-verification: no vm failure=",
                " cause=",
                "",
              ])),
            (a = n == null ? void 0 : n.failure) != null ? a : "threw",
            (i = n == null ? void 0 : n.cause) != null ? i : "none",
          ),
          C("no_vm")
        );
      }
      var l = await n.api
        .request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths
            .WALLET_PAYMENT_VERIFICATION_START,
          {
            body: new TextEncoder().encode(JSON.stringify({ approval_id: e })),
            timeoutMs: m,
          },
        )
        .catch(function () {
          return { detail: "request threw", kind: "Failure" };
        });
      return o("WAWebHatchPaymentStartAnswer").classifyHatchPaymentStartAnswer(
        l,
      );
    }
    function h(e, t) {
      return new Promise(function (n) {
        var r = self.setTimeout(o, e);
        t.addEventListener("abort", o);
        function o() {
          (self.clearTimeout(r), t.removeEventListener("abort", o), n());
        }
      });
    }
    function y(e) {
      return d[Math.min(e, d.length - 1)];
    }
    function C(e) {
      return { kind: "no_page", reason: e };
    }
    l.startHatchPaymentVerification = p;
  },
  98,
);
