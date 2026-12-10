__d(
  "WAWebDBProcessRevokeMsgs",
  [
    "WALogger",
    "WAWebAddonProcessRevoke",
    "WAWebApiChatUnreadMention",
    "WAWebApiOrphanRevoke",
    "WAWebAssociationProcessor",
    "WAWebBackendApi",
    "WAWebCoexV2RevokeRetention",
    "WAWebCoexV2StoredRevokeAuthorization",
    "WAWebDBAssociatedMsgsAttachDetachAPI",
    "WAWebDBRemoveMsgsAndUpdateChats",
    "WAWebDBReportingTokenUtils",
    "WAWebDBStoreRevokeMsgs",
    "WAWebInstantMsgTypes",
    "WAWebLidMigrationUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebRevoke",
    "WAWebSchemaMessage",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "cr:375",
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
      v = (e = n("cr:375")) != null ? e : {},
      S = v.ftsLightClient;
    async function R(e) {
      await E(e);
    }
    async function L(e) {
      var t = await E(e),
        n = t.cleanupEligibleKeys;
      return n;
    }
    async function E(e) {
      var t = new Set(),
        n = new Map(),
        a = new Set(),
        i = new Set(),
        l = [],
        C = new Set(
          e.map(function (e) {
            return e.revokeMsgKey.toString();
          }),
        ),
        b = [],
        v = [],
        R = new Map(),
        L = new Map(),
        E = [],
        N = [],
        M = [],
        w = [],
        A = [],
        F = e.filter(function (e) {
          var t = e.newMsgKey,
            n = e.revokeMsgKey,
            o = e.subtype,
            a = !0;
          return (
            o === "admin_revoke"
              ? !r("WAWebWid").isGroup(n.remote) &&
                !r("WAWebWid").isNewsletter(n.remote)
                ? ((a = !1), M.length < 3 && M.push(String(n)))
                : r("WAWebWid").equals(n.remote, t.remote) ||
                  ((a = !1), w.length < 3 && w.push(String(n)))
              : ((a = D(e)),
                a ||
                  (A.length < 3 &&
                    A.push({ revokeMsgKey: String(n), newMsgKey: String(t) }),
                  L.set(e.revokeMsgKey.id, e))),
            a
          );
        });
      if (
        (M.length > 0 &&
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "processRevokeMsgs: ",
                " revokeMsgKeys have not been revoked => ",
                "",
              ])),
            M.length,
            M,
          ),
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "processRevokeMsgs: admin revoke needs group/newsletter chat",
                ])),
            )
            .sendLogs("process-admin-revoke-message")),
        w.length > 0 &&
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "processRevokeMsgs: ",
                " revokes skipped (diff group) => ",
                "",
              ])),
            w.length,
            w,
          ),
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "processRevokeMsgs: admin revoke group != orig msg group",
                ])),
            )
            .sendLogs("process-admin-revoke-message")),
        A.length > 0 &&
          (o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "processRevokeMsgs: ",
                " invalid revoke requests => ",
                "",
              ])),
            A.length,
            A.map(function (e) {
              return e.revokeMsgKey;
            }),
          ),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "processRevokeMsgs: retry invalid revokes as bot invoker",
              ])),
          )),
        L.size > 0)
      )
        try {
          var O,
            B = Array.from(L.entries()),
            W = B.map(function (e) {
              return e[1].revokeMsgKey.toString();
            }),
            q = B.map(function (e) {
              var t;
              return (t = o("WAWebLidMigrationUtils").getAlternateMsgKey(
                e[1].revokeMsgKey,
              )) == null
                ? void 0
                : t.toString();
            }),
            U = await o("WAWebSchemaMessage")
              .getMessageTable()
              .bulkGet([].concat(W, q), !1);
          (U.forEach(function (e) {
            var t = !1;
            if (e != null) {
              var n = r("WAWebMsgKey").from(e.id),
                a = L.get(n.id);
              if (a != null) {
                var i = a.newMsgKey,
                  l = a.sender,
                  s = a.subtype;
                if (s !== "admin_revoke") {
                  var u = n.remote,
                    c = e.botTargetSenderJid
                      ? o("WAWebWidFactory").createWidFromWidLike(
                          e.botTargetSenderJid,
                        )
                      : null;
                  if (!(c == null || u == null)) {
                    var d =
                        e.botPluginSearchUrl != null &&
                        e.botResponseTargetId != null,
                      m = !d && e.botPluginMaybeParent === !0;
                    if (
                      (u.isGroup()
                        ? r("WAWebWid").equals.apply(
                            r("WAWebWid"),
                            o("WAWebLidMigrationUtils").toCommonAddressingMode(
                              c,
                              i.participant,
                            ),
                          ) && (t = !0)
                        : u.isBot() ||
                          (r("WAWebWid").equals.apply(
                            r("WAWebWid"),
                            o("WAWebLidMigrationUtils").toCommonAddressingMode(
                              c,
                              l,
                            ),
                          ) &&
                            (t = !0)),
                      t)
                    ) {
                      E.push(a);
                      var p = e.botResponseTargetId,
                        _ = e.internalId;
                      (d || m) &&
                        _ != null &&
                        p != null &&
                        N.push([a, { internalId: _, targetId: p }]);
                    }
                  }
                }
              }
            }
          }),
            (O = F).push.apply(O, E));
        } catch (e) {
          var V = r("getErrorSafe")(e);
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "Store Revoked Msg: re-validate bot revoke failed",
                ])),
            )
            .catching(V)
            .sendLogs("Re-validate revoke failed");
        }
      var H = new Set(F),
        G = await o(
          "WAWebCoexV2StoredRevokeAuthorization",
        ).authorizeCoexV2RevokeMsgInfos(e);
      F = G.filterAuthorizedRevokeMsgInfos(H);
      var z = await G.deferEarlyRevokes(H, C);
      z.length > 0 &&
        (await o("WAWebApiOrphanRevoke").addOrphanRevokes(
          z.map(function (e) {
            var t = e[0],
              n = e[1];
            return babelHelpers.extends({}, $(t, n), {
              requiresTargetAuthorization: !0,
            });
          }),
        ));
      var j = await o(
          "WAWebCoexV2RevokeRetention",
        ).retainCoexV2BotSecretsForAuthorizedRevokes(
          F,
          G.resolvedTargetMsgKeys,
        ),
        K = N.filter(function (e) {
          var t = e[0];
          return !G.coexV2RevokeMsgInfos.has(t);
        }).map(function (e) {
          var t = e[1];
          return t;
        });
      if (K.length > 0)
        try {
          await o("WAWebDBStoreRevokeMsgs").findAndDeleteAssociatedPluginMsg(K);
        } catch (e) {
          var Q = r("getErrorSafe")(e);
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "Store Revoked Msg: delete associated carousel revoke failed",
                ])),
            )
            .catching(Q)
            .sendLogs("Plugin carousel delete revoke failed");
        }
      var X = [],
        Y = new Set(),
        J = o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["message", "message-association"],
            async function (e) {
              var s = e[0],
                u = e[1],
                c = F.map(function (e) {
                  var t;
                  return (t = G.resolvedTargetMsgKeys.get(
                    e.revokeMsgKey.toString(),
                  )) != null
                    ? t
                    : e.revokeMsgKey;
                }),
                d = c.map(o("WAWebLidMigrationUtils").getAlternateMsgKey),
                m = [].concat(
                  c,
                  d,
                  F.map(function (e) {
                    return e.newMsgKey;
                  }),
                ),
                p = await o(
                  "WAWebDBAssociatedMsgsAttachDetachAPI",
                ).getAssociatedMsgsByParentMsgKeyFromAssociationTable(
                  m.filter(Boolean),
                ),
                _ = o(
                  "WAWebDBAssociatedMsgsAttachDetachAPI",
                ).getValidAssociatedMsgs(
                  p,
                  o("WAWebDBAssociatedMsgsAttachDetachAPI").ViewModeUpdateType
                    .Detach,
                ),
                f = _.map(function (e) {
                  return e.msgKey;
                }),
                C = [].concat(
                  m.map(function (e) {
                    return e ? e.toString() : "";
                  }),
                  f,
                ),
                S = await s.bulkGet(C, !1),
                L = [],
                E = F.length,
                T = S.slice(0, E),
                D = S.slice(E, E * 2),
                $ = S.slice(E * 2, E * 3),
                N = S.slice(E * 3).filter(Boolean),
                M = [],
                w = [],
                A = [];
              if (
                (F.forEach(function (e, t) {
                  var s,
                    u = (s = T[t]) != null ? s : D[t],
                    c = $[t];
                  if (u == null) {
                    (w.length < 3 && w.push(String(e.revokeMsgKey)), L.push(e));
                    return;
                  }
                  var d = r("WAWebMsgKey").fromString(u.id);
                  if (
                    e.skipRevokeWindow !== !0 &&
                    !o("WAWebRevoke").canRevokeOutsideWindow({
                      associationType: u.associationType,
                      revokedMsgKey: d,
                      subtype: e.subtype,
                    }) &&
                    !o("WAWebRevoke").isWithinRevokeWindow({
                      revokedMsgKey: d,
                      revokedMsgTimestamp: u.t,
                      revokeTimestamp: e.revokeTimestamp,
                    })
                  ) {
                    (G.recordRejectedRevoke(e),
                      A.length < 3 && A.push(String(e.revokeMsgKey)));
                    return;
                  }
                  if (
                    (G.recordAcceptedRevoke(e),
                    o("WAWebInstantMsgTypes").isInstantMsgType(u.type))
                  ) {
                    (i.add(u.id), l.push(P(u, e, c)));
                    return;
                  }
                  (a.add(u.id),
                    v.push(String(u.rowId)),
                    u.associationType != null &&
                      X.push([u.id, u.associationType]));
                  var m = P(u, e, c);
                  if (
                    (b.push(m),
                    k(n, e, u, m),
                    o("WAWebMsgGetters").getIsImportantMessage(u))
                  ) {
                    var p = r("WAWebMsgKey").fromString(u.id),
                      _ = p.remote.toString();
                    if (R.has(_)) {
                      var f,
                        g = (f = R.get(_)) != null ? f : [];
                      R.set(_, [].concat(g, [u.id]));
                    } else R.set(_, [u.id]);
                  }
                }),
                w.length > 0 &&
                  o("WALogger").LOG(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "processRevokeMsg: ",
                        " revokes are orphan or addon => ",
                        "",
                      ])),
                    L.length,
                    w,
                  ),
                A.length > 0 &&
                  o("WALogger").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "processRevokeMsgs: ",
                        " revokes outside window => ",
                        "",
                      ])),
                    A.length,
                    A,
                  ),
                N != null && N.length)
              ) {
                var O = x(a),
                  B = N.filter(function (e) {
                    return !o(
                      "WAWebAssociationProcessor",
                    ).isChildDeletedOnParentRevoke(e.associationType);
                  }),
                  W = N.filter(function (e) {
                    return (
                      o(
                        "WAWebAssociationProcessor",
                      ).isChildDeletedOnParentRevoke(e.associationType) &&
                      e.parentMsgKey != null &&
                      O.has(e.parentMsgKey)
                    );
                  });
                W.forEach(function (e) {
                  (a.add(e.id),
                    Y.add(e.id),
                    e.rowId != null && v.push(String(e.rowId)));
                });
                var q = o("WAWebDBAssociatedMsgsAttachDetachAPI")
                  .getDetachedForeverAssociatedMsgs(B)
                  .filter(Boolean);
                (q.forEach(function (e) {
                  e != null && !a.has(e.id) && M.push(e);
                }),
                  [].concat(B, W).forEach(function (e) {
                    X.push([e.id, e.associationType]);
                  }),
                  o("WAWebBackendApi").frontendFireAndForget(
                    "detachAssociatedMsgsForever",
                    {
                      msgIds: q.map(function (e) {
                        return e.id;
                      }),
                    },
                  ));
              }
              var U = b.filter(function (e) {
                  return (
                    e.protocolMessageKey == null || !Y.has(e.protocolMessageKey)
                  );
                }),
                V = [],
                H = [];
              return (
                a.size > 0 &&
                  V.push(
                    s.bulkRemove(Array.from(a)).catch(function (e) {
                      var t = r("getErrorSafe")(e);
                      throw (
                        o("WALogger")
                          .ERROR(
                            y ||
                              (y = babelHelpers.taggedTemplateLiteralLoose([
                                "Store Revoked Msg: failed to remove ",
                                " revoked messages",
                              ])),
                            a.size,
                          )
                          .catching(t)
                          .sendLogs(
                            "store-revoked-msg-failed-to-remove-revoked-messages",
                          ),
                        e
                      );
                    }),
                  ),
                X.length > 0 && V.push(u.bulkRemove(X)),
                await Promise.all(V),
                (U.length > 0 || M.length > 0) &&
                  H.push(
                    s.bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY(
                      [].concat(U, M),
                    ),
                  ),
                await Promise.all(H),
                I(U, n, t),
                L
              );
            },
            "processRevokeMessages",
          ),
        Z = J.then(function () {
          return T(i, l);
        }, r("WAWebNoop")),
        ee = await Promise.all([
          J,
          o("WAWebAddonProcessRevoke").processRevokeMsgs(F),
        ]),
        te = ee[0],
        ne = ee[1];
      if (
        (o(
          "WAWebCoexV2RevokeRetention",
        ).evictCoexV2RawSecretsForCommittedRevokes(
          new Set([].concat(Array.from(a), Array.from(i))),
          j,
        ),
        Y.forEach(function (e) {
          o("WAWebBackendApi").frontendFireAndForget(
            "deleteMessageFromCollectionForSync",
            { msgKey: e },
          );
        }),
        te.length > 0)
      ) {
        var re = te
          .filter(function (e) {
            return ne.has(e.revokeMsgKey);
          })
          .map(function (e) {
            return $(e, e.revokeMsgKey);
          });
        re.length > 0 && (await o("WAWebApiOrphanRevoke").addOrphanRevokes(re));
      }
      return (
        S == null || S.purge(v).catch(r("WAWebNoop")),
        o("WAWebDBReportingTokenUtils").handleDeleteReportingInfos(
          a ? Array.from(a) : [],
          { removeWholeRow: !1 },
        ),
        R.size > 0 && o("WAWebApiChatUnreadMention").removeUnreadMentionChat(R),
        await Z,
        { cleanupEligibleKeys: G.getCleanupMsgKeys(C), newlyTombstonedKeys: t }
      );
    }
    function k(e, t, n, r) {
      n.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n.viewMode,
        ) &&
        e.set(r, t.revokeMsgKey.toString());
    }
    function I(e, t, n) {
      for (var r of e) {
        var o = t.get(r);
        o != null && n.add(o);
      }
    }
    async function T(e, t) {
      e.size !== 0 &&
        (await o("WAWebDBRemoveMsgsAndUpdateChats")
          .removeMessagesAndUpdateChats(Array.from(e), function (e) {
            return o("WAWebInstantMsgTypes").isInstantMsgType(e.type);
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  C ||
                    (C = babelHelpers.taggedTemplateLiteralLoose([
                      "processRevokeMsgs: deleting revoked messages failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("delete-on-revoke-failed"),
              N(t)
            );
          }));
    }
    function D(e) {
      var t = e.authenticatedSender,
        n = e.newMsgKey,
        a = e.revokeMsgKey,
        i = e.sender;
      return (
        (r("WAWebWid").equals.apply(
          r("WAWebWid"),
          o("WAWebLidMigrationUtils").toCommonAddressingMode(
            a.remote,
            n.remote,
          ),
        ) &&
          r("WAWebWid").equals.apply(
            r("WAWebWid"),
            o("WAWebLidMigrationUtils").toCommonAddressingMode(
              a.participant,
              n.participant,
            ),
          ) &&
          a.fromMe === n.fromMe) ||
        o("WAWebRevoke").isMyRevokeOfHatchAgentReply({
          revokeKey: n,
          revoker: t != null ? t : i,
          targetKey: a,
        })
      );
    }
    function x(e) {
      var t = new Set(e);
      for (var n of e) {
        var a = o("WAWebLidMigrationUtils").getAlternateMsgKey(
          r("WAWebMsgKey").fromString(n),
        );
        a != null && t.add(a.toString());
      }
      return t;
    }
    function $(e, t) {
      var n, r, o;
      return {
        msgKey: t.toString(),
        sender: e.sender,
        authenticatedSender:
          (n =
            (r =
              e.authenticatedSender === void 0
                ? e.sender
                : e.authenticatedSender) == null
              ? void 0
              : r.toString()) != null
            ? n
            : null,
        timestamp: e.timestamp,
        subtype: (o = e.subtype) != null ? o : "sender_revoke",
      };
    }
    function P(e, t, n) {
      var a,
        i = o("WAWebRevoke").getMsgKeyAfterRevoke({
          originalKey: r("WAWebMsgKey").from(e.id),
          revokeKey: t.newMsgKey,
        });
      return {
        id: i.toString(),
        ack: e.ack,
        to: e.to,
        author: e.author,
        type: o("WAWebMsgType").MSG_TYPE.REVOKED,
        subtype: t.subtype === "admin_revoke" ? "admin" : "sender",
        revokeSender: t.sender,
        protocolMessageKey: e.id,
        protocolMessageRowId: n == null ? void 0 : n.rowId,
        from: e.from,
        t: e.t,
        rowId: e.rowId,
        internalId: e.internalId,
        messageRangeIndex: e.messageRangeIndex,
        revokeTimestamp: t.revokeTimestamp,
        disappearingModeInitiator: e.disappearingModeInitiator,
        ephemeralDuration: e.ephemeralDuration,
        ephemeralSettingTimestamp: e.ephemeralSettingTimestamp,
        viewMode: o("WAWebViewModeUtils").getRevokedViewMode({
          associationType: e.associationType,
          incomingViewMode: (a = t.viewMode) != null ? a : e.viewMode,
          msgType: e.type,
          storedViewMode: e.viewMode,
        }),
      };
    }
    async function N(e) {
      if (e.length !== 0) {
        var t = Array.from(
          new Set(
            e
              .map(function (e) {
                return e.protocolMessageKey;
              })
              .filter(Boolean)
              .map(String),
          ),
        );
        try {
          await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["message"],
              async function () {
                var n = new Set(
                  (
                    await o("WAWebSchemaMessage")
                      .getMessageTable()
                      .bulkGet(t, !1)
                  )
                    .filter(Boolean)
                    .map(function (e) {
                      return e.id;
                    }),
                );
                (await o("WAWebSchemaMessage")
                  .getMessageTable()
                  .bulkRemove(Array.from(n)),
                  await o("WAWebSchemaMessage")
                    .getMessageTable()
                    .bulkCreateOrReplace(
                      e.filter(function (e) {
                        return n.has(String(e.protocolMessageKey));
                      }),
                    ));
              },
              "storeDeleteOnRevokeTombstones",
            );
        } catch (e) {
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "processRevokeMsgs: storing tombstones for revoked messages failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("delete-on-revoke-tombstone-failed");
        }
        var n = new Map();
        (t.forEach(function (e) {
          var t,
            o = r("WAWebMsgKey").fromString(e).remote.toString();
          n.set(o, [].concat((t = n.get(o)) != null ? t : [], [e]));
        }),
          n.forEach(function (e, t) {
            o("WAWebBackendApi").frontendFireAndForget("chatDeleteMessages", {
              chatId: t,
              messageIds: e,
              removeLoaded: !0,
            });
          }));
      }
    }
    ((l.processRevokeMsgs = R),
      (l.processRevokeMsgsAndGetCleanupEligibleKeys = L),
      (l.processRevokeMsgsWithOutcome = E));
  },
  98,
);
