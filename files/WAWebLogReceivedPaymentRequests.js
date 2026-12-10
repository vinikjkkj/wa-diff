__d(
  "WAWebLogReceivedPaymentRequests",
  [
    "WALogger",
    "WAWebApiVerifiedBusinessName",
    "WAWebBizAiPaymentRequestWamLogger",
    "WAWebMsgGetters",
    "WAWebPaymentRequestWamLogger",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = new Map();
      for (var a of t)
        if (o("WAWebPaymentRequestWamLogger").isPaymentRequestMsg(a)) {
          var i = o("WAWebMsgGetters").getSender(a);
          i != null && n.set(i.toJid(), i);
        }
      var l = await Promise.all(
          Array.from(n, async function (t) {
            var n = t[0],
              a = t[1],
              i = await o("WAWebApiVerifiedBusinessName")
                .getVerifiedBusinessNameRecordLidAware(a)
                .catch(function (t) {
                  return (
                    o("WALogger")
                      .WARN(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[WAM:PAYMENT_REQUEST] sender business lookup failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs(
                        "payment-request-sender-business-lookup-failed",
                      ),
                    null
                  );
                });
            if (i == null) return null;
            var l = {
              isApi: i.isApi,
              isSmb: i.isSmb,
              storedPrivacyMode:
                i.privacyMode != null
                  ? o(
                      "WAWebApiVerifiedBusinessName",
                    ).convertPrivacyModeFromStorageType(i.privacyMode)
                  : null,
            };
            return [n, l];
          }),
        ),
        s = new Map(l.filter(Boolean)),
        u = [],
        c = [];
      for (var d of t) {
        var m;
        if (o("WAWebPaymentRequestWamLogger").isPaymentRequestMsg(d)) {
          var p =
              (m = o("WAWebMsgGetters").getSender(d)) == null
                ? void 0
                : m.toJid(),
            _ = p != null ? s.get(p) : null;
          o("WAWebBizAiPaymentRequestWamLogger").isBizAiPixPaymentRequest(d, _)
            ? u.push(d)
            : c.push(d);
        }
      }
      await Promise.all([
        o(
          "WAWebBizAiPaymentRequestWamLogger",
        ).logBizAiPaymentRequestReceivedWAMEvent(u),
        o("WAWebPaymentRequestWamLogger").logPaymentRequestReceivedWAMEvent(
          c,
          s,
        ),
      ]);
    }
    l.logPaymentRequestReceived = s;
  },
  98,
);
