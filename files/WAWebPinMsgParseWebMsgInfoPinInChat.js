__d(
  "WAWebPinMsgParseWebMsgInfoPinInChat",
  [
    "WALogger",
    "WALongInt",
    "WAWebAddOnParseWebMsgInfo",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsWeb.pb",
    "WAWebWidFactory",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return e ===
        o("WAWebProtobufsE2E.pb").Message$PinInChatMessage$Type.PIN_FOR_ALL
        ? o("WAWebProtobufsWeb.pb").PinInChat$Type.PIN_FOR_ALL
        : e ===
            o("WAWebProtobufsE2E.pb").Message$PinInChatMessage$Type
              .UNPIN_FOR_ALL
          ? o("WAWebProtobufsWeb.pb").PinInChat$Type.UNPIN_FOR_ALL
          : e ===
              o("WAWebProtobufsE2E.pb").Message$PinInChatMessage$Type
                .UNKNOWN_TYPE
            ? o("WAWebProtobufsWeb.pb").PinInChat$Type.UNKNOWN_TYPE
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function c(t, n, a) {
      var i = [];
      try {
        var l;
        if (t == null || n == null) return i;
        var c = [];
        if (t.pinInChat != null && n.pinInChat != null) c.push(n.pinInChat);
        else if (((l = t.messageAddOns) == null ? void 0 : l.length) > 0) {
          for (var d of t.messageAddOns)
            if (
              d.messageAddOnType ===
              o("WAWebProtobufsWeb.pb").MessageAddOn$MessageAddOnType
                .PIN_IN_CHAT
            ) {
              var m,
                p = (m = d.messageAddOn) == null ? void 0 : m.pinInChatMessage;
              p != null
                ? c.push({
                    key: p.key,
                    type: u(r("nullthrows")(p.type)),
                    senderTimestampMs: d.senderTimestampMs,
                    serverTimestampMs: d.serverTimestampMs,
                    messageAddOnContextInfo: d.addOnContextInfo,
                  })
                : a == null || a();
            }
        }
        for (var _ of c) {
          var f = _.key,
            g = _.messageAddOnContextInfo,
            h = _.senderTimestampMs,
            y = _.serverTimestampMs,
            C = _.type,
            b = r("nullthrows")(
              o("WAWebAddOnParseWebMsgInfo").buildAddonMsgKey({
                key: r("nullthrows")(f),
              }),
            ),
            v = b.msgKey,
            S = b.sender;
          if (S == null)
            (a == null || a(),
              o("WALogger").ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "parseWebMsgInfoPinInChat: pinInChat sender should be a wid.",
                  ])),
              ));
          else {
            var R;
            i.push({
              msgKey: v,
              parentMsgKey: n.id,
              chatId: o("WAWebWidFactory").asChatWid(v.remote),
              senderTimestampMs: o("WALongInt").numberOrThrowIfTooLarge(
                r("nullthrows")(h),
              ),
              t:
                (R = o("WAWebAddOnParseWebMsgInfo").getAddonServerTimestamp(
                  y,
                )) != null
                  ? R
                  : void 0,
              pinType: r("nullthrows")(C),
              sender: S,
              pinExpiryDuration:
                g == null ? void 0 : g.messageAddOnDurationInSecs,
            });
          }
        }
      } catch (e) {
        a == null || a();
        var L = r("getErrorSafe")(e);
        o("WALogger").ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] parseWebMsgInfoPinInChat err=",
              " stack=",
              "",
            ])),
          L == null ? void 0 : L.name,
          L == null ? void 0 : L.stack,
        );
      }
      return i;
    }
    l.parseWebMsgInfoPinInChat = c;
  },
  98,
);
