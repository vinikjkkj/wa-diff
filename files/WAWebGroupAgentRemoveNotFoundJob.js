__d(
  "WAWebGroupAgentRemoveNotFoundJob",
  [
    "WATimeUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebGroupType",
    "WAWebGroupsParticipantsApi",
    "WAWebHandleGroupNotificationAction",
    "WAWebMessageQueue",
    "WAWebMexFetchGroupInfoIncludBotsJob",
    "WAWebMsgKey",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "404";
    function s(t) {
      var n = t.participants
        .filter(function (t) {
          var n = t.code,
            r = t.userWid;
          return (
            n === e && o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(r)
          );
        })
        .map(function (e) {
          var t = e.userWid;
          return t;
        });
      return n.length === 0 ||
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        ? []
        : n;
    }
    async function u(e, t) {
      var n = await o(
          "WAWebMexFetchGroupInfoIncludBotsJob",
        ).mexGetGroupInfoIncludBots({
          groupId: e.toString(),
          queryContext: "out_of_sync_update",
        }),
        a = n == null ? void 0 : n.groupInfo;
      if (
        !(a == null || (n == null ? void 0 : n.participantPhashMatch) === !0)
      ) {
        var i = new Set(
            a.participants.map(function (e) {
              var t = e.id;
              return t.toString();
            }),
          ),
          l = t.filter(function (e) {
            return !i.has(e.toString());
          });
        l.length !== 0 &&
          (await o("WAWebMessageQueue").onMessageQueue({
            chatWid: e,
            isOffline: !1,
            msgCategory: null,
            action: async function () {
              var t = await c(e),
                n = l.filter(function (e) {
                  return t.has(e.toString());
                });
              if (n.length !== 0) {
                var a = {
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.REMOVE,
                    participants: n.map(function (e) {
                      return { id: e, isAdmin: !1, isSuperAdmin: !1 };
                    }),
                    reason: null,
                  },
                  i = {
                    externalId: await r("WAWebMsgKey").newId(),
                    chatId: e,
                    author: null,
                    authorPhoneNumber: null,
                    ts: o("WATimeUtils").unixTime(),
                    pushname: null,
                    actions: [a],
                    offline: null,
                    hasIncompleteParticipantInformation: !1,
                  };
                (await o("WAWebHandleGroupNotificationAction").handleAction({
                  action: a,
                  meta: i,
                }),
                  await d(e, n));
              }
            },
          }));
      }
    }
    async function c(e) {
      var t, n;
      return new Set(
        (t =
          (n = await o("WAWebGroupsParticipantsApi").getParticipants(e)) == null
            ? void 0
            : n.participants) != null
          ? t
          : [],
      );
    }
    async function d(e, t) {
      var n = await c(e);
      if (
        t.some(function (e) {
          return n.has(e.toString());
        })
      )
        throw r("err")(
          "removeDepartedGroupAgents: stored participants list the agent",
        );
    }
    ((l.getNotFoundGroupAgentWids = s), (l.removeDepartedGroupAgents = u));
  },
  98,
);
