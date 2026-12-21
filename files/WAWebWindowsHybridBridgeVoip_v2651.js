__d(
  "WAWebWindowsHybridBridgeVoip.v2651",
  [
    "WABase64",
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebODS",
    "WAWebSerializeVoipWapNode",
    "WAWebVoipBridgePhoneNumberJidBatcher",
    "WAWebWindowsHybridBridgeTrace",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = (function () {
        function t(t, n) {
          var a = this;
          ((this.$4 = new (o(
            "WAWebVoipBridgePhoneNumberJidBatcher",
          ).VoipBridgePhoneNumberJidBatcher)({
            isEnabled: function () {
              return o("WAWebABProps").getABPropConfigValue(
                "web_anr_batch_voip_pn_jid_bridge_operations",
              );
            },
            sendReply: function (t) {
              return a.$5(t);
            },
            sendReplies: function (t) {
              return a.$6(t);
            },
          })),
            (this.handleVoipReady = function () {
              var e;
              (o("WAWebBackendApi").frontendFireAndForget(
                "addStartingLogoutListener",
                function () {
                  return a.handleSignOut();
                },
              ),
                (e = a.$3) == null || e.onVoipReady());
            }),
            (this.sendSignalingXmpp = function (e) {
              var t = o("WAWebWindowsHybridBridgeTrace").traceBridgeRead(
                  { bridge: "voip", method: "handleSignalingXmppEvent" },
                  function () {
                    return {
                      callId: e.callId,
                      payload: e.payload,
                      peerJid: e.peerJid,
                    };
                  },
                ),
                n = t.callId,
                r = t.payload,
                i = t.peerJid;
              a.$15({ callId: n, payload: r, peerJid: i });
            }),
            (this.$8 = function (e) {
              var t = f(e, "signalingXmppJsonEvent");
              t != null && a.$15(t);
            }),
            (this.handleCallEvent = function (e) {
              var t = o("WAWebWindowsHybridBridgeTrace").traceBridgeRead(
                  { bridge: "voip", method: "handleVoipCallEvent" },
                  function () {
                    return {
                      eventDataJson: e.eventDataJson,
                      eventType: e.eventType,
                      userData: e.userData,
                    };
                  },
                ),
                n = t.eventDataJson,
                r = t.eventType,
                i = t.userData;
              a.$16({ eventDataJson: n, eventType: r, userData: i });
            }),
            (this.$7 = function (e) {
              var t = f(e, "voipCallEventJsonEvent");
              t != null && a.$16(t);
            }),
            (this.requestOpenChat = function (e) {
              var t;
              (t = a.$3) == null || t.onRequestOpenChat(e);
            }),
            (this.requestDeviceJidList = function (e) {
              var t;
              (t = a.$3) == null ||
                t.onRequestDeviceJidList(e).then(function (t) {
                  (r("WAWebODS").incr(
                    "web.hybrid.bridge.voip.send.handle_device_jid_list",
                  ),
                    o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                      {
                        bridge: "voip",
                        method: "handleDeviceJidList",
                        type: "async",
                      },
                      function () {
                        var n;
                        return (n = a.$1) == null
                          ? void 0
                          : n.handleDeviceJidList(e.toString(), t);
                      },
                    ));
                });
            }),
            (this.requestPhoneNumberJid = function (e) {
              var t;
              (t = a.$3) == null ||
                t.onRequestPhoneNumberJid == null ||
                t.onRequestPhoneNumberJid(e).then(function (t) {
                  return a.$4.send({ lidJid: e.toString(), phoneNumberJid: t });
                });
            }),
            (this.requestLidJid = function (e) {
              var t;
              (t = a.$3) == null ||
                t.onRequestLidJid == null ||
                t.onRequestLidJid(e).then(function (t) {
                  (r("WAWebODS").incr(
                    "web.hybrid.bridge.voip.send.handle_lid_jid",
                  ),
                    o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                      { bridge: "voip", method: "handleLidJid", type: "async" },
                      function () {
                        var n;
                        return (n = a.$1) == null
                          ? void 0
                          : n.handleLidJid(e.toString(), t);
                      },
                    ));
                });
            }),
            (this.callAgain = function (e) {
              var t = o("WAWebWindowsHybridBridgeTrace").traceBridgeRead(
                  { bridge: "voip", method: "handleCallAgainEvent" },
                  function () {
                    return { isVideoCall: e.isVideoCall, peerJid: e.peerJid };
                  },
                ),
                n = t.isVideoCall,
                r = t.peerJid;
              a.$17({ isVideoCall: n, peerJid: r });
            }),
            (this.$9 = function (e) {
              var t = f(e, "callAgainJsonEvent");
              t != null && a.$17(t);
            }),
            (this.handleLidCallerDisplayInfo = function (e) {
              var t;
              (t = a.$3) == null || t.onLidCallerDisplayInfo(e);
            }),
            (this.requestOngoingCallInfo = function () {
              var t,
                n = function (t) {
                  var e, n, r, o;
                  return a.handleOngoingCallInfo(
                    t != null,
                    (e = t == null ? void 0 : t.callId) != null ? e : "",
                    (n = t == null ? void 0 : t.isVideoCall) != null ? n : !1,
                    (r = t == null ? void 0 : t.groupJid) != null ? r : "",
                    (o = t == null ? void 0 : t.participantJids) != null
                      ? o
                      : [],
                  );
                },
                r =
                  (t = a.$3) == null || t.onRequestOngoingCallInfo == null
                    ? void 0
                    : t.onRequestOngoingCallInfo();
              if (r == null) {
                n(null);
                return;
              }
              r.then(n).catch(function (t) {
                (o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "VoipWinRTBridge: onRequestOngoingCallInfo failed",
                      ])),
                  )
                  .sendLogs("voip-ongoing-call-info-failed"),
                  n(null));
              });
            }),
            (this.requestJoinCall = function (e) {
              var t;
              (t = a.$3) == null ||
                t.onRequestJoinCall == null ||
                t.onRequestJoinCall(String(e));
            }),
            (this.$10 = function (e) {
              var t,
                n = f(e, "callTransferStartedJsonEvent");
              n != null &&
                ((t = a.$3) == null ||
                  t.onCallTransferStarted == null ||
                  t.onCallTransferStarted(n));
            }),
            (this.$11 = function (e) {
              var t,
                n = f(e, "callTransferStartFailedJsonEvent");
              n != null &&
                ((t = a.$3) == null ||
                  t.onCallTransferStartFailed == null ||
                  t.onCallTransferStartFailed(n));
            }),
            (this.$12 = function (e) {
              var t,
                n = f(e, "participantAddedJsonEvent");
              n != null &&
                ((t = a.$3) == null ||
                  t.onParticipantAdded == null ||
                  t.onParticipantAdded(n.participantJid));
            }),
            (this.$13 = function (e) {
              var t,
                n = f(e, "screeningVoicemailJsonEvent");
              n != null &&
                ((t = a.$3) == null ||
                  t.onScreeningVoicemail == null ||
                  t.onScreeningVoicemail(n));
            }),
            (this.$14 = function (e) {
              var t,
                n = f(e, "callScreeningJourneyJsonEvent");
              if (n != null) {
                var r = n.callId,
                  i = n.isAutoScreened,
                  l = _(n.step);
                if (typeof r != "string" || l == null) {
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "VoipWinRTBridge: invalid callScreeningJourney step ",
                          "",
                        ])),
                      String(n.step),
                    )
                    .sendLogs("voip-bridge-json-event-malformed");
                  return;
                }
                (t = a.$3) == null ||
                  t.onCallScreeningJourneyStep == null ||
                  t.onCallScreeningJourneyStep({
                    callId: r,
                    step: l,
                    isAutoScreened: typeof i == "boolean" ? i : void 0,
                  });
              }
            }),
            (this.$1 = t),
            (this.$2 = n),
            this.$1.addEventListener(
              "handleVoipReadyEvent",
              this.handleVoipReady,
            ),
            this.$1.addEventListener(
              "handleVoipCallEvent",
              this.handleCallEvent,
            ),
            this.$1.addEventListener("voipCallEventJsonEvent", this.$7),
            this.$1.addEventListener(
              "handleSignalingXmppEvent",
              this.sendSignalingXmpp,
            ),
            this.$1.addEventListener("signalingXmppJsonEvent", this.$8),
            this.$1.addEventListener(
              "handleRequestOpenChatEvent",
              this.requestOpenChat,
            ),
            this.$1.addEventListener(
              "handleRequestDeviceJidListEvent",
              this.requestDeviceJidList,
            ),
            this.$1.addEventListener(
              "handleRequestPhoneNumberJidEvent",
              this.requestPhoneNumberJid,
            ),
            this.$1.addEventListener(
              "handleRequestLidJidEvent",
              this.requestLidJid,
            ),
            this.$1.addEventListener("handleCallAgainEvent", this.callAgain),
            this.$1.addEventListener("callAgainJsonEvent", this.$9),
            this.$1.addEventListener(
              "handleLidCallerDisplayInfoEvent",
              this.handleLidCallerDisplayInfo,
            ),
            this.$1.addEventListener(
              "handleRequestJoinCallEvent",
              this.requestJoinCall,
            ),
            this.$1.addEventListener(
              "handleRequestOngoingCallInfoEvent",
              this.requestOngoingCallInfo,
            ),
            this.$1.addEventListener("callTransferStartedJsonEvent", this.$10),
            this.$1.addEventListener(
              "callTransferStartFailedJsonEvent",
              this.$11,
            ),
            this.$1.addEventListener("participantAddedJsonEvent", this.$12),
            this.$1.addEventListener("screeningVoicemailJsonEvent", this.$13),
            this.$1.addEventListener("callScreeningJourneyJsonEvent", this.$14),
            this.$1.subscribe(null));
        }
        var n = t.prototype;
        return (
          (n.setHandlers = function (t) {
            this.$3 = t;
          }),
          (n.cleanup = function () {
            this.$1.removeEventListener != null &&
              (this.$1.removeEventListener(
                "handleVoipReadyEvent",
                this.handleVoipReady,
              ),
              this.$1.removeEventListener(
                "handleVoipCallEvent",
                this.handleCallEvent,
              ),
              this.$1.removeEventListener(
                "handleSignalingXmppEvent",
                this.sendSignalingXmpp,
              ),
              this.$1.removeEventListener(
                "handleRequestOpenChatEvent",
                this.requestOpenChat,
              ),
              this.$1.removeEventListener(
                "handleRequestDeviceJidListEvent",
                this.requestDeviceJidList,
              ),
              this.$1.removeEventListener(
                "handleRequestPhoneNumberJidEvent",
                this.requestPhoneNumberJid,
              ),
              this.$1.removeEventListener(
                "handleRequestLidJidEvent",
                this.requestLidJid,
              ),
              this.$1.removeEventListener(
                "handleCallAgainEvent",
                this.callAgain,
              ),
              this.$1.removeEventListener(
                "handleLidCallerDisplayInfo",
                this.handleLidCallerDisplayInfo,
              ),
              this.$1.removeEventListener(
                "handleRequestJoinCallEvent",
                this.requestJoinCall,
              ),
              this.$1.removeEventListener(
                "handleRequestOngoingCallInfoEvent",
                this.requestOngoingCallInfo,
              ),
              this.$1.removeEventListener(
                "callTransferStartedJsonEvent",
                this.$10,
              ),
              this.$1.removeEventListener(
                "callTransferStartFailedJsonEvent",
                this.$11,
              ),
              this.$1.removeEventListener(
                "participantAddedJsonEvent",
                this.$12,
              ),
              this.$1.removeEventListener(
                "screeningVoicemailJsonEvent",
                this.$13,
              ),
              this.$1.removeEventListener(
                "callScreeningJourneyJsonEvent",
                this.$14,
              ));
          }),
          (n.$15 = function (t) {
            var e,
              n = t.callId,
              r = t.payload,
              a = t.peerJid,
              i = function (t) {
                return t.replace(
                  /^([^@]*)([^@][^@][^@][^@])@(.*)$/,
                  "...$2@$3",
                );
              };
            (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[VoipWinRTBridge] sendSignalingXmpp peer=",
                  " call=",
                  "",
                ])),
              i(a),
              n,
            ),
              (e = this.$3) == null || e.onSignalingXmpp(a, n, r));
          }),
          (n.$16 = function (t) {
            var e,
              n = t.eventDataJson,
              r = t.eventType,
              o = t.userData;
            (e = this.$3) == null || e.onCallEvent(r, o, n);
          }),
          (n.$5 = function (t) {
            var e = this,
              n = t.lidJid,
              a = t.phoneNumberJid;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_phone_number_jid",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "handlePhoneNumberJid",
                  type: "async",
                },
                function () {
                  var t;
                  return (t = e.$1) == null
                    ? void 0
                    : t.handlePhoneNumberJid(n, a);
                },
              ));
          }),
          (n.$6 = function (t) {
            var e = this;
            return (
              r("WAWebODS").incr(
                "web.hybrid.bridge.voip.send.handle_phone_number_jid_batch",
              ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "handlePhoneNumberJidBatch",
                  type: "async",
                },
                function () {
                  return e.$1.handlePhoneNumberJidBatch(
                    t.map(function (e) {
                      return e.lidJid;
                    }),
                    t.map(function (e) {
                      return e.phoneNumberJid;
                    }),
                  );
                },
              )
            );
          }),
          (n.$17 = function (t) {
            var e,
              n = t.isVideoCall,
              r = t.peerJid;
            (e = this.$3) == null || e.onCallAgain(r, n);
          }),
          (n.handleIncomingSignalingOffer = function (
            t,
            n,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
          ) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_incoming_signaling_offer",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "handleIncomingSignalingOffer",
                  type: "async",
                },
                function () {
                  return e.$2.handleIncomingSignalingOffer(
                    o("WAWebSerializeVoipWapNode").serializeVoipWapNode(t),
                    n,
                    a,
                    i,
                    l,
                    s,
                    u,
                    c,
                    d ? o("WABase64").encodeB64(d) : null,
                    m,
                  );
                },
              ));
          }),
          (n.handleIncomingSignalingMessage = function (t) {
            var e = this,
              n = t.msgE,
              a = t.msgOffline,
              i = t.msgPlatform,
              l = t.msgT,
              s = t.msgVersion,
              u = t.peerJid,
              c = t.tcToken,
              d = t.xmlNode;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_incoming_signaling_message",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "handleIncomingSignalingMessage",
                  type: "async",
                },
                function () {
                  return e.$2.handleIncomingSignalingMessage(
                    o("WAWebSerializeVoipWapNode").serializeVoipWapNode(d),
                    i,
                    s,
                    n,
                    l,
                    a,
                    u,
                    c ? o("WABase64").encodeB64(c) : null,
                  );
                },
              ));
          }),
          (n.handleIncomingSignalingAck = function (t) {
            var e = this,
              n = t.ackInfoError,
              a = t.ackInfoType,
              i = t.peerJid,
              l = t.tcToken,
              s = t.xmlNode;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_incoming_signaling_ack",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "handleIncomingSignalingAck",
                  type: "async",
                },
                function () {
                  return e.$2.handleIncomingSignalingAck(
                    o("WAWebSerializeVoipWapNode").serializeVoipWapNode(s),
                    n,
                    a,
                    i,
                    l ? o("WABase64").encodeB64(l) : null,
                  );
                },
              ));
          }),
          (n.handleIncomingSignalingReceipt = function (t, n, a) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_incoming_signaling_receipt",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "handleIncomingSignalingReceipt",
                  type: "async",
                },
                function () {
                  return e.$2.handleIncomingSignalingReceipt(
                    o("WAWebSerializeVoipWapNode").serializeVoipWapNode(t),
                    n,
                    a ? o("WABase64").encodeB64(a) : null,
                  );
                },
              ));
          }),
          (n.resendOfferOnDecryptionFailure = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.resend_offer_on_decryption_failure",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "resendOfferOnDecryptionFailure",
                  type: "async",
                },
                function () {
                  return e.$2.resendOfferOnDecryptionFailure(t, n);
                },
              ));
          }),
          (n.resendEncRekeyRetry = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.resend_enc_rekey_retry",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "resendEncRekeyRetry",
                  type: "async",
                },
                function () {
                  return e.$2.resendEncRekeyRetry(t, n);
                },
              ));
          }),
          (n.notifyDeviceIdentityChangedOrDeleted = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.notify_device_identity_changed_or_deleted",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "notifyDeviceIdentityChangedOrDeleted",
                  type: "async",
                },
                function () {
                  return e.$2.notifyDeviceIdentityChangedOrDeleted(t, n);
                },
              ));
          }),
          (n.handleWebViewReady = function () {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_web_view_ready",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "handleWebViewReady", type: "async" },
                function () {
                  var t;
                  return (t = e.$1) == null ? void 0 : t.handleWebViewReady();
                },
              ));
          }),
          (n.voipInit = function (t, n) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.voip_init"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "voipInit", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null ? void 0 : r.voipInit(t, n);
                },
              ));
          }),
          (n.setSelfCountryCode = function (t) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.set_self_country_code",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "setSelfCountryCode", type: "async" },
                function () {
                  var n;
                  return (n = e.$1) == null ? void 0 : n.setSelfCountryCode(t);
                },
              ));
          }),
          (n.setHideMyIp = function (t) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.set_hide_my_ip"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "setHideMyIp", type: "async" },
                function () {
                  var n;
                  return (n = e.$1) == null ? void 0 : n.setHideMyIp(t);
                },
              ));
          }),
          (n.setChatNameAndIcon = function (t, n, a) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.set_chat_name_and_icon",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "setChatNameAndIcon", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.setChatNameAndIcon(t, n, a);
                },
              ));
          }),
          (n.handleSignOut = function () {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.handle_sign_out"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "handleSignOut", type: "async" },
                function () {
                  var t;
                  return (t = e.$1) == null ? void 0 : t.handleSignOut();
                },
              ));
          }),
          (n.startCall = function (t, n, a, i, l, s, u, c, d, m, p) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.start_call"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "startCall", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.startCall(
                        t.toString({ legacy: !0 }),
                        n,
                        a,
                        i,
                        l,
                        s,
                        u,
                        c ? o("WABase64").encodeB64(c) : null,
                        d,
                        m,
                        p,
                      );
                },
              ));
          }),
          (n.startGroupCall = function (
            t,
            n,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
            _,
            f,
            g,
          ) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.start_group_call"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "startGroupCall", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.startGroupCall(
                        t,
                        n,
                        a,
                        i,
                        l,
                        s,
                        u,
                        c,
                        d,
                        m,
                        p,
                        _,
                        f,
                        g,
                      );
                },
              ));
          }),
          (n.handleDeviceJidList = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_device_jid_list",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "handleDeviceJidList",
                  type: "async",
                },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.handleDeviceJidList(t, n);
                },
              ));
          }),
          (n.previewCallLink = function (t, n, a, i, l) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.preview_call_link",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "previewCallLink", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.previewCallLink(t, n, a, i, l);
                },
              ));
          }),
          (n.previewAndJoinCallLink = function (t, n, a, i, l) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.preview_and_join_call_link",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "previewAndJoinCallLink",
                  type: "async",
                },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.previewAndJoinCallLink(t, n, a, i, l);
                },
              ));
          }),
          (n.endCall = function (t, n) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.end_call"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "endCall", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null ? void 0 : r.endCall(t, n);
                },
              ));
          }),
          (n.rejectCallWithoutCallContext = function (t, n, a, i, l, s, u) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.reject_call_without_call_context",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "rejectCallWithoutCallContext",
                  type: "async",
                },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.rejectCallWithoutCallContext(t, n, a, i, l, s, u);
                },
              ));
          }),
          (n.joinOngoingCall = function (
            t,
            n,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
            _,
            f,
            g,
            h,
            y,
            C,
          ) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.join_ongoing_call",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "joinOngoingCall", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.joinOngoingCall(
                        t,
                        n,
                        a,
                        i,
                        l,
                        s,
                        u,
                        c,
                        d,
                        m,
                        p,
                        _,
                        f,
                        g,
                        h,
                        y,
                        C != null ? C : !1,
                      );
                },
              ));
          }),
          (n.inviteToCall = function (t, n, a) {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.invite_to_call"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "inviteToCall", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null ? void 0 : r.inviteToCall(t, n, a);
                },
              ));
          }),
          (n.checkOngoingCalls = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.check_ongoing_calls",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "checkOngoingCalls", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.checkOngoingCalls(t, n);
                },
              ));
          }),
          (n.simulateNativeAnr = function (t, n) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.simulate_native_anr",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "simulateNativeAnr", type: "async" },
                function () {
                  var r;
                  return (r = e.$1) == null
                    ? void 0
                    : r.simulateNativeAnr(t, n);
                },
              ));
          }),
          (n.reportWebAnr = function () {
            var e = this;
            (r("WAWebODS").incr("web.hybrid.bridge.voip.send.report_web_anr"),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "reportWebAnr", type: "async" },
                function () {
                  var t;
                  return (t = e.$1) == null ? void 0 : t.reportWebAnr();
                },
              ));
          }),
          (n.requestCallInfo = async function () {
            var e = this;
            r("WAWebODS").incr("web.hybrid.bridge.voip.send.get_call_info");
            var t = await o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                { bridge: "voip", method: "getCallInfo", type: "async" },
                function () {
                  return e.$1.getCallInfo();
                },
              ),
              n = t.callInfoJsonBase64,
              a = t.error;
            return { callInfoJsonBase64: n, error: a };
          }),
          (n.requestObtainDevicePermissionAsync = async function (t) {
            var e = this;
            r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.request_obtain_device_permission_async",
            );
            var n = await o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "requestObtainDevicePermissionAsync",
                  type: "async",
                },
                function () {
                  return e.$1.requestObtainDevicePermissionAsync(t);
                },
              ),
              a = n.error,
              i = n.permissionGranted;
            return { error: a, permissionGranted: i };
          }),
          (n.requestDevicesCountAsync = async function (t) {
            var e = this;
            r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.get_device_count_async",
            );
            var n = await o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "getDeviceCountAsync",
                  type: "async",
                },
                function () {
                  return e.$1.getDeviceCountAsync(t);
                },
              ),
              a = n.deviceCount,
              i = n.error;
            return { error: i, deviceCount: a };
          }),
          (n.handleOngoingCallInfo = function (t, n, a, i, l) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.handle_ongoing_call_info",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "handleOngoingCallInfo",
                  type: "async",
                },
                function () {
                  var r;
                  return (r = e.$1) == null || r.handleOngoingCallInfo == null
                    ? void 0
                    : r.handleOngoingCallInfo(t, n, a, i, l);
                },
              ));
          }),
          (n.setIncomingOfferReceivedMs = function (t) {
            var e = this;
            (r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.set_incoming_offer_received_ms",
            ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voipSignaling",
                  method: "setIncomingOfferReceivedMs",
                  type: "async",
                },
                function () {
                  var n;
                  return (n = e.$2) == null ||
                    n.setIncomingOfferReceivedMs == null
                    ? void 0
                    : n.setIncomingOfferReceivedMs(t);
                },
              ));
          }),
          (n.transferCallStart = function (t) {
            var e = this,
              n = t.callId,
              a = t.hasVideo,
              i = t.peerActiveDevice,
              l = t.rootCallCreator,
              s = t.rootCallId;
            return (
              r("WAWebODS").incr(
                "web.hybrid.bridge.voip.send.transfer_call_start",
              ),
              o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                {
                  bridge: "voip",
                  method: "transferCallStartAsync",
                  type: "async",
                },
                function () {
                  return e.$1.transferCallStartAsync(s, l, i, n, a);
                },
              )
            );
          }),
          (n.openCallTransferLobby = async function (t) {
            var e = t.isVideoCall,
              n = t.peerActiveDevice,
              a = t.peerJid,
              i = t.peerName,
              l = t.rootCallCreator,
              s = t.rootCallId,
              u = this.$1;
            if (u.openCallTransferLobby == null) return !1;
            r("WAWebODS").incr(
              "web.hybrid.bridge.voip.send.open_call_transfer_lobby",
            );
            try {
              return (
                await o("WAWebWindowsHybridBridgeTrace").traceBridgeCall(
                  {
                    bridge: "voip",
                    method: "openCallTransferLobby",
                    type: "async",
                  },
                  function () {
                    return u.openCallTransferLobby == null
                      ? void 0
                      : u.openCallTransferLobby(s, l, n, a, i, e);
                  },
                ),
                !0
              );
            } catch (e) {
              return !1;
            }
          }),
          t
        );
      })(),
      p = [
        "screening_started",
        "prompt_started",
        "prompt_started_fallback_en",
        "prompt_completed",
        "prompt_failed",
        "self_timeout",
        "self_ended",
        "screening_left",
        "screening_call_ended",
      ];
    function _(e) {
      return p.find(function (t) {
        return t === e;
      });
    }
    function f(e, t) {
      var n;
      try {
        n = JSON.parse(e);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "VoipWinRTBridge: malformed ",
                  " payload",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-bridge-json-event-malformed"),
          null
        );
      }
      return n == null || typeof n != "object" || Array.isArray(n)
        ? (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "VoipWinRTBridge: ",
                  " payload is not an object",
                ])),
              t,
            )
            .sendLogs("voip-bridge-json-event-malformed"),
          null)
        : n;
    }
    l.VoipWinRTBridge_v2651 = m;
  },
  98,
);
