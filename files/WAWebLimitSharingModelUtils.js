__d(
  "WAWebLimitSharingModelUtils",
  [
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebChatConstants",
    "WAWebContactSystemMsg",
    "WAWebDBUpdateChatTable",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLimitSharingGatingUtils",
    "WAWebModelStorageUtils",
    "WAWebOmittedConversationMetadataGating",
    "WAWebProtobufsProtocol.pb",
    "WAWebSchemaChat",
    "WAWebSyncGatingUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    async function s(e) {
      return o("WAWebSchemaChat").getChatTable().get(e, !1);
    }
    async function u(e, t) {
      (await o("WAWebDBUpdateChatTable").updateChatTable(e, {
        limitSharing: t,
      }),
        o("WAWebBackendApi").frontendFireAndForget("updateChatLimitSharing", {
          id: e,
          limitSharing: t,
        }));
    }
    async function c(e, t) {
      if (t.enabled === !1) {
        var n = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["chat"],
            async function (n) {
              var r,
                a,
                i,
                l = n[0],
                s = await l.get(e.toString(), !1),
                u =
                  (s == null ? void 0 : s.endOfHistoryTransferType) ===
                  o("WAWebChatConstants")
                    .ConversationEndOfHistoryTransferModelPropType
                    .PAUSED_BY_ACP2;
              if (
                (u || t.groupOffObservedAtMs != null) &&
                Number((r = t.settingTimestamp) != null ? r : 0) <
                  Number(
                    (a =
                      s == null || (i = s.acp2Setting) == null
                        ? void 0
                        : i.settingTimestamp) != null
                      ? a
                      : 0,
                  )
              )
                return null;
              if (!u) {
                await o("WAWebDBUpdateChatTable").updateChatTable(e, {
                  acp2Setting: t,
                });
                var c = s == null ? void 0 : s.acp2Setting;
                return t.groupOffObservedAtMs != null &&
                  (c == null ? void 0 : c.enabled) === !1 &&
                  c.settingTimestamp === t.settingTimestamp
                  ? null
                  : !1;
              }
              return (
                await o("WAWebDBUpdateChatTable").updateChatTable(e, {
                  acp2Setting: t,
                  endOfHistoryTransferType:
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .NOT_INCLUDED_IN_HIST_SYNC,
                }),
                !0
              );
            },
            "updateChatAcp2Setting",
          );
        if (n == null) return;
        if (n) {
          await o("WAWebBackendApi").frontendSendAndReceive(
            "chatCollectionAdd",
            {
              things: [
                {
                  id: e,
                  acp2Setting: t,
                  endOfHistoryTransferType:
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .NOT_INCLUDED_IN_HIST_SYNC,
                },
              ],
              options: { merge: !0, add: !1 },
            },
          );
          return;
        }
      } else
        await o("WAWebDBUpdateChatTable").updateChatTable(e, {
          acp2Setting: t,
        });
      o("WAWebBackendApi").frontendFireAndForget("updateChatAcp2Setting", {
        id: e,
        acp2Setting: t,
      });
    }
    async function d(e) {
      var t,
        n = await s(e.toString());
      if (
        !p(n == null ? void 0 : n.acp2Setting, e) &&
        (n == null || (t = n.limitSharing) == null
          ? void 0
          : t.sharingLimited) === !0
      ) {
        var r = {
            sharingLimited: n.limitSharing.sharingLimited,
            trigger: n.limitSharing.trigger,
          },
          a = o("WAWebWidFactory").createWid(n.id);
        await y(a, r);
      }
    }
    async function m(e) {
      var t = await s(e.toString()),
        n = t == null ? void 0 : t.acp2Setting;
      n == null ||
        !p(n, e) ||
        (await h(e, { enabled: !0, trigger: n.trigger }));
    }
    function p(e, t) {
      return (
        (e == null ? void 0 : e.enabled) === !0 &&
        o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t)
      );
    }
    async function _(e) {
      var t = e.acp2Enabled,
        n = e.chatWID,
        r = e.sharingLimited;
      if (r === !0) {
        var a,
          i,
          l = await s(n.toString());
        if (
          (l == null || (a = l.limitSharing) == null
            ? void 0
            : a.limitSharingSettingTimestamp) != null
        )
          return;
        if (
          (l == null || (i = l.limitSharing) == null
            ? void 0
            : i.sharingLimited) !== r
        ) {
          var c = {
            sharingLimited: r,
            trigger: o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger
              .UNKNOWN,
            limitSharingSettingTimestamp: 0,
          };
          return (
            await u(n, c),
            t === !0 && o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(n)
              ? void 0
              : y(n, c)
          );
        }
      }
    }
    function f(t) {
      e.set(t.toString(), Date.now());
    }
    async function g(e) {
      var t,
        n = e.chatWID,
        r = e.enabled,
        a = e.snapshotRequestedAtMs;
      if (r != null) {
        var i = await s(n.toString()),
          l = i == null ? void 0 : i.acp2Setting,
          u =
            !r &&
            a != null &&
            n.isGroup() &&
            (i == null ? void 0 : i.endOfHistoryTransferType) !==
              o("WAWebChatConstants")
                .ConversationEndOfHistoryTransferModelPropType
                .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY &&
            o("WAWebSyncGatingUtils").isHistorySyncOnDemandSupportedByPrimary();
        if (!((l == null ? void 0 : l.enabled) === r && !u)) {
          if (r && (l == null ? void 0 : l.settingTimestamp) == null) {
            var d = {
              enabled: r,
              trigger: o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger
                .UNKNOWN,
              settingTimestamp: 0,
            };
            return (await c(n, d), h(n, d));
          }
          (l == null &&
            (!u ||
              i == null ||
              !o(
                "WAWebOmittedConversationMetadataGating",
              ).isOmittedConversationMetadataEnabled())) ||
            C(n, a) ||
            (await c(
              n,
              babelHelpers.extends({}, l, {
                enabled: r,
                trigger:
                  (t = l == null ? void 0 : l.trigger) != null
                    ? t
                    : o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger
                        .UNKNOWN,
                groupOffObservedAtMs: u
                  ? o("WATimeUtils").unixTimeMs()
                  : void 0,
              }),
            ));
        }
      }
    }
    async function h(e, t, n) {
      var r = o("WAWebContactSystemMsg").genAcp2UpdateSystemMsg(e, t),
        a =
          (n == null ? void 0 : n.beforeTimestamp) != null
            ? babelHelpers.extends({}, r, { t: n.beforeTimestamp })
            : r;
      return (
        await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
          chatId: e,
          newMsg: a,
          handleSingleMsgOrigin: "acp2",
        }),
        a
      );
    }
    async function y(e, t, n) {
      var r = o("WAWebContactSystemMsg").genLimitSharingUpdateSystemMsg(e, t),
        a =
          (n == null ? void 0 : n.beforeTimestamp) != null
            ? babelHelpers.extends({}, r, { t: n.beforeTimestamp })
            : r;
      return (
        await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
          chatId: e,
          newMsg: a,
          handleSingleMsgOrigin: "limitSharing",
        }),
        a
      );
    }
    function C(t, n) {
      var r;
      if (n == null) return !1;
      var o = (r = e.get(t.toString())) != null ? r : 0;
      return o >= n;
    }
    ((l.getChat = s),
      (l.updateChat = u),
      (l.updateChatAcp2Setting = c),
      (l.createLimitSharingMsgOnChatClear = d),
      (l.createAcp2MsgOnChatClear = m),
      (l.genLimitSharingSystemMessageOnPersistedChat = _),
      (l.noteDatedAcp2Write = f),
      (l.genAcp2SystemMessageOnPersistedChat = g),
      (l.genAcp2SystemMessage = h),
      (l.genLimitSharingSystemMessage = y));
  },
  98,
);
