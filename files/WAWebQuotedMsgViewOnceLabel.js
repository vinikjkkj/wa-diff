__d(
  "WAWebQuotedMsgViewOnceLabel",
  ["fbt", "WAWebMsgType"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? s._(/*BTDS*/ "")
        : e === o("WAWebMsgType").MSG_TYPE.VIDEO
          ? s._(/*BTDS*/ "")
          : e === o("WAWebMsgType").MSG_TYPE.PTT
            ? s._(/*BTDS*/ "")
            : null;
    }
    l.getViewOnceQuoteTypeLabel = e;
  },
  226,
);
