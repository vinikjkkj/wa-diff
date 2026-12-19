__d(
  "WAWebBizBroadcastLatestWebStatus",
  [
    "WAJids",
    "WATimeUtils",
    "WAWebAck",
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageRangeIndex",
    "WAWebDBMessageSerialization",
    "WAWebMsgGetters",
    "WAWebSchemaMessage",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o("WAWebWidFactory").createWid(o("WAJids").STATUS_JID),
        n = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(
            ["messageRangeIndex"],
            o("WAWebDBMessageRangeBounds").beginningOfMessageRange(
              t,
              o("WAWebDBMessageRangeIndex").MessagePropertyType.Outgoing,
              e - o("WATimeUtils").DAY_SECONDS,
            ),
            o("WAWebDBMessageRangeBounds").endOfMessageRange(
              t,
              o("WAWebDBMessageRangeIndex").MessagePropertyType.Outgoing,
            ),
            { lowerInclusive: !0 },
          ),
        r = n
          .map(function (e) {
            return o("WAWebDBMessageSerialization").messageFromDbRow(e);
          })
          .filter(function (t) {
            return u(t, e);
          })
          .sort(c)[0];
      return r == null
        ? null
        : {
            key: o("WAWebMsgGetters").getId(r),
            t: o("WAWebMsgGetters").getT(r),
          };
    }
    async function s(e, t) {
      var n = await o("WAWebSchemaMessage").getMessageTable().get(e.toString());
      return (
        n != null && u(o("WAWebDBMessageSerialization").messageFromDbRow(n), t)
      );
    }
    function u(e, t) {
      var n;
      return (
        o("WAWebMsgGetters").getIsSentByMeFromWeb(e) &&
        !o("WAWebMsgGetters").getIsGroupStatus(e) &&
        !o("WAWebMsgGetters").getIsNewsletterStatus(e) &&
        o("WAWebMsgGetters").getType(e) !== "protocol" &&
        ((n = o("WAWebMsgGetters").getAck(e)) != null
          ? n
          : o("WAWebAck").ACK.FAILED) >= o("WAWebAck").ACK.SENT &&
        o("WAWebMsgGetters").getT(e) + o("WATimeUtils").DAY_SECONDS > t
      );
    }
    function c(e, t) {
      return o("WAWebMsgGetters").getT(e) !== o("WAWebMsgGetters").getT(t)
        ? o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e)
        : o("WAWebMsgGetters").getId(e).id < o("WAWebMsgGetters").getId(t).id
          ? 1
          : -1;
    }
    ((l.findLatestWebPostedStatus = e), (l.isWebPostedStatusLive = s));
  },
  98,
);
