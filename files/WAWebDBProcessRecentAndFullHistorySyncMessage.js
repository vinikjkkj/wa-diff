__d(
  "WAWebDBProcessRecentAndFullHistorySyncMessage",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebApiChatUnreadMention",
    "WAWebApiFilterAndReplaceMessages",
    "WAWebApiGroupInviteV4Store",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebBulkCreateOrUpdateThreadsMetadata",
    "WAWebDBAssociatedMsgsAttachDetachAPI",
    "WAWebDBEncryptMultipleMsgs",
    "WAWebDBProcessReplyMsgs",
    "WAWebDBStoreEncryptedMsgs",
    "WAWebMsgGetters",
    "WAWebMsgStoreExtensions",
    "WAWebMsgType",
    "WAWebProcessMessageAssociationMessages",
    "WAWebProtobufsHistorySync.pb",
    "WAWebQuarantineDataStore",
    "WAWebThreadCommonModelUtils",
    "WAWebThreadUtils",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsTypes",
    "WAWebWid",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    function _(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e, r) {
          e.forEach(function (e) {
            var o,
              a = (o = t.get(r)) != null ? o : 0;
            if (a > 0) {
              t.set(r, a - 1);
              var i = { id: e.id.toString(), timestamp: e.t };
              if (n.has(r)) {
                var l;
                (l = n.get(r)) == null || l.push(i);
              } else n.set(r, [i]);
            }
          });
        }),
        n
      );
    }
    var f = 10080 * 60;
    function g(t, n) {
      var a = o(
        "WAWebProtobufsHistorySync.pb",
      ).HistorySync$HistorySyncType.cast(n);
      if (
        !(
          a !==
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .RECENT &&
          a !==
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType.FULL
        ) &&
        r("justknobx")._("5144")
      )
        try {
          var i = o("WATimeUtils").unixTime(),
            l = new Map(),
            s = new Map();
          for (var u of t) {
            var c = u.ack,
              d = u.id,
              m = u.t;
            if (
              !(
                d.fromMe !== !0 ||
                !r("WAWebWid").isUser(d.remote) ||
                c == null ||
                m == null ||
                i - m <= f
              )
            ) {
              var p = d.remote.toString();
              if (c >= o("WAWebAck").ACK.READ) {
                var _ = s.get(p);
                (_ == null || m > _.t) &&
                  s.set(p, {
                    ack: c,
                    fullKey: d.toString(),
                    t: m,
                    wireId: d.id,
                  });
              } else if (c >= o("WAWebAck").ACK.SENT) {
                var g = l.get(p);
                (g == null || m < g.t) &&
                  l.set(p, {
                    ack: c,
                    fullKey: d.toString(),
                    t: m,
                    wireId: d.id,
                  });
              }
            }
          }
          var h = [];
          if (
            (s.forEach(function (e, t) {
              var n = l.get(t);
              n != null &&
                n.t < e.t &&
                h.push({ chatId: t, read: e, unread: n });
            }),
            h.length === 0)
          )
            return;
          var y = h[0];
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] recent/full-sync 1:1 own read-after-unread inversion in ",
                  " chat(s); sample: readAck=",
                  " readAgeDays=",
                  " unreadAck=",
                  " unreadAgeDays=",
                  " readWireId=",
                  " unreadWireId=",
                  "",
                ])),
              h.length,
              y.read.ack,
              Math.floor((i - y.read.t) / 86400),
              y.unread.ack,
              Math.floor((i - y.unread.t) / 86400),
              y.read.wireId,
              y.unread.wireId,
            )
            .sendLogs("history-sync-1x1-own-read-after-unread", {
              sampling: 0.01,
            });
        } catch (e) {}
    }
    async function h(e, t, n, r, a, i, l, u, c, d) {
      (c === void 0 && (c = []), g(e, n));
      var m = e,
        p,
        f;
      if (a.length) {
        var h;
        if (
          ((f = o(
            "WAWebProcessMessageAssociationMessages",
          ).classifyAssociatedMsgsFromHistorySyncUsingMissingParentsCache(
            a,
            i,
          )),
          (h = f) != null && h.validAssociatedMsgs)
        ) {
          var S;
          p = o("WAWebApiFilterAndReplaceMessages").validateMsgFn(
            (S = f) == null ? void 0 : S.validAssociatedMsgs,
          );
        }
      }
      try {
        var R = await o(
            "WAWebApiFilterAndReplaceMessages",
          ).filterAndReplaceMessages(
            e,
            p,
            u == null
              ? void 0
              : function (e) {
                  c.push(e);
                },
          ),
          L = R.newMsgs;
        m = L;
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "filterAndReplaceMessages failed with error ",
                "",
              ])),
            e,
          )
          .tags("history-sync");
      }
      var E = new Map(),
        k = [];
      (m.forEach(function (e) {
        e.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE && k.push(e);
        var t = e.id.remote.toString();
        if (o("WAWebMsgGetters").getIsImportantMessage(e))
          if (E.has(t)) {
            var n;
            (n = E.get(t)) == null || n.push(e);
          } else E.set(t, [e]);
      }),
        u == null && k.length > 0 && (await C(k)));
      var I = Array.from(E.keys()),
        T = await o("WAWebBackendApi").frontendSendAndReceive(
          "getPendingUnreadMentionCounts",
          { chatIds: I },
        ),
        D = _(E, T),
        x = o("WAWebQuarantineDataStore").extractQuarantineDataFromMessages(m),
        $ = await o("WAWebDBEncryptMultipleMsgs").encryptMultipleDBMsgs(m, !0);
      o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
        n,
        o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType.ENCRYPTED,
        r,
      );
      var P = await b({
        chatsWithRecentOrFullSyncMsgs: t,
        omittedHistoryReplay: d,
        encryptedMessages: $,
        pendingUnreadMentionsMap: T,
        precondition: u,
        quarantineTableEntries: x,
        unreadMentionsToAdd: D,
      });
      if (P === !1) return !1;
      u != null &&
        (c.forEach(function (e) {
          try {
            e();
          } catch (e) {
            y(e);
          }
        }),
        k.length > 0 && (await C(k).catch(y)));
      try {
        (await v(l),
          await o("WAWebDBProcessReplyMsgs").hydrateReplyMsgsSafely(
            m,
            "history-sync",
          ),
          await o("WAWebMsgStoreExtensions").handleStoredSyncedMsgs(m),
          await o(
            "WAWebDBAssociatedMsgsAttachDetachAPI",
          ).attachDetachedChildrenAfterHistorySync(m));
      } catch (e) {
        if (u == null) throw e;
        y(e);
      }
    }
    function y(e) {
      if (!(e instanceof o("WAWebBackendErrors").LogoutDrop)) {
        var t = r("getErrorSafe")(e);
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] error occurred",
              ])),
          )
          .catching(t)
          .sendLogs(
            "handleProgressiveHistorySyncMsgs: error storing/processing multiple messages",
          );
      }
    }
    async function C(e) {
      await Promise.all(
        e.map(function (e) {
          var t = parseInt(String(e.inviteCodeExp), 10);
          return o("WAWebApiGroupInviteV4Store").persistGroupInviteV4Msg(
            e.id.toString(),
            {
              id: e.id.toString(),
              from: e.from.toString(),
              to: e.to.toString(),
              groupId: e.inviteGrp,
              expiration: t,
              expired: o("WATimeUtils").unixTime() >= t,
            },
          );
        }),
      );
    }
    async function b(e) {
      var t = e.chatsWithRecentOrFullSyncMsgs,
        n = e.encryptedMessages,
        r = e.omittedHistoryReplay,
        a = e.pendingUnreadMentionsMap,
        i = e.precondition,
        l = e.quarantineTableEntries,
        s = e.unreadMentionsToAdd,
        u = !1;
      try {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "storeEncryptedRecentAndFullSyncMsgs: storing ",
              " msgs: start",
            ])),
          n.length,
        );
        var p = await o("WAWebDBStoreEncryptedMsgs").storeEncryptedDBMessages(
          n,
          t,
          !0,
          !1,
          void 0,
          i,
          r,
        );
        if (p === !1) return !1;
        if (
          ((u = !0),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "storeEncryptedRecentAndFullSyncMsgs: storing ",
                " messages: done",
              ])),
            n.length,
          ),
          await o("WAWebQuarantineDataStore").bulkCreateOrReplaceQuarantineData(
            l,
          ),
          s.size > 0)
        ) {
          var _ = await o("WAWebBackendApi").frontendSendAndReceive(
            "getChatIdsNeedToBeDeletedFromUnreadMentionInfo",
            { unreadMentionsToAdd: s, pendingUnreadMentionsMap: a },
          );
          (_.forEach(function (e) {
            s.delete(e);
          }),
            s.size > 0 &&
              o("WAWebApiChatUnreadMention").addUnreadMentionChat(s, a));
        }
      } catch (e) {
        if (i != null && !u) throw e;
        i != null
          ? y(e)
          : o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] error storing ",
                  " recent or full sync messages: ",
                  "",
                ])),
              n.length,
              e,
            );
      }
    }
    async function v(e) {
      if (e.length !== 0)
        try {
          var t = o(
            "WAWebThreadCommonModelUtils",
          ).getAggregatedThreadDetailUpdatesFromMessages(e);
          await o(
            "WAWebBulkCreateOrUpdateThreadsMetadata",
          ).bulkCreateOrUpdateThreadsMetadata(t);
          var n = t.filter(function (e) {
            return (
              e.threadId.type === o("WAWebThreadUtils").ThreadType.AiThread
            );
          });
          n.length > 0 &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "updateChatAiThreads",
              { aiThreads: n },
            ));
        } catch (e) {
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "storeThreadMetadataFromHistorySyncMessages: store failed: ",
                  "",
                ])),
              e,
            )
            .sendLogs(
              "failed-to-store-thread-metadata-from-history-sync-messages",
            );
        }
    }
    ((l.storeRecentAndFullHistSyncMessages = h),
      (l.reportProgressiveHistorySyncError = y));
  },
  98,
);
