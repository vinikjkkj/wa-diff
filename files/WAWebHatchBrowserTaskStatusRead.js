__d(
  "WAWebHatchBrowserTaskStatusRead",
  [
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskPresentationLoader",
    "WAWebHatchBrowserTaskTerminalState",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebRequestHatchBrowserTasks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.beforeApply,
        a = n.epoch,
        i =
          a === void 0
            ? o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
            : a,
        l = n.signal;
      if (o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() !== i)
        return "aborted";
      var s = await o(
        "WAWebRequestHatchBrowserTasks",
      ).requestHatchBrowserTaskPresentation(e, l);
      if (s.kind === "aborted") return s.sent ? "retryable" : "aborted";
      if (
        s.kind === "retryable" ||
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() !== i
      )
        return "retryable";
      var u =
        s.presentation != null
          ? o("WAWebHatchBrowserTask").decodeHatchBrowserTask(s.presentation)
          : null;
      return (
        u != null &&
          (r == null || r(u.version),
          o(
            "WAWebHatchBrowserTaskPresentationLoader",
          ).applyHatchBrowserTaskPresentationPayloadLater(s.presentation, i)),
        u != null &&
        o("WAWebHatchBrowserTaskTerminalState").browserTaskMessageTerminalState(
          u,
        ) != null
          ? "ended"
          : "answered"
      );
    }
    l.readHatchBrowserTaskStatus = e;
  },
  98,
);
