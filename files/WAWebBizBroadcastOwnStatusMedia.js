__d(
  "WAWebBizBroadcastOwnStatusMedia",
  [
    "WATimeUtils",
    "WAWebAck",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebStatusCollection",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 86400;
    function s(e) {
      return c().slice(0, e);
    }
    function u() {
      return c();
    }
    function c() {
      var t,
        n,
        r =
          (t =
            (n = o("WAWebStatusCollection").StatusCollection.getMyStatus()) ==
            null
              ? void 0
              : n.msgs.toArray()) != null
            ? t
            : [],
        a = o("WATimeUtils").unixTime();
      return r
        .filter(function (t) {
          var n;
          return (
            o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.IMAGE &&
            ((n = o("WAWebMsgGetters").getAck(t)) != null
              ? n
              : o("WAWebAck").ACK.CLOCK) >= o("WAWebAck").ACK.SENT &&
            !o("WAWebMsgGetters").getIsViewOnce(t) &&
            !o("WAWebMsgGetters").getIsViewOncePlaceholder(t) &&
            o("WAWebMsgGetters").getT(t) + e > a
          );
        })
        .sort(function (e, t) {
          return o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e);
        });
    }
    ((l.getOwnStatusPreviewImages = s), (l.getOwnStatusImages = u));
  },
  98,
);
