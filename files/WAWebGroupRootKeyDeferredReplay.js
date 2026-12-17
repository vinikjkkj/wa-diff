__d(
  "WAWebGroupRootKeyDeferredReplay",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseEach",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebApiDeferredMessagesStorage",
    "WAWebApiHydrateWidsUtil",
    "WAWebGroupRootKeyDeferredMsgs",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyTelemetry",
    "WAWebLazyLoadedRetriable",
    "WAWebParsedProtocolMsgType",
    "WAWebProtobufsE2E.pb",
    "decodeProtobuf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = new (o("WAPromiseQueue").PromiseQueueMap)(),
      d = "root-key-replay",
      m = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebProcessGroupRootKeyProtocolMsg",
        )
          .__setRef("WAWebGroupRootKeyDeferredReplay")
          .load();
      }, "ProcessGroupRootKeyProtocolMsg");
    function p(e) {
      return c.enqueue(d, async function () {
        var t = (
          await o("WAWebApiDeferredMessagesStorage").getDeferredMessages()
        ).flatMap(function (t) {
          if (
            t == null ||
            t.type !==
              o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                .GROUP_ROOT_KEY
          )
            return [];
          var n = o("WAWebApiHydrateWidsUtil").hydrateWids(t.info),
            r = n.chat;
          return e.some(function (e) {
            return r.equals(e);
          })
            ? [t]
            : [];
        });
        await o("WAPromiseEach").promiseEach(t, h);
      });
    }
    async function _(e) {
      (await o("WAWebGroupRootKeyParticipants").getGroupMembers(e)) != null &&
        (await p([e]));
    }
    function f(e) {
      return c.enqueue(d, function () {
        return o(
          "WAWebGroupRootKeyDeferredMsgs",
        ).pruneExpiredDeferredGroupRootKeyMsgs(e);
      });
    }
    function g(e) {
      return c.enqueue(d, async function () {
        var t = new Set(
          (
            await o("WAWebApiDeferredMessagesStorage").getDeferredMessages()
          ).flatMap(function (e) {
            return e != null ? [e.id] : [];
          }),
        );
        await o("WAPromiseEach").promiseEach(
          e.filter(function (e) {
            return t.has(e.id);
          }),
          h,
        );
      });
    }
    async function h(t) {
      try {
        var n = await y(t);
        if (n === "kept") return;
        (await o("WAWebApiDeferredMessagesStorage").deleteDeferredMessage(t.id),
          n !== "done" &&
            o("WAWebGroupRootKeyTelemetry").logKeptShareDropped(
              n.groupWid,
              n.sender,
              n.msg,
            ));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] deferred: kept a root key message whose handling failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("deferred-root-key-msg-failed", { sampling: 0.01 });
      }
    }
    async function y(e) {
      var t = o("WAWebApiHydrateWidsUtil").hydrateWids(e.info),
        n;
      try {
        n = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          e.plaintext,
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] deferred: dropped a root key message that can't be decoded",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("deferred-root-key-msg-undecodable", { sampling: 0.01 }),
          "done"
        );
      }
      var a;
      try {
        a = await C({
          author: t.author,
          groupWid: t.chat,
          isOffline: t.offline != null,
          msg: n,
          receivedAtMs: o(
            "WAWebGroupRootKeyDeferredMsgs",
          ).getDeferredMsgReceivedAtMs(t),
          sentAtMs: o("WATimeUtils").castUnixTimeToMillisTime(t.ts),
        });
      } catch (e) {
        if (
          !o("WAWebGroupRootKeyDeferredMsgs").isDeferredGroupRootKeyMsgExpired(
            t,
            Date.now(),
          )
        )
          throw e;
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] deferred: dropped an expired root key message whose handling failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("deferred-root-key-msg-expired", { sampling: 0.01 }),
          { groupWid: t.chat, msg: n, sender: t.author }
        );
      }
      return a === "processed"
        ? "done"
        : o("WAWebGroupRootKeyDeferredMsgs").isDeferredGroupRootKeyMsgExpired(
              t,
              Date.now(),
            )
          ? { groupWid: t.chat, msg: n, sender: t.author }
          : "kept";
    }
    async function C(e) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        return "retry_later";
      var t = await m();
      return t.processGroupRootKeyProtocolMsg(e);
    }
    ((l.replayDeferredGroupRootKeyMsgs = p),
      (l.replayDeferredGroupRootKeyMsgsIfMembersKnown = _),
      (l.pruneExpiredDeferredGroupRootKeyMsgs = f),
      (l.replayStoredGroupRootKeyMsgs = g));
  },
  98,
);
