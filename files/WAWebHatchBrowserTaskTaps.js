__d(
  "WAWebHatchBrowserTaskTaps",
  ["WAWebHatchBrowserTaskState", "WAWebHatchLinkedAccountEpoch"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(t) {
      e.add(c(t));
    }
    function u(t) {
      return e.has(c(t));
    }
    function c(e) {
      return (
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() +
        ":" +
        o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e)
      );
    }
    ((l.markHatchBrowserTaskTapped = s), (l.isHatchBrowserTaskTapped = u));
  },
  98,
);
