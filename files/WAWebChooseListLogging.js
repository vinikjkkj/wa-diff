__d(
  "WAWebChooseListLogging",
  [
    "WAWebChatGetters",
    "WAWebChatThreadLogging",
    "WAWebCommonCTWADataSharing",
    "WAWebCtwaConversationDepthUtils",
    "WAWebNoop",
    "WAWebWamEnumLabelOperations",
    "WAWebWamEnumLabelTargets",
    "WAWebWamEnumLastMessageDirection",
    "WAWebWamEnumSmbListFeatureNameType",
    "WAWebWamEnumSmbListSurfaceType",
    "WAWebWamLabelEventReporter",
    "WAWebWamSmbListEventReporter",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      (o("WAWebWamLabelEventReporter").logLabelOperationEvent(
        o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS.VIEW,
        e,
        t,
      ),
        o("WAWebWamSmbListEventReporter").logSmbListEvent({
          labelOperation: o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS
            .VIEW,
          labelTarget: t,
          smbListFeatureName: o("WAWebWamEnumSmbListFeatureNameType")
            .SMB_LIST_FEATURE_NAME_TYPE.LIST_APPLICATION,
          smbListSurface: o("WAWebWamEnumSmbListSurfaceType")
            .SMB_LIST_SURFACE_TYPE.CHOOSE_LIST_SHEET,
          updateEntryPoint: n != null ? n : void 0,
        }));
    }
    function s(e) {
      var t,
        n = e.bulkLabeling,
        a = e.chat,
        i = e.entryPoint,
        l = e.listsApplied,
        s = e.listsRemoved;
      if (o("WAWebChatGetters").getIsGroup(a)) {
        o("WAWebWamSmbListEventReporter").logSmbListEvent({
          labelOperation: o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS
            .UPDATE_MEMBERS,
          updateEntryPoint: i,
          labelTarget: o("WAWebWamEnumLabelTargets").LABEL_TARGETS.GROUP,
          bulkLabeling: n,
          listsApplied: l != null ? l : void 0,
          listsRemoved: s != null ? s : void 0,
        });
        return;
      }
      var u = o("WAWebCommonCTWADataSharing").getCTWAEligibilityFromChat(a),
        c = (t = a.msgs) == null ? void 0 : t.getModelsArray().at(-1),
        d;
      (c != null &&
        (d = c.id.fromMe
          ? o("WAWebWamEnumLastMessageDirection").LAST_MESSAGE_DIRECTION
              .SELF_INITIATED
          : o("WAWebWamEnumLastMessageDirection").LAST_MESSAGE_DIRECTION
              .OPPOSITE_PARTY_INITIATED),
        o("WAWebChatThreadLogging")
          .getChatThreadIDHMAC(a.id.toString())
          .then(function (e) {
            o("WAWebWamSmbListEventReporter").logSmbListEvent({
              labelOperation: o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS
                .UPDATE_MEMBERS,
              updateEntryPoint: i,
              labelTarget: o("WAWebWamEnumLabelTargets").LABEL_TARGETS.CONTACT,
              bulkLabeling: n,
              listsApplied: l != null ? l : void 0,
              listsRemoved: s != null ? s : void 0,
              threadIdHmac: e != null ? e : void 0,
              entryPointConversionSource: u != null ? "ctwa_ad" : void 0,
              messageDepth: o(
                "WAWebCtwaConversationDepthUtils",
              ).getCtwaConversationDepth(a),
              lastMessageDirection: d,
            });
          })
          .catch(r("WAWebNoop")));
    }
    function u(e, t, n) {
      var r = [];
      (t && r.push("lists_applied"),
        n && r.push("lists_removed"),
        o("WAWebWamSmbListEventReporter").logSmbListEvent({
          labelOperation: o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS
            .VIEW,
          updateEntryPoint: e,
          smbListSurface: o("WAWebWamEnumSmbListSurfaceType")
            .SMB_LIST_SURFACE_TYPE.INBOX,
          smbListFeatureName: o("WAWebWamEnumSmbListFeatureNameType")
            .SMB_LIST_FEATURE_NAME_TYPE.LIST_APPLICATION,
          userActionTarget: r.join(",") || void 0,
        }));
    }
    ((l.logChooseListOpen = e),
      (l.logChatListMembersUpdate = s),
      (l.logChooseListDone = u));
  },
  98,
);
