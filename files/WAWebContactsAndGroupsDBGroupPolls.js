__d(
  "WAWebContactsAndGroupsDBGroupPolls",
  [
    "WAWebAddonQueryUtils",
    "WAWebDBMessageRangeIndex",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageStoreUtils",
    "WAWebLidMigrationUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebPollsDbSerialization",
    "WAWebPollsVotesSchema",
    "WAWebSchemaMessage",
    "WAWebUserUtils",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
      o("WAWebDBMessageRangeIndex").MessagePropertyType.IncomingChatMessage,
      o("WAWebDBMessageRangeIndex").MessagePropertyType.Outgoing,
    ];
    async function s(t, n) {
      var a = await Promise.all(
          e.map(function (e) {
            return d(t, e, n);
          }),
        ),
        i = a.flat().map(function (e) {
          return e.id;
        });
      if (i.length === 0) return [];
      var l = await Promise.all([
          o("WAWebSchemaMessage").getMessageTable().anyOf(["id"], i),
          m(i),
        ]),
        s = l[0],
        u = l[1];
      return r("compactMap")(s, function (e) {
        return _(e, u.get(e.id));
      });
    }
    async function u(e, t) {
      var n = await d(
          e,
          o("WAWebDBMessageRangeIndex").MessagePropertyType.Outgoing,
          t,
        ),
        a = n.map(function (e) {
          return e.id;
        });
      if (a.length === 0) return [];
      var i = await Promise.all([
          o("WAWebSchemaMessage").getMessageTable().anyOf(["id"], a),
          m(a),
        ]),
        l = i[0],
        s = i[1];
      return r("compactMap")(l, function (e) {
        return p(
          o("WAWebDBMessageSerialization").messageFromDbRow(e),
          s.get(e.id),
        );
      });
    }
    async function c(e) {
      var t = e.toString(),
        n = await Promise.all([
          o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([e]),
          m([t]),
        ]),
        r = n[0],
        a = n[1],
        i = r.get(t);
      return i != null ? p(i, a.get(t)) : null;
    }
    function d(e, t, n) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["messageRangeIndex"],
          o("WAWebDBMessageStoreUtils").beginningOfMessageRange(e, t, n),
          o("WAWebDBMessageStoreUtils").endOfMessageRange(e, t),
          { lowerInclusive: !0, shouldDecrypt: !1 },
          void 0,
          function (e) {
            return e.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION;
          },
        );
    }
    async function m(e) {
      var t = new Map();
      e.forEach(function (e) {
        t.set(e, e);
        var n = o("WAWebLidMigrationUtils").getAlternateMsgKey(
          r("WAWebMsgKey").fromString(e),
        );
        n != null && t.set(n.toString(), e);
      });
      var n = await o("WAWebPollsVotesSchema")
          .getTable()
          .anyOf(["parentMsgKey"], Array.from(t.keys())),
        a = new Map();
      return (
        n
          .map(o("WAWebPollsDbSerialization").voteFromDbRow)
          .forEach(function (e) {
            var n = t.get(e.parentMsgKey.toString());
            if (n != null) {
              var r = a.get(n);
              r != null ? r.push(e) : a.set(n, [e]);
            }
          }),
        a
      );
    }
    function p(e, t) {
      var n, r, a;
      return e.type !== o("WAWebMsgType").MSG_TYPE.POLL_CREATION ||
        e.pollInvalidated === !0
        ? null
        : {
            hideVoterNames: e.pollHideVoterNames === !0,
            msgKey: e.id,
            options: (n = e.pollOptions) != null ? n : [],
            question: (r = e.pollName) != null ? r : "",
            t: (a = e.t) != null ? a : 0,
            votes: (t != null ? t : []).map(f),
          };
    }
    function _(e, t) {
      var n,
        a,
        i = o("WAWebDBMessageSerialization").messageFromDbRow(e);
      return i.pollInvalidated === !0
        ? null
        : {
            endTimeMs: i.pollEndTime,
            hideVoterNames: i.pollHideVoterNames === !0,
            iVoted:
              (t == null
                ? void 0
                : t.some(function (e) {
                    return (
                      e.selectedOptionLocalIds.length > 0 &&
                      o("WAWebUserUtils").isMeAccount(e.sender)
                    );
                  })) === !0,
            msgKey: r("WAWebMsgKey").fromString(e.id),
            options: (n = i.pollOptions) != null ? n : [],
            question: (a = i.pollName) != null ? a : "",
            t: e.t,
            votes: (t != null ? t : []).map(f),
          };
    }
    function f(e) {
      var t = e.selectedOptionLocalIds,
        n = e.sender,
        r = e.senderTimestampMs;
      return { selectedOptionLocalIds: t, sender: n, senderTimestampMs: r };
    }
    ((l.getGroupPollsSince = s),
      (l.getMyGroupPollsSince = u),
      (l.getMyGroupPoll = c));
  },
  98,
);
