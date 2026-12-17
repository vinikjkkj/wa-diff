__d(
  "WAWebGroupMembershipFormSubmitQueue",
  ["Promise", "WAPromiseDelays", "WAPromiseQueue", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e4,
      u = new (o("WAPromiseQueue").PromiseQueueMap)();
    function c(e, t) {
      return u.enqueue(o("WAWebWidToJid").widToGroupJid(e), t);
    }
    function d(t) {
      return (e || (e = n("Promise"))).race([
        u.wait(o("WAWebWidToJid").widToGroupJid(t)),
        o("WAPromiseDelays").delayMs(s),
      ]);
    }
    ((l.runGroupMembershipFormSubmit = c),
      (l.waitForGroupMembershipFormSubmits = d));
  },
  98,
);
