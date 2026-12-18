__d(
  "WorkerBanzaiLazyQueueChannelClient",
  ["BanzaiLazyQueue", "WorkerFuncChannel"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      o("WorkerFuncChannel").exportChannel(
        {
          onQueue: o("BanzaiLazyQueue").onQueue,
          queuePost: o("BanzaiLazyQueue").queuePost,
          flushQueue: o("BanzaiLazyQueue").flushQueue,
        },
        e,
        "banzai_lazyqueue_channel",
      );
    }
    l.init = e;
  },
  98,
);
