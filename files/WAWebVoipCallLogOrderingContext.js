__d(
  "WAWebVoipCallLogOrderingContext",
  [
    "WAWebCallLogMsgData.flow",
    "WAWebChatOpeningNotice",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebCommonMsgUtils",
    "WAWebDBMessageStoreUtils",
    "WAWebDBMessageUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebVoipCallLogPlaceholderTracker",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 200,
      c = new Set([
        (e = o("WAWebCommonMsgSubtypeTypes")).MsgSubtype.EphemeralSetting,
        e.MsgSubtype.SharePhoneNumber,
        e.MsgSubtype.EventEditDecrypted,
        e.MsgSubtype.LimitSharingSystemMessage,
        e.MsgSubtype.StatusMentionMessage,
        e.MsgSubtype.StatusGroupMentionMessage,
      ]),
      d = new Set([
        (s = o("WAWebChatOpeningNotice")).CHAT_OPENING_NOTICE.ENCRYPT,
        s.CHAT_OPENING_NOTICE.META_PRIVACY,
        s.CHAT_OPENING_NOTICE.BSP_PRIVACY,
        s.CHAT_OPENING_NOTICE.NON_E2EE_PRIVACY,
        s.CHAT_OPENING_NOTICE.DEFAULT_TIMER,
        s.CHAT_OPENING_NOTICE.HOSTED_SELF,
        e.MsgSubtype.ContactInfoCard,
      ]);
    async function m(e, t, n, r) {
      var o,
        a = await Promise.all([
          h(e, t, n, !0),
          n == null
            ? Promise.resolve({ rows: [], scanLimited: !1 })
            : h(e, t, n, !1),
        ]),
        i = a[0],
        l = a[1],
        s =
          (o = l.rows.find(function (e) {
            return !g(e);
          })) == null
            ? void 0
            : o.t,
        u = i.scanLimited ? null : y(i.rows, s);
      return {
        isOutOfOrder: (u != null && u > r) || (s != null && s < r),
        predecessorT: u,
        successorT: s,
        scanLimited: i.scanLimited || l.scanLimited,
      };
    }
    function p(e) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        e.callOutcome !== o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          e.viewMode,
        )
      );
    }
    function _(e) {
      return e.switchEntryCallLogTime === "pending" ||
        f(e) ||
        (e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          (e.subtype == null || !c.has(e.subtype)))
        ? !1
        : o("WAWebDBMessageStoreUtils").shouldRenderInUI(e, []) &&
            !o("WAWebDBMessageStoreUtils").isInvalidCAGSystemMessage(e) &&
            o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              e.viewMode,
            );
    }
    function f(e) {
      return (
        d.has(e.subtype) &&
        o("WAWebCommonMsgUtils").isNotificationType(e.type, e.subtype)
      );
    }
    function g(e) {
      return (
        e.internalId != null &&
        p(e) &&
        !o("WAWebVoipCallLogPlaceholderTracker").isPlaceholderPending(
          r("WAWebMsgKey").fromString(e.id).id,
        )
      );
    }
    async function h(e, t, n, r) {
      var a = [],
        i = 0,
        l = !1;
      return (
        await e.between(
          ["internalId"],
          r
            ? o("WAWebDBMessageUtils").beginningOfChat(t)
            : n != null
              ? n
              : o("WAWebDBMessageUtils").beginningOfChat(t),
          r && n != null ? n : o("WAWebDBMessageUtils").endOfChat(t),
          {
            reverse: r,
            lowerInclusive: !1,
            upperInclusive: !1,
            shouldDecrypt: !1,
          },
          function (e) {
            return ((i += 1), _(e) && (a.push(e), (l = !g(e))), l || i >= u);
          },
        ),
        { rows: a, scanLimited: !l && i >= u }
      );
    }
    function y(e, t) {
      var n = null;
      return (
        Array.from(e)
          .reverse()
          .forEach(function (e) {
            (g(e) && ((n != null && e.t < n) || (t != null && e.t > t))) ||
              (n = e.t);
          }),
        n
      );
    }
    l.getCallLogOrdering = m;
  },
  98,
);
