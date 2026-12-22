__d(
  "WAWebStoreMsgs",
  [
    "WALogger",
    "WAWeb-dexie",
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
    "WAWebDBStoreMsgsUtils",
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
    "err",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(e, t) {
      t == null &&
        (await o("WAWebSchemaMessage")
          .getMessageTable()
          .bulkRemove(
            e.map(function (e) {
              return e.id.toString();
            }),
          ));
    }
    function y(e) {
      return b(e);
    }
    async function C(e, t) {
      if (r("WAWeb-dexie").currentTransaction != null)
        throw r("err")(
          "Scoped offline message storage requires a top-level write lock",
        );
      return b(e, t);
    }
    async function b(t, n) {
      if (!(t.length === 0 && n == null)) {
        var a = null,
          i = [];
        try {
          var l,
            m,
            p = await v(t, n),
            _ = p.classifiedMsgs,
            f = p.effects,
            g = p.evidence,
            y = p.scopedComments,
            C = r("compactMap")(Object.entries(_), function (e) {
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
            C,
          );
          var b = [],
            R = _.botInvokeSystemMsgs,
            k = _.chatsWithNewOfflineMsg,
            D = _.editProtocolMsgs,
            x = _.groupInviteMsgs,
            N = _.keepInChatMessages,
            M = _.newAssociatedMsgs,
            w = _.newMsgsMap,
            A = _.newsletterMsgs,
            F = _.paymentMsgs,
            O = _.pollUpdateMsgs,
            B = _.reactionMsgs,
            W = _.removedPlaceholders,
            q = _.replaceCommentMsgs,
            U = _.replaceMsgs,
            V = _.replyMsgs,
            H = _.revokeMsgs,
            G = _.unifiedAddons;
          i = H;
          var z = await o(
              "WAWebProcessMessageAssociationMessages",
            ).classifyAssociatedMsgsUsingExistingParentsCache(M, w),
            j = Array.from(w.values());
          if (z != null && z.orphanAssociatedMsgs.length) {
            var K;
            b = b.concat(
              (K = z == null ? void 0 : z.orphanAssociatedMsgs) != null
                ? K
                : [],
            );
          }
          var Q;
          z &&
            (Q = o("WAWebApiFilterAndReplaceMessages").validateMsgFn(
              z == null ? void 0 : z.validAssociatedMsgs,
            ));
          var X =
              n == null || j.length === 0 ? null : await n.prepareRevokes(j, Q),
            Y =
              n == null
                ? await o(
                    "WAWebApiFilterAndReplaceMessages",
                  ).filterAndReplaceMessages(j, Q)
                : X != null
                  ? X
                  : { newMsgs: j },
            J = Y.newMsgs,
            Z = function (n) {
              return I(U, t, n);
            },
            ee =
              n == null
                ? void 0
                : {
                    prepareRows: async function (t) {
                      await (X == null ? void 0 : X.validateInLock());
                      var e = await n.prepareRows(t);
                      return (X == null || X.assertTombstones(e), e);
                    },
                    tables: [].concat(
                      n.tables,
                      L(U, t),
                      (l = g == null ? void 0 : g.tables) != null ? l : [],
                      (m = y == null ? void 0 : y.tables) != null ? m : [],
                      X == null ? [] : ["orphan-revoke"],
                    ),
                    finishInLock: async function () {
                      var e = await (g == null ? void 0 : g.validateInLock());
                      (await Z(e),
                        await Promise.all(E(U)),
                        await (y == null
                          ? void 0
                          : y.applyInLock(r("nullthrows")(e))),
                        await (X == null ? void 0 : X.consumeInLock()));
                    },
                  };
          if (
            (ee == null
              ? await o("WAWebDBMessageBulkHelper").persistNewMessagesInBulk(
                  J,
                  k,
                )
              : await o("WAWebDBMessageBulkHelper").persistNewMessagesInBulk(
                  J,
                  k,
                  ee,
                ),
            (a = J),
            n != null &&
              (X == null || X.afterCommit(),
              f.forEach(function (e) {
                return e();
              }),
              await n.afterCommit()),
            t.length === 0)
          )
            return;
          (await o(
            "WAWebDBMessageBulkHelper",
          ).persistNewNewsletterMessagesInBulk(A),
            await o(
              "WAWebDBThreadMetadataBulkHelper",
            ).persistNewMessagesThreadMetadataInBulk(J),
            ee == null && (await Promise.all([Z()].concat(E(U)))),
            (a = [].concat(J, T(U, t))),
            await o(
              "WAWebMmSignalSharingExpirationWindowWorker",
            ).persistPendingMmSignalSharingExpirationWindows(
              t.map(function (e) {
                var t = e.id;
                return t.toString();
              }),
              [].concat(J, A, U).map(function (e) {
                var t = e.id;
                return t.toString();
              }),
            ),
            await h(q, n));
          var te = await o("WAWebAddonProcessMsgs").processMsgsAndGetOrphans(G),
            ne = te.orphans;
          (ne.length && (b = b.concat(ne)),
            b.length !== 0 && (await o("WAWebStoreOrphans").storeOrphans(b)));
          var re = await o("WAWebApiOrphanRevoke").applyAddonRevokes(G);
          if (re.length > 0) for (var oe of re) H.push(oe);
          if (
            (await P(H),
            S(a),
            (a = null),
            await o("WAWebDBProcessPaymentMessages").processPaymentMessages(F),
            await o("WAWebDBProcessReactionsMsgs").processReactionMsgs(B),
            await o("WAWebDBProcessGroupInviteMsgs").processGroupInviteMessages(
              x,
            ),
            z != null &&
              z.detachedAssociatedMsgs.length &&
              o(
                "WAWebMessageAssociationUIUpdateFromStorage",
              ).updateAssociatedMsgsUIFromStorage(
                z == null ? void 0 : z.detachedAssociatedMsgs,
              ),
            await o("WAWebBackendApi").frontendSendAndReceive(
              "processKeepInChatMessages",
              { keepInChatMessages: N, allowNotification: !1 },
            ),
            await o("WAWebDBProcessEditProtocolMsgs").processEditProtocolMsgs(
              D,
              { useArrivalTime: !0 },
            ),
            await o("WAWebDBProcessReplyMsgs").processReplyMsgs(V),
            await o(
              "WAWebDeriveViewRepliesThreadIdForIncomingMsgs",
            ).maybeGenerateViewRepliesThreadIdsForIncomingMsgs(V),
            await o("WAWebDBProcessPollUpdateMsgs").processPollUpdateMsgs(O),
            await o("WAWebHandleForMessageRange").handleOfflineForMessageRange(
              t,
            ),
            R.length > 0)
          ) {
            var ae = new Set();
            R.forEach(function (e) {
              ae.has(e.id.remote.toString()) ||
                (ae.add(e.id.remote.toString()),
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateBotInvokeSystemMsgCreated",
                  { chatId: e.id.remote },
                ));
            });
          }
          var ie = t.map(function (e) {
            return e.id.toString();
          });
          try {
            var le = t.flatMap(function (e) {
              var t;
              return ((t = e.threadIds) != null ? t : []).map(function (e) {
                return e.toString();
              });
            });
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "checkOrphanMutations",
              { msgIds: ie, chatIds: k, threadIds: le },
            ),
              await o(
                "WAWebCheckUpdateOrphanReactions",
              ).checkUpdateForOrphanReactions(ie));
          } catch (e) {
            var se = r("getErrorSafe")(e);
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "storeMsgs: checkOrphanMutations failed during handleSingleMsg for: ",
                    " chat: ",
                    "",
                  ])),
                String(ie.join(" ")),
                String(t[0].id.remote),
              )
              .catching(se);
          }
          ($(j, W),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[store-msgs] done: ",
                  "",
                ])),
              C,
            ));
        } catch (e) {
          a != null && S(a, i);
          var ue = r("getErrorSafe")(e);
          if (
            (r("gkx")("26258")
              ? o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[store-msgs] error",
                      ])),
                  )
                  .catching(ue)
                  .sendLogs("storeMsgs-error", { sampling: 0.01 })
              : o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[store-msgs] error",
                      ])),
                  )
                  .catching(ue)
                  .sendLogs("storeMsgs-error"),
            n != null)
          )
            throw e;
        }
      }
    }
    async function v(e, t) {
      var n = [],
        r = t == null || e.length === 0 ? null : await t.prepareEvidence(e, F),
        o = await N(
          e,
          r == null
            ? void 0
            : {
                existingRows: r.existingRows,
                deferEffect: function (t) {
                  return n.push(t);
                },
              },
        ),
        a = o.replaceCommentMsgs,
        i = t == null || a.length === 0 ? null : t.prepareComments(a);
      return { classifiedMsgs: o, effects: n, evidence: r, scopedComments: i };
    }
    function S(e, t) {
      t === void 0 && (t = []);
      try {
        o("WAWebMsgStoreExtensions").handleStoredOfflineMsgs(
          t.length > 0 ? R(e, t) : e,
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
    function R(e, t) {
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
    function L(e, t) {
      var n = ["message"];
      return (
        o("WAWebQuarantineDataStore").extractQuarantineDataFromMessages(T(e, t))
          .length > 0 && n.push("quarantine-data"),
        o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(e) &&
          n.push("experience-id"),
        n
      );
    }
    function E(e) {
      var t = e.flatMap(function (e) {
        var t = e.associationType,
          n = e.id,
          r = e.internalId,
          o = e.parentMsgKey;
        return t == null || r == null || o == null
          ? []
          : [
              {
                msgKey: n,
                parentMsgKey: o,
                associationType: t,
                msgKeyInternalId: r,
              },
            ];
      });
      return t.length === 0
        ? []
        : o("WAWebDBReplaceUnknownAssociations").replaceUnknownAssociations(t);
    }
    function k(e, t) {
      (o("WAWebDBStoreMsgsUtils").applyPhoneHistoryCallPosition(
        e,
        o("WAWebDBStoreMsgsUtils").hasPhoneHistoryCallPosition(t),
      ),
        (e.rowId = t.rowId),
        (e.internalId = t.internalId),
        (e.internalThreadIDs = t.internalThreadIDs),
        (e.rcodSnapshotRequestId = t.rcodSnapshotRequestId),
        (e.isStarred = t.isStarred),
        (e.kicKey = t.kicKey),
        (e.kicState = t.kicState),
        (e.kicTimestampMs = t.kicTimestampMs),
        (e.kicNotified = t.kicNotified),
        (e.keptCount = t.keptCount));
    }
    async function I(e, t, n) {
      var a = T(e, t),
        i = o("WAWebQuarantineDataStore").extractQuarantineDataFromMessages(a),
        l = new Set(
          r("compactMap")(a, function (e) {
            return o("WAWebDBStoreMessage").isPendingUnreadReceipt(e.id, e)
              ? e.id.toString()
              : null;
          }),
        ),
        s = ["message"];
      (i.length > 0 && s.push("quarantine-data"),
        o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(e) &&
          s.push("experience-id"),
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            s,
            async function (t) {
              var a = t[0],
                s = t[1],
                u =
                  n == null
                    ? await a.bulkGet(
                        e.map(function (e) {
                          return e.id;
                        }),
                        !1,
                      )
                    : e.map(function (e) {
                        return n.get(e.id);
                      });
              (e.forEach(function (e, t) {
                var a = u[t];
                if (n != null) {
                  if (a == null)
                    throw r("err")(
                      "Scoped offline replacement has no validated source",
                    );
                  k(e, a);
                } else
                  a != null &&
                    o("WAWebDBProcessMessage").keepUserStateOfPrevRow(e, a);
              }),
                await a.bulkCreateOrReplace(
                  n != null || r("justknobx")._("90")
                    ? e.map(function (e, t) {
                        return D(e, u[t], l.has(e.id));
                      })
                    : e,
                ),
                await o(
                  "WAWebQuarantineDataStore",
                ).bulkCreateOrReplaceQuarantineData(i, s),
                await o("WAWebDBExperienceIdStore").recordReceivedExperienceIds(
                  e,
                ));
            },
            "persistReplacementMessages",
          ));
    }
    function T(e, t) {
      var n = new Set(
        e.map(function (e) {
          return e.id;
        }),
      );
      return t.filter(function (e) {
        return n.has(e.id.toString());
      });
    }
    function D(e, t, n) {
      var r, a;
      if (t == null) return e;
      var i = babelHelpers.extends({}, e, {
          ack: Math.max(
            (r = e.ack) != null ? r : o("WAWebAck").ACK.CLOCK,
            (a = t.ack) != null ? a : o("WAWebAck").ACK.CLOCK,
          ),
          pendingReadReceipt: x(e, t, n),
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
    function x(e, t, n) {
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
    function $(e, t) {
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
    function P(e) {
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
    async function N(e, t) {
      var n,
        r =
          (n = t == null ? void 0 : t.existingRows) != null
            ? n
            : await o("WAWebSchemaMessage")
                .getMessageTable()
                .bulkGet(
                  e.map(function (e) {
                    return String(e.id);
                  }),
                  !1,
                ),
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
        C = [],
        b = [],
        v = new Set(),
        S = new Map(),
        R = new Map(),
        L = [],
        E = [],
        k = [],
        I = [];
      return (
        e.forEach(function (e, n) {
          var f = e,
            g = String(e.id),
            T = r[n];
          if (T != null && F(e, T)) {
            if (e.type === o("WAWebMsgType").MSG_TYPE.COMMENT) {
              var D = o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(f);
              (!t &&
                o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e) &&
                D != null &&
                b.push(D),
                E.push(e));
            } else i.push(w(e, f, T, t == null ? void 0 : t.deferEffect));
            o("WAWebCommonMsgUtils").isPlaceholderMsg(T.type) &&
              !o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) &&
              R.set(g, f);
          } else if (
            T &&
            !(o("WAWebCommonMsgUtils").isFutureproofMsg(T.type) && A(e))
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
                String(T.type),
                String(e.type),
                String(o("WAWebCommonMsgUtils").isFutureproofMsg(T.type)),
                String(o("WAWebCommonMsgUtils").isFutureproofMsg(e.type)),
                e.id.id,
              ),
              a.push(e.id.id));
          else {
            var x = S.get(g),
              $ =
                x != null && !o("WAWebCommonMsgUtils").isPlaceholderMsg(x.type);
            if ($) a.push(e.id.id);
            else if (
              (e.type === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
                e.subtype === "bot_invoke_disclaimer" &&
                L.push(f),
              o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
                e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                e.subtype !== "admin_revoke")
            )
              C.push(f);
            else if (
              o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e) &&
              o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(f) != null
            ) {
              var P = o("WAWebAddonProcessMsgsUtils").castToAddonMsgData(f);
              P != null && b.push(P);
            } else
              e.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT
                ? d.push(f)
                : o("WAWebCastToReactionMsg").castToReactionMsgData(f) != null
                  ? s.push(o("WAWebCastToReactionMsg").assertReactionMsgData(f))
                  : e.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted
                    ? c.push(e)
                    : e.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke
                      ? l.push(e)
                      : ["sender_revoke", "admin_revoke"].includes(e.subtype)
                        ? (l.push(e),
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
                          ? (u.push(f), S.set(g, f), v.add(String(e.id.remote)))
                          : e.type ===
                              o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE
                            ? (m.push(f),
                              S.set(g, f),
                              v.add(String(e.id.remote)))
                            : e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                                e.subtype === "message_edit"
                              ? h.push(f)
                              : e.quotedMsg || e.quotedStanzaID != null
                                ? (y.push(f),
                                  S.set(g, f),
                                  v.add(String(e.id.remote)))
                                : e.associationType != null
                                  ? (S.set(g, f),
                                    k.push(e),
                                    v.add(String(e.id.remote)))
                                  : (e.type ===
                                        o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                                        e.subtype === "ephemeral_setting") ||
                                      e.type !==
                                        o("WAWebMsgType").MSG_TYPE.PROTOCOL
                                    ? (S.set(g, f), v.add(String(e.id.remote)))
                                    : I.length < 3 &&
                                      I.push({
                                        type: e.type,
                                        subtype: e.subtype,
                                      });
          }
        }),
        I.length > 0 &&
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "storeMsgs: skipped ",
                " unhandled messages => ",
                "",
              ])),
            I.length,
            I.map(function (e) {
              return (
                "type: " + String(e.type) + ", subtype: " + String(e.subtype)
              );
            }),
          ),
        a.length > 0 &&
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[store-msgs] [classify-msgs]: skip for ",
                " duplicate messages, with id ",
                "",
              ])),
            a.length,
            a,
          ),
        {
          newMsgsMap: S,
          newAssociatedMsgs: k,
          chatsWithNewOfflineMsg: Array.from(v),
          removedPlaceholders: Array.from(R.values()),
          replaceMsgs: i,
          revokeMsgs: l,
          paymentMsgs: u,
          reactionMsgs: s,
          pollUpdateMsgs: c,
          keepInChatMessages: d,
          groupInviteMsgs: m,
          editProtocolMsgs: h,
          replyMsgs: y,
          newsletterMsgs: C,
          unifiedAddons: b,
          botInvokeSystemMsgs: L,
          replaceCommentMsgs: E,
        }
      );
    }
    function M(e) {
      return (
        o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) ||
        o("WAWebCommonMsgUtils").isFutureproofMsg(e.type)
      );
    }
    function w(e, t, n, r) {
      var a, i;
      r === void 0 &&
        (r = function (t) {
          return t();
        });
      var l = o("WAWebDBMessageSerialization").dbRowFromMessage(t);
      ((l.unifiedResponse = o(
        "WAWebHatchBrowserTaskMessageData",
      ).preserveBrowserTaskMessageResponse(l, n)),
        (l.t = n.t),
        (l.internalId = n.internalId),
        (l.rowId = n.rowId),
        (l.pendingReadReceipt = n.pendingReadReceipt),
        n.placeholderCreatedWhenAccountIsHosted === !1 &&
          l.senderOrRecipientAccountTypeHosted === !0 &&
          (a = e.id) != null &&
          (a = a.remote) != null &&
          a.isUser() &&
          ((l.hostedBizEncStateMismatch = !0),
          r(function () {
            o("WAWebBackendEventBusWorkerCompatible").getBackendEventBus()
              .isMainStreamReadyMd &&
              o("WAWebBackendApi").frontendFireAndForget(
                "updateMsgModelHostedBizEncStateMismatchFlagToTrue",
                { msgId: e.id },
              );
          })),
        M(n) &&
          n.ack > ((i = l.ack) != null ? i : o("WAWebAck").ACK.CLOCK) &&
          (l.ack = n.ack));
      var s = o("WAWebDBStoreMessage").isPendingUnreadReceipt(t.id, t);
      return o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
        msg: l,
        chatId: t.id.remote.toString(),
        hasLink: o("WAWebLinkify").hasHttpLink(t),
        pendingReadReceipt: s,
      });
    }
    function A(e) {
      return o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e)
        ? !0
        : !!o("WAWebDBAddOnProviders").getAddOnProviderForMsg(e);
    }
    function F(e, t) {
      return (
        (o("WAWebCommonMsgUtils").isPlaceholderMsg(t.type) &&
          !o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type)) ||
        (o("WAWebCommonMsgUtils").isFutureproofMsg(t.type) &&
          !o("WAWebCommonMsgUtils").isFutureproofMsg(e.type) &&
          !A(e)) ||
        (o("WAWebCommonMsgUtils").isRichResponseMsg(t.type) &&
          o("WAWebCommonMsgUtils").isSomewhatParsedRichResponseMsg(e)) ||
        o("WAWebCommonMsgUtils").isPlaceholderSubtypeUpgrade(
          e.subtype,
          t.subtype,
          t.type,
        )
      );
    }
    ((l.storeMsgs = y),
      (l.storeScopedOfflineMsgs = C),
      (l.carryScopedReplacementMetadata = k),
      (l.processOfflineRevokes = P),
      (l.classifyMsgs = N));
  },
  98,
);
