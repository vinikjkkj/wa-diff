__d(
  "WAWebVoipIcceCallbackODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e
        ? r("WAWebODS").incr("web.call.icce_missed_call_callback.video")
        : r("WAWebODS").incr("web.call.icce_missed_call_callback.audio");
    }
    l.logIcceMissedCallCallback = e;
  },
  98,
);
