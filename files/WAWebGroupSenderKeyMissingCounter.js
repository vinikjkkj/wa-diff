__d(
  "WAWebGroupSenderKeyMissingCounter",
  [
    "WAWebBackendJobs.flow",
    "WAWebMessageDeliveryCounters",
    "WAWebMessageQueue",
    "WAWebMessageQueueImpl",
    "WAWebSendRetryReceiptJob",
    "WAWebSignalCommonErrors",
    "WAWebSignalSessionApi",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      t !== o("WAWebBackendJobs.flow").CiphertextType.Skmsg ||
        !e.chat.isGroup() ||
        !(n instanceof o("WAWebSignalCommonErrors").SignalDecryptionError) ||
        o("WAWebSendRetryReceiptJob").getRetryReasonFromError(n) !==
          o("WAWebSendRetryReceiptJob").RetryReason.SignalErrorNoSession ||
        o("WAWebMessageDeliveryCounters").logGroupSenderKeyMissing(
          s(e),
          o("WAWebMessageQueueImpl").getMessageQueueImpl(),
        );
    }
    function s(e) {
      return o("WAWebSignalSessionApi").isGroupSenderKeyInstallPending(
        e.chat,
        e.author,
      )
        ? "install_pending"
        : e.offline != null
          ? "offline"
          : o("WAWebMessageQueue").getMessageQueueDepth().offline > 0
            ? "offline_backlog_pending"
            : "online";
    }
    l.countIfGroupSenderKeyMissing = e;
  },
  98,
);
