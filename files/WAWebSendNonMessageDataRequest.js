__d(
  "WAWebSendNonMessageDataRequest",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebApiChatCommon",
    "WAWebApiPeerMessageStore",
    "WAWebChatConstants",
    "WAWebCommsWapMd",
    "WAWebCurrentUser",
    "WAWebDBDeviceListFanout",
    "WAWebHistorySyncClearGuard",
    "WAWebLidMigrationUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNonMessageDataRequestHandlerGalaxyFlow",
    "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
    "WAWebNonMessageDataRequestLoggingUtils",
    "WAWebNonMessageDataRequestMediaHandlingUtils",
    "WAWebNonMessageDataRequestPlaceholderMessageResendUtils",
    "WAWebOutgoingPeerMsgKey",
    "WAWebProtobufMsgKeyUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebSendAppStateSyncMsgJob",
    "WAWebSendMsgCreateDeviceStanza",
    "WAWebSyncGatingUtils",
    "WAWebSyncdSnapshotRecoveryGatingUtils",
    "WAWebUserUtils",
    "WAWebWamEnumPeerDataResponseApplyResultType",
    "WAWebWidFactory",
    "err",
    "gkx",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["sendBeforeOfflineDeliveryEnd", "skipStoringMessage"],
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
      R = r("JSResourceForInteraction")(
        "WAWebOmittedHistorySyncOnDemand",
      ).__setRef("WAWebSendNonMessageDataRequest"),
      L = r("JSResourceForInteraction")(
        "WAWebOmittedConversationMetadataLookup",
      ).__setRef("WAWebSendNonMessageDataRequest"),
      E = 3e3;
    async function k(e, t, n) {
      var a = n != null ? n : {},
        i = a.sendBeforeOfflineDeliveryEnd,
        l = a.skipStoringMessage,
        d = await x(e, t);
      if (d == null) {
        if (
          (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[rdu] peer data op request object is null",
              ])),
          ),
          t.omittedHistory === !0)
        )
          throw r("err")("Could not build the omitted-chat ODHS request");
        return;
      }
      var m = await $(d, n);
      if (m == null || m.length === 0) {
        if (
          (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[rdu] peer data operation request msg is null/empty",
              ])),
          ),
          t.omittedHistory === !0)
        )
          throw r("err")(
            "Could not address the omitted-chat ODHS request to primary",
          );
        return;
      }
      var p =
        e ===
          o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
            .HISTORY_SYNC_ON_DEMAND && t.omittedHistory === !0
          ? t.chatId
          : null;
      p != null && F(p);
      var _ = p == null ? q(e) : "high_force",
        f = U(e);
      await Promise.all(
        m.map(async function (t) {
          var n = {
            msg: t,
            pushPriority: _ != null ? _ : void 0,
            privacySensitive: f != null ? f : void 0,
            sendBeforeOfflineDeliveryEnd: i,
            skipStoringMessage: l,
          };
          return p != null
            ? I(p, n)
            : (B(e, t),
              o(
                "WAWebNonMessageDataRequestLoggingUtils",
              ).logNonMessagePeerDataRequest(e, t),
              T(n));
        }),
      );
      var g = m.slice(0, 3).map(function (e) {
        return e.id.id;
      });
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "[rdu] rdu msgs built type=",
            " cnt=",
            " ids=",
            "",
          ])),
        e,
        m.length,
        g,
      );
    }
    async function I(e, t) {
      var n,
        a = t.msg,
        i =
          (n = a.peerDataOperationRequestMessage) == null ||
          (n = n.historySyncOnDemandRequest) == null
            ? void 0
            : n.chatJid;
      if (i == null)
        throw r("err")("Omitted history request has no chat identity");
      if (
        Array.from(
          o(
            "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
          ).inFlightHistorySyncOnDemandRequests.values(),
        ).includes(i)
      )
        throw r("err")("An ODHS request for this chat is already in flight");
      o(
        "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
      ).inFlightHistorySyncOnDemandRequests.set(a.id.id, i);
      var l = !1;
      try {
        await T(
          babelHelpers.extends({}, t, {
            dispatchGuard: async function (n) {
              var t = await o("WAWebApiChatCommon").getChatRecord(e);
              if (
                t == null ||
                o("WAWebChatConstants").hasStoppedHistorySync(
                  t.endOfHistoryTransferType,
                )
              )
                throw r("err")("Omitted history was closed before dispatch");
              F(e);
              var i = o("WAWebProtobufsE2E.pb")
                .Message$PeerDataOperationRequestType.HISTORY_SYNC_ON_DEMAND;
              return (
                B(i, a),
                o(
                  "WAWebNonMessageDataRequestLoggingUtils",
                ).logNonMessagePeerDataRequest(i, a),
                (l = !0),
                n()
              );
            },
          }),
        );
      } catch (e) {
        throw (
          l ||
            (o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).inFlightHistorySyncOnDemandRequests.delete(a.id.id),
            o("WAWebNonMessageDataRequestLoggingUtils").sendTimes.delete(
              a.id.id,
            ),
            t.skipStoringMessage !== !0 &&
              (await o("WAWebApiPeerMessageStore")
                .deletePeerMessage(a.id.id)
                .catch(function (e) {
                  o("WALogger").WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[rdu] could not remove an unsent history request: ",
                        "",
                      ])),
                    e,
                  );
                }))),
          e
        );
      }
    }
    async function T(t) {
      var n = t.sendBeforeOfflineDeliveryEnd,
        r = t.skipStoringMessage,
        a = babelHelpers.objectWithoutPropertiesLoose(t, e);
      if (n !== !0)
        return (
          await D(a.msg, r),
          o("WAWebSendAppStateSyncMsgJob").encryptAndSendKeyMsg(a)
        );
      var i = await o(
        "WAWebSendAppStateSyncMsgJob",
      ).encryptKeyMsgBeforeOfflineDeliveryEnd(a);
      await D(a.msg, r);
      var l = await o("WAWebSendAppStateSyncMsgJob").sendKeyMsgAndReturnAck(
        i,
        a.msg,
        a.dispatchGuard,
      );
      l.attrs.error != null &&
        (o("WALogger").WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[rdu] peer data request nacked: ",
              "",
            ])),
          String(l.attrs.error),
        ),
        await o("WAWebApiPeerMessageStore").deletePeerMessage(a.msg.id.id));
    }
    async function D(e, t) {
      (t !== !0 && (await o("WAWebApiPeerMessageStore").storePeerMessages([e])),
        o("WAWebNonMessageDataRequestLoggingUtils").sendTimes.set(
          e.id.id,
          o("WATimeUtils").unixTimeMs(),
        ));
    }
    async function x(e, t) {
      o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "[rdu] start building rdu request object, ## type: ",
            "",
          ])),
        e,
      );
      var n = {
        peerDataOperationRequestType: e,
        requestUrlPreview: [],
        requestStickerReupload: [],
        placeholderMessageResendRequest: [],
      };
      switch (e) {
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .SEND_RECENT_STICKER_BOOTSTRAP:
          break;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .WAFFLE_LINKING_NONCE_FETCH:
          break;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .CONTACT_REFRESH_REQUEST:
          break;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .UPLOAD_STICKER: {
          var r = P(t);
          if (r == null) return null;
          n.requestStickerReupload = r;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .GENERATE_LINK_PREVIEW: {
          var a = N(t);
          if (a == null) return null;
          n.requestUrlPreview = a;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .HISTORY_SYNC_ON_DEMAND: {
          var i = await A(t);
          if (i == null) return null;
          n.historySyncOnDemandRequest = i;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .PLACEHOLDER_MESSAGE_RESEND: {
          var l = O(t);
          if (l == null) return null;
          n.placeholderMessageResendRequest = l;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .FULL_HISTORY_SYNC_ON_DEMAND: {
          o("WALogger").WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "full history sync on demand not supported in web",
              ])),
          );
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .COMPANION_META_NONCE_FETCH: {
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "companion meta nonce fetch is not supported in web",
              ])),
          );
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .COMPANION_CANONICAL_USER_NONCE_FETCH:
          break;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .COMPANION_SYNCD_SNAPSHOT_FATAL_RECOVERY: {
          if (
            o(
              "WAWebSyncdSnapshotRecoveryGatingUtils",
            ).syncdSnapshotRecoveryEnabled() === !1
          )
            return (
              o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "Syncd Snapshot recovery is not enabled",
                  ])),
              ),
              null
            );
          var s = M(t);
          if (s == null) return null;
          n.syncdCollectionFatalRecoveryRequest = s;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .HISTORY_SYNC_CHUNK_RETRY: {
          o("WALogger").WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "history sync chunk retry is not supported in web",
              ])),
          );
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .RECENT_CONVERSATIONS_ON_DEMAND_REQUEST: {
          var u = w(t);
          if (u == null) return null;
          n.recentConversationsOnDemandRequest = u;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .GALAXY_FLOW_ACTION: {
          var c = o(
            "WAWebNonMessageDataRequestHandlerGalaxyFlow",
          ).buildGalaxyFlowDataOperationRequest(t);
          if (c == null) return null;
          n.galaxyFlowAction = c;
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .BUSINESS_BROADCAST_INSIGHTS_DELIVERED_TO: {
          t.bizBroadcastInsightsContactListRequest != null &&
            (n.bizBroadcastInsightsContactListRequest =
              t.bizBroadcastInsightsContactListRequest);
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .BUSINESS_BROADCAST_INSIGHTS_REFRESH: {
          t.bizBroadcastInsightsRefreshRequest != null &&
            (n.bizBroadcastInsightsRefreshRequest =
              t.bizBroadcastInsightsRefreshRequest);
          break;
        }
      }
      return n;
    }
    async function $(e, t) {
      var n = t != null ? t : {},
        a = n.fanout,
        i = n.msgId;
      if (a) {
        var l = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
          s = { wids: [l] },
          u = await o("WAWebDBDeviceListFanout").getFanOutList(s),
          c = await Promise.all(
            u.map(function (e) {
              return r("WAWebMsgKey").newId();
            }),
          );
        return u.map(function (t, n) {
          return {
            id: o("WAWebOutgoingPeerMsgKey").buildOutgoingPeerMsgKey(c[n]),
            to: t,
            type: "protocol",
            subtype: "peer_data_operation_request_message",
            kind: o("WAWebMsgType").MsgKind.PeerMessage,
            peerDataOperationRequestMessage: e,
          };
        });
      }
      var d = o("WAWebOutgoingPeerMsgKey").buildOutgoingPeerMsgKey(
        i != null ? i : await r("WAWebMsgKey").newId(),
      );
      return [
        {
          id: d,
          to: o("WAWebUserUtils").getMyPrimaryForOutgoingPeerMessage(),
          type: "protocol",
          subtype: "peer_data_operation_request_message",
          kind: o("WAWebMsgType").MsgKind.PeerMessage,
          peerDataOperationRequestMessage: e,
        },
      ];
    }
    function P(e) {
      var t,
        n = e.fileSha256Arr,
        r =
          n == null ||
          (t = n.filter(function (e) {
            return !o(
              "WAWebNonMessageDataRequestMediaHandlingUtils",
            ).inFlightStickerRequests.has(e);
          })) == null
            ? void 0
            : t.map(function (e) {
                return (
                  W({
                    inFlightRequests: o(
                      "WAWebNonMessageDataRequestMediaHandlingUtils",
                    ).inFlightStickerRequests,
                    key: e,
                    requestType: o("WAWebProtobufsE2E.pb")
                      .Message$PeerDataOperationRequestType.UPLOAD_STICKER,
                  }),
                  { fileSha256: e }
                );
              });
      return (r == null ? void 0 : r.length) === 0 ? null : r;
    }
    function N(e) {
      var t = e.urls;
      return t == null
        ? void 0
        : t.map(function (t) {
            return { url: t, includeHqThumbnail: e.includeHqThumbnail };
          });
    }
    function M(e) {
      return {
        collectionName: r("nullthrows")(e.collectionName),
        timestamp: e.timestamp,
      };
    }
    function w(e) {
      var t = e.conversationCount,
        n = e.messagesPerConversation;
      return t == null || n == null || t <= 0 || n <= 0
        ? null
        : { conversationCount: t, messagesPerConversation: n };
    }
    async function A(e) {
      var t,
        n,
        a,
        i,
        l = e.omittedHistory === !0;
      if (
        !(l
          ? o("WAWebABProps").getABPropConfigValue(
              "md_omitted_conversation_metadata_enabled",
            ) && (await R.load()).isOmittedHistorySyncOnDemandEnabled()
          : o("WAWebSyncGatingUtils").isHistorySyncOnDemandEnabled())
      ) {
        if (l) throw r("err")("Omitted-chat ODHS is disabled or unsupported");
        return null;
      }
      if (
        o("WAWebNonMessageDataRequestHistorySyncOnDemandUtils")
          .historySyncOnDemandRequestsFailureRecord.disableRequestSending
      ) {
        if (
          (o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[rdu] history sync on demand disabled: too many failures",
              ])),
          ),
          l)
        )
          throw r("err")(
            "ODHS requests are temporarily disabled after failures",
          );
        return null;
      }
      var s = e.chatId;
      if (s == null) return null;
      l && F(s);
      var u = await o("WAWebApiChatCommon").getChatRecord(s),
        c =
          l && u != null
            ? await (await L.load()).getOmittedMetadataIdentityForChat(u)
            : null,
        d = l ? await (await R.load()).getOmittedHistorySyncAnchor(s) : null;
      if (
        l &&
        (c == null ||
          o("WAWebChatConstants").hasStoppedHistorySync(
            u == null ? void 0 : u.endOfHistoryTransferType,
          ))
      )
        throw r("err")(
          "Omitted ODHS requires current metadata and an uncleared chat",
        );
      var m =
          (t = c == null ? void 0 : c.historyId) != null
            ? t
            : u == null
              ? void 0
              : u.historyChatId,
        p =
          m != null
            ? o("WAWebWidFactory").createWid(m).toJid()
            : o("WAWebCommsWapMd").CHAT_JID(s).toString();
      if (
        new Set(
          o(
            "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
          ).inFlightHistorySyncOnDemandRequests.values(),
        ).has(p)
      ) {
        if (
          (o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[rdu] drop history sync on demand request as it's in flight",
              ])),
          ),
          l)
        )
          throw r("err")("An ODHS request for this chat is already in flight");
        return null;
      }
      var _ = l
          ? null
          : await o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).getOldestMsgInChatFromDB(s),
        f = await o("WAWebABProps").getABPropConfigValue(
          "history_sync_on_demand_message_count",
        );
      if (l && f <= 0)
        throw r("err")("Omitted ODHS requires a positive message count");
      return {
        chatJid: p,
        oldestMsgId:
          (n = d == null ? void 0 : d.id.id) != null
            ? n
            : _ == null
              ? void 0
              : _.id.id,
        oldestMsgFromMe:
          (a = d == null ? void 0 : d.id.fromMe) != null
            ? a
            : _ == null
              ? void 0
              : _.id.fromMe,
        onDemandMsgCount: f,
        oldestMsgTimestampMs:
          (i = d == null ? void 0 : d.timestampMs) != null
            ? i
            : (_ == null ? void 0 : _.t) != null
              ? _.t * 1e3
              : void 0,
        supportInlineResponse: !0,
      };
    }
    function F(e) {
      if (
        o("WAWebHistorySyncClearGuard").isLocalHistoryClearPending(e.toString())
      )
        throw r("err")(
          "Cannot request omitted history while clear is in progress",
        );
    }
    function O(e) {
      var t = e.msgKeys;
      return t == null || t.length === 0
        ? null
        : (o("WAWebCurrentUser").isEmployee() &&
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[rdu] send placeholder message backfill request for ",
                  "",
                ])),
              t.map(function (e) {
                return e.toString();
              }),
            ),
          t
            .filter(function (e) {
              return !o(
                "WAWebNonMessageDataRequestPlaceholderMessageResendUtils",
              ).inFlightPlaceholderResendRequests.has(e.id);
            })
            .map(function (e) {
              W({
                inFlightRequests: o(
                  "WAWebNonMessageDataRequestPlaceholderMessageResendUtils",
                ).inFlightPlaceholderResendRequests,
                key: e.id,
                requestType: o("WAWebProtobufsE2E.pb")
                  .Message$PeerDataOperationRequestType
                  .PLACEHOLDER_MESSAGE_RESEND,
              });
              var t = e.remote.isRegularUser()
                  ? o("WAWebLidMigrationUtils").toUserLid(e.remote)
                  : null,
                n = e.remote.isRegularUser()
                  ? new (r("WAWebMsgKey"))({
                      id: e.id,
                      fromMe: e.fromMe,
                      remote: t != null ? t : e.remote,
                    })
                  : e;
              return {
                messageKey: o("WAWebProtobufMsgKeyUtils").msgKeyToProtobuf(n),
              };
            }));
    }
    function B(e, t) {
      switch (e) {
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .UPLOAD_STICKER: {
          var n,
            a =
              (n = t.peerDataOperationRequestMessage) == null
                ? void 0
                : n.requestStickerReupload;
          a != null &&
            a.forEach(function (e) {
              var t = e.fileSha256;
              if (t != null) {
                var n;
                (o(
                  "WAWebNonMessageDataRequestMediaHandlingUtils",
                ).inFlightStickerRequests.add(t),
                  o(
                    "WAWebNonMessageDataRequestMediaHandlingUtils",
                  ).mediaReuploadRequestCountMap.set(
                    t,
                    ((n = o(
                      "WAWebNonMessageDataRequestMediaHandlingUtils",
                    ).mediaReuploadRequestCountMap.get(t)) != null
                      ? n
                      : 0) + 1,
                  ));
              }
            });
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .HISTORY_SYNC_ON_DEMAND: {
          var i,
            l =
              (i = t.peerDataOperationRequestMessage) == null
                ? void 0
                : i.historySyncOnDemandRequest;
          if (l != null) {
            var s,
              u = (s = l.chatJid) != null ? s : "";
            o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).inFlightHistorySyncOnDemandRequests.set(t.id.id, u);
            var c = o("WAWebABProps").getABPropConfigValue(
                "history_sync_on_demand_timeout_ms",
              ),
              d = function () {
                var e = r("gkx")("26258") ? "" : t.id.id;
                (o("WALogger").LOG(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "[rdu] history sync on demand timeout key=",
                      "",
                    ])),
                  e,
                ),
                  o(
                    "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
                  ).handleHistorySyncOnDemandFailure(u),
                  o(
                    "WAWebNonMessageDataRequestLoggingUtils",
                  ).logHistorySyncOnDemandResponse(
                    o("WAWebWamEnumPeerDataResponseApplyResultType")
                      .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.REQUEST_TIMEOUT,
                    t.id.id,
                  ));
              };
            W({
              inFlightRequests: o(
                "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
              ).inFlightHistorySyncOnDemandRequests,
              key: t.id.id,
              requestTimeoutMs: c,
              requestType: o("WAWebProtobufsE2E.pb")
                .Message$PeerDataOperationRequestType.HISTORY_SYNC_ON_DEMAND,
              timeoutHandling: d,
            });
          }
          break;
        }
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .PLACEHOLDER_MESSAGE_RESEND: {
          var m,
            p =
              (m = t.peerDataOperationRequestMessage) == null
                ? void 0
                : m.placeholderMessageResendRequest;
          p != null &&
            p.forEach(function (e) {
              var t,
                n = (t = e.messageKey) == null ? void 0 : t.id;
              n != null &&
                o(
                  "WAWebNonMessageDataRequestPlaceholderMessageResendUtils",
                ).inFlightPlaceholderResendRequests.add(n);
            });
          break;
        }
        default:
          break;
      }
    }
    function W(e) {
      var t = e.inFlightRequests,
        n = e.key,
        a = e.requestTimeoutMs,
        i = a === void 0 ? E : a,
        l = e.requestType,
        s = e.timeoutHandling;
      new (o("WAShiftTimer").ShiftTimer)(function () {
        if (t.has(n)) {
          var e = r("gkx")("26258") ? "" : n;
          (o("WALogger").LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "[rdu] clean req key=",
                " type=",
                "",
              ])),
            e,
            l,
          ),
            t.delete(n),
            s == null || s());
        }
      }).onOrAfter(i);
    }
    function q(e) {
      switch (e) {
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .GENERATE_LINK_PREVIEW:
          return o("WAWebSyncGatingUtils").isWebLinkPreviewNseSupportEnabled()
            ? "high_force"
            : null;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .PLACEHOLDER_MESSAGE_RESEND:
          return o(
            "WAWebSyncGatingUtils",
          ).isMessagePlaceholderResendNseSupportEnabled()
            ? "high_force"
            : null;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .HISTORY_SYNC_ON_DEMAND:
          return o("WAWebSyncGatingUtils").isHistorySyncOnDemandEnabled()
            ? "high_force"
            : null;
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .COMPANION_CANONICAL_USER_NONCE_FETCH:
        case o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
          .RECENT_CONVERSATIONS_ON_DEMAND_REQUEST:
          return "high_force";
        default:
          return null;
      }
    }
    function U(e) {
      if (
        e ===
          o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
            .RECENT_CONVERSATIONS_ON_DEMAND_REQUEST ||
        (!r("justknobx")._("4199") &&
          e ===
            o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
              .HISTORY_SYNC_ON_DEMAND)
      )
        return o("WAWebSendMsgCreateDeviceStanza").PrivacySensitiveType
          .OnDemand;
    }
    l.sendPeerDataOperationRequest = k;
  },
  98,
);
