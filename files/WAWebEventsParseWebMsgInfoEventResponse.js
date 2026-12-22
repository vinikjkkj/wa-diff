__d(
  "WAWebEventsParseWebMsgInfoEventResponse",
  [
    "WALogger",
    "WALongInt",
    "WAWebAddOnParseWebMsgInfo",
    "WAWebEventResponseMsgDataConversion",
    "WAWebMsgType",
    "WAWebProtobufsWeb.pb",
    "compactMap",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return e.length === 0
        ? null
        : e
            .filter(function (e) {
              return (
                e.messageAddOnType ===
                o("WAWebProtobufsWeb.pb").MessageAddOn$MessageAddOnType
                  .EVENT_RESPONSE
              );
            })
            .map(function (e) {
              var t;
              return {
                timestampMs: e.serverTimestampMs,
                eventResponseMessageKey: e.messageAddOnKey,
                eventResponseMessage:
                  (t = e.legacyMessage) == null
                    ? void 0
                    : t.eventResponseMessage,
                unread:
                  e.status !==
                  o("WAWebProtobufsWeb.pb").WebMessageInfo$Status.READ,
              };
            });
    }
    async function c(t) {
      var n = t.parsedWebMsgInfo,
        a = t.webMsgInfo;
      try {
        var i;
        if (
          !(a != null && a.eventResponses) ||
          !n ||
          n.type !== o("WAWebMsgType").MSG_TYPE.EVENT_CREATION
        )
          return [];
        var l = n,
          c = (i = u(a.messageAddOns)) != null ? i : a.eventResponses;
        return r("compactMap")(c, function (n) {
          try {
            var a,
              i = (a = r("nullthrows"))(
                n.eventResponseMessageKey,
                "eventResponseMessageKey",
              ),
              s = a(n.eventResponseMessage, "eventResponseMessage"),
              u = a(
                o("WAWebAddOnParseWebMsgInfo").buildAddonMsgKey({ key: i }),
              ),
              c = u.msgKey;
            return o(
              "WAWebEventResponseMsgDataConversion",
            ).protobufToEventResponseMsgData({
              responseProtobuf: s,
              id: c,
              parentMsgKey: l.id,
              senderTimestampMs: o("WALongInt").numberOrThrowIfTooLarge(
                a(s.timestampMs, "senderTimestampMs"),
              ),
              t: o("WAWebAddOnParseWebMsgInfo").getAddonServerTimestamp(
                n.timestampMs,
              ),
              ack: null,
              read: n.unread !== !0,
            });
          } catch (n) {
            t.onInvalid == null || t.onInvalid();
            var d = r("getErrorSafe")(n);
            return (
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Failed to parse eventResponse",
                    ])),
                )
                .catching(d)
                .sendLogs(
                  "parseWebMsgInfoEventResponses-responses-parse-error",
                ),
              null
            );
          }
        });
      } catch (e) {
        return (
          t.onInvalid == null || t.onInvalid(),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] parseWebMsgInfoEventResponses",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("parseWebMsgInfoEventResponses-error"),
          []
        );
      }
    }
    l.parseWebMsgInfoEventResponses = c;
  },
  98,
);
