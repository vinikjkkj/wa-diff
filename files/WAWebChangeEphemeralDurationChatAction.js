__d(
  "WAWebChangeEphemeralDurationChatAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAfterReadUtils",
    "WAWebBackendRuntime",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebChatStoreService",
    "WAWebChatThreadLogging",
    "WAWebContactBlockedErrorAction",
    "WAWebContactGetters",
    "WAWebDBChatEphemeralExemptionData",
    "WAWebDBUpdateChatTable",
    "WAWebDisappearingMessagesMuseAgentBlock",
    "WAWebEphemeralSettingChangeWamEvent",
    "WAWebEphemeralityTypes",
    "WAWebGroupModifyInfoJob",
    "WAWebGroupSettingsService",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderDisappearingMessagesSetting",
    "WAWebSendMsgChatAction",
    "WAWebSendMsgResultAction",
    "WAWebUpdateEphemeralSettingTimestampChatAction",
    "WAWebUserUtils",
    "WAWebWamEnumPreviousEphemeralityType",
    "WAWebWamNumberToPreciseSizeBucket",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, a) {
      if (o("WAWebChatGetters").getIsGroup(t))
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "changeChatEphemeralDuration: not for groups ",
                  "",
                ])),
              t.id.toLogString(),
            )
            .sendLogs("change-ephemeral-duration"),
          r("err")(
            "changeChatEphemeralDuration should not be called for group. Use changeEphemeralDuration which handles both 1-1 and group cases",
          )
        );
      var i = t.contact;
      if (o("WAWebContactGetters").getIsUser(i) && i.isContactBlocked)
        return Promise.reject(
          new (r("WAWebContactBlockedErrorAction"))(
            "changing ephemeral setting for contact is blocked",
            i,
          ),
        );
      var l =
          o("WAWebAfterReadUtils").isAfterReadDuration(n) &&
          o("WAWebAfterReadUtils").isAfterReadEnabled(),
        u,
        c;
      l
        ? ((u = o("WAWebAfterReadUtils").getAfterReadFallbackDuration()),
          (c = n))
        : ((u = n), (c = null));
      var d = new (r("WAWebMsgKey"))({
          id: await r("WAWebMsgKey").newId(),
          remote: t.id,
          fromMe: !0,
        }),
        m = { disappearingModeTrigger: a, disappearingModeInitiatedByMe: !0 },
        p = o("WAWebUserUtils").getMeLidUserOrThrow(),
        _ = p,
        f = babelHelpers.extends(
          {
            id: d,
            from: _,
            to: t.id,
            t: o("WATimeUtils").unixTime(),
            type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
            subtype: "ephemeral_setting",
            ephemeralDuration: u,
            afterReadDuration: c,
            ephemeralSettingUser: _,
            local: !0,
            isNewMsg: !0,
            messageSecret: self.crypto.getRandomValues(new Uint8Array(32)),
          },
          m,
        ),
        g =
          t.ephemeralSettingTimestamp == null
            ? 1
            : t.ephemeralSettingTimestamp + 1;
      await r("WAWebUpdateEphemeralSettingTimestampChatAction")(t, g);
      var h = await o("WAWebSendMsgChatAction").addAndSendMsgToChat(t, f)[1];
      h.messageSendResult === o("WAWebSendMsgResultAction").SendMsgResult.OK &&
        h.t != null &&
        (await r("WAWebUpdateEphemeralSettingTimestampChatAction")(t, h.t));
      var y = { disappearingModeTrigger: a, disappearingModeInitiatedByMe: !0 };
      (await (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebChatStoreService").ChatStoreService,
            ).updateChatTable
          : o("WAWebDBUpdateChatTable").updateChatTable
      )(
        t.id,
        babelHelpers.extends(
          {
            ephemeralDuration: u,
            afterReadDuration: c,
            disappearingModeInitiator: o("WAWebEphemeralityTypes")
              .DisappearingModeInitiator.ChangedInChat,
          },
          y,
        ),
      ),
        (t.ephemeralDuration = u),
        (t.afterReadDuration = c),
        (t.disappearingModeInitiator = o(
          "WAWebEphemeralityTypes",
        ).DisappearingModeInitiator.ChangedInChat),
        (t.disappearingModeTrigger = a),
        (t.disappearingModeInitiatedByMe = !0),
        o("WAWebDBChatEphemeralExemptionData").updateEphemeralDurationCache(
          t.id,
          t.ephemeralDuration,
        ),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "chat.changeEphemeralDuration chatId=",
              " ephemeralDuration=",
              " ",
              "",
            ])),
          t.id.toLogString(),
          u,
          l && c != null ? "afterReadDuration=" + c : "",
        ));
    }
    async function c(e, t, n) {
      if (!o("WAWebChatGetters").getIsGroup(e))
        throw r("err")(
          "changeGroupEphemeralDuration should not be called for 1-1 chats. Use changeEphemeralDuration which handles both 1-1 and group cases",
        );
      await (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupSettingsService").GroupSettingsService,
            ).setEphemeralGroupProperty
          : o("WAWebGroupModifyInfoJob").setEphemeralGroupProperty
      )({ ephemeralExpiration: t, groupWid: e.id, trigger: n });
    }
    async function d(e, t, n, a, i) {
      if (!o("WAWebChatEphemerality").shouldShowEphemeralSetting(e))
        throw r("err")(
          "user cannot change group ephemeral duration for chat " +
            e.id.toString(),
        );
      if (
        t > 0 &&
        o(
          "WAWebDisappearingMessagesMuseAgentBlock",
        ).isDisappearingMessagesBlockedByMuseAgent(e)
      )
        throw r("err")(
          "a Muse agent keeps disappearing messages off in chat " +
            e.id.toLogString(),
        );
      var l = o("WAWebChatEphemerality").calculateEphemeralDurationForChat(e);
      if (l !== t) {
        var s = o(
          "WAWebPathfinderAccountToken",
        ).resolvePathfinderCaptureAccountToken(i);
        (o("WAWebChatGetters").getIsGroup(e)
          ? await c(e, t, a)
          : await u(e, t, a),
          o(
            "WAWebPathfinderDisappearingMessagesSetting",
          ).recordChatDisappearingMessagesSettingChange({
            chat: e,
            previousDuration: l,
            newDuration: t,
            entryPoint: n,
            accountTokenAtCapture: s,
          }));
      }
      var d =
          o("WAWebAfterReadUtils").isAfterReadDuration(t) &&
          o("WAWebAfterReadUtils").isAfterReadEnabled(),
        m = {
          chatEphemeralityDuration: d ? void 0 : t,
          threadId: await o("WAWebChatThreadLogging").getChatThreadID(
            e.id.toJid(),
          ),
          ephemeralSettingEntryPoint: n,
          isAfterRead: d,
          afterReadDuration: d ? t : void 0,
        };
      if (
        (l != null &&
          ((m.previousEphemeralityDuration = l),
          l > 0 &&
            (m.previousEphemeralityType = o(
              "WAWebAfterReadUtils",
            ).isAfterReadDuration(l)
              ? o("WAWebWamEnumPreviousEphemeralityType")
                  .PREVIOUS_EPHEMERALITY_TYPE.AFTER_READ
              : o("WAWebWamEnumPreviousEphemeralityType")
                  .PREVIOUS_EPHEMERALITY_TYPE.DISAPPEARING_MESSAGE)),
        o("WAWebChatGetters").getIsGroup(e))
      ) {
        var p, _;
        m.ephemeralSettingGroupSize = o(
          "WAWebWamNumberToPreciseSizeBucket",
        ).numberToPreciseSizeBucket(
          (p =
            (_ = e.groupMetadata) == null ? void 0 : _.participants.length) !=
            null
            ? p
            : 0,
        );
      }
      new (o(
        "WAWebEphemeralSettingChangeWamEvent",
      ).EphemeralSettingChangeWamEvent)(m).commit();
    }
    function m(e) {
      var t = e.chats,
        n = e.entryPoint,
        r = e.newDuration,
        a = e.pathfinderAccountToken,
        i = t.map(function (e) {
          return d(
            e,
            r,
            n,
            o("WAWebEphemeralityTypes").DisappearingModeTrigger.BulkChange,
            a,
          );
        });
      return Promise.allSettled(i);
    }
    ((l.changeEphemeralDuration = d), (l.bulkChangeEphemeralDuration = m));
  },
  98,
);
