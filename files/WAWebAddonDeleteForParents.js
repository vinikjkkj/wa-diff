__d(
  "WAWebAddonDeleteForParents",
  [
    "WALogger",
    "WAWebAddonDeleteMsgs",
    "WAWebAddonGatingUtils",
    "WAWebDBDeleteReactions",
    "WAWebDBGetReactions",
    "WAWebDBMessageDelete",
    "WAWebDBPollOptionReplayDelete",
    "WAWebDBPollsDeleteVotes",
    "WAWebDeleteLastAddOnsPreview",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebPollPendingUpdatesCleanup",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    async function _(t) {
      var n = t.chatId,
        r = t.origin,
        a = t.parentMsgKeys;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "deleteAddOnsForParents started for ",
            "",
          ])),
        n,
      );
      var i = [
        o("WAWebAddonDeleteMsgs").deleteAddonMsgsByParentKeys({
          parentMsgKeys: a,
          origin: r,
        }),
      ];
      (o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(
        o("WAWebMsgType").MSG_TYPE.REACTION,
      ) || i.push(f({ chatId: n, parentMsgKeys: a })),
        o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(
          o("WAWebMsgType").MSG_TYPE.POLL_UPDATE,
        ) || i.push(g({ chatId: n, parentMsgKeys: a })),
        i.push(
          o(
            "WAWebPollPendingUpdatesCleanup",
          ).deletePollPendingUpdatesForParents(a),
          o("WAWebDBPollOptionReplayDelete").deletePollOptionReplayData(a),
        ));
      var l = await Promise.allSettled(i);
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "deleteAddOnsForParents finished for ",
            "",
          ])),
        n,
      );
      for (var u of l) if (u.status === "rejected") throw u.reason;
    }
    async function f(e) {
      var t = e.chatId,
        n = e.parentMsgKeys;
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "Persisted: deleteReactionsV2 persisted job started for ",
            "",
          ])),
        t,
      );
      var a = await o("WAWebDBGetReactions").getAllReactionsFromParentMsgs(n),
        i = a.map(function (e) {
          return e.msgKey;
        });
      if (i.length === 0) {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "Persisted: deleteReactionsV2 finished, no reactionsMsgKeys",
            ])),
        );
        return;
      }
      var l = [];
      (i.forEach(function (e) {
        r("WAWebMsgKey").fromString(e).fromMe && l.push(e);
      }),
        l.length > 0 &&
          (await o("WAWebDBMessageDelete").removeMessagesFromHistory(l, {
            deleteAssociatedMsgs: !1,
          })));
      var s = a.map(function (e) {
        return [e.parentMsgKey, e.senderUserJid];
      });
      (await o("WAWebDBDeleteReactions").deleteReactionsByRecords(s),
        await o("WAWebDeleteLastAddOnsPreview").deleteLastAddOnsPreview(n),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "Persisted: deleteReactionsV2 finished",
            ])),
        ));
    }
    async function g(e) {
      var t = e.chatId,
        n = e.parentMsgKeys;
      (o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "Persisted: deletePollVotes job started for ",
            "",
          ])),
        t,
      ),
        await o("WAWebDBPollsDeleteVotes").deleteVotesByParentMsgKeys(n),
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "Persisted: deletePollVotes job finished for ",
              "",
            ])),
          t,
        ));
    }
    ((l.deleteAddOnsForParents = _), (l.deleteReactions = f));
  },
  98,
);
