__d(
  "WAWebGroupRootKeyDeferredMsgs",
  [
    "WALogger",
    "WAPromiseEach",
    "WATimeUtils",
    "WAWebApiDeferredMessagesStorage",
    "WAWebApiHydrateWidsUtil",
    "WAWebGroupRootKeyDeferMsg",
    "WAWebGroupRootKeyTelemetry",
    "WAWebParsedProtocolMsgType",
    "WAWebProtobufsE2E.pb",
    "decodeProtobuf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t;
      return (t = e.clientReceivedTsMillis) != null
        ? t
        : o("WATimeUtils").castUnixTimeToMillisTime(e.ts);
    }
    function u(e, t) {
      return t - s(e) > o("WATimeUtils").WEEK_MILLISECONDS;
    }
    function c(e, t) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        m(
          function (t) {
            return t.chat.equals(e);
          },
          void 0,
          t,
        )
      );
    }
    function d(e) {
      return m(function (t) {
        return u(t, e);
      }, p);
    }
    async function m(e, t, n) {
      n === void 0 &&
        (n = function () {
          return !0;
        });
      var r = await o("WAWebApiDeferredMessagesStorage").getDeferredMessages(),
        a = r.flatMap(function (t) {
          if (
            t == null ||
            t.type !==
              o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                .GROUP_ROOT_KEY
          )
            return [];
          var n = o("WAWebApiHydrateWidsUtil").hydrateWids(t.info);
          return e(n) ? [{ info: n, row: t }] : [];
        });
      await o("WAPromiseEach").promiseEach(a, async function (e) {
        var r = e.info,
          a = e.row;
        n() &&
          (await o("WAWebApiDeferredMessagesStorage").deleteDeferredMessage(
            a.id,
          ),
          t == null || t(a, r));
      });
    }
    function p(t, n) {
      try {
        o("WAWebGroupRootKeyTelemetry").logKeptShareDropped(
          n.chat,
          n.author,
          o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            t.plaintext,
          ),
        );
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] deferred: dropped a root key message that can't be decoded",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("deferred-root-key-msg-undecodable", { sampling: 0.01 });
      }
    }
    ((l.deferGroupRootKeyMsg = o(
      "WAWebGroupRootKeyDeferMsg",
    ).deferGroupRootKeyMsg),
      (l.getDeferredMsgReceivedAtMs = s),
      (l.isDeferredGroupRootKeyMsgExpired = u),
      (l.deleteDeferredGroupRootKeyMsgs = c),
      (l.pruneExpiredDeferredGroupRootKeyMsgs = d));
  },
  98,
);
