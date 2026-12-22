__d(
  "WAWebRcodRequestLimits",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 10,
      s = 10,
      u = 30 * o("WATimeUtils").DAY_MILLISECONDS;
    ((l.CONVERSATION_COUNT = e),
      (l.MESSAGES_PER_CONVERSATION = s),
      (l.OFFLINE_RETENTION_MS = u));
  },
  98,
);
