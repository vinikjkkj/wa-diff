__d(
  "WAWebQbmThreadLevelActionLogEventLazy",
  [
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WAWebQbmThreadMsgs",
    "WAWebWamEnumMuteEntryPoint",
    "WAWebWamEnumPsaMessageRemoveEntryPoint",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(t) {
      try {
        var a;
        if (!r("justknobx")._("7286")) return;
        var i = t.chat,
          l = t.targetMsg;
        if (
          i == null ||
          i.id.isBot() ||
          (i.contact.isBusiness !== !0 && i.contact.isEnterprise !== !0)
        )
          return;
        if (l != null && !l.id.remote.equals(i.id)) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[qbm] target message is not in the chat; nothing logged",
                ])),
            )
            .sendLogs("qbm-thread-level-action-target-mismatch");
          return;
        }
        var s = o("WAWebQbmThreadMsgs").getLoadedThreadMsgs(i);
        (u || (u = n("Promise")))
          .all([
            r("JSResourceForInteraction")("WAWebQbmThreadLevelActionLogEvent")
              .__setRef("WAWebQbmThreadLevelActionLogEventLazy")
              .load(),
            (a = l != null ? l : s.businessMsg) != null
              ? a
              : o("WAWebQbmThreadMsgs").findLastIncomingMsgInStorage(i),
            o("WAWebQbmThreadMsgs")
              .getStoredThreadAge(i)
              .catch(function (e) {
                return (_(e), null);
              }),
          ])
          .then(function (e) {
            var n = e[0],
              r = e[1],
              o = e[2];
            return n.logQbmThreadLevelAction(
              t,
              babelHelpers.extends({}, s, { businessMsg: r, threadAge: o }),
            );
          })
          .catch(_);
      } catch (e) {
        _(e);
      }
    }
    function d(e, t) {
      c({
        chat: e,
        isBulkAction: !0,
        threadActionEntryPoint: "CHATLIST",
        threadLevelAction: t,
      });
    }
    function m(e) {
      return e ===
        o("WAWebWamEnumPsaMessageRemoveEntryPoint")
          .PSA_MESSAGE_REMOVE_ENTRY_POINT.ARCHIVE_FROM_CHAT_LIST ||
        e ===
          o("WAWebWamEnumPsaMessageRemoveEntryPoint")
            .PSA_MESSAGE_REMOVE_ENTRY_POINT.UNARCHIVE_FROM_ARCHIVED_CHAT_LIST ||
        e ===
          o("WAWebWamEnumPsaMessageRemoveEntryPoint")
            .PSA_MESSAGE_REMOVE_ENTRY_POINT.DELETE_ALL_FROM_CHAT_LIST
        ? "CHATLIST"
        : e ===
            o("WAWebWamEnumPsaMessageRemoveEntryPoint")
              .PSA_MESSAGE_REMOVE_ENTRY_POINT.DELETE_ALL_FROM_CONTACT_INFO
          ? "PROFILE_VIEW"
          : "OTHER";
    }
    function p(e) {
      return e ===
        o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT.CHAT_LIST_SCREEN
        ? "CHATLIST"
        : e === o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT.CONTACT_INFO
          ? "PROFILE_VIEW"
          : "OTHER";
    }
    function _(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[qbm] failed to log qbm_thread_level_action",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("qbm-thread-level-action-log-failed");
    }
    ((l.logQbmThreadLevelAction = c),
      (l.logBulkThreadAction = d),
      (l.threadActionEntryPointFromPsaRemoveEntryPoint = m),
      (l.threadActionEntryPointFromMuteEntryPoint = p));
  },
  98,
);
