__d(
  "WAWebDBProcessEditProtocolMsgs",
  [
    "$InternalEnum",
    "WAAckLevel",
    "WALogger",
    "WATimeUtils",
    "WAWeb-dexie",
    "WAWebAddonQueryUtils",
    "WAWebApiChatUnreadMention",
    "WAWebBackendApi",
    "WAWebBotEditSignatureMetadata",
    "WAWebCoexV2MessageAckProjection",
    "WAWebDBMarkFutureproofMessagesReparsed",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebDBMsgUtils",
    "WAWebDBReadReceiptOriginBindings",
    "WAWebDBReportingTokenUtils",
    "WAWebDBStoreMessageOrphans",
    "WAWebDBStoreNewsletterEncryptedMsgs",
    "WAWebDBThreadMetadataBulkHelper",
    "WAWebGroupAgentRichResponseLinkIndex",
    "WAWebHandleMsgValidate",
    "WAWebLidMigrationUtils",
    "WAWebMaibaAiHubSettledProgressEdit",
    "WAWebMessageEditBotGroupMetadata",
    "WAWebMessageEditGatingUtils",
    "WAWebMessageEditUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgGetters",
    "WAWebMsgKeyUtils",
    "WAWebMsgStoreExtensions",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebThreadMetadataBulkJob",
    "WAWebThreadMsgUtils",
    "WAWebUserUtils",
    "WAWebWid",
    "compactMap",
    "cr:375",
    "justknobx",
    "nullthrows",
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
      f = (e = n("cr:375")) != null ? e : {},
      g = f.ftsLightClient,
      h = n("$InternalEnum").Mirrored(["Added", "Removed"]);
    async function y(e, t) {
      var n = await C(e, t),
        r = n.latestMessageEdits;
      return r;
    }
    async function C(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.messageWriter,
        i = n.reparsing,
        l = i === void 0 ? !1 : i,
        s = n.useArrivalTime,
        u = s === void 0 ? !1 : s;
      if (e.length === 0)
        return {
          latestMessageEdits: [],
          processedProtocolMsgs: [],
          consumedProtocolMsgs: [],
        };
      var c = await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey(
          r("compactMap")(e, function (e) {
            return e.protocolMessageKey;
          }),
        ),
        d = await Promise.all(
          v(e, c).map(
            o("WAWebMessageEditBotGroupMetadata").addOwnEditBotGroupMetadata,
          ),
        ),
        m = [],
        p = [],
        _ = [];
      d.sort(function (e, t) {
        return (
          r("nullthrows")(t.latestEditSenderTimestampMs) -
          r("nullthrows")(e.latestEditSenderTimestampMs)
        );
      });
      for (var f of d) {
        var g = f.protocolMessageKey && c.get(f.protocolMessageKey.toString());
        if (!g || S(g.type)) m.push($({ editMsg: f, useArrivalTime: u }));
        else {
          var h = o(
            "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
          ).msgProcessReporter.startMarker(
            o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
              .msgProcessReporter.stage.ProcessReportingTokenInfo,
          );
          (await o(
            "WAWebHandleMsgValidate",
          ).validateAndProcessReportingTokenInfo({
            messageWriter: a,
            renderableMsgs: [f],
          }),
            h == null || h(),
            p.push(
              P(g, f, {
                clientReceivedTsMillis: x({ editMsg: f, useArrivalTime: u }),
                sameBatchEdits: { editsNewestFirst: d, parentMsgsByKey: c },
              }),
            ),
            o("WAWebThreadMsgUtils").isThreadMsg(f) && _.push(f));
        }
      }
      await R(m);
      var y = p.filter(function (e) {
        return e.isLatest;
      });
      return (
        await b(p, y, { isReparsing: l }),
        l &&
          (await o(
            "WAWebDBMarkFutureproofMessagesReparsed",
          ).markFutureproofMessagesReparsed(
            e.map(function (e) {
              return e.id.toString();
            }),
          )),
        await o(
          "WAWebDBThreadMetadataBulkHelper",
        ).persistNewMessagesThreadMetadataInBulk(_),
        await o(
          "WAWebCoexV2MessageAckProjection",
        ).reconcileCoexV2ReceiptAcksAfterMessagePersisted(
          y.map(function (e) {
            var t = e.protocolMsg;
            return t;
          }),
          Promise.resolve(),
          null,
        ),
        {
          latestMessageEdits: y,
          processedProtocolMsgs: d,
          consumedProtocolMsgs: p.map(function (e) {
            return e.protocolMsg;
          }),
        }
      );
    }
    async function b(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.isReparsing,
        i = a === void 0 ? !1 : a;
      (e.length &&
        (await L(e),
        o("WAWebMsgStoreExtensions").handleCommittedMessageEdits(e, {
          isReparsing: i,
        }),
        o("WAWebMessageEditBotGroupMetadata").updateBotGroupGossipCache(e),
        k(
          e
            .filter(function (e) {
              return e.isLatest && E(e.parentMsg);
            })
            .map(function (e) {
              return e.parentMsg;
            }),
        ),
        await O(e),
        await o("WAWebMsgStoreExtensions").handleStoredMessageEdits(e)),
        t.length &&
          o("WAWebBackendApi").frontendFireAndForget(
            "updateEditedMessagesAction",
            { messageEdits: t },
          ));
    }
    function v(e, t) {
      var n = [],
        a = [],
        i = [],
        l = [],
        _ = [],
        f = [],
        g = e.filter(function (e) {
          var s = e.protocolMessageKey;
          if (!s) return (n.length < 3 && n.push(e.id.toString()), !1);
          var u = t.get(s.toString());
          if (u) {
            var c =
              o("WAWebMessageEditUtils").msgTypeSupportsEditing(u.type) ||
              S(u.type);
            if (!c)
              return (
                a.length < 3 && a.push({ id: u.id.toString(), type: u.type }),
                !1
              );
            if (u.isForwarded === !0)
              return (i.length < 3 && i.push(u.id.toString()), !1);
            var d = r("nullthrows")(u.t),
              m = r("nullthrows")(e.t),
              p =
                o("WAWebMessageEditUtils").isParentWithinEditProcessingWindow({
                  parentTsInSeconds: d,
                  editTsInSeconds: m,
                  msgKey: u.id,
                }) ||
                o("WAWebMessageEditUtils").isMessageYourselfEditExempt({
                  msgKey: u.id,
                  msgType: u.type,
                }) ||
                o(
                  "WAWebMessageEditUtils",
                ).shouldDeferMessageYourselfEditWindowCheck({
                  msgKey: u.id,
                  msgType: u.type,
                });
            if (!p) return (l.length < 3 && l.push(u.id.toString()), !1);
            var g = o("WAWebMsgGetters").getSender(u),
              h = o("WAWebMsgGetters").getSender(e);
            if (
              !o("WAWebMsgGetters").getIsNewsletterMsg(u) &&
              (!g ||
                !h ||
                !r("WAWebWid").equals.apply(
                  r("WAWebWid"),
                  o("WAWebLidMigrationUtils").toCommonAddressingMode(g, h),
                ))
            )
              return (_.length < 3 && _.push(u.id.toString()), !1);
          }
          return e.latestEditSenderTimestampMs == null
            ? (f.length < 3 && f.push(e.id.toString()), !1)
            : !0;
        });
      return (
        n.length > 0 &&
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] ",
                  " protocol msgs missing original msg key => ",
                  "",
                ])),
              n.length,
              n,
            )
            .sendLogs("message-edit-missing-original-msg-key"),
        a.length > 0 &&
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] ",
                  " msgs have unsupported type => ",
                  "",
                ])),
              a.length,
              a.map(function (e) {
                return e.id + ":" + e.type;
              }),
            )
            .sendLogs("message-edit-unsupported-msg-type"),
        i.length > 0 &&
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] ",
                  " forwarded msgs cannot be edited => ",
                  "",
                ])),
              i.length,
              i,
            )
            .sendLogs("message-edit-forwarded-message"),
        l.length > 0 &&
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[message-edit] ",
                " msgs exceeded edit window => ",
                "",
              ])),
            l.length,
            l,
          ),
        _.length > 0 &&
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] ",
                  " senders are not the parent msg sender => ",
                  "",
                ])),
              _.length,
              _,
            )
            .sendLogs("message-edit-sender-mismatch"),
        f.length > 0 &&
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] ",
                  " msgs missing sender timestamp => ",
                  "",
                ])),
              f.length,
              f,
            )
            .sendLogs("message-edit-missing-timestamp"),
        g
      );
    }
    function S(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT ||
        (e === o("WAWebMsgType").MSG_TYPE.QUARANTINED &&
          r("justknobx")._("572"))
      );
    }
    async function R(e) {
      e.length &&
        (await o("WAWebDBStoreMessageOrphans").storeMessageOrphans(
          e,
          function (e) {
            return e.protocolMessageKey;
          },
          { storeReportingInfo: !0 },
        ));
    }
    async function L(e) {
      if (e.length) {
        var t = [],
          n = [];
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["message", "chat", "thread-metadata"],
            async function (r) {
              var a = r[0],
                i = r[1],
                l = r[2];
              await o("WAWebBotEditSignatureMetadata").keepStoredBotSignatures({
                messageEdits: e,
                readStoredMsgs: function (t) {
                  return a.bulkGet(t);
                },
              });
              var s = [],
                u = new Set(),
                c = new Map();
              e.forEach(function (e) {
                var r,
                  a,
                  i = e.editedMsgData,
                  l = e.isLatest,
                  d = e.parentMsg,
                  m = e.protocolMsg;
                if (l) {
                  if (
                    (s.push(babelHelpers.extends({}, d, i)),
                    !o("WAWebMsgGetters").getIsSentByMe(m))
                  ) {
                    var p = d.id.remote.toString();
                    u.add(p);
                    var _ = o("WAWebDBMessageUtils").getThreadIdsFromMessage(d);
                    for (var f of _) c.set(f.toString(), f);
                  }
                  (t.push(d.id.toString()),
                    n.push([
                      d.id,
                      (r =
                        (a = i.latestEditMsgKey) == null
                          ? void 0
                          : a.id.toString()) != null
                        ? r
                        : "",
                    ]));
                }
              });
              var d = [];
              if (s.length) {
                var m = await a.bulkGet(
                  s.map(function (e) {
                    return e.id.toString();
                  }),
                  !1,
                );
                d.push(
                  a.bulkCreateOrMerge(
                    s.map(function (e, t) {
                      return W(B(e), m[t]);
                    }),
                  ),
                );
              }
              if (u.size || c.size) {
                var p = o("WATimeUtils").unixTimeMs();
                if (u.size) {
                  var f = Array.from(u, function (e) {
                    return { id: e, unreadEditTimestampMs: p };
                  });
                  (o("WALogger")
                    .LOG(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "storeMessageEdits: bulkCreateOrMerge",
                        ])),
                    )
                    .tags("missing-lid"),
                    d.push(i.bulkCreateOrMerge(f)));
                }
                if (c.size) {
                  var g = Array.from(c.values(), function (e) {
                    return { threadId: e, unreadEditTimestampMs: p };
                  });
                  d.push(
                    o(
                      "WAWebThreadMetadataBulkJob",
                    ).bulkUpdateThreadUnreadEditTimestampWithTable(l, g),
                  );
                }
              }
              await Promise.all(d);
            },
            "storeMessageEdits",
          ),
          o(
            "WAWebDBReportingTokenUtils",
          ).handleReportingInfosUpdateOnMessageEdit(n));
      }
    }
    function E(e) {
      return (
        !o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        o(
          "WAWebDBStoreNewsletterEncryptedMsgs",
        ).shouldIndexNewsletterMsgForSearch(e)
      );
    }
    function k(e) {
      if (e.length) {
        var t = Array.from(
          new Set(
            e.map(function (e) {
              return String(r("nullthrows")(e.rowId));
            }),
          ),
        );
        (g == null || g.purge(t).catch(r("WAWebNoop")),
          r("WAWeb-dexie").ignoreTransaction(async function () {
            (await (g == null ? void 0 : g.addToIndexingTable(t)),
              g == null || g.index().catch(r("WAWebNoop")));
          }));
      }
    }
    function I(e, t) {
      return (
        (o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
          !o("WAWebUserUtils").isMeAccount(t.from)) ||
        e.type === o("WAWebMsgType").MSG_TYPE.EVENT_CREATION ||
        e.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION ||
        o("WAWebMessageEditGatingUtils").isCrossDeviceMessageEditingEnabled() ||
        (t.local !== !0 &&
          o("WAWebMessageEditUtils").isMessageYourselfEditExempt({
            msgKey: e.id,
            msgType: e.type,
          }))
      );
    }
    function T(e, t) {
      if (o("WAWebMsgGetters").getIsSentByMe(e))
        return e.local === !0
          ? I(e, t)
            ? o("WAAckLevel").ACK.SENT
            : o("WAAckLevel").ACK.CLOCK
          : o("WAWebMsgKeyUtils").isNoteToSelf(e.id)
            ? o("WAAckLevel").ACK.READ
            : o("WAAckLevel").ACK.SENT;
    }
    var D = new Map();
    function x(e) {
      var t,
        n = e.editMsg,
        r = e.useArrivalTime;
      return r && (t = n.clientReceivedTsMillis) != null ? t : null;
    }
    function $(e) {
      var t = e.editMsg,
        n = e.useArrivalTime;
      return n
        ? t
        : babelHelpers.extends({}, t, { clientReceivedTsMillis: null });
    }
    function P(e, t, n) {
      var a,
        i,
        l = n === void 0 ? {} : n,
        s = l.clientReceivedTsMillis,
        u = l.sameBatchEdits,
        c = r("nullthrows")(
          o("WAWebMessageEditUtils").getMsgEditType(e.type),
          "Unsupported message type for edits",
        ),
        d = F(e, t, c, u);
      o("WAWebMsgGetters").getIsSentByMe(e) &&
        t.count != null &&
        (d.count = t.count);
      var m =
          (a =
            (i = D.get(e.id.toString())) != null
              ? i
              : e.latestEditSenderTimestampMs) != null
            ? a
            : 0,
        p = r("nullthrows")(t.latestEditSenderTimestampMs),
        _ = p >= m;
      if (
        (p >= m &&
          o("WAWebMessageEditBotGroupMetadata").applyEditedBotGroupMetadata(
            d,
            e,
            t,
          ),
        c === o("WAWebMessageEditUtils").MsgEditType.EventEdit)
      ) {
        var f = !!e.isEventCanceled,
          g = !!t.isEventCanceled;
        !f && g ? (_ = !0) : f && !g && (_ = !1);
      }
      _ && D.set(e.id.toString(), p);
      var y;
      if (
        c !== o("WAWebMessageEditUtils").MsgEditType.EventEdit &&
        !o("WAWebMsgGetters").getIsSentByMe(e)
      ) {
        var C = o("WAWebMsgGetters").getHasMentionOfMe(e),
          b = o("WAWebMsgGetters").getHasMentionOfMe(
            babelHelpers.extends({}, e, d),
          );
        C && !b ? (y = h.Removed) : !C && b && (y = h.Added);
      }
      if (
        ((o("WAWebMsgGetters").getIsMetaBotResponse(e) ||
          o("WAWebMsgGetters").getIsBizBot1pMessage(e) ||
          e.botEditType != null) &&
          ((d.botEditType = t.botEditType),
          (d.botEditTargetId = t.botEditTargetId)),
        N(e, t, d),
        o("WAWebMsgGetters").getGroupHistoryBundleMessageKey(e))
      ) {
        var v = o("WAWebMsgGetters").getGroupHistoryIndividualMessageInfo(e);
        v != null &&
          (d.groupHistoryIndividualMessageInfo = babelHelpers.extends({}, v, {
            isEditedAfterReceivedAsHistory: !0,
          }));
      }
      return {
        parentMsg: e,
        protocolMsg: t,
        editedMsgData: d,
        clientReceivedTsMillis: s,
        isLatest: _,
        mentionOfMe: y,
      };
    }
    function N(e, t, n) {
      var r = o(
        "WAWebMaibaAiHubSettledProgressEdit",
      ).getMaibaAiHubSettledProgressEditViewMode(e, t);
      r != null && (n.viewMode = r);
    }
    function M(e) {
      return babelHelpers.extends(
        { aiThreadInfo: e.aiThreadInfo },
        e.botResponseId != null ? { botResponseId: e.botResponseId } : null,
        {
          botPluginSearchUrl: e.botPluginSearchUrl,
          botPluginSearchProvider: e.botPluginSearchProvider,
          botPluginReferenceIndex: e.botPluginReferenceIndex,
          botPluginType: e.botPluginType,
          botPluginMaybeParent: e.botPluginMaybeParent,
          botReelPluginThumbnailCdnUrl: e.botReelPluginThumbnailCdnUrl,
          botPluginSearchQuery: e.botPluginSearchQuery,
          botMessageDisclaimerText: e.botMessageDisclaimerText,
        },
      );
    }
    function w(e) {
      var t;
      return {
        deprecatedMms3Url: e.deprecatedMms3Url,
        directPath: e.directPath,
        staticUrl: e.staticUrl,
        qrUrl: e.qrUrl,
        mimetype: e.mimetype,
        caption: e.caption,
        filehash: e.filehash,
        encFilehash: e.encFilehash,
        size: e.size,
        height: e.height,
        width: e.width,
        mediaKey: e.mediaKey,
        mediaKeyTimestamp: e.mediaKeyTimestamp,
        interactiveAnnotations: e.interactiveAnnotations,
        scanLengths: (t = e.scanLengths) != null ? t : [],
        scansSidecar: e.scansSidecar,
        isViewOnce: e.isViewOnce,
        thumbnailDirectPath: e.thumbnailDirectPath,
        thumbnailSha256: e.thumbnailSha256,
        thumbnailEncSha256: e.thumbnailEncSha256,
        body: r("nullthrows")(e.body),
        type: "image",
        kind: "image",
      };
    }
    function A(e) {
      return {
        deprecatedMms3Url: e.deprecatedMms3Url,
        directPath: e.directPath,
        staticUrl: e.staticUrl,
        mimetype: e.mimetype,
        caption: e.caption,
        filehash: e.filehash,
        encFilehash: e.encFilehash,
        size: e.size,
        height: e.height,
        width: e.width,
        mediaKey: e.mediaKey,
        mediaKeyTimestamp: e.mediaKeyTimestamp,
        body: r("nullthrows")(e.body),
        interactiveAnnotations: e.interactiveAnnotations,
        isViewOnce: e.isViewOnce,
        thumbnailDirectPath: e.thumbnailDirectPath,
        thumbnailSha256: e.thumbnailSha256,
        thumbnailEncSha256: e.thumbnailEncSha256,
        isGif: e.isGif,
        gifAttribution: e.gifAttribution,
        accessibilityLabel: e.accessibilityLabel,
        duration: e.duration,
        streamingSidecar: e.streamingSidecar,
        type: "video",
        kind: "video",
      };
    }
    function F(e, t, n, r) {
      var a = babelHelpers.extends(
        {
          latestEditMsgKey: t.latestEditMsgKey,
          latestEditSenderTimestampMs: t.latestEditSenderTimestampMs,
          errorCode: t.errorCode,
          ack: T(e, t),
          pendingReadReceipt: o("WAWebMsgGetters").getIsSentByMe(e)
            ? void 0
            : o("WAWebDBMsgUtils").PendingReadReceiptType.MessageEdit,
          hasPaidPartnershipLabel: t.hasPaidPartnershipLabel,
        },
        o("WAWebMsgGetters").getIsNewsletterMsg(e)
          ? { aiProvenance: t.aiProvenance }
          : null,
      );
      switch (n) {
        case o("WAWebMessageEditUtils").MsgEditType.TextEdit: {
          var i,
            l,
            s,
            u,
            c,
            d = !!t.matchedText || !!t.description || !!t.title;
          return babelHelpers.extends({}, a, M(t), {
            subtype: d ? "url" : void 0,
            body: t.body,
            mentionedJidList: t.mentionedJidList,
            groupMentions: t.groupMentions,
            isSpoiler: t.isSpoiler === !0,
            title: t.title,
            description: t.description,
            matchedText: t.matchedText,
            inviteGrpType: t.inviteGrpType,
            thumbnail: t.thumbnail,
            richPreviewType: t.richPreviewType,
            doNotPlayInline: t.doNotPlayInline,
            paymentLinkMetadata: t.paymentLinkMetadata,
            thumbnailDirectPath:
              (i = t.thumbnailDirectPath) != null ? i : void 0,
            thumbnailSha256: (l = t.thumbnailSha256) != null ? l : void 0,
            thumbnailEncSha256: (s = t.thumbnailEncSha256) != null ? s : void 0,
            thumbnailHeight: (u = t.thumbnailHeight) != null ? u : void 0,
            thumbnailWidth: (c = t.thumbnailWidth) != null ? c : void 0,
            mediaKey: t.mediaKey,
            mediaKeyTimestamp: t.mediaKeyTimestamp,
          });
        }
        case o("WAWebMessageEditUtils").MsgEditType.CaptionEdit:
          return babelHelpers.extends({}, a, {
            caption: t.caption,
            mentionedJidList: t.mentionedJidList,
            groupMentions: t.groupMentions,
            isSpoiler: t.isSpoiler === !0,
            isCaptionByUser: !0,
          });
        case o("WAWebMessageEditUtils").MsgEditType.EventEdit:
          return babelHelpers.extends({}, a, {
            eventName: t.eventName,
            eventDescription: t.eventDescription,
            eventLocation: t.eventLocation,
            eventStartTime: t.eventStartTime,
            eventEndTime: t.eventEndTime,
            eventJoinLink: t.eventJoinLink,
            isEventCanceled: t.isEventCanceled,
          });
        case o("WAWebMessageEditUtils").MsgEditType.PollEdit:
          return babelHelpers.extends({}, a, { pollName: t.pollName });
        case o("WAWebMessageEditUtils").MsgEditType.RichResponseEdit:
          return babelHelpers.extends({}, a, M(t), {
            richResponse: t.richResponse,
            unifiedResponse: t.unifiedResponse,
            unifiedResponseRawData: t.unifiedResponseRawData,
            botSignatureVerificationMetadata: o(
              "WAWebBotEditSignatureMetadata",
            ).getEditedBotSignatureMetadata({
              parentMsg: e,
              protocolMsg: t,
              sameBatchEdits: r,
            }),
          });
        case o("WAWebMessageEditUtils").MsgEditType.LoadingMediaEdit: {
          var m = t.mimetype;
          if (m != null) {
            if (m.startsWith("image"))
              return babelHelpers.extends({}, a, M(t), w(t), { subtype: null });
            if (m.startsWith("video"))
              return babelHelpers.extends({}, a, M(t), A(t), { subtype: null });
          }
          return babelHelpers.extends({}, a, M(t), { type: "loading_media" });
        }
      }
    }
    async function O(e) {
      var t = new Map(),
        n = new Map();
      for (var r of e) {
        var a = r.mentionOfMe,
          i = r.parentMsg,
          l = i.id.remote.toString();
        if (a)
          switch (a) {
            case h.Removed: {
              var s = i.id.toString(),
                u = t.get(l);
              (u || ((u = []), t.set(l, u)), u.push(s));
              break;
            }
            case h.Added: {
              var c = n.get(l);
              c || ((c = []), n.set(l, c));
              var d = { id: i.id.toString(), timestamp: i.t };
              c.push(d);
            }
          }
      }
      (t.size &&
        (await o("WAWebApiChatUnreadMention").removeUnreadMentionChat(t)),
        n.size &&
          (await o("WAWebApiChatUnreadMention").addUnreadMentionChat(n)));
    }
    function B(e) {
      var t = o("WAWebMsgStoreExtensions").omitColumnsPreservedAcrossEdits(
          o("WAWebDBMessageSerialization").dbRowFromMessage(e),
        ),
        n = e.rowId;
      return n == null ||
        !o(
          "WAWebGroupAgentRichResponseLinkIndex",
        ).shouldIndexGroupAgentRichResponseLink(e, e.id.remote.toString())
        ? t
        : babelHelpers.extends({}, t, { hasLink: n });
    }
    function W(e, t) {
      return t == null ||
        o(
          "WAWebDBReadReceiptOriginBindings",
        ).getCarriedPendingReadReceiptOrigin(t, e) != null
        ? e
        : babelHelpers.extends({}, e, { pendingReadReceiptOrigin: null });
    }
    ((l.EditedMentionOfMe = h),
      (l.processEditProtocolMsgs = y),
      (l.processEditProtocolMsgsWithOutcomes = C),
      (l.updateMessageEditsLocally = b),
      (l.getEditArrivalTime = x),
      (l.generateMessageEdit = P));
  },
  98,
);
