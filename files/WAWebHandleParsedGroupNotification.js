__d(
  "WAWebHandleParsedGroupNotification",
  [
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebGroupType",
    "WAWebHandleGroupNotificationAction",
    "WAWebHandleGroupNotificationV2",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebOfflineHandler",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        (e = o("WAWebGroupType")).GROUP_ACTIONS
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION,
        e.GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE,
        e.GROUP_ACTIONS.CREATED_SUBGROUP_SUGGESTION,
        e.GROUP_ACTIONS.DELETE,
        e.GROUP_ACTIONS.DESC_ADD,
        e.GROUP_ACTIONS.DESC_REMOVE,
      ]);
    function u(e, t) {
      var n =
        !!e.offline &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete();
      if (
        o(
          "WAWebHandleGroupNotificationV2",
        ).isGroupNotificationOptimizationEligible(e, n) &&
        n
      )
        return o("WAWebHandleGroupNotificationV2").handleGroupNotificationV2(
          e,
          n,
        );
      var r = e.actions.some(function (e) {
        return s.has(e.actionType);
      });
      return o("WAWebMessageQueue")
        .onMessageQueue({
          chatWid: e.chatId,
          isOffline: n,
          msgCategory: null,
          dropOnDisconnect: t == null ? void 0 : t.dropOnDisconnect,
          waitForAllChatsDrain: r,
          action: function () {
            return o(
              "WAWebHandleGroupNotificationAction",
            ).handleActionsUntilQueued({ isOffline: n, meta: e });
          },
        })
        .catch(function (e) {
          return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
            e,
            "group_notification",
          );
        })
        .then(async function (t) {
          return t == null
            ? null
            : (await t.written,
              o("WAWap").wap("ack", {
                to: o("WAWebCommsWapMd").GROUP_JID(e.chatId),
                id: o("WAWap").CUSTOM_STRING(e.externalId),
                class: "notification",
                type: "w:gp2",
                participant: e.author
                  ? o("WAWebCommsWapMd").USER_JID(e.author)
                  : o("WAWap").DROP_ATTR,
              }));
        });
    }
    l.handleParsedGroupNotification = u;
  },
  98,
);
