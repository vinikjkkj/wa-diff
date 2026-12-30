__d(
  "WAWebUpdateMsgBizPrivacyStatusAction",
  [
    "WALogger",
    "WAWebPrivacyModeSystemMsg",
    "WAWebProtobufsWeb.pb",
    "WAWebSchemaMessage",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var a;
      if (
        r("WAWebWid").isUser(t.id.remote) &&
        !(
          t.id.remote.isBot() ||
          t.id.remote.isAiHub() ||
          ((a = t.invokedBotWid) != null && a.isBot())
        )
      ) {
        var i = t.privacyModeWhenSent;
        if (
          !(i == null && n == null) &&
          !(i != null && n != null && i.privacyModeTs >= n.privacyModeTs)
        ) {
          var l = o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(n),
            s = o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(i);
          if (l !== s) {
            if (t.bizPrivacyStatus != null) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "msg.bizPrivacyStatus already set, cannot reassign",
                  ])),
              );
              return;
            }
            var c = u(l);
            ((t.bizPrivacyStatus = c),
              await o("WAWebSchemaMessage")
                .getMessageTable()
                .merge(t.id.toString(), { bizPrivacyStatus: c }));
          }
        }
      }
    }
    function u(e) {
      return e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE
        ? o("WAWebProtobufsWeb.pb").WebMessageInfo$BizPrivacyStatus.E2EE
        : e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.BSP
          ? o("WAWebProtobufsWeb.pb").WebMessageInfo$BizPrivacyStatus.BSP
          : e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.FB ||
              e ===
                o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.HOSTED_GROUP
            ? o("WAWebProtobufsWeb.pb").WebMessageInfo$BizPrivacyStatus.FB
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    l.default = s;
  },
  98,
);
