__d(
  "WAWebMentionOwnMuseAgentAddLogging",
  [
    "WAWebGetMaybeChatById",
    "WAWebGroupMemberAddingUserJourneyLogger",
    "WAWebWamEnumAddMembersEntrypointType",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = null;
      return {
        confirmBeforeAdd: function (a) {
          var o = s(e);
          return (
            (r = o),
            n(function () {
              (o.addButtonClicked({ selectedContacts: [t] }), a());
            })
          );
        },
        onAddRequested: function () {
          var n = r != null ? r : s(e);
          ((r = null), n.addButtonClicked({ selectedContacts: [t] }));
        },
      };
    }
    function s(e) {
      var t, n;
      return new (r("WAWebGroupMemberAddingUserJourneyLogger"))({
        entryPoint: o("WAWebWamEnumAddMembersEntrypointType")
          .ADD_MEMBERS_ENTRYPOINT_TYPE.GROUP_MENTION_PICKER,
        isAdmin:
          (t =
            (n = o("WAWebGetMaybeChatById").getMaybeChatById(e)) == null ||
            (n = n.groupMetadata) == null
              ? void 0
              : n.participants.iAmAdmin()) != null
            ? t
            : !1,
        uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
      });
    }
    l.logMentionOwnMuseAgentAdds = e;
  },
  98,
);
