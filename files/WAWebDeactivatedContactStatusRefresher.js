__d(
  "WAWebDeactivatedContactStatusRefresher",
  [
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSyncLogger",
    "WAWebConversationDeprecatedLidChatUtils",
    "WAWebDeactivatedContactUtils",
    "WAWebDeactivatedVerifiedActiveStore",
    "WAWebLimitSharingGatingUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebOutContactCollection",
    "WAWebOutContactInviteGating",
    "WAWebOutContactUserPrefs",
    "WAWebQueryExistsJob",
    "WAWebViewMode.flow",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map();
    async function u(e) {
      var t = d(e);
      if (t != null) {
        var n = t.accountLid.toString(),
          r = s.get(n);
        if (r != null) return r;
        var a = o(
            "WAWebOutContactUserPrefs",
          ).getDeactivatedStatusRefreshTimestamp(t.accountLid),
          i = c(e);
        if (
          !o("WAWebOutContactUserPrefs").isDeactivatedStatusRefreshInCooldown(
            a,
            i,
          )
        ) {
          var l = m(e, t.accountLid, t.pnJid);
          s.set(n, l);
          try {
            await l;
          } finally {
            s.get(n) === l && s.delete(n);
          }
        }
      }
    }
    function c(e) {
      var t = e.msgs;
      if (t == null || t.length === 0) return null;
      for (var n = t.length - 1; n >= 0; n--) {
        var r = t.at(n);
        if (r != null && _(r) && r.t != null) return r.t;
      }
      return null;
    }
    function d(e) {
      if (!e.id.isRegularUser() || e.changeNumberNewJid != null) return null;
      var t = e.accountLid;
      if (t == null) return null;
      var n = o("WAWebDeactivatedContactUtils").getSyncedNonWAContactId(
        o("WAWebDeactivatedContactUtils").getDeactivatedChatContact(e),
      );
      return n == null ||
        o("WAWebOutContactCollection").OutContactCollection.get(n) == null ||
        o(
          "WAWebDeactivatedVerifiedActiveStore",
        ).isDeactivatedContactVerifiedActive(t, n) ||
        e.contact.isContactBlocked ||
        o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e) ||
        o(
          "WAWebConversationDeprecatedLidChatUtils",
        ).isDeprecatedLidChatSendBlocked(e) ||
        !o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
        ? null
        : { accountLid: t, pnJid: n };
    }
    async function m(t, n, a) {
      var i = o("WAWebWidFactory").createUserWidOrThrow(
          o("WAJids").phoneNumberFromJid(a) + "@c.us",
        ),
        l;
      try {
        l = await o("WAWebQueryExistsJob").queryWidExists(
          i,
          o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.CHAT_OPEN,
        );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[deactivated-status-refresh] query failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("deactivated-status-refresh-query-failed");
        return;
      }
      if (o("WAWebOutContactCollection").OutContactCollection.get(a) != null) {
        if (l == null || !p(t, n, a, l.wid)) {
          o("WAWebOutContactUserPrefs").recordDeactivatedStatusRefreshTimestamp(
            n,
            o("WATimeUtils").unixTime(),
          );
          return;
        }
        o(
          "WAWebDeactivatedVerifiedActiveStore",
        ).markDeactivatedContactVerifiedActive(n, a);
      }
    }
    function p(e, t, n, r) {
      return !r.isLid() ||
        !r.equals(t) ||
        o(
          "WAWebConversationDeprecatedLidChatUtils",
        ).isDeprecatedLidChatSendBlocked(e)
        ? !1
        : o("WAWebDeactivatedContactUtils").getSyncedNonWAContactId(
            o("WAWebDeactivatedContactUtils").getDeactivatedChatContact(e),
          ) === n;
    }
    function _(e) {
      return o("WAWebMsgGetters").getIsSentByMe(e)
        ? !1
        : e.type === o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION &&
            e.subtype === o("WAWebCommonMsgSubtypeTypes").MsgSubtype.Identity
          ? !0
          : e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG
            ? e.viewMode !== o("WAWebViewMode.flow").ViewModeType.HIDDEN &&
              e.viewMode !==
                o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER &&
              e.viewMode !==
                o("WAWebViewMode.flow").ViewModeType.CALL_LOG_AD_HOC_GROUP_CALL
            : e.type !== o("WAWebMsgType").MSG_TYPE.GP2 &&
              e.type !== o("WAWebMsgType").MSG_TYPE.NOTIFICATION &&
              e.type !== o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
              e.type !== o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION &&
              e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
              e.type !== o("WAWebMsgType").MSG_TYPE.REACTION &&
              e.type !== o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT &&
              e.type !== o("WAWebMsgType").MSG_TYPE.CIPHERTEXT;
    }
    ((l.maybeRefreshDeactivatedContactStatus = u),
      (l.getLatestIncomingActivityTimestamp = c));
  },
  98,
);
