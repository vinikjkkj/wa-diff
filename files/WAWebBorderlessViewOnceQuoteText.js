__d(
  "WAWebBorderlessViewOnceQuoteText",
  ["fbt", "WAWebMsgType"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === o("WAWebMsgType").MSG_TYPE.VIDEO
        ? s._(/*BTDS*/ "")
        : e === o("WAWebMsgType").MSG_TYPE.PTT
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    l.getViewOnceQuoteText = e;
  },
  226,
);
