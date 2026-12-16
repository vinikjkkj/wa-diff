__d(
  "WAWebStoreMsgs",
  [
    "WALogger",
    "WAWebAck",
    "WAWebAddonGatingUtils",
    "WAWebAddonProcessMsgs",
    "WAWebAddonProcessMsgsUtils",
    "WAWebApiFilterAndReplaceMessages",
    "WAWebApiOrphanRevoke",
    "WAWebBackendApi",
    "WAWebBackendEventBusWorkerCompatible",
    "WAWebCastToReactionMsg",
    "WAWebCheckUpdateOrphanReactions",
    "WAWebCommonMsgUtils",
    "WAWebCurrentUser",
    "WAWebDBAddOnProviders",
    "WAWebDBExperienceIdStore",
    "WAWebDBMessageBulkHelper",
    "WAWebDBMessageSerialization",
    "WAWebDBMsgUtils",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebDBProcessGroupInviteMsgs",
    "WAWebDBProcessMessage",
    "WAWebDBProcessPaymentMessages",
    "WAWebDBProcessPollUpdateMsgs",
    "WAWebDBProcessReactionsMsgs",
    "WAWebDBProcessReplyMsgs",
    "WAWebDBProcessRevokeMsgs",
    "WAWebDBReadReceiptOriginBindings",
    "WAWebDBReplaceUnknownAssociations",
    "WAWebDBStoreMessage",
    "WAWebDBThreadMetadataBulkHelper",
    "WAWebDeriveViewRepliesThreadIdForIncomingMsgs",
    "WAWebHandleForMessageRange",
    "WAWebHandlePlaceholderWam",
    "WAWebHatchBrowserTaskMessageData",
    "WAWebLinkify",
    "WAWebMessageAssociationUIUpdateFromStorage",
    "WAWebMmSignalSharingExpirationWindowWorker",
    "WAWebModelStorageUtils",
    "WAWebMsgGetters",
    "WAWebMsgStoreExtensions",
    "WAWebMsgType",
    "WAWebProcessMessageAssociationMessages",
    "WAWebQuarantineDataStore",
    "WAWebRequestDeleteAddOns",
    "WAWebSchemaMessage",
    "WAWebStoreOrphans",
    "compactMap",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(e) {
      await o("WAWebSchemaMessage")
        .getMessageTable()
        .bulkRemove(
          e.map(function (e) {
            return e.id.toString();
          }),
        );
    }
    async function y(t) {
      if (t.length !== 0) {
        var n = null,
          a = [];
        try {
          var i = await I(t),
            l = r("compactMap")(Object.entries(i), function (e) {
              var t = e[0],
                n = e[1];
              if (Array.isArray(n) && n.length > 0) return t + ": " + n.length;
              if (n instanceof Map && n.size > 0) return t + ": " + n.size;
            }).join(", ");
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[store-msgs] start: ",
                "",
              ])),
            l,
          );
          var m = [],
            p = i.botInvokeSystemMsgs,
            _ = i.chatsWithNewOfflineMsg,
            f = i.editProtocolMsgs,
            g = i.groupInviteMsgs,
            y = i.keepInChatMessages,
            b = i.newAssociatedMsgs,
            R = i.newMsgsMap,
            L = i.newsletterMsgs,
            T = i.paymentMsgs,
            D = i.pollUpdateMsgs,
            x = i.reactionMsgs,
            $ = i.removedPlaceholders,
            P = i.replaceCommentMsgs,
            N = i.replaceMsgs,
            M = i.replyMsgs,
            w = i.revokeMsgs,
            A = i.unifiedAddons;
          a = w;
          var F = await o(
              "WAWebProcessMessageAssociationMessages",
            ).classifyAssociatedMsgsUsingExistingParentsCache(b, R),
            O = Array.from(R.values());
          if (F != null && F.orphanAssociatedMsgs.length) {
            var B;
            m = m.concat(
              (B = F == null ? void 0 : F.orphanAssociatedMsgs) != null
                ? B
                : [],
            );
          }
          var W;
          F &&
            (W = o("WAWebApiFilterAndReplaceMessages").validateMsgFn(
              F == null ? void 0 : F.validAssociatedMsgs,
            ));
          var q = await o(
              "WAWebApiFilterAndReplaceMessages",
            ).filterAndReplaceMessages(O, W),
            U = q.newMsgs;
          (await o("WAWebDBMessageBulkHelper").persistNewMessagesInBulk(U, _),
            (n = U),
            await o(
              "WAWebDBMessageBulkHelper",
            ).persistNewNewsletterMessagesInBulk(L),
            await o(
              "WAWebDBThreadMetadataBulkHelper",
            ).persistNewMessagesThreadMetadataInBulk(U));
          var V = [v(N, t)],
            H = [];
          (N.forEach(function (e) {
            e.associationType != null &&
              e.parentMsgKey != null &&
              e.internalId != null &&
              H.push({
                msgKey: e.id,
                parentMsgKey: e.parentMsgKey,
                associationType: e.associationType,
                msgKeyInternalId: e.internalId,
              });
          }),
            H.length > 0 &&
              V.push.apply(
                V,
                o(
                  "WAWebDBReplaceUnknownAssociations",
                ).replaceUnknownAssociations(H),
              ),
            await Promise.all(V),
            (n = [].concat(U, S(N, t))),
            await o(
              "WAWebMmSignalSharingExpirationWindowWorker",
            ).persistPendingMmSignalSharingExpirationWindows(
              t.map(function (e) {
                var t = e.id;
                return t.toString();
              }),
              [].concat(U, L, N).map(function (e) {
                var t = e.id;
                return t.toString();
              }),
            ),
            await h(P));
          var G = await o("WAWebAddonProcessMsgs").processMsgsAndGetOrphans(A),
            z = G.orphans;
          (z.length && (m = m.concat(z)),
            m.length !== 0 && (await o("WAWebStoreOrphans").storeOrphans(m)));
          var j = await o("WAWebApiOrphanRevoke").applyAddonRevokes(A);
          if (j.length > 0) for (var K of j) w.push(K);
          if (
            (await k(w),
            C(n),
            (n = null),
            await o("WAWebDBProcessPaymentMessages").processPaymentMessages(T),
            await o("WAWebDBProcessReactionsMsgs").processReactionMsgs(x),
            await o("WAWebDBProcessGroupInviteMsgs").processGroupInviteMessages(
              g,
            ),
            F != null &&
              F.detachedAssociatedMsgs.length &&
              o(
                "WAWebMessageAssociationUIUpdateFromStorage",
              ).updateAssociatedMsgsUIFromStorage(
                F == null ? void 0 : F.detachedAssociatedMsgs,
              ),
            await o("WAWebBackendApi").frontendSendAndReceive(
              "processKeepInChatMessages",
              { keepInChatMessages: y, allowNotification: !1 },
            ),
            await o("WAWebDBProcessEditProtocolMsgs").processEditProtocolMsgs(
              f,
              { useArrivalTime: !0 },
            ),
            await o("WAWebDBProcessReplyMsgs").processReplyMsgs(M),
            await o(
              "WAWebDeriveViewRepliesThreadIdForIncomingMsgs",
            ).maybeGenerateViewRepliesThreadIdsForIncomingMsgs(M),
            await o("WAWebDBProcessPollUpdateMsgs").processPollUpdateMsgs(D),
            await o("WAWebHandleForMessageRange").handleOfflineForMessageRange(
              t,
            ),
            p.length > 0)
          ) {
            var Q = new Set();
            p.forEach(function (e) {
              Q.has(e.id.remote.toString()) ||
                (Q.add(e.id.remote.toString()),
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateBotInvokeSystemMsgCreated",
                  { chatId: e.id.remote },
                ));
            });
          }
          var X = t.map(function (e) {
            return e.id.toString();
          });
          try {
            var Y = t.flatMap(function (e) {
              var t;
              return ((t = e.threadIds) != null ? t : []).map(function (e) {
                return e.toString();
              });
            });
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "checkOrphanMutations",
              { msgIds: X, chatIds: _, threadIds: Y },
            ),
              await o(
                "WAWebCheckUpdateOrphanReactions",
              ).checkUpdateForOrphanReactions(X));
          } catch (e) {
            var J = r("getErrorSafe")(e);
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "storeMsgs: checkOrphanMutations failed during handleSingleMsg for: ",
                    " chat: ",
                    "",
                  ])),
                String(X.join(" ")),
                String(t[0].id.remote),
              )
              .catching(J);
          }
          (E(O, $),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[store-msgs] done: ",
                  "",
                ])),
              l,
            ));
        } catch (e) {
          n != null && C(n, a);
          var Z = r("getErrorSafe")(e);
          r("gkx")("26258")
            ? o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[store-msgs] error",
                    ])),
                )
                .catching(Z)
                .sendLogs("storeMsgs-error", { sampling: 0.01 })
            : o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[store-msgs] error",
                    ])),
                )
                .catching(Z)
                .sendLogs("storeMsgs-error");
        }
      }
    }
    function C(e, t) {
      t === void 0 && (t = []);
      try {
        o("WAWebMsgStoreExtensions").handleStoredOfflineMsgs(
          t.length > 0 ? b(e, t) : e,
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[store-msgs] stored-message hook failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("storeMsgs-stored-hook-failed");
      }
    }
    function b(e, t) {
      var n = new Set(
        t.map(function (e) {
          var t;
          return (t = e.protocolMessageKey) == null ? void 0 : t.toString();
        }),
      );
      return e.filter(function (e) {
        return !n.has(e.id.toString());
      });
    }
    async function v(e, t) {
      var n = S(e, t),
        a = o("WAWebQuarantineDataStore").extractQuarantineDataFromMessages(n),
        i = new Set(
          r("compactMap")(n, function (e) {
            return o("WAWebDBStoreMessage").isPendingUnreadReceipt(e.id, e)
              ? e.id.toString()
              : null;
          }),
        ),
        l = ["message"];
      (a.length > 0 && l.push("quarantine-data"),
        o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(e) &&
          l.push("experience-id"),
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            l,
            async function (t) {
              var n = t[0],
                l = t[1],
                s = await n.bulkGet(
                  e.map(function (e) {
                    return e.id;
                  }),
                  !1,
                );
              (e.forEach(function (e, t) {
                var n = s[t];
                n != null &&
                  o("WAWebDBProcessMessage").keepUserStateOfPrevRow(e, n);
              }),
                await n.bulkCreateOrReplace(
                  r("justknobx")._("90")
                    ? e.map(function (e, t) {
                        return R(e, s[t], i.has(e.id));
                      })
                    : e,
                ),
                await o(
                  "WAWebQuarantineDataStore",
                ).bulkCreateOrReplaceQuarantineData(a, l),
                await o("WAWebDBExperienceIdStore").recordReceivedExperienceIds(
                  e,
                ));
            },
            "persistReplacementMessages",
          ));
    }
    function S(e, t) {
      var n = new Set(
        e.map(function (e) {
          return e.id;
        }),
      );
      return t.filter(function (e) {
        return n.has(e.id.toString());
      });
    }
    function R(e, t, n) {
      var r, a;
      if (t == null) return e;
      var i = babelHelpers.extends({}, e, {
          ack: Math.max(
            (r = e.ack) != null ? r : o("WAWebAck").ACK.CLOCK,
            (a = t.ack) != null ? a : o("WAWebAck").ACK.CLOCK,
          ),
          pendingReadReceipt: L(e, t, n),
        }),
        l = o(
          "WAWebDBReadReceiptOriginBindings",
        ).getCarriedPendingReadReceiptOrigin(t, i);
      return (
        (i.pendingReadReceiptOrigin =
          l == null &&
          o("WAWebCommonMsgUtils").isPlaceholderMsg(t.type) &&
          i.ack >= o("WAWebAck").ACK.READ &&
          i.pendingReadReceipt ===
            o("WAWebDBMsgUtils").PendingReadReceiptType.Message
            ? {
                origin: null,
                pendingType:
                  o("WAWebDBMsgUtils").PendingReadReceiptType.Message,
                latestEditMsgKey: null,
              }
            : l),
        i
      );
    }
    function L(e, t, n) {
      var r;
      return n && o("WAWebCommonMsgUtils").isPlaceholderMsg(t.type)
        ? o("WAWebDBMsgUtils").PendingReadReceiptType.Message
        : t.pendingReadReceipt !== void 0 &&
            (t.pendingReadReceipt !==
              o("WAWebDBMsgUtils").PendingReadReceiptType.MessageEdit ||
              e.latestEditMsgKey != null)
          ? t.pendingReadReceipt
          : n &&
              ((r = t.ack) != null ? r : o("WAWebAck").ACK.CLOCK) <
                o("WAWebAck").ACK.READ
            ? o("WAWebDBMsgUtils").PendingReadReceiptType.Message
            : void 0;
    }
    function E(e, t) {
      var n = e.filter(function (e) {
        return (
          o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) &&
          e.type !== o("WAWebMsgType").MSG_TYPE.DEBUG_PLACEHOLDER
        );
      });
      (n.length > 0 &&
        o("WAWebHandlePlaceholderWam").postPlaceholderActivityAddEvent(n),
        t.length > 0 &&
          o("WAWebHandlePlaceholderWam").postPlaceholderActivityPopulateEvent(
            t,
          ));
    }
    function k(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          if (e.protocolMessageKey) {
            var n,
              a = r("nullthrows")(e.t, "revoke timestamp is null");
            t.push({
              revokeMsgKey: e.protocolMessageKey,
              newMsgKey: e.id,
              timestamp: a,
              subtype: e.subtype,
              authenticatedSender:
                (n = e.senderWithDevice) != null
                  ? n
                  : o("WAWebMsgGetters").getSender(e),
              sender: o("WAWebMsgGetters").getSender(e),
              revokeTimestamp: a,
              viewMode: e.viewMode,
            });
          }
        }),
        o("WAWebDBProcessRevokeMsgs")
          .processRevokeMsgsAndGetCleanupEligibleKeys(t)
          .then(async function (e) {
            var n = t.filter(function (t) {
              return e.has(t.revokeMsgKey.toString());
            });
            if (n.length > 0) {
              var r = [],
                a = new Set();
              (n.forEach(function (t) {
                var n,
                  o = t.revokeMsgKey.toString();
                r.push((n = e.get(o)) != null ? n : o);
                var i = t.revokeMsgKey.remote.toString();
                a.add(i);
              }),
                await o("WAWebRequestDeleteAddOns").requestDeleteAddOns(
                  Array.from(a.values()).join(","),
                  r,
                ));
            }
            return e;
          })
      );
    }
    async function I(e) {
      var t = await o("WAWebSchemaMessage")
          .getMessageTable()
          .bulkGet(
            e.map(function (e) {
              return String(e.id);
            }),
            !1,
          ),
        n = [],
        r = [],
        a = [],
        i = [],
        l = [],
        s = [],
        u = [],
        c = [],
        d = [],
        m = [],
        h = [],
        y = [],
        C = new Set(),
        b = new Map(),
        v = new Map(),
        S = [],
        R = [],
        L = [],
        E = [];
      return (
        e.forEach(function (e, f) {
          var g = e,
            k = String(e.id),
            I = t[f];
          if (I != null && $(e, I)) {
            if (e.type === o("WAWebMsgType").MSG_TYPE.COMMENT) {
              var T = o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(g);
              (o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e) &&
                T != null &&
                y.push(T),
                R.push(e));
            } else r.push(D(e, g, I));
            o("WAWebCommonMsgUtils").isPlaceholderMsg(I.type) &&
              !o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) &&
              v.set(k, g);
          } else if (
            I &&
            !(o("WAWebCommonMsgUtils").isFutureproofMsg(I.type) && x(e))
          )
            (o("WAWebCurrentUser").isEmployee() &&
              o("WALogger").LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[store-msgs] [classify-msgs]: duplicate skip detail: existingType=",
                    " incomingType=",
                    " isExistingFutureproof=",
                    " isIncomingFutureproof=",
                    " id=",
                    "",
                  ])),
                String(I.type),
                String(e.type),
                String(o("WAWebCommonMsgUtils").isFutureproofMsg(I.type)),
                String(o("WAWebCommonMsgUtils").isFutureproofMsg(e.type)),
                e.id.id,
              ),
              n.push(e.id.id));
          else {
            var P = b.get(k),
              N =
                P != null && !o("WAWebCommonMsgUtils").isPlaceholderMsg(P.type);
            if (N) n.push(e.id.id);
            else if (
              (e.type === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
                e.subtype === "bot_invoke_disclaimer" &&
                S.push(g),
              o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
                e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                e.subtype !== "admin_revoke")
            )
              h.push(g);
            else if (
              o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e) &&
              o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(g) != null
            ) {
              var M = o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(g);
              M != null && y.push(M);
            } else
              e.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT
                ? u.push(g)
                : o("WAWebCastToReactionMsg").castToReactionMsgData(g) != null
                  ? i.push(o("WAWebCastToReactionMsg").assertReactionMsgData(g))
                  : e.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted
                    ? s.push(e)
                    : e.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke
                      ? a.push(e)
                      : ["sender_revoke", "admin_revoke"].includes(e.subtype)
                        ? (a.push(e),
                          o("WALogger")
                            .ERROR(
                              _ ||
                                (_ = babelHelpers.taggedTemplateLiteralLoose([
                                  "storeMsgs: receive a protocol message with a type ",
                                  "",
                                ])),
                              e.type,
                            )
                            .tags("messaging")
                            .sendLogs("storeMsgs-protocol", { sampling: 0.01 }))
                        : (e.type === o("WAWebMsgType").MSG_TYPE.PAYMENT &&
                              e.subtype === "send") ||
                            e.subtype === "payment_action_request_declined" ||
                            e.subtype ===
                              "payment_transaction_request_cancelled"
                          ? (l.push(g), b.set(k, g), C.add(String(e.id.remote)))
                          : e.type ===
                              o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE
                            ? (c.push(g),
                              b.set(k, g),
                              C.add(String(e.id.remote)))
                            : e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                                e.subtype === "message_edit"
                              ? d.push(g)
                              : e.quotedMsg || e.quotedStanzaID != null
                                ? (m.push(g),
                                  b.set(k, g),
                                  C.add(String(e.id.remote)))
                                : e.associationType != null
                                  ? (b.set(k, g),
                                    L.push(e),
                                    C.add(String(e.id.remote)))
                                  : (e.type ===
                                        o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                                        e.subtype === "ephemeral_setting") ||
                                      e.type !==
                                        o("WAWebMsgType").MSG_TYPE.PROTOCOL
                                    ? (b.set(k, g), C.add(String(e.id.remote)))
                                    : E.length < 3 &&
                                      E.push({
                                        type: e.type,
                                        subtype: e.subtype,
                                      });
          }
        }),
        E.length > 0 &&
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "storeMsgs: skipped ",
                " unhandled messages => ",
                "",
              ])),
            E.length,
            E.map(function (e) {
              return (
                "type: " + String(e.type) + ", subtype: " + String(e.subtype)
              );
            }),
          ),
        n.length > 0 &&
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[store-msgs] [classify-msgs]: skip for ",
                " duplicate messages, with id ",
                "",
              ])),
            n.length,
            n,
          ),
        {
          newMsgsMap: b,
          newAssociatedMsgs: L,
          chatsWithNewOfflineMsg: Array.from(C),
          removedPlaceholders: Array.from(v.values()),
          replaceMsgs: r,
          revokeMsgs: a,
          paymentMsgs: l,
          reactionMsgs: i,
          pollUpdateMsgs: s,
          keepInChatMessages: u,
          groupInviteMsgs: c,
          editProtocolMsgs: d,
          replyMsgs: m,
          newsletterMsgs: h,
          unifiedAddons: y,
          botInvokeSystemMsgs: S,
          replaceCommentMsgs: R,
        }
      );
    }
    function T(e) {
      return (
        o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) ||
        o("WAWebCommonMsgUtils").isFutureproofMsg(e.type)
      );
    }
    function D(e, t, n) {
      var r,
        a,
        i = o("WAWebDBMessageSerialization").dbRowFromMessage(t);
      ((i.unifiedResponse = o(
        "WAWebHatchBrowserTaskMessageData",
      ).preserveBrowserTaskMessageResponse(i, n)),
        (i.t = n.t),
        (i.internalId = n.internalId),
        (i.rowId = n.rowId),
        (i.pendingReadReceipt = n.pendingReadReceipt),
        n.placeholderCreatedWhenAccountIsHosted === !1 &&
          i.senderOrRecipientAccountTypeHosted === !0 &&
          (r = e.id) != null &&
          (r = r.remote) != null &&
          r.isUser() &&
          ((i.hostedBizEncStateMismatch = !0),
          o("WAWebBackendEventBusWorkerCompatible").getBackendEventBus()
            .isMainStreamReadyMd &&
            o("WAWebBackendApi").frontendFireAndForget(
              "updateMsgModelHostedBizEncStateMismatchFlagToTrue",
              { msgId: e.id },
            )),
        T(n) &&
          n.ack > ((a = i.ack) != null ? a : o("WAWebAck").ACK.CLOCK) &&
          (i.ack = n.ack));
      var l = o("WAWebDBStoreMessage").isPendingUnreadReceipt(t.id, t);
      return o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
        msg: i,
        chatId: t.id.remote.toString(),
        hasLink: o("WAWebLinkify").hasHttpLink(t),
        pendingReadReceipt: l,
      });
    }
    function x(e) {
      return o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e)
        ? !0
        : !!o("WAWebDBAddOnProviders").getAddOnProviderForMsg(e);
    }
    function $(e, t) {
      return (
        (o("WAWebCommonMsgUtils").isPlaceholderMsg(t.type) &&
          !o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type)) ||
        (o("WAWebCommonMsgUtils").isFutureproofMsg(t.type) &&
          !o("WAWebCommonMsgUtils").isFutureproofMsg(e.type) &&
          !x(e)) ||
        (o("WAWebCommonMsgUtils").isRichResponseMsg(t.type) &&
          o("WAWebCommonMsgUtils").isSomewhatParsedRichResponseMsg(e)) ||
        o("WAWebCommonMsgUtils").isPlaceholderSubtypeUpgrade(
          e.subtype,
          t.subtype,
          t.type,
        )
      );
    }
    ((l.storeMsgs = y), (l.processOfflineRevokes = k), (l.classifyMsgs = I));
  },
  98,
);
