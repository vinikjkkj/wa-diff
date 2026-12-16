__d(
  "WAWebMuseSharedHistoryPrivacyNotice",
  [
    "WALogger",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebGroupAgentPrivacyNoticeParams",
    "WAWebGroupAgentRemovalSystemMsgs",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaBotProfile",
    "WAWebSyncBotSupportFields",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "sharedhistoryprivacynotice";
    async function d(e) {
      await Promise.all(
        e.map(function (e) {
          return m(e);
        }),
      );
    }
    async function m(t) {
      var n = await p(t);
      if (n != null)
        try {
          await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: n.id.remote,
            newMsg: n,
            handleSingleMsgOrigin: "botGroup",
          });
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] insert after a history notice failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-agent-privacy-notice-shared-history-error");
        }
    }
    async function p(e) {
      var t = await _(e);
      if (t == null) return null;
      var n = e.id;
      try {
        var a = o("WAWebContactSystemMsg").genNotificationMsg(n.remote, {
          type: "notification_template",
          kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg,
          templateParams: [
            o("WAWebGroupAgentPrivacyNoticeParams")
              .GROUP_AGENT_PRIVACY_NOTICE_PARAM,
            t,
          ],
        });
        return babelHelpers.extends({}, a, {
          id: new (r("WAWebMsgKey"))({
            fromMe: a.id.fromMe,
            remote: n.remote,
            id:
              "" +
              n.id +
              o("WAWebGroupAgentRemovalSystemMsgs").toSystemMsgIdPart(c),
          }),
          t: e.t,
        });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] shared history notice not generated",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-agent-privacy-notice-shared-history-gen-error"),
          null
        );
      }
    }
    async function _(e) {
      var t;
      if (
        e.type !== o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE ||
        !o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
      )
        return null;
      var n =
        (t = e.groupHistoryBundleMetadata) == null
          ? void 0
          : t.historyReceivers.find(function (e) {
              return o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e);
            });
      return n == null ? null : (await f(n, e.id.remote)) ? n : null;
    }
    async function f(e, t) {
      try {
        var n = await o("WAWebSchemaBotProfile")
            .getBotProfileTable()
            .get(e.toString()),
          a = h(n) ? (n == null ? void 0 : n.product) : await g(e, t);
        return o("WAWebBotProduct").isMuseAgentProduct(
          e,
          o("WAWebBotProduct").botProductFromServerValue(a),
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] bot profile read or fetch for a history notice failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(
              "group-agent-privacy-notice-shared-history-profile-failed",
            ),
          !1
        );
      }
    }
    async function g(e, t) {
      var n;
      return (await o("WAWebSyncBotSupportFields").syncBotSupportFields(e, {
        groupJid: o("WAWebWidToJid").widToGroupJid(t),
        pauseOnGroupMembershipError: !1,
      }))
        ? (n = await o("WAWebSchemaBotProfile")
            .getBotProfileTable()
            .get(e.toString())) == null
          ? void 0
          : n.product
        : null;
    }
    function h(e) {
      return (e == null ? void 0 : e.product) != null && e.product !== "";
    }
    l.insertMuseSharedHistoryPrivacyNotices = d;
  },
  98,
);
