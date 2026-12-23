__d(
  "WAWebFetchLearnedPnStateOnNewChat",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebApiContact",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")("WAWebLearnedPnAPI").__setRef(
        "WAWebFetchLearnedPnStateOnNewChat",
      );
    async function u(t) {
      if (
        o("WAWebABProps").getABPropConfigValue(
          "username_pn_sharing_receiver_enabled",
        )
      )
        try {
          var n;
          if (
            ((n = await o("WAWebApiContact").getContactRecord(t)) == null
              ? void 0
              : n.learnedPnState) != null
          )
            return;
          var a = await s.load(),
            i = a.getLearnedPnStateAndRefetchIfStale;
          await i(t);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[pn-sharing] fetching the learned phone number state for a new chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("pn-sharing-new-chat-fetch-failed", { sampling: 0.01 });
        }
    }
    l.fetchLearnedPnStateOnNewChat = u;
  },
  98,
);
