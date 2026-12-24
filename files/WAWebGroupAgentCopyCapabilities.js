__d(
  "WAWebGroupAgentCopyCapabilities",
  [
    "WALogger",
    "WAWebBotProduct",
    "WAWebGroupMuseMemberEligibility",
    "WAWebHatchBackendGating",
    "WAWebProtobufsAICommon.pb",
    "WAWebSchemaBotProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        o("WAWebProtobufsAICommon.pb").BotCapabilityMetadata$BotCapabilityType
          .HATCH_BROWSER_TASK_CARD_ENABLED,
        o("WAWebProtobufsAICommon.pb").BotCapabilityMetadata$BotCapabilityType
          .HATCH_ARTIFACT_CARD_ENABLED,
      ];
    async function u(e, t) {
      var n,
        r,
        o = (n = e.messageContextInfo) == null ? void 0 : n.botMetadata,
        a = o == null ? void 0 : o.capabilityMetadata;
      if (o == null || a == null) return e;
      var i = (r = a.capabilities) != null ? r : [],
        l = (await c(t)).filter(function (e) {
          return !i.includes(e);
        });
      return l.length === 0
        ? e
        : babelHelpers.extends({}, e, {
            messageContextInfo: babelHelpers.extends({}, e.messageContextInfo, {
              botMetadata: babelHelpers.extends({}, o, {
                capabilityMetadata: babelHelpers.extends({}, a, {
                  capabilities: [].concat(i, l),
                }),
              }),
            }),
          });
    }
    async function c(e) {
      return o(
        "WAWebHatchBackendGating",
      ).isGroupMuseMemberAccessEnabledOnBackend() &&
        o("WAWebGroupMuseMemberEligibility").isParentManagedAccount() === !1 &&
        (await d(e))
        ? s
        : [];
    }
    async function d(t) {
      try {
        var n = await o("WAWebSchemaBotProfile")
          .getBotProfileTable()
          .bulkGet(
            t.map(function (e) {
              return e.toString();
            }),
          );
        return n.some(function (e) {
          return (
            o("WAWebBotProduct").ungatedBotProductFromServerValue(
              e == null ? void 0 : e.product,
            ) === o("WAWebBotProduct").BotProduct.GROUP_MUSE
          );
        });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-agent-copy-capabilities] bot profile read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-agent-copy-capabilities-read-failed"),
          !1
        );
      }
    }
    l.withGroupAgentCapabilities = u;
  },
  98,
);
