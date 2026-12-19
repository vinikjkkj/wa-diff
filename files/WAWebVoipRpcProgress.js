__d(
  "WAWebVoipRpcProgress",
  ["WAWebVoipJsWorkerMessageHandlerHelpers"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "voipInit",
        "startCall",
        "startGroupCall",
        "acceptCall",
        "rejectCallWithEndReason",
        "screenCall",
        "acceptMediaOnly",
        "commitAccept",
        "screeningPromptFinished",
        "getScreeningRecordingInfo",
        "endCall",
        "transferCallStart",
        "rejectCallWithoutCallContext",
        "joinOngoingCall",
        "startVoiceChat",
        "joinVoiceChat",
        "sendWaveAll",
        "extendVoiceChatTimeout",
        "previewCallLink",
        "joinCallLink",
        "previewAndJoinCallLink",
        "handleIncomingSignalingOffer",
        "handleIncomingSignalingMessage",
        "handleIncomingSignalingAck",
        "handleIncomingSignalingReceipt",
        "handleIncomingSignalingOfferFromHeap",
        "handleIncomingSignalingMessageFromHeap",
        "handleIncomingSignalingAckFromHeap",
        "handleIncomingSignalingReceiptFromHeap",
        "resendOfferOnDecryptionFailure",
        "resendEncRekeyRetry",
        "handleOnTransportMessage",
        "markRelayConnected",
        "logTsEventStringData",
        "setCallMute",
        "setCallVideoMute",
        "videoStreamPause",
        "videoStreamResume",
        "broadcastVideoState",
        "sendReaction",
        "raiseHand",
        "sendCapiDtmfTone",
        "notifyUiViewChange",
        "requestVideoUpgrade",
        "requestSoftwareVideoEncoder",
        "requestSoftwareVideoDecoder",
        "setSoftwareVideoCodecPreference",
        "getCallInfo",
        "acceptPeerVideo",
        "requestPeerMute",
        "removeCallParticipant",
        "waitingRoomAdmit",
        "waitingRoomDeny",
        "waitingRoomAdmitAll",
        "waitingRoomToggleActiveCall",
        "startScreenShare",
        "stopScreenShare",
        "startVideoPreview",
        "requestKeyFrame",
        "requestAuxiliaryKeyFrame",
        "updateParticipantsRxSubscription",
        "updateNetworkMedium",
        "getNetworkConditionerState",
        "getShortStatisticString",
        "getDebugStatisticString",
        "getVoipParam",
        "cleanupUnfinishedCallStats",
        "checkCleanupWorker",
        "isWebP2PEnabled",
        "inviteToCall",
        "sendWave",
        "checkOngoingCalls",
        "sendWebP2PTransport",
        "setHideMyIp",
        "setOwnOtherDeviceJids",
        "notifyWebP2PChannelReady",
        "setWebCodecsAv1EncodeSupport",
      ],
      s = "voipRpcProgressV1",
      u = 256,
      c = u - 1,
      d = u * u,
      m = new Map(
        e.map(function (e, t) {
          return [e, t + 1];
        }),
      );
    function p(t, n, r) {
      if (!n || globalThis.Atomics == null || e.length >= c) return null;
      try {
        var a = new Int32Array(
            new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),
          ),
          i = globalThis.Atomics;
        t.postMessage({ type: s, word: a, teardownAddress: r() });
        var l = 0,
          p = 0;
        return {
          start: function (t) {
            var e;
            ((p = (e = m.get(t)) != null ? e : c),
              i.store(a, 0, d + l * u + p));
          },
          finish: function () {
            ((l = p), i.store(a, 0, l * u + p));
          },
        };
      } catch (e) {
        return (
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            2,
            "voip: failed to publish RPC diagnostics: " + String(e),
          ),
          null
        );
      }
    }
    function _(t) {
      var n;
      return t === 0 ? "none" : (n = e[t - 1]) != null ? n : "unknown";
    }
    function f(e) {
      var t = globalThis.Atomics;
      if (t == null) return "unknown";
      var n = t.load(e, 0),
        r = _(n % u),
        o = _(Math.floor(n / u) % u);
      return (n >= d ? "busy" : "idle") + "|" + r + "|" + o;
    }
    ((l.PROGRESS_MESSAGE = s),
      (l.publishRpcProgress = p),
      (l.readRpcProgress = f));
  },
  98,
);
