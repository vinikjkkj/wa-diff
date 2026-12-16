__d(
  "WAWebGroupAgentStanzaBotProduct",
  [
    "WALogger",
    "WAWap",
    "WAWebBotProduct",
    "WAWebGroupBotProductSendGating",
    "WAWebSchemaBotProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "1p_Muse",
      u = "1p_GroupMuse";
    async function c(t) {
      if (!o("WAWebGroupBotProductSendGating").isGroupBotProductSendEnabled())
        return t.map(function () {
          return o("WAWap").DROP_ATTR;
        });
      try {
        var n = await o("WAWebSchemaBotProfile")
          .getBotProfileTable()
          .bulkGet(
            t.map(function (e) {
              return e.toString();
            }),
          );
        return t.map(function (e, t) {
          var r;
          return m(d(e, (r = n[t]) == null ? void 0 : r.product));
        });
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-agent-stanza-bot-product] bot profile read failed",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("group-agent-stanza-bot-product-read-failed"),
          t.map(function () {
            return o("WAWap").DROP_ATTR;
          })
        );
      }
    }
    function d(e, t) {
      var n = o("WAWebBotProduct").ungatedBotProductFromServerValue(t);
      return n === o("WAWebBotProduct").BotProduct.GROUP_MUSE
        ? u
        : o("WAWebBotProduct").isMuseAgentProduct(e, n)
          ? s
          : null;
    }
    function m(e) {
      return e != null ? o("WAWap").CUSTOM_STRING(e) : o("WAWap").DROP_ATTR;
    }
    l.getGroupAgentBotProductAttrs = c;
  },
  98,
);
