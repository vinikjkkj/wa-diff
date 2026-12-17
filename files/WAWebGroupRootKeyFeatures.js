__d(
  "WAWebGroupRootKeyFeatures",
  ["WALogger", "WAWebGroupRootKeyPluginFeatureRegistry", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(t) {
      for (var n of r("WAWebGroupRootKeyPluginFeatureRegistry"))
        try {
          n.onCurrentRootKeyAvailable == null || n.onCurrentRootKeyAvailable(t);
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] a feature failed to handle a stored root key",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-root-key-feature-hook-failed", { sampling: 0.01 });
        }
    }
    function d(e) {
      for (var t of r("WAWebGroupRootKeyPluginFeatureRegistry"))
        try {
          t.onPastRootKeyStored == null || t.onPastRootKeyStored(e);
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] a feature failed to handle a stored past root key",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-feature-hook-failed", { sampling: 0.01 });
        }
    }
    async function m(e) {
      var t,
        n,
        a = (t = e.msg.protocolMessage) == null ? void 0 : t.type,
        i =
          a != null
            ? (n = r("WAWebGroupRootKeyPluginFeatureRegistry").find(
                function (e) {
                  var t;
                  return (t = e.protocolMsgs) == null
                    ? void 0
                    : t.types.includes(a);
                },
              )) == null
              ? void 0
              : n.protocolMsgs
            : null;
      return i == null
        ? null
        : i.handle(e).catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] a feature failed to handle its message; keeping it",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-feature-msg-failed", {
                  sampling: 0.01,
                }),
              "retry_later"
            );
          });
    }
    ((l.notifyCurrentRootKeyAvailable = c),
      (l.notifyPastRootKeyStored = d),
      (l.handleFeatureProtocolMsg = m));
  },
  98,
);
