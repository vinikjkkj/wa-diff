__d(
  "WAWebScheduleSelfReminderAction",
  [
    "fbt",
    "WALogger",
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebChatCommunityUtils",
    "WAWebChatGetters",
    "WAWebContactCollection",
    "WAWebFindChatAction",
    "WAWebFormatMsgText",
    "WAWebFormatMsgTextUtils",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebIsScheduledMessagesAvailableForChat",
    "WAWebIsScheduledTimeValid",
    "WAWebMsgGetters",
    "WAWebMsgReply",
    "WAWebMsgType",
    "WAWebSelfReminderGating",
    "WAWebSelfReminderMarkStore",
    "WAWebSendScheduledMsgAction",
    "WAWebSlashCommandsToolText",
    "WAWebSpoilerNotificationMask",
    "WAWebUserUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = 100;
    async function d(t) {
      var n = t.quotedMsg,
        a = t.scheduledTimestampS,
        i = t.text;
      if (!o("WAWebSelfReminderGating").isSelfReminderEnabled())
        return "disabled";
      var l = i.trim();
      if (l === "") return "empty_text";
      if (!r("WAWebIsScheduledTimeValid")(a, o("WATimeUtils").unixTime()))
        return "invalid_time";
      try {
        var s = await o("WAWebFindChatAction").findOrCreateLatestChat(
            o("WAWebUserUtils").getMeUserOrThrow(),
            "createChat",
          ),
          u = s.chat;
        if (
          !o(
            "WAWebIsScheduledMessagesAvailableForChat",
          ).isScheduledMessagesAvailableForChat(u)
        )
          return "unavailable";
        var c = n != null && n.id.remote.equals(u.id),
          d = n != null && (c || p(n)) ? n : null,
          _ = null,
          f = await o("WAWebSendScheduledMsgAction").sendScheduledTextMsgToChat(
            {
              chat: u,
              text: g(l, d == null ? n : null),
              options: d != null ? { quotedMsg: d } : {},
              scheduledTimestampS: a,
              onScheduled: function (t) {
                _ = t;
              },
            },
          );
        return !f || _ == null
          ? "failed"
          : (await m(_, a, c ? null : n == null ? void 0 : n.id), "scheduled");
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[self_reminder] schedule failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("self-reminder-schedule-failed"),
          "failed"
        );
      }
    }
    async function m(e, t, n) {
      if (o("WAWebSelfReminderGating").isSelfReminderEnabled())
        try {
          await o("WAWebSelfReminderMarkStore").addSelfReminderMark(
            e.id,
            babelHelpers.extends(
              { msgKey: e.toString(), scheduledTimestampS: t },
              n != null ? { originalMsgKey: n.toString() } : {},
            ),
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[self_reminder] storing reminder mark failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("self-reminder-mark-store-failed");
        }
    }
    function p(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e.id.remote);
      return (
        t != null &&
        t.isLocked !== !0 &&
        !o("WAWebChatGetters").getIsNewsletter(t) &&
        !_(e) &&
        !o("WAWebMsgGetters").getIsEphemeral(e) &&
        !o("WAWebChatCommunityUtils").shouldMaskPhoneNumberForChat(
          t,
          o("WAWebFrontendMsgGetters").getSenderObj(e),
        ) &&
        o("WAWebMsgReply").replyChecks(e)
      );
    }
    function _(e) {
      return (
        e.isViewOnce === !0 || e.subtype === "view_once_unavailable_fanout"
      );
    }
    function f(e) {
      var t = g("").trim();
      return e.startsWith(t) ? e.slice(t.length).trimStart() : e;
    }
    function g(e, t) {
      var n = s
          ._(/*BTDS*/ "", [s._param("reminder text", e.trim())])
          .toString(),
        r = t != null ? h(t) : null;
      return r == null
        ? n
        : n +
            `
> ` +
            r;
    }
    function h(e) {
      var t;
      if (
        ((t = o("WAWebChatCollection").ChatCollection.get(e.id.remote)) == null
          ? void 0
          : t.isLocked) === !0
      )
        return s._(/*BTDS*/ "").toString();
      var n = v(e);
      if (n == null) return null;
      var r = y(e);
      return r === ""
        ? n
        : s
            ._(/*BTDS*/ "", [
              s._param("source", r),
              s._param("message excerpt", n),
            ])
            .toString();
    }
    function y(e) {
      var t = e.id.fromMe ? s._(/*BTDS*/ "").toString() : C(e),
        n = o("WAWebChatCollection").ChatCollection.get(e.id.remote);
      return n == null || !o("WAWebChatGetters").getIsGroup(n)
        ? t
        : t === ""
          ? n.title()
          : s
              ._(/*BTDS*/ "", [
                s._param("sender", t),
                s._param("group name", n.title()),
              ])
              .toString();
    }
    function C(e) {
      var t = o("WAWebMsgGetters").getSender(e),
        n =
          t != null
            ? o("WAWebContactCollection").ContactCollection.get(t)
            : null;
      return n == null || b(n)
        ? ""
        : o("WAWebFrontendContactGetters").getDisplayName(n);
    }
    function b(e) {
      var t = o("WAWebFrontendContactGetters").getDisplayNameType(e);
      return (
        t ===
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER ||
        t ===
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER
      );
    }
    function v(e) {
      var t = S(e).replace(/\s+/g, " ").trim();
      return t === "" ? null : t.length > c ? t.slice(0, c) + "\u2026" : t;
    }
    function S(e) {
      if (_(e)) return s._(/*BTDS*/ "").toString();
      if (o("WAWebMsgGetters").getIsEphemeral(e))
        return s._(/*BTDS*/ "").toString();
      if (e.type === o("WAWebMsgType").MSG_TYPE.PTT)
        return s._(/*BTDS*/ "").toString();
      var t = e.type === o("WAWebMsgType").MSG_TYPE.CHAT ? e.body : e.caption;
      return t == null || t.trim() === ""
        ? o("WAWebSlashCommandsToolText").hideNumberMentions(
            r("WAWebFormatMsgText")({
              msg: e,
              options: {
                unformat: !0,
                spoilerReplacement: o("WAWebSpoilerNotificationMask")
                  .BRAILLE_MASK,
              },
            }).toString(),
          )
        : o("WAWebFormatMsgTextUtils").unformatTextWithSpoilerReplacement(
            e,
            o("WAWebSlashCommandsToolText").nameMessageMentions(
              t,
              e.mentionedJidList,
              e.groupMentions,
            ),
            {
              spoilerReplacement: o("WAWebSpoilerNotificationMask")
                .BRAILLE_MASK,
            },
          );
    }
    ((l.scheduleSelfReminder = d),
      (l.storeReminderMark = m),
      (l.withoutReminderPrefix = f),
      (l.buildSelfReminderText = g));
  },
  226,
);
