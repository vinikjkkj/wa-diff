__d(
  "WAWebDBMessageRangeBounds",
  ["WAWebDBMessageRangeIndex", "WAWebOrderPreservingHex", "WAWebSchemaMessage"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (
        t === void 0 &&
          (t = o("WAWebDBMessageRangeIndex").MessagePropertyType
            .IncomingChatMessage),
        o("WAWebSchemaMessage")
          .getMessageTable()
          .between(["messageRangeIndex"], u(e, t), c(e, t), {
            lowerInclusive: !0,
            reverse: !0,
            limit: 1,
            shouldDecrypt: !1,
          })
          .then(function (e) {
            var t;
            return d((t = e[0]) == null ? void 0 : t.messageRangeIndex);
          })
      );
    }
    async function s(e, t) {
      var n = await o("WAWebSchemaMessage")
        .getMessageTable()
        .betweenKeys(["messageRangeIndex"], u(e, t, 0), c(e, t), {
          limit: 1,
          lowerInclusive: !0,
          returnKeyType: "keys",
        });
      return d(n[0]);
    }
    function u(e, t, n) {
      var r =
        n != null ? o("WAWebOrderPreservingHex").orderPreservingHex(n) : "";
      return e.toString() + "_" + t + "_" + r;
    }
    function c(e, t) {
      return e.toString() + "_" + t + "_g";
    }
    function d(e) {
      if (e == null || e.length < 3) return null;
      var t = e.split("_")[2];
      return t ? o("WAWebOrderPreservingHex").undoOrderPreservingHex(t) : null;
    }
    ((l.getLastMessageTimestamp = e),
      (l.getFirstMessageTimestamp = s),
      (l.beginningOfMessageRange = u),
      (l.endOfMessageRange = c),
      (l.extractC2STimestampFromMessageRangeIndex = d));
  },
  98,
);
