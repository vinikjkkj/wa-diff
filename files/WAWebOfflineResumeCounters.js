__d(
  "WAWebOfflineResumeCounters",
  [],
  function (t, n, r, o, a, i) {
    var e = {
        appReload: function () {},
        awaitUnflushedMsgWrite: function () {},
        msgRoutedToOnlineQueue: function () {},
        oneQueueDeferredResumeEnded: function () {},
        oneQueueFlushFailed: function () {},
        oneQueueOfflineEndNotResolved: function () {},
        oneQueueResumeDeferred: function () {},
        oneQueueTimeout: function () {},
      },
      l = e;
    function s(e) {
      l = e;
    }
    function u(e, t) {
      e && l.msgRoutedToOnlineQueue(t);
    }
    function c(e, t) {
      e && l.awaitUnflushedMsgWrite(t);
    }
    function d() {
      l.oneQueueTimeout();
    }
    function m() {
      l.oneQueueFlushFailed();
    }
    function p(e) {
      l.oneQueueOfflineEndNotResolved(e);
    }
    function _() {
      l.oneQueueResumeDeferred();
    }
    function f(e) {
      l.oneQueueDeferredResumeEnded(e);
    }
    function g(e) {
      l.appReload(e);
    }
    ((i.setOfflineResumeCounters = s),
      (i.maybeLogOfflineMsgRoutedToOnlineQueue = u),
      (i.maybeLogAwaitUnflushedMsgWrite = c),
      (i.logOneQueueTimeout = d),
      (i.logOneQueueFlushFailed = m),
      (i.logOneQueueOfflineEndNotResolved = p),
      (i.logOneQueueResumeDeferred = _),
      (i.logOneQueueDeferredResumeEnded = f),
      (i.logAppReload = g));
  },
  66,
);
