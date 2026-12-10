__d(
  "WAWebScheduledMessageServiceWebLive",
  [
    "WAWebInsertScheduledMessageDeletedNotice",
    "WAWebScheduledMessageService",
    "WAWebScheduledMsgStore",
    "WebDi.Async",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebScheduledMessageService").ScheduledMessageService.make(
      function* () {
        var e = {
          getScheduledMessageCount: function (t, n) {
            return o("WebDi.Async").fromPromise(function () {
              return o("WAWebScheduledMsgStore").getScheduledMessageCount(t, n);
            });
          },
          finishScheduledMessageDeletion: function (t, n) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebInsertScheduledMessageDeletedNotice",
              ).finishScheduledMessageDeletion(t, n);
            });
          },
        };
        return e;
      },
    );
    l.ScheduledMessageServiceWebLive = e;
  },
  98,
);
