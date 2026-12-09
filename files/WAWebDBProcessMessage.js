__d(
  "WAWebDBProcessMessage",
  [
    "WALogger",
    "WAWeb-dexie",
    "WAWebAssociationProcessor",
    "WAWebAssociationProcessorConstants",
    "WAWebCommonMsgUtils",
    "WAWebDBDeleteAssociatedMsgsByMsgKey",
    "WAWebDBMessageBulkHelper",
    "WAWebDBMessageSerialization",
    "WAWebDBMsgUtils",
    "WAWebDBReadReceiptOriginBindings",
    "WAWebDBStoreMessage",
    "WAWebDBStoreMsgsUtils",
    "WAWebDbEncryptionKey",
    "WAWebHandlePlaceholderWam",
    "WAWebLinkify",
    "WAWebModelStorageUtils",
    "WAWebMsgStoreExtensions",
    "WAWebNoop",
    "WAWebSchemaMessage",
    "WAWebSyncGatingUtils",
    "WAWebViewMode.flow",
    "cr:375",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = (e = n("cr:375")) != null ? e : {},
      p = m.ftsLightClient,
      _ = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "NoMessageToUpdateError"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      f = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "DuplicateMessageError"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      g = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "PreviousMsgNotUpdatableError"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    function h(e) {
      (e.length > 0 &&
        e.every(function (e) {
          return o("WAWebCommonMsgUtils").isCallLogMsg(e.type);
        })) ||
        p == null ||
        p.index().catch(r("WAWebNoop"));
    }
    async function y(e, t, n) {
      (n === void 0 && (n = !1),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "storeMessages: store ",
              ", for chat ",
              ", isHistorySync: ",
              "",
            ])),
          e.length,
          t.toLogString(),
          n,
        ),
        o("WAWebDBMessageBulkHelper").logMissingGroupParticipantLids(e, n),
        o("WAWebCommonMsgUtils").logUndefinedMessage(e),
        await o(
          "WAWebDbEncryptionKey",
        ).DbEncKeyStore.waitForFinalDbMsgEncKey());
      var a = n
        ? e
        : await o("WAWebMsgStoreExtensions").prepareNewMsgsForStore(e);
      return Promise.resolve(
        o("WAWebDBStoreMessage").storeMessageInTransaction(a, t, n),
      )
        .then(function () {
          h(a);
        })
        .catch(function (e) {
          throw e instanceof r("WAWeb-dexie").BulkError ||
            e instanceof r("WAWeb-dexie").ConstraintError
            ? new f()
            : (o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Error storing messages",
                  ])),
              ),
              e);
        });
    }
    function C(e, t) {
      var n,
        r = t == null ? ((n = e[0]) == null ? void 0 : n.id.remote) : t;
      if (r) {
        var a = e.map(function (e) {
          var t = o("WAWebDBMessageSerialization").dbRowFromMessage(e);
          return o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
            msg: t,
            chatId: r.toString(),
            hasLink: o("WAWebLinkify").hasHttpLink(e),
            pendingReadReceipt: !1,
          });
        });
        return Promise.resolve(
          o("WAWebSchemaMessage").getMessageTable().bulkCreateOrMerge(a),
        )
          .then(function () {
            h(e);
          })
          .catch(function (e) {
            throw (
              o("WALogger").WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "Error storing messages",
                  ])),
              ),
              e
            );
          });
      }
      return Promise.resolve();
    }
    function b(e, t) {
      return (
        t === void 0 && (t = !1),
        o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type)
          ? Promise.resolve(e)
          : o("WAWebModelStorageUtils")
              .getStorage()
              .lock(
                ["message"],
                async function (n) {
                  var a = n[0],
                    i = await a.get(e.id.toString());
                  if (!i || (t && !v(i)))
                    throw new _(
                      "[messaging] updateMessage: msgId::" +
                        e.id.toString() +
                        ", Failed to find previous message row in message table",
                    );
                  if (
                    !o("WAWebCommonMsgUtils").isPlaceholderMsg(i.type) &&
                    !o("WAWebCommonMsgUtils").isFutureproofMsg(i.type) &&
                    !o("WAWebCommonMsgUtils").isCallLogMsg(i.type)
                  )
                    throw (
                      o("WALogger")
                        .LOG(
                          d ||
                            (d = babelHelpers.taggedTemplateLiteralLoose([
                              "updateMessage: msgId::",
                              ", prev row not placeholder/futureproof",
                            ])),
                          e.id.toString(),
                        )
                        .tags("messaging"),
                      new g()
                    );
                  var l = R(e, i, t);
                  (i.t != null && (l.t = i.t),
                    i.ack > e.ack && (l.ack = i.ack),
                    i.serverStoreTimeMicros != null &&
                      (l.serverStoreTimeMicros = i.serverStoreTimeMicros));
                  var s = o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
                    msg: o("WAWebDBMessageSerialization").dbRowFromMessage(l),
                    chatId: e.id.remote.toString(),
                    hasLink: o("WAWebLinkify").hasHttpLink(l),
                    rowId: void 0,
                    inChatMsgId: void 0,
                    pendingReadReceipt: !1,
                  });
                  if (
                    ((s.rowId = i.rowId),
                    (s.internalId = i.internalId),
                    S(s, i),
                    (s.pendingReadReceipt =
                      i.pendingReadReceipt ===
                        o("WAWebDBMsgUtils").PendingReadReceiptType
                          .MessageEdit && s.latestEditMsgKey == null
                        ? o("WAWebDBMsgUtils").PendingReadReceiptType.Message
                        : i.pendingReadReceipt),
                    (s.pendingReadReceiptOrigin = o(
                      "WAWebDBReadReceiptOriginBindings",
                    ).getCarriedPendingReadReceiptOrigin(i, s)),
                    s.rowId == null || s.internalId == null)
                  )
                    throw r("err")(
                      "[messaging] updateMessage: msgId::" +
                        e.id.toString() +
                        ", missing rowId or internalId",
                    );
                  return (
                    await a.createOrReplace(s),
                    o("WAWebCommonMsgUtils").isPlaceholderMsg(i.type) &&
                      o(
                        "WAWebHandlePlaceholderWam",
                      ).postPlaceholderActivityPopulateEvent([
                        o("WAWebDBMessageSerialization").messageFromDbRow(i),
                      ]),
                    h([e]),
                    l
                  );
                },
                "updateMessage",
              )
      );
    }
    function v(e) {
      return (
        o("WAWebCommonMsgUtils").isCallLogMsg(e.type) &&
        !o("WAWebDBStoreMsgsUtils").isCallsOnlyRow(e)
      );
    }
    function S(e, t) {
      (o("WAWebDBStoreMsgsUtils").applyPhoneHistoryCallPosition(
        e,
        o("WAWebDBStoreMsgsUtils").hasPhoneHistoryCallPosition(t),
      ),
        o("WAWebDBStoreMsgsUtils").carryLocalMessageUserState(e, t));
    }
    function R(e, t, n) {
      var r, a;
      return e.kind === "callLog"
        ? babelHelpers.extends({}, e, {
            viewMode: n
              ? (r = t.viewMode) != null
                ? r
                : o("WAWebViewMode.flow").ViewModeType.VISIBLE
              : e.viewMode,
            switchEntryCallLogTime: t.switchEntryCallLogTime,
            switchEntryEnded: t.switchEntryEnded,
            joinableCallId:
              (a = e.joinableCallId) != null ? a : t.joinableCallId,
          })
        : babelHelpers.extends({}, e);
    }
    function L(e) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .bulkGet(e)
        .then(async function (e) {
          var t = [],
            n = e.filter(Boolean).map(function (e) {
              var n = {
                  id: e.id,
                  isStarred: o(
                    "WAWebSyncGatingUtils",
                  ).shouldPopulateStarMessageWithTimestamp()
                    ? e.t
                    : e.rowId,
                },
                r = e.associationType;
              if (r != null) {
                var a = o(
                  "WAWebAssociationProcessor",
                ).getAssociationProcessorByAssociationType(r);
                a &&
                  a.processorType ===
                    o("WAWebAssociationProcessorConstants")
                      .AssociationProcessorType.WithDetachedMessages &&
                  (t.push([e.id, r]),
                  (n = babelHelpers.extends({}, n, {
                    associationType: null,
                    viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
                    parentMsgKey: null,
                  })));
              }
              return n;
            }),
            r = [
              o("WAWebSchemaMessage").getMessageTable().bulkCreateOrMerge(n),
            ];
          (t.length &&
            r.push(
              o(
                "WAWebDBDeleteAssociatedMsgsByMsgKey",
              ).bulkDeleteMessagesByMsgKeyAndAssociationType(t),
            ),
            await Promise.all(r));
        });
    }
    function E(e) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .bulkCreateOrMerge(
          e.map(function (e) {
            return { id: e, isStarred: void 0 };
          }),
        );
    }
    ((l.NoMessageToUpdateError = _),
      (l.DuplicateMessageError = f),
      (l.PreviousMsgNotUpdatableError = g),
      (l.storeMessages = y),
      (l.updateExistingMessages = C),
      (l.updateMessage = b),
      (l.keepUserStateOfPrevRow = S),
      (l.starMessages = L),
      (l.unstarMessages = E));
  },
  98,
);
