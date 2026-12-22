__d(
  "WAWebLearnUsernamesFromIncomingMsg",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebHandleMsgTypes",
    "WAWebInsertUsernameChangeSystemMsg",
    "WAWebSetUsernameJob",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      var n,
        r = [
          e.peerRecipientLid,
          e.chat.isLid() ? o("WAWebWidFactory").asUserWidOrThrow(e.chat) : null,
          t == null || (n = t.peerRecipientUsernameInfo) == null
            ? void 0
            : n.userId,
        ];
      if (e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST)
        for (var a of e.bclParticipants) r.push(a.peerRecipientLid, a.wid);
      return new Set(
        r.filter(Boolean).filter(function (e) {
          return e.isLid() && o("WAWebApiContact").getPhoneNumber(e) == null;
        }),
      );
    }
    function u(e, t, n) {
      if (!o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) return [];
      var r = (function (r) {
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          "type" in r &&
          r.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.GROUP
        )
          return [
            o("WAWebSetUsernameJob").maybeCreateSetUsernameInfoJobArg({
              userId: o("WAWebWidFactory").asUserWidOrThrow(e.author),
              username: e.participantUsername,
            }),
          ];
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          "type" in r &&
          r.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST &&
          "bclParticipants" in r
        ) {
          var a = r.bclParticipants;
          return a.map(function (e) {
            return d(e, n);
          });
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          "type" in r &&
          r.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_BROADCAST
        )
          return [m(e)];
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          "type" in r &&
          (r.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT ||
            r.type ===
              o("WAWebHandleMsgTypes").MESSAGE_TYPE.DIRECT_PEER_STATUS ||
            r.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_STATUS)
        )
          return t == null ? p(e, n) : h(t, g(e), n);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      })(e);
      return r.filter(Boolean);
    }
    async function c(t, n) {
      try {
        var a = await o("WAWebSetUsernameJob").setUsernamesJob(t);
        (n != null &&
          o("WAWebInsertUsernameChangeSystemMsg").hasUsernameChangeSystemMsgs(
            t,
            a,
          ) &&
          (await n()),
          await o(
            "WAWebInsertUsernameChangeSystemMsg",
          ).maybeInsertUsernameChangeSystemMsgs(t, a, "handleMsg"));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "handleMsg: failed to learn usernames",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .tags("messaging", "username")
          .sendLogs("handle-msg-username-learning-failed");
      }
    }
    function d(e, t) {
      var n;
      return y(
        o("WAWebWidFactory").asUserWidOrThrow(
          (n = e.peerRecipientLid) != null ? n : e.wid,
        ),
        e.peerRecipientUsername,
        e.peerRecipientPn,
        t,
      );
    }
    function m(e) {
      var t,
        n =
          e.participantLid || ((t = e.participant) != null && t.isLid())
            ? e.participant
            : null;
      return n
        ? o("WAWebSetUsernameJob").maybeCreateSetUsernameInfoJobArg({
            userId: o("WAWebWidFactory").asUserWidOrThrow(n),
            username: e.participantUsername,
          })
        : null;
    }
    function p(e, t) {
      return [
        _(e, o("WAWebWidFactory").asUserWidOrThrow(e.author)),
        y(f(e), e.peerRecipientUsername, g(e), t),
      ];
    }
    function _(e, t) {
      if (e.username == null && e.senderPn != null && t.isLid()) {
        var n;
        return {
          userId: t,
          deleteUsername: !0,
          usernameCountryCode: (n = e.senderCountryCode) != null ? n : void 0,
        };
      }
      return o("WAWebSetUsernameJob").maybeCreateSetUsernameInfoJobArg({
        userId: t,
        username: e.username,
        usernameCountryCode: e.senderCountryCode,
      });
    }
    function f(e) {
      if (e.peerRecipientLid)
        return o("WAWebWidFactory").asUserWidOrThrow(e.peerRecipientLid);
      if (e.chat.isLid()) return o("WAWebWidFactory").asUserWidOrThrow(e.chat);
    }
    function g(e) {
      return e.peerRecipientPn != null
        ? e.peerRecipientPn
        : e.recipientPn != null
          ? o("WAWebWidFactory").asUserWidOrThrow(e.recipientPn)
          : null;
    }
    function h(e, t, n) {
      var r, o;
      return [
        e.usernameInfoUpdate,
        y(
          (r = e.peerRecipientUsernameInfo) == null ? void 0 : r.userId,
          (o = e.peerRecipientUsernameInfo) == null ? void 0 : o.username,
          t,
          n,
        ),
      ];
    }
    function y(e, t, n, r) {
      if (e == null) return null;
      if (
        !o("WAWebABProps").getABPropConfigValue(
          "username_peer_learning_gate_killswitch",
        )
      )
        return o("WAWebSetUsernameJob").maybeCreateSetUsernameInfoJobArg({
          userId: e,
          username: t,
        });
      var a = o("WAWebUsernameTypes").asMaybeUsername(t);
      return a == null || !r.has(e)
        ? null
        : {
            userId: e,
            username: a,
            learnOnlyIfUnidentified: !0,
            phoneNumberFromMsg: n,
          };
    }
    ((l.getPeerRecipientsWithoutPhoneNumber = s),
      (l.collectUsernameInfoUpdatesFromIncomingMsg = u),
      (l.storeUsernamesLearnedFromIncomingMsg = c));
  },
  98,
);
