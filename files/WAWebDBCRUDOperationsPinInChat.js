__d(
  "WAWebDBCRUDOperationsPinInChat",
  [
    "WAWebLivePinInChatRow",
    "WAWebModelStorageUtils",
    "WAWebPinInChatSchema",
    "WAWebPinMsgConstants",
    "WAWebPinMsgGatingUtils",
    "WAWebPinsDbSerialization",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = new Map();
      return (
        t.forEach(function (e) {
          var t = e.parentMsgKey,
            r = t,
            o = n.get(r);
          (!o ||
            (o == null ? void 0 : o.senderTimestampMs) <=
              e.senderTimestampMs) &&
            n.set(r, e);
        }),
        o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["pinned-messages"],
            async function (t) {
              var r = t[0],
                o = await r.anyOf(["chatId"], [e.toString()]);
              o.forEach(function (e) {
                var t = e.parentMsgKey,
                  r = n.get(t);
                r && r.senderTimestampMs <= e.senderTimestampMs && n.delete(t);
              });
              var a = new Map(
                o.map(function (e) {
                  return [e.parentMsgKey, e];
                }),
              );
              n.forEach(function (e, t) {
                a.set(t, e);
              });
              var i = Array.from(a.values());
              u(e, i).forEach(function (e) {
                n.set(e.parentMsgKey, e);
              });
              var l = Array.from(n.values());
              return (await r.bulkCreateOrReplace(l), l);
            },
            "savePinsInChat",
          )
      );
    }
    function s(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["pinned-messages"],
          async function (t) {
            var n = t[0],
              r = await n.anyOf(["chatId"], [e.toString()]),
              a = u(e, r.filter(o("WAWebLivePinInChatRow").isLivePinInChatRow));
            return (a.length > 0 && (await n.bulkCreateOrReplace(a)), a);
          },
          "unpinPinsOverLimitInChat",
        );
    }
    function u(e, t) {
      var n = t
        .filter(function (e) {
          return e.pinType === o("WAWebPinMsgConstants").PIN_STATE.PIN;
        })
        .sort(function (e, t) {
          return t.senderTimestampMs - e.senderTimestampMs;
        });
      return n
        .slice(o("WAWebPinMsgGatingUtils").getPinTrimLimitForChat(e, n.length))
        .map(function (e) {
          return babelHelpers.extends({}, e, {
            pinType: o("WAWebPinMsgConstants").PIN_STATE.UNPIN,
          });
        });
    }
    async function c(e) {
      var t = await o("WAWebPinInChatSchema").getTable().get(e.toString());
      return t == null
        ? null
        : o("WAWebPinsDbSerialization").deserializePinInChat(t);
    }
    ((l.createOrUpdatePinInChat = e),
      (l.unpinPinsOverLimitInChat = s),
      (l.getPinInChatByParentKey = c));
  },
  98,
);
