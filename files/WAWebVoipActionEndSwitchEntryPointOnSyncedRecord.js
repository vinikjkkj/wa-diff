__d(
  "WAWebVoipActionEndSwitchEntryPointOnSyncedRecord",
  [
    "WALogger",
    "WAWebODS",
    "WAWebProtobufSyncAction.pb",
    "WAWebVoipActionWriteCallLogSwitchEntryPoint",
    "WAWebVoipCallTransferEntryPointStore",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(t) {
      var n = t.callId;
      if (r("isStringNullOrEmpty")(n) || !p(t)) return null;
      o(
        "WAWebVoipCallTransferEntryPointStore",
      ).WAWebVoipCallTransferEntryPointStore.markSegmentEnded(n);
      var a = o(
        "WAWebVoipCallTransferEntryPointStore",
      ).WAWebVoipCallTransferEntryPointStore.getForAnnouncingSegment(n);
      if (
        a == null ||
        o(
          "WAWebVoipActionWriteCallLogSwitchEntryPoint",
        ).isSwitchEntryRootCallLiveHere(a.rootCallId)
      )
        return null;
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "voip: switch entry point: ended by synced record rootCallId=",
            "",
          ])),
        a.rootCallId,
      ),
        r("WAWebODS").incr(
          "web.call.transfer_entry_point.ended_by_synced_record",
        ));
      try {
        o(
          "WAWebVoipCallTransferEntryPointStore",
        ).WAWebVoipCallTransferEntryPointStore.remove(
          a.rootCallId,
          a.rootCallCreatorJid,
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: switch entry point: listener failed on synced end",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("voip")
          .sendLogs("voip-switch-entry-point-synced-end-listener-failed");
      }
      return a;
    }
    function d(e) {
      var t = e.announcingSegmentCallId,
        n = e.isVideoCall,
        r = e.peerActiveDeviceJid,
        a = e.peerWid,
        i = e.rootCallCreatorJid,
        l = e.rootCallId;
      return o(
        "WAWebVoipActionWriteCallLogSwitchEntryPoint",
      ).writeCallLogForSwitchEntryPoint({
        rootCallId: l,
        rootCallCreatorJid: i,
        peerActiveDeviceJid: r,
        peerWid: a,
        isVideoCall: n,
        enabled: !1,
        callId: t,
      });
    }
    function m(e) {
      return o(
        "WAWebVoipCallTransferEntryPointStore",
      ).WAWebVoipCallTransferEntryPointStore.isAnnouncementOfEndedSegment(e)
        ? (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: switch entry point: announced by an ended segment, cleared rootCallId=",
                "",
              ])),
            e.rootCallId,
          ),
          r("WAWebODS").incr(
            "web.call.transfer_entry_point.stale_announcement_cleared",
          ),
          babelHelpers.extends({}, e, { enabled: !1 }))
        : e;
    }
    function p(e) {
      var t = e.callResult;
      return (
        t === o("WAWebProtobufSyncAction.pb").CallLogRecord$CallResult.CONNECTED
      );
    }
    ((l.endSwitchEntryPointOnSyncedRecord = c),
      (l.closeCallLogOfEndedSwitchEntryPoint = d),
      (l.asClearIfAnnouncedByEndedSegment = m));
  },
  98,
);
