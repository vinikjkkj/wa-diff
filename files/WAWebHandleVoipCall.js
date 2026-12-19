__d(
  "WAWebHandleVoipCall",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebBackendApi",
    "WAWebCallUserJourneyGating",
    "WAWebCommsWapMd",
    "WAWebEnvironment",
    "WAWebGetChatRecordByAccountLid",
    "WAWebHandleVoipOfferNotice",
    "WAWebHandleVoipTransfer",
    "WAWebJidToWid",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebODS",
    "WAWebPageVisibilityRecency",
    "WAWebSchemaChat",
    "WAWebVoipAvailabilityCheckpoints",
    "WAWebVoipBackendLoadable",
    "WAWebVoipCallStateUtils",
    "WAWebVoipCalleeOfferToRingStore",
    "WAWebVoipChunkLoadFailFast",
    "WAWebVoipCleanupHealth",
    "WAWebVoipColdPathEarlyStart",
    "WAWebVoipDeferredBootLogging",
    "WAWebVoipDeferredBootStaleCalls",
    "WAWebVoipGatingUtils",
    "WAWebVoipHandleIncomingSignalingMessage",
    "WAWebVoipIncomingOfferBlockedLog",
    "WAWebVoipIncomingOfferReceivedWallClockStore",
    "WAWebVoipIncomingOfferRoute",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipInitReliabilityGates",
    "WAWebVoipLidUtils",
    "WAWebVoipLobbyVisibilityStore",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipSendGroupCallRekeyRetryReceiptJob",
    "WAWebVoipSignalingEnums",
    "WAWebVoipTabStateAtOfferStore",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWasmArtifactRecoveryEvents",
    "WAWebWidFactory",
    "cr:6324",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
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
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M = (e = n("cr:6324")) != null ? e : {},
      w = M.maybeOverrideJestE2ERelayEndpoints,
      A = "incoming";
    function F(e) {
      var t = o("WAWebVoipSignalingEnums").TYPE;
      return t[e.tag().toUpperCase()] || o("WAWebVoipSignalingEnums").TYPE.NONE;
    }
    var O = new (r("WADeprecatedWapParser"))("callParser", function (e) {
      var t, n, a, i, l, s, u;
      e.assertTag("call");
      var c = o("WAWebJidToWid").jidWithTypeToWid(e.attrJidWithType("from")),
        d = e.hasAttr("sender_lid")
          ? o("WAWebJidToWid").jidWithTypeToWid(e.attrJidWithType("sender_lid"))
          : null,
        m = e.mapFirstChild(function (e) {
          return e;
        });
      if (!m) throw r("err")("Unrecognized call stanza");
      var p = m.attrString("call-id"),
        _ = o("WAWebJidToWid").jidWithTypeToWid(
          m.attrJidWithType("call-creator"),
        ),
        f = m.hasAttr("group-jid")
          ? o("WAWebJidToWid").jidWithTypeToWid(m.attrJidWithType("group-jid"))
          : null,
        g = m.hasAttr("caller_pn")
          ? o("WAWebJidToWid").jidWithTypeToWid(m.attrJidWithType("caller_pn"))
          : null,
        h = m.maybeAttrString("username"),
        y = m.maybeAttrString("caller_country_code"),
        C = m.maybeAttrString("notify"),
        b =
          (t = m.maybeChild("group_info")) == null
            ? void 0
            : t.mapChildren(function (e) {
                var t,
                  n,
                  r =
                    (t =
                      (n = e.maybeAttrString("push_name")) != null
                        ? n
                        : e.maybeAttrString("guest_name")) != null
                      ? t
                      : null;
                return {
                  jid: o("WAWebJidToWid").jidWithTypeToWid(
                    e.attrJidWithType("jid"),
                  ),
                  user_pn: e.hasAttr("user_pn")
                    ? o("WAWebJidToWid").jidWithTypeToWid(
                        e.attrJidWithType("user_pn"),
                      )
                    : null,
                  username: e.maybeAttrString("username"),
                  push_name: r,
                  account_kind: e.maybeAttrString("account_kind"),
                  guest_name: r,
                };
              }),
        v = babelHelpers.extends(
          {
            call_id: p,
            call_creator: _,
            caller_pn: g,
            peer_jid: c,
            peer_platform: (n = e.maybeAttrString("platform")) != null ? n : "",
            peer_app_version:
              (a = e.maybeAttrString("version")) != null ? a : "0",
            is_offline: e.hasAttr("offline"),
          },
          B(m),
          {
            type: F(m),
            common: { call_id: p, peer_jid: c.toString(), type: String(F(m)) },
            group_jid: f,
            caller_username: h,
            caller_country_code: y,
            caller_push_name: C,
            isVideoCall: m.hasChild("video"),
            silence_reason:
              (i =
                (l = m.maybeChild("silence")) == null
                  ? void 0
                  : l.maybeAttrString("reason")) != null
                ? i
                : void 0,
            t:
              (s = e.maybeAttrTime("t")) != null
                ? s
                : o("WATimeUtils").castToUnixTime(0),
            e: o("WATimeUtils").castUnixTimeToMillisTime(
              (u = e.maybeAttrTime("e")) != null
                ? u
                : o("WATimeUtils").castToUnixTime(0),
            ),
            group_info_updates: b,
          },
        );
      return {
        from: c,
        senderLid: d,
        stanzaId: e.attrString("id"),
        payloadTag: m.tag(),
        message: v,
        callCreator: _,
        voipNode: m,
      };
    });
    function B(e) {
      return e.tag() === "terminate"
        ? {
            has_terminate_transaction_id: !1,
            is_call_ended: !1,
            terminate_reason: e.maybeAttrString("reason"),
          }
        : W(e);
    }
    function W(e) {
      if (e.maybeAttrString("is_call_ended") !== "1")
        return {
          has_terminate_transaction_id: !1,
          is_call_ended: !1,
          terminate_reason: null,
        };
      var t = e.maybeChild("terminate_hint");
      return t == null
        ? {
            has_terminate_transaction_id: !1,
            is_call_ended: !0,
            terminate_reason: e.maybeAttrString("terminate_reason"),
          }
        : {
            has_terminate_transaction_id: t.hasAttr("terminate_transaction_id"),
            is_call_ended: !0,
            terminate_reason: t.maybeAttrString("terminate_reason"),
          };
    }
    function q(e) {
      var t = O.parse(e);
      return t.error
        ? (o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Parsing Error: ",
                "",
              ])),
            t.error.toString(),
          ),
          null)
        : t.success;
    }
    async function U(e, t) {
      var n;
      if (!o("WAWebVoipGatingUtils").isCallingEnabled()) return !1;
      if (o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited())
        return !0;
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [deferred-boot] intent init_start trigger=",
                "",
              ])),
            A,
          );
        },
      );
      var a = self.performance.now(),
        i = await o("WAWebVoipBackendLoadable")
          .requireVoipJsBackendForCall()
          .catch(function (e) {
            throw (
              e instanceof o("WAWebVoipChunkLoadFailFast").VoipChunkLoadError ||
                o(
                  "WAWebVoipDeferredBootLogging",
                ).safelyLogVoipDeferredBootEvent(function () {
                  o("WALogger")
                    .ERROR(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [deferred-boot] intent backend_load_failed trigger=",
                          "",
                        ])),
                      A,
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("voip: backend-load-failed-on-stanza");
                }),
              e instanceof o("WAWebVoipChunkLoadFailFast").VoipChunkLoadError ||
              !V()
                ? e
                : new (o("WAWebVoipChunkLoadFailFast").VoipChunkLoadError)()
            );
          }),
        l = i.WAWebVoipInit;
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [deferred-boot] intent backend_ready trigger=",
                "",
              ])),
            A,
          );
        },
      );
      var s = !1;
      try {
        if (
          o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
        )
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent init_ready trigger=",
                      " source=concurrent_init retry_requested=false",
                    ])),
                  A,
                );
              },
            ),
            !0
          );
        if (
          (await l.initWAWebVoip(
            A,
            void 0,
            e,
            Math.round(self.performance.now() - a),
            t,
          ),
          !o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getIsVoipInited() &&
            o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.getDidVoipInitError() &&
            ((s = !0),
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent retry_requested trigger=",
                      "",
                    ])),
                  A,
                );
              },
            ),
            await l.retryWAWebVoipInitAfterFailure()),
          o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited())
        )
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent init_ready trigger=",
                      " source=intent_init retry_requested=",
                      "",
                    ])),
                  A,
                  s,
                );
              },
            ),
            !0
          );
      } catch (e) {
        return (
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent init_failed trigger=",
                      "",
                    ])),
                  A,
                )
                .sendLogs("voip: init-failed-on-stanza");
            },
          ),
          !1
        );
      }
      if (o("WAWebVoipGatingUtils").isUnsupportedBrowserForWebCalling()) {
        var b;
        return (
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [deferred-boot] intent init_terminal trigger=",
                    " result=unsupported retry_requested=",
                    "",
                  ])),
                A,
                s,
              );
            },
          ),
          o("WALogger")
            .LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: skip call stanza, unsupported browser: ",
                  "",
                ])),
              (b = o("WAWebVoipGatingUtils").getUnsupportedBrowserReason()) !=
                null
                ? b
                : "unknown",
            )
            .sendLogs("voip-call-stanza-unsupported-browser", {
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
              sampling: 0.01,
            }),
          !1
        );
      }
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [deferred-boot] intent init_terminal trigger=",
                " result=not_inited retry_requested=",
                "",
              ])),
            A,
            s,
          );
        },
      );
      var v =
        (e == null ? void 0 : e.isFreshOffer) === !0
          ? ["fresh_offer"]
          : ["non-sad", "other_stanza"];
      return (
        (n = o("WALogger").ERROR(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "voip: Failed to initialize VoIP",
            ])),
        )).tags
          .apply(n, v)
          .sendLogs("voip: init-resolved-not-inited-on-stanza"),
        !1
      );
    }
    function V() {
      return (
        navigator.onLine !== !1 &&
        o("WAWebVoipInitReliabilityGates").isVoipInitChunkFixEnabled()
      );
    }
    var H = null,
      G = !1;
    function z(e) {
      return e ? "available" : "fallback";
    }
    function j(e) {
      if (e instanceof o("WAWebVoipChunkLoadFailFast").VoipChunkLoadError)
        return "chunk_reload_required";
      throw e;
    }
    function K(e, t) {
      return {
        isCallEnded: e.is_call_ended === !0,
        isFreshOffer:
          e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
          o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e),
        isGroup: Q(e),
        isOffline: e.is_offline === !0,
        msgType: e.type,
        payloadTag: t,
        queuedMs: e.e,
      };
    }
    function Q(e) {
      return (
        o("WAWebVoipGatingUtils").isGroupCallMessage(e) ||
        e.peer_jid.isGroupCall() ||
        e.has_terminate_transaction_id === !0
      );
    }
    function X(e) {
      return (
        e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
        e.silence_reason == null &&
        o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e) &&
        o("WAWebVoipGatingUtils").isCallingEnabled() &&
        !o("WAWebVoipGatingUtils").isUnsupportedBrowserForWebCalling()
      );
    }
    function Y(e) {
      return (
        o("WAWebVoipCleanupHealth").isCleanupWorkerBlocked() &&
        e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
        o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e) &&
        o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
      );
    }
    async function J(e, t, n) {
      if ((Z(), H != null)) return { availability: "reload_required", kind: H };
      var a = e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER,
        i = o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getIsVoipStackUnresponsive(),
        l = !i && Y(e);
      if (i || l)
        return (
          a && r("WAWebODS").incr("web.call.incoming.held_stack_unresponsive"),
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger").LOG(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [deferred-boot] intent blocked trigger=",
                    " reason=stack_unresponsive",
                  ])),
                A,
              );
            },
          ),
          {
            availability: "reload_required",
            kind: "unresponsive",
            heldForCleanup: l,
          }
        );
      e.type === o("WAWebVoipSignalingEnums").TYPE.TERMINATE &&
        o("WAWebBackendApi").frontendFireAndForget(
          "finishVoipInitReloadRecovery",
          { callId: e.call_id },
        );
      var s = U(K(e, t), n).then(z, j);
      if (!a) return ne(await s);
      var u = o("WAWebBackendApi")
        .frontendSendAndReceive("startVoipInitReloadRecovery", {
          callId: e.call_id,
          canRing: o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e),
        })
        .then(
          function (e) {
            return e === "artifact_unavailable"
              ? "artifact_reload_required"
              : e === "cancelled"
                ? s
                : e === "unavailable"
                  ? "reload_required"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
          },
          function () {
            return s;
          },
        );
      try {
        var c = await Promise.race([s, u]);
        return ne(c);
      } finally {
        o("WAWebBackendApi").frontendFireAndForget(
          "finishVoipInitReloadRecovery",
          { callId: e.call_id },
        );
      }
    }
    function Z() {
      H != null &&
        (H === "artifact" ||
          o("WAWebVoipInitReliabilityGates").isVoipInitUnlatchEnabled()) &&
        o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited() &&
        te(null);
    }
    function ee() {
      G ||
        ((G = !0),
        o("WAWebVoipWasmArtifactRecoveryEvents").onVoipWasmArtifactRecovered(
          function () {
            H === "artifact" && te(null);
          },
        ));
    }
    function te(e) {
      ((H = e),
        o(
          "WAWebVoipAvailabilityCheckpoints",
        ).reportVoipBackendReloadRequirement(e));
    }
    function ne(e) {
      e: {
        if (e === "artifact_reload_required") {
          var t = o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getIsVoipInited();
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent blocked trigger=",
                      " reason=artifact_reload_required inited=",
                      "",
                    ])),
                  A,
                  t,
                );
              },
            ),
            t || (te("artifact"), ee()),
            { availability: "reload_required", kind: "artifact" }
          );
          break e;
        }
        if (e === "reload_required") {
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent blocked trigger=",
                      " reason=reload_required",
                    ])),
                  A,
                );
              },
            ),
            te("stuck"),
            { availability: "reload_required", kind: "stuck" }
          );
          break e;
        }
        if (e === "chunk_reload_required") {
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  R ||
                    (R = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] intent blocked trigger=",
                      " reason=chunk_load_failed",
                    ])),
                  A,
                );
              },
            ),
            te("chunk"),
            o("WAWebBackendApi").frontendFireAndForget(
              "markVoipChunkUnavailable",
            ),
            { availability: "reload_required", kind: "chunk" }
          );
          break e;
        }
        if (e === "available")
          return { availability: "available", kind: "none" };
        if (e === "fallback") return { availability: "fallback", kind: "none" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function re(e) {
      return (
        e === o("WAWebVoipSignalingEnums").TYPE.OFFER ||
        e === o("WAWebVoipSignalingEnums").TYPE.ENC_REKEY ||
        e === o("WAWebVoipSignalingEnums").TYPE.ACCEPT ||
        e === o("WAWebVoipSignalingEnums").TYPE.REJECT
      );
    }
    async function oe(e, t, n, a, i) {
      var l = e.call_creator,
        s = e.call_id;
      if (!i)
        return (
          o("WALogger").LOG(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "voip: ENC_REKEY received while VoIP stack is unavailable, returning NO_ACK",
              ])),
          ),
          "NO_ACK"
        );
      o("WALogger").LOG(
        E ||
          (E = babelHelpers.taggedTemplateLiteralLoose([
            "voip: received ENC_REKEY stanza from ",
            ", call_id=",
            ", stanzaId=",
            "",
          ])),
        t.toString(),
        s != null ? s : "unknown",
        n,
      );
      try {
        var u = await o(
            "WAWebVoipHandleIncomingSignalingMessage",
          ).handleVoipIncomingEncRekey(e, a),
          c = u.retryCount,
          d = u.shouldRetry;
        d
          ? (o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ENC_REKEY requires retry, retryCount=",
                  ", sending retry receipt",
                ])),
              String(c != null ? c : 0),
            ),
            await r("WAWebVoipSendGroupCallRekeyRetryReceiptJob")(n, e, c))
          : ge({
              callCreator: l,
              callId: s,
              from: t,
              stanzaId: n,
              type: o("WAWebVoipSignalingEnums").TYPE.ENC_REKEY,
            });
      } catch (e) {
        o("WALogger").ERROR(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "voip: ENC_REKEY handling failed: ",
              "",
            ])),
          e,
        );
      }
      return "NO_ACK";
    }
    async function ae(e, t, n, a, i) {
      var l = e.call_creator,
        s = e.call_id;
      switch (e.type) {
        case o("WAWebVoipSignalingEnums").TYPE.OFFER:
          if (
            (ge({
              callCreator: l,
              callId: s,
              from: t,
              stanzaId: n,
              type: e.type,
            }),
            await ie(e))
          )
            return (
              o("WALogger").LOG(
                T ||
                  (T = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: offer ",
                    " not rung, restricted chat",
                  ])),
                s,
              ),
              "NO_ACK"
            );
          if (i) {
            var u = await o("WAWebVoipBackendLoadable").requireVoipJsBackend();
            await u.WAWebHandleVoipCallOffer.handleVoipCallOffer(e, a);
          } else
            await o(
              "WAWebVoipHandleIncomingSignalingMessage",
            ).handleVoipIncomingSignalingMessage(e, a, !1);
          return "NO_ACK";
        case o("WAWebVoipSignalingEnums").TYPE.ENC_REKEY:
          return oe(e, t, n, a, i);
        case o("WAWebVoipSignalingEnums").TYPE.ACCEPT:
        case o("WAWebVoipSignalingEnums").TYPE.REJECT:
          return (
            ge({
              callCreator: l,
              callId: s,
              from: t,
              stanzaId: n,
              type: e.type,
            }),
            await o(
              "WAWebVoipHandleIncomingSignalingMessage",
            ).handleVoipIncomingSignalingMessage(e, a, i),
            "NO_ACK"
          );
        default:
          throw r("err")("Unexpected receipt-bearing call message");
      }
    }
    async function ie(e) {
      var t = e.call_creator,
        n = e.call_id,
        a = e.group_jid;
      if (o("WAWebVoipGatingUtils").isGuestViewer()) return !1;
      try {
        return a != null ? await le(a) : await se(t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: offer restriction check failed for ",
                  "",
                ])),
              n,
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    async function le(e) {
      var t = await o("WAWebSchemaChat").getChatTable().get(e.toString(), !1);
      return o("WAWebLimitSharingGatingUtils").isAcp2RestrictedSetting(
        e,
        t == null ? void 0 : t.acp2Setting,
      );
    }
    async function se(e) {
      var t = o("WAWebWidFactory").asUserWidOrThrow(e),
        n = o("WAWebLidMigrationUtils").toUserLid(t),
        r =
          n != null
            ? await o(
                "WAWebGetChatRecordByAccountLid",
              ).getChatRecordByAccountLid(n)
            : [await o("WAWebSchemaChat").getChatTable().get(t.toString(), !1)];
      return r.some(function (e) {
        return o("WAWebLimitSharingGatingUtils").isAcp2RestrictedSetting(
          t,
          e == null ? void 0 : e.acp2Setting,
        );
      });
    }
    async function ue(e) {
      var t = e.canUseVoipStack,
        n = e.from,
        a = e.message,
        i = e.node,
        l = e.payloadTag,
        s = e.stanzaId,
        u = e.voipNode;
      return re(a.type)
        ? ae(a, n, s, u, t)
        : a.type === o("WAWebVoipSignalingEnums").TYPE.OFFER_NOTICE
          ? r("WAWebEnvironment").isWindows &&
            !o("WAWebVoipGatingUtils").isWinHybridPlusEnabled()
            ? (o("WALogger").ERROR(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "handleVoipIncomingSignalingMessage: offer notice unsupported on win",
                  ])),
              ),
              "NO_ACK")
            : r("WAWebHandleVoipOfferNotice")(i)
          : (l === "transfer" && t
              ? await o("WAWebHandleVoipTransfer").handleVoipTransfer(a, u)
              : await o(
                  "WAWebVoipHandleIncomingSignalingMessage",
                ).handleVoipIncomingSignalingMessage(a, u, t),
            he({ ackString: l, from: n, stanzaId: s }));
    }
    async function ce(e) {
      var t = o("WAWebPageVisibilityRecency").snapshotPageVisibility();
      w == null || w(e);
      var n = q(e);
      if (n == null) return Promise.resolve("NO_ACK");
      var a = n.from,
        i = n.message,
        l = n.payloadTag,
        s = n.senderLid,
        u = n.stanzaId,
        c = n.voipNode,
        d = o("WAWebVoipDeferredBootStaleCalls").claimStaleCallStanza(i, l, c);
      if (
        i.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
        o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
      ) {
        var m = o("WAWebVoipGatingUtils").isGroupCallMessage(i);
        (o("WAWebVoipCalleeOfferToRingStore").recordCalleeOfferReceived(
          i.call_id,
        ),
          o(
            "WAWebVoipIncomingOfferReceivedWallClockStore",
          ).recordIncomingOfferReceivedWallClock(i.call_id),
          o("WAWebVoipTabStateAtOfferStore").recordTabStateAtOffer(
            i.call_id,
            me(i, t),
            m,
          ),
          o("WAWebVoipLobbyVisibilityStore").recordIncomingRing(i.call_id, m));
      }
      (de(i, d, t), pe(i, d, t));
      try {
        (s != null &&
          (a.isLid() &&
            o("WALogger")
              .ERROR(
                $ ||
                  ($ = babelHelpers.taggedTemplateLiteralLoose([
                    "handleCall: sender_lid in a lid call",
                  ])),
              )
              .sendLogs("lid-call-sender-lid"),
          s.isUser() &&
            (await o(
              "WAWebVoipLidUtils",
            ).attemptPersistLidMappingAndUserAttributes({
              jid: s,
              phoneNumber: a.isUser() ? a : null,
              flushImmediately: !0,
            }))),
          await o("WAWebVoipLidUtils").persistAttributesAndLidMappingsForCall(
            i,
          ));
      } catch (e) {
        o("WALogger")
          .ERROR(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose([
                "voip: identity persistence failed, continuing to dispatch",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-identity-persistence-failed", {
            sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            sampling: 0.01,
          });
      }
      return (
        o("WAWebVoipGatingUtils").isGuestViewer() &&
          i.group_info_updates != null &&
          o("WAWebBackendApi").frontendFireAndForget(
            "hydrateGuestParticipantContacts",
            {
              participants: i.group_info_updates.map(function (e) {
                return {
                  jid: e.jid,
                  pushName: e.push_name,
                  username: e.username,
                  isGuestUser:
                    o("WAWebVoipWaCallEnums").wireStringToAccountKind(
                      e.account_kind,
                    ) === o("WAWebVoipWaCallEnums").AccountKind.Guest,
                };
              }),
            },
          ),
        _e({
          arrival: t,
          callMessage: {
            from: a,
            message: i,
            node: e,
            payloadTag: l,
            stanzaId: u,
            voipNode: c,
          },
          staleCallStanza: d,
        })
      );
    }
    function de(e, t, n) {
      e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
        t == null &&
        o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e) &&
        o("WAWebVoipTabStateAtOfferStore").recordTabStateAtOfferForCall(
          e.call_id,
          me(e, n),
        );
    }
    function me(e, t) {
      return e.is_offline === !0 &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
        ? "not_connected"
        : t.visibility;
    }
    function pe(e, t, n) {
      t == null &&
        e.type === o("WAWebVoipSignalingEnums").TYPE.OFFER &&
        o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e) &&
        !Q(e) &&
        o("WAWebVoipColdPathEarlyStart").startVoipColdPathEarly("incoming", n);
    }
    async function _e(e) {
      var t = e.arrival,
        n = e.callMessage,
        r = e.staleCallStanza;
      if (r != null) return fe(r, n);
      var a = J(n.message, n.payloadTag, t),
        i = await (X(n.message)
          ? o("WAWebVoipIncomingOfferBlockedLog").watchIncomingOfferDecision(
              n.message.call_id,
              Q(n.message),
              a,
            )
          : a),
        l = i.availability;
      return l === "reload_required"
        ? (o("WALogger").LOG(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose([
                "voip: retaining call stanza until user reloads, type=",
                "",
              ])),
            n.payloadTag,
          ),
          "NO_ACK")
        : ue(
            babelHelpers.extends({}, n, { canUseVoipStack: l === "available" }),
          );
    }
    function fe(e, t) {
      var n = t.from,
        r = t.message,
        a = t.payloadTag,
        i = t.stanzaId,
        l = t.voipNode,
        s = re(r.type);
      return (
        s &&
          ge({
            callCreator: r.call_creator,
            callId: r.call_id,
            from: n,
            stanzaId: i,
            type: r.type,
          }),
        o("WAWebVoipDeferredBootStaleCalls").writeStaleCallLog(e, r, l),
        s ? "NO_ACK" : he({ ackString: a, from: n, stanzaId: i })
      );
    }
    function ge(e) {
      var t = e.callCreator,
        n = e.callId,
        r = e.from,
        a = e.stanzaId,
        i = e.type,
        l;
      switch (i) {
        case o("WAWebVoipSignalingEnums").TYPE.OFFER:
          l = o("WAWap").wap("offer", {
            "call-id": o("WAWap").CUSTOM_STRING(n),
            "call-creator": o("WAWebCommsWapMd").JID(t),
          });
          break;
        case o("WAWebVoipSignalingEnums").TYPE.ENC_REKEY:
          l = o("WAWap").wap("enc_rekey", {
            "call-id": o("WAWap").CUSTOM_STRING(n),
            "call-creator": o("WAWebCommsWapMd").JID(t),
          });
          break;
        case o("WAWebVoipSignalingEnums").TYPE.ACCEPT:
          l = o("WAWap").wap("accept", {
            "call-id": o("WAWap").CUSTOM_STRING(n),
            "call-creator": o("WAWebCommsWapMd").JID(t),
          });
          break;
        case o("WAWebVoipSignalingEnums").TYPE.REJECT:
          l = o("WAWap").wap("reject", {
            "call-id": o("WAWap").CUSTOM_STRING(n),
            "call-creator": o("WAWebCommsWapMd").JID(t),
          });
          break;
      }
      o("WADeprecatedSendIq").deprecatedCastStanza(
        o("WAWap").wap(
          "receipt",
          { to: o("WAWebCommsWapMd").JID(r), id: o("WAWap").CUSTOM_STRING(a) },
          l,
        ),
      );
    }
    function he(e) {
      var t = e.ackString,
        n = e.from,
        r = e.stanzaId;
      return o("WAWap").wap("ack", {
        to: o("WAWebCommsWapMd").JID(n),
        id: o("WAWap").CUSTOM_STRING(r),
        class: "call",
        type: o("WAWap").MAYBE_CUSTOM_STRING(t),
      });
    }
    ((l.parseCallNode = q),
      (l.canUseVoipStackForCallMessage = U),
      (l.isIncomingOfferInRestrictedChat = ie),
      (l.handleCall = ce));
  },
  98,
);
