__d(
  "WAWebStarMessageLogger",
  ["WAWebStarMessageWamEvent", "WAWebWamMsgUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      e.forEach(function (e) {
        new (o("WAWebStarMessageWamEvent").StarMessageWamEvent)({
          mediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
          messageType: o("WAWebWamMsgUtils").getWamMessageType(e),
          starMessageEntryPoint: t,
        }).commit();
      });
    }
    l.logStarMessages = e;
  },
  98,
);
