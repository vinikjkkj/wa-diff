__d(
  "WAWebHasAcceptedBizBotTos",
  ["WAWebBotTos", "WAWebTos", "useWAWebEventTargetValue"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !0),
        r("useWAWebEventTargetValue")(
          e ? o("WAWebTos").TosManager : null,
          "change",
          o("WAWebBotTos").hasAcceptedBizBotTos,
        )
      );
    }
    l.useHasAcceptedBizBotTos = e;
  },
  98,
);
