__d(
  "WAWebGroupInfoParticipantRowData",
  [
    "WAWebBotProfileCollection",
    "WAWebChatParticipantUtils.react",
    "WAWebGroupAgentOwnerLabel.react",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.chat,
        r = t.groupMetadata,
        a = t.profileRevision,
        i = t.showMemberLabel,
        l = t.textStatusDisplayableContacts,
        s = o("WAWebBotProfileCollection").BotProfileCollection.get(e.id),
        u = o("WAWebGroupAgentOwnerLabel.react").getGroupAgentAttribution(
          e.id,
          n,
          s == null ? null : { creatorLid: s.creatorLid, product: s.product },
        );
      return {
        itemKey: e.id.toString(),
        id: e.id,
        groupAgentAttribution: u,
        profileRevision: a,
        height: o("WAWebChatParticipantUtils.react").getParticipantItemHeight({
          contact: e.contact,
          showMemberLabel: i,
          chatId: n.id,
          groupMetadata: r,
          secondaryProp: u == null ? null : !0,
          isTextStatusDisplayable: l.has(e.contact.id),
        }),
      };
    }
    l.groupInfoParticipantRowData = e;
  },
  98,
);
