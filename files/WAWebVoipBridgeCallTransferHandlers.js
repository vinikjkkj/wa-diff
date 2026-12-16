__d(
  "WAWebVoipBridgeCallTransferHandlers",
  [
    "WAWebVoipActionEndSwitchEntryPointOnSyncedRecord",
    "WAWebVoipActionWriteCallLogSwitchEntryPoint",
    "WAWebVoipCallTransferEntryPointStore",
    "WAWebVoipHandleCallAutoSwitch",
    "WAWebVoipHandleCallTransferFailed",
    "WAWebVoipTransferredCallSetup",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      handleSwitchEntryPointChanged: function (t) {
        var e = t.entryPointData,
          n = o(
            "WAWebVoipActionEndSwitchEntryPointOnSyncedRecord",
          ).asClearIfAnnouncedByEndedSegment(e);
        return (
          o(
            "WAWebVoipCallTransferEntryPointStore",
          ).WAWebVoipCallTransferEntryPointStore.applyChange(n),
          o(
            "WAWebVoipActionWriteCallLogSwitchEntryPoint",
          ).writeCallLogForSwitchEntryPoint(n)
        );
      },
      handleCallTransferFailed: function (t) {
        var e = t.failureData;
        return o("WAWebVoipHandleCallTransferFailed").handleCallTransferFailed(
          e,
        );
      },
      handleCallAutoSwitch: function (t) {
        var e = t.autoSwitchData;
        return o("WAWebVoipHandleCallAutoSwitch").handleCallAutoSwitch(e);
      },
      handleNativeCallTransferStarted: function (t) {
        var e = t.transfer;
        o("WAWebVoipTransferredCallSetup").registerCallTransferStartedByNative(
          e,
        );
      },
      handleNativeCallTransferStartFailed: function (t) {
        var e = t.transfer;
        (o(
          "WAWebVoipTransferredCallSetup",
        ).unregisterCallTransferStartedByNative(e),
          o(
            "WAWebVoipHandleCallTransferFailed",
          ).showCallTransferCouldNotConnectToast());
      },
    };
    l.VoipBridgeCallTransferHandlers = e;
  },
  98,
);
