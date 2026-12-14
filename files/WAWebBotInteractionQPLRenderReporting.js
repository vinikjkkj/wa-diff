__d(
  "WAWebBotInteractionQPLRenderReporting",
  ["WAWebMsgType", "WAWebUnifiedResponseUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.type,
        n = e.unifiedResponse;
      return (
        t === o("WAWebMsgType").MSG_TYPE.CHAT ||
        (t === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE &&
          (n == null ||
            o("WAWebUnifiedResponseUtils").hasWalkableUnifiedSections(n)))
      );
    }
    l.canReportBotInteractionRenderEnd = e;
  },
  98,
);
