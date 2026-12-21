__d(
  "WAWebMessageQueueImpl",
  ["qex"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("qex")._("6048") === !0;
    }
    function s() {
      return r("qex")._("5") === !0;
    }
    function u() {
      return e() ? "one_queue" : "legacy";
    }
    function c(t, n) {
      return !t || (n && e());
    }
    ((l.isOneQueueAdoptionEnabled = e),
      (l.isOneQueueDropOnReconnectEnabled = s),
      (l.getMessageQueueImpl = u),
      (l.shouldFlushMessageImmediately = c));
  },
  98,
);
