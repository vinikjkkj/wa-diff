__d(
  "WAWebLogReceivedPaymentLinks",
  ["WALogger", "WAWebPaymentLinkWamLogger"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      await Promise.all(
        t.map(async function (t) {
          o("WAWebPaymentLinkWamLogger").shouldLogReceiverEvent(t) &&
            (await o("WAWebPaymentLinkWamLogger")
              .genLogReceiveEvent(
                { interaction_component: null, msg: t },
                t.matchedText,
              )
              .catch(function (t) {
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "error logging payment link message receive: ",
                      "",
                    ])),
                  String(t),
                );
              }));
        }),
      );
    }
    l.logPaymentLinkMessageReceive = s;
  },
  98,
);
