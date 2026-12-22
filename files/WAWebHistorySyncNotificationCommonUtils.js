__d(
  "WAWebHistorySyncNotificationCommonUtils",
  [
    "WALogger",
    "WAWebBrazilPaymentReceiptAddedNoticeMsg",
    "WAWebCurrentUser",
    "WAWebHistorySyncLidChatGating",
    "WAWebHistorySyncLogUtils",
    "WAWebHistorySyncMsgKeyOverrideUtils",
    "WAWebKeepAndApplyBrazilPaymentStateUpdates",
    "WAWebParseWebMessageInfoApi",
    "WAWebUserPrefsNotifications",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b;
    function v(t) {
      var n = null;
      if (o("WAWebCurrentUser").isEmployee())
        try {
          n = new Set(
            t.map(function (e) {
              var t = e.lid;
              return t.toString();
            }),
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[history] could not create allLidMapping",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
      return n;
    }
    function S(e) {
      if (e == null) return "N/A";
      var t = 0,
        n = [];
      for (var r of e) if ((n.push(r), t++ === 50)) break;
      return n.join(",");
    }
    function R(e) {
      var t = e.allLidMapping,
        n = e.message,
        r = e.parsedMsg,
        o = e.totalMissingMapping;
    }
    function L(e) {
      var t = e.allLidMapping,
        n = e.chunkInfo,
        a = e.dbChatId,
        i = e.deferEffects,
        l = e.historyLidPnMappings,
        s = e.message,
        u = e.protobufChatId,
        c = e.totalMissingMapping,
        d = null;
      try {
        (s != null &&
          (d = o("WAWebParseWebMessageInfoApi").parseWebMessageInfo(s, l, {
            fromOwnHistorySync: !0,
          })),
          R({
            allLidMapping: t,
            message: s,
            parsedMsg: d,
            totalMissingMapping: c,
          }));
      } catch (e) {
        var m = r("getErrorSafe")(e);
        (o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] parseWebMessageInfo failed",
              ])),
          )
          .catching(m),
          o("WAWebCurrentUser").isEmployee() &&
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] parseWebMessageInfo failed on msg key ",
                    ", msg type: ",
                    " in chunk ",
                    "",
                  ])),
                s == null ? void 0 : s.key.id,
                s == null ? void 0 : s.messageStubType,
                o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(n),
              )
              .sendLogs("parseWebMessageInfo failed during history sync"));
      }
      if (
        ((d = E(d, u, a)),
        d != null &&
          o(
            "WAWebKeepAndApplyBrazilPaymentStateUpdates",
          ).isRoutedBrazilPaymentStateUpdateMsg(d))
      ) {
        var f = d,
          g = o(
            "WAWebBrazilPaymentReceiptAddedNoticeMsg",
          ).awaitHistorySyncReceiptAddedNotice(f, i),
          h = function () {
            o(
              "WAWebKeepAndApplyBrazilPaymentStateUpdates",
            ).keepAndApplyBrazilPaymentStateUpdate(f, !1);
          };
        return (
          (i != null
            ? i
            : function (e) {
                return e();
              })(h),
          g
        );
      }
      return d;
    }
    function E(e, t, n) {
      if (
        o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat() &&
        t.isRegularUserPn() &&
        e != null &&
        e.id != null
      ) {
        if (n.isLid())
          return o(
            "WAWebHistorySyncMsgKeyOverrideUtils",
          ).maybeOverrideMsgKeyRemoteWithChatId(e, n);
        o("WALogger")
          .ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] parseWebMsgInfoAndReturnNullOnFailure: expected dbChatId to be LID but got ",
                "",
              ])),
            n.toLogString(),
          )
          .sendLogs("history-sync-forced-lid-chat-dbChatId-not-lid");
      } else if (e != null && e.id != null && t.isRegularUserPn())
        return o(
          "WAWebHistorySyncMsgKeyOverrideUtils",
        ).maybeOverrideMsgKeyRemoteWithChatId(e, t, !0);
      return e;
    }
    function k(e) {
      o("WALogger").LOG(
        g ||
          (g = babelHelpers.taggedTemplateLiteralLoose([
            "[history] start to report missing mapping. is sw enabled: ",
            "",
          ])),
        o("WAWebUserPrefsNotifications")
          .getGlobalOfflineNotifications()
          .toString(),
      );
      try {
        var t = [];
        (e.forEach(function (e, n) {
          e > 0 && t.length < 3 && t.push({ type: n, count: e });
        }),
          t.length > 0 &&
            (o("WALogger").ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "total missing mapping: ",
                  "",
                ])),
              t
                .map(function (e) {
                  return e.type + ": " + e.count;
                })
                .join(", "),
            ),
            o("WALogger")
              .ERROR(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "missing Lid mapping in history Sync",
                  ])),
              )
              .sendLogs("missing Lid mapping in history Sync")));
      } catch (e) {
        o("WALogger")
          .ERROR(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[history] could not calculate missing mapping",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
      o("WALogger").LOG(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "[history] end to report missing mapping",
          ])),
      );
    }
    ((l.getLidMappingAsStringSet = v),
      (l.getLidsForLogging = S),
      (l.parseWebMsgInfoAndReturnNullOnFailure = L),
      (l.remapHistorySyncMsgKey = E),
      (l.reportMissingMapping = k));
  },
  98,
);
