__d(
  "WAWebBizAiUpiPaymentAccount",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBizAiRelayClient",
    "WAWebBizAiUpiPaymentAccountAssetQuery.graphql",
    "WAWebBizAiUpiPaymentAccountPaymentsQuery.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        e !== void 0
          ? e
          : (e = n("WAWebBizAiUpiPaymentAccountAssetQuery.graphql")),
      m =
        s !== void 0
          ? s
          : (s = n("WAWebBizAiUpiPaymentAccountPaymentsQuery.graphql")),
      p = 5e3,
      _ = "UPI",
      f = "WHATSAPP",
      g = "pa",
      h = { status: "not_connected" },
      y = { status: "unknown" };
    async function C() {
      try {
        return await o("WAPromiseTimeout").promiseTimeout(b(), p);
      } catch (e) {
        return (
          e instanceof o("WACustomError").TimeoutError
            ? o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[bizai] UPI payment account read timed out",
                    ])),
                )
                .sendLogs("biz-ai-upi-payment-account-read-timeout")
            : o("WALogger")
                .WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[bizai] UPI payment account read failed",
                    ])),
                )
                .sendLogs("biz-ai-upi-payment-account-read-failed"),
          y
        );
      }
    }
    async function b() {
      var e = await o("WAWebBizAiRelayClient").fetchQuery(
          d,
          {},
          { fetchPolicy: "store-or-network" },
        ),
        t =
          e == null
            ? void 0
            : e.xfb_meta_ai_biz_agent_wa_ai_home.business_asset_id;
      if (t == null) return y;
      var n = await o("WAWebBizAiRelayClient").fetchQuery(m, { asset_id: t });
      return v(n, t);
    }
    function v(e, t) {
      var n,
        r =
          e == null ||
          (n = e.omni_bizai_payments) == null ||
          (n = n.methods.find(function (e) {
            return e.payment_method_id === _;
          })) == null
            ? void 0
            : n.channels.find(function (e) {
                return e.channel === f && e.asset_id === t;
              }),
        o = r == null ? void 0 : r.saved;
      return r == null || o == null ? y : o ? S(r.saved_fields) : h;
    }
    function S(e) {
      var t,
        n =
          (t = e.find(function (e) {
            return e.key === g;
          })) == null
            ? void 0
            : t.value;
      return { status: "connected", vpa: n != null && n !== "" ? n : null };
    }
    ((l.ASSET_QUERY = d),
      (l.PAYMENTS_QUERY = m),
      (l.fetchUpiPaymentAccount = C),
      (l.toUpiPaymentAccount = v));
  },
  98,
);
