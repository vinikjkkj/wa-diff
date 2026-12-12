__d(
  "WAWebPrepareMessageSendingAction",
  [
    "WALogger",
    "WAWebChatEagerlyEstablishE2EeSessionBridge",
    "WAWebChatGetters",
    "WAWebEagerlyEstablishE2eeSessionChatAction",
    "WAWebPrefetchDevicesAction",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      n === void 0 && (n = []);
      var r = o("WAWebStateUtils").unproxy(t);
      if (
        (o(
          "WAWebChatEagerlyEstablishE2EeSessionBridge",
        ).prefetchMentionedAgentPrekeys(n),
        !o("WAWebChatGetters").getIsUser(r) &&
          !o("WAWebChatGetters").getIsGroup(r) &&
          !r.id.isStatus())
      )
        return Promise.resolve();
      try {
        o("WAWebChatGetters").getIsUser(r)
          ? await Promise.all([
              o(
                "WAWebEagerlyEstablishE2eeSessionChatAction",
              ).eagerlyEstablishE2EESession(r),
              o("WAWebPrefetchDevicesAction").prefetchDevices(r),
            ])
          : await o(
              "WAWebEagerlyEstablishE2eeSessionChatAction",
            ).eagerlyEstablishE2EESession(r);
      } catch (t) {
        o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "prepareChatForMessageSending: failed with error: ",
              "",
            ])),
          t,
        );
      }
    }
    l.prepareChatForMessageSending = s;
  },
  98,
);
