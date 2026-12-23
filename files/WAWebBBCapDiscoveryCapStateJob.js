__d(
  "WAWebBBCapDiscoveryCapStateJob",
  [
    "WAFilteredCatch",
    "WALogger",
    "WASmaxBroadcastListsGetConsumerCapEvidenceRPC",
    "WAWebBBCapDiscoveryDebugHooks",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      return o("WAWebBBCapDiscoveryDebugHooks").overrideCapReply(await c());
    }
    async function c() {
      var t = await o("WASmaxBroadcastListsGetConsumerCapEvidenceRPC")
        .sendGetConsumerCapEvidenceRPC()
        .catch(
          o("WAFilteredCatch").filteredCatch(Error, function (t) {
            return (
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[bb-cap-discovery] cap evidence request failed: ",
                    "",
                  ])),
                t.name,
              ),
              null
            );
          }),
        );
      if (t == null) return "failed";
      if (t.name === "GetConsumerCapEvidenceResponseSuccess")
        return t.value.capEvidenceState;
      var n =
        t.value
          .errorIQErrorForbiddenOrServiceUnavailableOrInternalServerErrorMixinGroup
          .value;
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[bb-cap-discovery] cap evidence rejected: ",
              "",
            ])),
          n.code,
        ),
        "failed"
      );
    }
    l.fetchConsumerCapState = u;
  },
  98,
);
