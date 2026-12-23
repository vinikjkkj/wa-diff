__d(
  "WAWebDBStoreEncryptedMsgs",
  [
    "WALogger",
    "WAPromiseMap",
    "WAWeb-dexie",
    "WAWebDBExperienceIdStore",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebDBMsgUtils",
    "WAWebDBStoreMessage",
    "WAWebDBStoreMessageAssociations",
    "WAWebDBStoreMsgsUtils",
    "WAWebGlobals",
    "WAWebModelStorageUtils",
    "WAWebMsgKey",
    "WAWebNoop",
    "WAWebPostIncomingMessageDropDBOperationFailedForMsgRows",
    "WAWebViewMode.flow",
    "WAWebWidFactory",
    "compactMap",
    "cr:375",
    "err",
    "getErrorSafe",
    "gkx",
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
      E = (e = n("cr:375")) != null ? e : {},
      k = E.ftsLightClient;
    function I(e, t, n, a, i, l, b, v, S) {
      var R, L;
      (n === void 0 && (n = !1), a === void 0 && (a = !1));
      var E = S === void 0 ? {} : S,
        I = E.requireComplete,
        N = I === void 0 ? !1 : I,
        M = ["message", "message-association"];
      o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(
        e.map(function (e) {
          var t = e[0];
          return t;
        }),
      ) && M.push("experience-id");
      var w = Array.from(
        new Set(
          [].concat(
            M,
            (R = l == null ? void 0 : l.tables) != null ? R : [],
            (L = v == null ? void 0 : v.tables) != null ? L : [],
          ),
        ),
      );
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          w,
          async function (y) {
            if (l != null && !(await l.check())) return !1;
            n &&
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "storeEncryptedDBMessages: storing ",
                    " messages: lock acquired",
                  ])),
                e.length,
              );
            var C = y[0],
              S = y[1],
              R = e;
            if (a) {
              var L = await o("WAWebDBMsgUtils").getMsgsExistByMsgKey(
                e.map(function (e) {
                  var t = e[0];
                  return t.id.toString();
                }),
              );
              if (
                ((R = e.filter(function (e, t) {
                  return !L[t];
                })),
                o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[storeEncryptedDBMessages] fallback ",
                      "/",
                      " msgs",
                    ])),
                  R.length,
                  e.length,
                ),
                R.length === 0)
              )
                return;
            }
            var E =
                b != null &&
                n &&
                !a &&
                R.length > 0 &&
                !o("WAWebGlobals").getAllowHistorySyncPutAllowDuplicate()
                  ? await C.bulkGet(
                      R.map(function (e) {
                        var t = e[0];
                        return t.id;
                      }),
                      !1,
                    )
                  : null,
              k =
                b != null && E != null
                  ? await b.findBoundedCallSlots(E, C, R)
                  : null,
              I = await o("WAWebDBStoreMsgsUtils").getLastRowId(C, n),
              M =
                E == null
                  ? void 0
                  : E.some(function (e, t) {
                      return (
                        e == null &&
                        (k == null ? void 0 : k.get(t)) === "unplaced"
                      );
                    }),
              w =
                M === !0
                  ? Math.max(
                      o("WAWebDBMessageSerialization")
                        .HISTORY_SYNC_ROWID_BOUNDARY,
                      await o("WAWebDBStoreMsgsUtils").getLastRowId(C),
                    )
                  : I;
            n &&
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "storeEncryptedDBMessages: storing ",
                    " messages: got last row id ",
                    "",
                  ])),
                e.length,
                I,
              );
            var A = t.map(function (e) {
                return o("WAWebWidFactory").createWid(e);
              }),
              F = new Map();
            (await $({
              chatWids: A,
              groupHistoryAnchor: i,
              internalIdPrefix: o("WAWebDBMessageUtils").InternalIdPrefix
                .Default,
              isHistory: n,
              messageTable: C,
              output: F,
            }),
              n &&
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "storeEncryptedDBMessages: storing ",
                      " messages: chat map built",
                    ])),
                  e.length,
                ),
              R.some(function (e) {
                var t = e[0],
                  n = e[1];
                return t.isGroupStatus === !0;
              }) &&
                (await $({
                  chatWids: A.filter(function (e) {
                    return e.isGroup();
                  }),
                  groupHistoryAnchor: i,
                  internalIdPrefix: o("WAWebDBMessageUtils").InternalIdPrefix
                    .GroupStatus,
                  isHistory: n,
                  messageTable: C,
                  output: F,
                }),
                n &&
                  o("WALogger").LOG(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "[storeEncryptedDBMessages] ",
                        " msgs: group status map built",
                      ])),
                    e.length,
                  )));
            var O = i != null,
              B = n
                ? function (e) {
                    return I - e - 1;
                  }
                : o("WAWebDBStoreMsgsUtils").liveMessageRowIdAllocator(
                    I + 1,
                    R.length,
                  ),
              W = n || O ? -1 : 1,
              q = [],
              U = (
                await o("WAPromiseMap").promiseMap(R, async function (e, t) {
                  var a,
                    i,
                    l = e[0],
                    s = e[1];
                  n && (l.isMdHistoryMsg = !0);
                  var u = r("WAWebMsgKey").fromString(l.id),
                    c = u.remote.toString(),
                    d = o("WAWebDBMessageUtils").getPrefixForInternalId(l),
                    m =
                      b == null
                        ? void 0
                        : b.getOmittedHistoryReplaySlot(
                            E == null ? void 0 : E[t],
                            u.remote,
                            d,
                          ),
                    p = k == null ? void 0 : k.get(t),
                    _ = p === "unplaced";
                  if (!(_ && (E == null ? void 0 : E[t]) != null)) {
                    var f = _
                        ? w + t + 1
                        : (a = m == null ? void 0 : m.rowId) != null
                          ? a
                          : B(t, l.type),
                      g =
                        (i = m == null ? void 0 : m.inChatMsgId) != null
                          ? i
                          : typeof p == "number"
                            ? p
                            : void 0;
                    if (g == null) {
                      var h = P(c, d),
                        y = F.get(h);
                      if (y == null || Number.isNaN(y)) {
                        q.length < 3 &&
                          q.push({
                            error: y == null ? "null" : "nan",
                            msgType: l.type,
                            msgSubtype: l.subtype,
                            mapKey: h,
                          });
                        return;
                      }
                      ((g = y + W), F.set(h, g));
                    }
                    var C =
                        !n &&
                        o("WAWebDBStoreMessage").isPendingUnreadReceipt(u, l),
                      v = o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
                        msg: _
                          ? babelHelpers.extends({}, l, {
                              viewMode:
                                o("WAWebViewMode.flow").ViewModeType
                                  .HISTORY_SYNCED_CALL_LOG,
                            })
                          : l,
                        chatId: c,
                        hasLink: s,
                        rowId: f,
                        inChatMsgId: g,
                        pendingReadReceipt: C,
                      }),
                      S = E == null ? void 0 : E[t];
                    return (
                      S != null &&
                        o("WAWebDBStoreMsgsUtils").carryLocalMessageUserState(
                          v,
                          S,
                        ),
                      o("WAWebDBStoreMsgsUtils").applyPhoneHistoryCallPosition(
                        v,
                        n && !_,
                      ),
                      v
                    );
                  }
                })
              ).filter(Boolean);
            if (q.length > 0) {
              var V = n ? "history-sync-" : "",
                H = q.map(function (e) {
                  return e.error;
                }),
                G = H.includes("null"),
                z = H.includes("nan"),
                j = "nan";
              (G && z ? (j = "null-and-nan") : G && (j = "null"),
                o("WALogger")
                  .WARN(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[storeEncryptedMessage] lastChatMsgId invalid=",
                        " ",
                        "",
                      ])),
                    q.length,
                    q.map(function (e) {
                      return (
                        "err=" +
                        e.error +
                        ",t=" +
                        String(e.msgType) +
                        ",st=" +
                        String(e.msgSubtype)
                      );
                    }),
                  )
                  .sendLogs(
                    "" +
                      V +
                      j +
                      "-error-check-lastinchatmsgidmap-lastChatMsgId",
                    { sampling: 0.1 },
                  ));
            }
            if (
              (v != null && (U = await v.prepareRows(U)),
              n &&
                o("WALogger").LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[storeEncryptedDBMessages] ",
                      " msgs: ",
                      " hydrated",
                    ])),
                  e.length,
                  U.length,
                ),
              N && U.length !== R.length)
            )
              throw r("err")("Incomplete message batch during storage");
            var K = !1;
            try {
              (await o(
                "WAWebDBStoreMessageAssociations",
              ).bulkStoreMessageAssociations(U, !0),
                n &&
                  o("WALogger").LOG(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "storeEncryptedDBMessages: storing ",
                        " messages: associations stored",
                      ])),
                    e.length,
                  ),
                (K = (E == null ? void 0 : E.some(Boolean)) === !0),
                K
                  ? await C.bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY(
                      U,
                    )
                  : await C.bulkCreateWith_ALREADY_ENCRYPTED_RECORDS_ONLY(
                      U,
                      !!n,
                    ),
                n &&
                  o("WALogger").LOG(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "storeEncryptedDBMessages: storing ",
                        " messages: stored",
                      ])),
                    e.length,
                  ));
            } catch (t) {
              var Q = r("getErrorSafe")(t);
              if (n && !K && Q instanceof r("WAWeb-dexie").BulkError)
                (o("WALogger").ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "[storeEncryptedDBMessages] BulkError, retrying bulkCreateOrReplace",
                    ])),
                ),
                  await C.bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY(
                    U,
                  ));
              else throw ((a || !T(e.length, Q)) && (D(U, Q), x(U)), Q);
            }
            return (
              await o("WAWebDBExperienceIdStore").recordReceivedExperienceIds(
                U,
              ),
              U
            );
          },
          "storeEncryptedMessages",
        )
        .then(function (t) {
          if (t === !1) return !1;
          if (t && t.length > 0) {
            var a = function () {
              r("WAWeb-dexie").ignoreTransaction(async function () {
                (n &&
                  o("WALogger").LOG(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "[storeEncryptedDBMessages] ",
                        " msgs: +",
                        " to index",
                      ])),
                    e.length,
                    t.length,
                  ),
                  await (k == null
                    ? void 0
                    : k.addToIndexingTable(
                        r("compactMap")(t, function (e) {
                          return e.rowId != null ? String(e.rowId) : null;
                        }),
                      )),
                  n &&
                    o("WALogger").LOG(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "[storeEncryptedDBMessages] ",
                          " msgs: fts index ",
                          "",
                        ])),
                      e.length,
                      t.length,
                    ),
                  k == null || k.index().catch(r("WAWebNoop")));
              });
            };
            v == null ? a() : v.afterCommit.push(a);
          }
        });
    }
    function T(e, t) {
      return e > 1 && t instanceof r("WAWeb-dexie").BulkError;
    }
    function D(e, t) {
      r("WAWeb-dexie")
        .ignoreTransaction(async function () {
          var n = e;
          if (t instanceof r("WAWeb-dexie").BulkError) {
            var a = e.map(function (e) {
                var t = e.id;
                return t.toString();
              }),
              i = await o("WAWebDBMsgUtils").getMsgsExistByMsgKey(a);
            n = e.filter(function (e, t) {
              return !i[t];
            });
          }
          n.length > 0
            ? (o("WALogger")
                .WARN(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[storeEncryptedDBMessages] dropped ",
                      " with failed/all msgs ratio ",
                      "/",
                      " err=",
                      "",
                    ])),
                  n.length,
                  n.length,
                  e.length,
                  t,
                )
                .sendLogs("incoming-message-drop-db-operation-failed", {
                  sampling: 0.01,
                }),
              o(
                "WAWebPostIncomingMessageDropDBOperationFailedForMsgRows",
              ).postIncomingMessageDropDBOperationFailedForMsgRows(n))
            : o("WALogger").WARN(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "storeEncryptedDBMessages: all ",
                    " message(s) are already in the DB",
                  ])),
                e.length,
              );
        })
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "storeEncryptedDBMessages: failed to post db error metrics: ",
                  "",
                ])),
              e,
            )
            .sendLogs("failed-to-post-db-error-metrics");
        });
    }
    function x(e) {
      if (!r("gkx")("26258")) {
        var t = [],
          n = function (n) {
            var e = new Set(),
              r = function (o, a) {
                Object.entries(o).forEach(function (n) {
                  var o = n[0],
                    i = n[1];
                  if (typeof i == "function") {
                    var l = [].concat(a, [o]).join(".");
                    t.length < 3 && t.push({ path: l, value: i });
                  } else if (i != null && typeof i == "object") {
                    if (e.has(i)) return;
                    (e.add(i), r(i, [].concat(a, [o])));
                  }
                });
              };
            r(n, []);
          };
        try {
          e.forEach(n);
        } catch (e) {
          o("WALogger").WARN(
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "storeEncryptedDBMessages: failed to log bad message properties: ",
                "",
              ])),
            e,
          );
        }
        t.length > 0 &&
          o("WALogger").WARN(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "[storeEncryptedDBMessages] ",
                " fn props can't clone: ",
                "",
              ])),
            t.length,
            t.map(function (e) {
              return "'" + e.path + "'=" + String(e.value);
            }),
          );
      }
    }
    async function $(e) {
      var t = e.chatWids,
        n = e.groupHistoryAnchor,
        r = n === void 0 ? null : n,
        a = e.internalIdPrefix,
        i =
          a === void 0 ? o("WAWebDBMessageUtils").InternalIdPrefix.Default : a,
        l = e.isHistory,
        s = e.messageTable,
        u = e.output;
      if (t.length === 0) return Promise.resolve();
      var c = i;
      await Promise.all(
        t.map(function (e) {
          if (
            !(
              i === o("WAWebDBMessageUtils").InternalIdPrefix.GroupStatus &&
              !e.isGroup()
            )
          ) {
            if (r != null && r.chatId.equals(e)) {
              u.set(P(e.toString(), c), r.anchorInChatMsgId);
              return;
            }
            var t = c + o("WAWebDBMessageUtils").beginningOfChat(e),
              n = c + o("WAWebDBMessageUtils").endOfChat(e);
            return s
              .between(["internalId"], t, n, {
                limit: 1,
                reverse: !l,
                returnKeyType: "keys",
              })
              .then(function (t) {
                var n = o(
                  "WAWebDBStoreMsgsUtils",
                ).INLINE_MESSAGE_STARTING_INDEX;
                (t.length > 0 &&
                  t[0] != null &&
                  (n = o(
                    "WAWebDBStoreMsgsUtils",
                  ).getMessageIdAllocationBoundary(
                    o("WAWebDBMessageUtils").getInChatMsgId(t[0]),
                    l,
                  )),
                  u.set(P(e.toString(), c), n));
              });
          }
        }),
      );
    }
    function P(e, t) {
      return (t === void 0 && (t = ""), t + e);
    }
    ((l.storeEncryptedDBMessages = I),
      (l.isEligibleForFallback = T),
      (l.buildLastInChatMsgIdMap = $));
  },
  98,
);
