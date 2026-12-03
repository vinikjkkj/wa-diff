__d(
  "WAWebConversationSpamUtils",
  [
    "WALogger",
    "WASmaxGroupsAcknowledgeGroupRPC",
    "WAWebBackendRuntime",
    "WAWebChatGetters",
    "WAWebChatTrustReason",
    "WAWebFrontendContactGetters",
    "WAWebNoop",
    "WAWebSendNotSpamAction",
    "WAWebSpamService",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return (
        !e.trusted &&
        !o("WAWebFrontendContactGetters").getIsMyContact(e.contact)
      );
    }
    function u(t) {
      (r("WAWebSendNotSpamAction")(
        t,
        o("WAWebChatTrustReason").ChatTrustReason.ExplicitAccept,
        { showToast: !0 },
      ).catch(r("WAWebNoop")),
        o("WAWebChatGetters").getIsGroup(t) &&
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[callp] acknowledging group ",
                "",
              ])),
            t.id.toLogString(),
          ),
          (o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebSpamService").SpamService,
              ).sendAcknowledgeGroupRPC
            : o("WASmaxGroupsAcknowledgeGroupRPC").sendAcknowledgeGroupRPC)({
            iqTo: o("WAWebWidToJid").widToGroupJid(t.id),
          }).catch(r("WAWebNoop"))));
    }
    ((l.shouldShowSpamPanel = s), (l.acknowledgeGroupAsNotSpam = u));
  },
  98,
);
