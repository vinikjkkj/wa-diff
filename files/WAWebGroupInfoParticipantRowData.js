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
        s = t.workAccountContactIds,
        u = o("WAWebBotProfileCollection").BotProfileCollection.get(e.id),
        c = o("WAWebGroupAgentOwnerLabel.react").getGroupAgentAttribution(
          e.id,
          n,
          u == null ? null : { creatorLid: u.creatorLid, product: u.product },
        ),
        d = (s == null ? void 0 : s.has(e.contact.id)) === !0;
      return {
        itemKey: e.id.toString(),
        id: e.id,
        groupAgentAttribution: c,
        isWorkAccount: d,
        profileRevision: a,
        height: o("WAWebChatParticipantUtils.react").getParticipantItemHeight({
          contact: e.contact,
          showMemberLabel: i,
          chatId: n.id,
          groupMetadata: r,
          secondaryProp: c == null && !d ? null : !0,
          isTextStatusDisplayable: l.has(e.contact.id),
        }),
      };
    }
    l.groupInfoParticipantRowData = e;
  },
  98,
);
