__d(
  "WAWebDBMessageBulkHelper",
  [
    "WALogger",
    "WALoggerUtils",
    "WAWebApiContact",
    "WAWebBackendApi",
    "WAWebBizBroadcastProHiddenChatClassifier",
    "WAWebBizBroadcastProHiddenChatStorage",
    "WAWebBulkMessageWriteTiming",
    "WAWebChatViewMode.flow",
    "WAWebCommonMsgUtils",
    "WAWebCurrentUser",
    "WAWebDBAddOnProviders",
    "WAWebDBCAPIPermissions",
    "WAWebDBChatValidation",
    "WAWebDBEncryptMultipleMsgs",
    "WAWebDBExperienceIdStore",
    "WAWebDBMessageUtils",
    "WAWebDBStoreEncryptedMsgs",
    "WAWebDBStoreNewsletterEncryptedMsgs",
    "WAWebLidMigrationUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgDataUtils",
    "WAWebMsgGetters",
    "WAWebMsgStoreExtensions",
    "WAWebNewsletterDBUtils",
    "WAWebQuarantineDataStore",
    "WAWebSchemaChat",
    "WAWebSchemaGroupMetadata",
    "WAWebUserPrefsPhoneNumberHidingThreadPromotionMigration",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebVoipGatingUtils",
    "WAWebWamEnumWebcChatCreateCreationMethod",
    "WAWebWebcChatCreateWamEvent",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
    "countWhere",
    "err",
    "getErrorSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b;
    async function v(e, t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.requireComplete,
        s = l === void 0 ? !1 : l,
        u = await o("WAWebMsgStoreExtensions").prepareNewMsgsForStore(e);
      try {
        await R(u, t, !1, n, s);
      } catch (e) {
        var c = r("getErrorSafe")(e);
        if (
          n == null &&
          o("WAWebDBStoreEncryptedMsgs").isEligibleForFallback(u.length, c)
        )
          await R(u, t, !0, void 0, s);
        else throw c;
      }
    }
    async function S(t, n) {
      try {
        var a,
          i = t.filter(function (e) {
            var t = e.id.participant;
            return (
              t &&
              t.isLid() &&
              o("WAWebLidMigrationUtils").toPn(t) == null &&
              e.id.remote.isGroup() &&
              !o("WAWebUserUtils").isMeAccount(t)
            );
          });
        if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
          var l = r("compactMap")(i, function (e) {
            return e.id.participant;
          });
          if (l.length > 0) {
            var _ = await o("WAWebApiContact").bulkGetContactRecord(l),
              f = _.reduce(function (e, t) {
                return (
                  (t == null ? void 0 : t.id) != null &&
                    (t == null ? void 0 : t.username) != null &&
                    e.add(t.id),
                  e
                );
              }, new Set());
            i = i.filter(function (e) {
              var t = e.id.participant;
              return t && !f.has(t.toString());
            });
          }
        }
        if (i.length === 0) return;
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "logMissingGroupParticipantLids: has some participants with missing Lids",
            ])),
        );
        var g = [];
        (i.forEach(function (e) {
          g.length < 3 && g.push({ type: e.type, subtype: e.subtype });
        }),
          o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "logMissingGroupParticipantLids: Missing PN mappings while saving ",
                " Lid group messages. types/subtypes => ",
                "",
              ])),
            i.length,
            JSON.stringify(g),
          ));
        var h = new Set(
          i.map(function (e) {
            return e.id.remote.toString();
          }),
        );
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "logMissingGroupParticipantLids: number affected groups: ",
              "",
            ])),
          h.size,
        );
        var y = await o("WAWebSchemaGroupMetadata")
            .getGroupMetadataTable()
            .anyOf(["id"], Array.from(h)),
          C = [];
        (y.forEach(function (e) {
          C.length < 3 &&
            C.push({ announce: e.announce, isParentGroup: e.isParentGroup });
        }),
          y.length > 0 &&
            o("WALogger").ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "logMissingGroupParticipantLids: Missing PN mappings while saving Lid group messages for ",
                  " groups. announce/isParent => ",
                  "",
                ])),
              y.length,
              JSON.stringify(C),
            ));
        var b = y.filter(function (e) {
          return (e == null ? void 0 : e.announce) === !1;
        });
        if (b.length === 0) return;
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "logMissingGroupParticipantLids: number non Cag Groups: ",
              "",
            ])),
          b.length,
        );
        var v = r("countWhere")(b, function (e) {
            return !!(e != null && e.isLidAddressingMode);
          }),
          S = b.length - v;
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "logMissingGroupParticipantLids: Missing PN mappings while saving Lid group messages. lid groups count: ",
                ", pn groups count: ",
                `,
          is history: `,
                "",
              ])),
            v,
            S,
            (a = n == null ? void 0 : n.toString()) != null ? a : "na",
          )
          .sendLogs("no-pn-mapping-for-group-lid-message");
      } catch (e) {
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Could not log missing Lids ",
                "",
              ])),
            e,
          )
          .sendLogs("could-not-log-missing-lids");
      }
    }
    async function R(e, t, n, a, i) {
      o("WAWebCurrentUser").isEmployee() &&
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "persistNewMessagesInBulk: ",
              "",
            ])),
          e.map(function (e) {
            var t;
            return e == null || (t = e.id) == null ? void 0 : t.id;
          }),
        );
      var l = o("WAWebQuarantineDataStore").extractQuarantineDataFromMessages(
        e,
      );
      S(e);
      var s = await Promise.all([
          a == null ? E(e) : null,
          o("WAWebDBEncryptMultipleMsgs").encryptMultipleDBMsgs(e, !1),
        ]),
        u = s[0],
        c = s[1];
      if ((a != null || i) && c.length !== e.length)
        throw r("err")(
          a != null
            ? "Could not prepare the complete scoped message batch"
            : "Incomplete message batch before storage",
        );
      var d = [],
        m = ["chat", "fts-indexing-queue", "message", "message-association"],
        p = l.length > 0 ? [].concat(m, ["quarantine-data"]) : m;
      o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(e) &&
        p.push("experience-id");
      var g = a == null ? p : Array.from(new Set([].concat(p, a.tables))),
        h = o("WAWebBulkMessageWriteTiming").beginBulkMessageWrite(),
        y = !1,
        C;
      try {
        ((C = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            g,
            async function (r) {
              var s = r[0],
                m = r[1],
                p = r[2],
                _ = r[3],
                g = r[4],
                h = function () {
                  return o(
                    "WAWebDBStoreEncryptedMsgs",
                  ).storeEncryptedDBMessages(
                    c,
                    t,
                    !1,
                    n,
                    null,
                    void 0,
                    void 0,
                    a != null
                      ? {
                          tables: a.tables,
                          prepareRows: a.prepareRows,
                          afterCommit: d,
                        }
                      : void 0,
                    { requireComplete: i },
                  );
                };
              u == null && (await h());
              var y = u != null ? u : await E(e);
              return (
                o("WALogger")
                  .LOG(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "persistNewMessagesInBulk: bulkCreateOrMerge",
                      ])),
                  )
                  .tags("missing-lid"),
                o("WAWebDBChatValidation").validateAccountLidInChatRows(
                  y.chatUpdates,
                  "persistNewMessagesInBulk",
                ),
                await s.bulkCreateOrMerge(y.chatUpdates),
                u != null && (await h()),
                await o(
                  "WAWebQuarantineDataStore",
                ).bulkCreateOrReplaceQuarantineData(l, g),
                await (a == null ? void 0 : a.finishInLock()),
                y
              );
            },
            "persistNewMessagesInBulk",
          )),
          (y = !0));
      } finally {
        o("WAWebBulkMessageWriteTiming").endBulkMessageWrite(h, y);
      }
      var b = C,
        v = b.capiCallingPermissionUpdates,
        R = b.chatUpdates;
      (d.forEach(function (e) {
        return e();
      }),
        v.length > 0 &&
          o("WAWebBackendApi").frontendFireAndForget(
            "bulkUpdateChatCapiCallingPermissionType",
            { updates: v },
          ));
      var L = [];
      for (var k of R) {
        var I = k.chatViewMode,
          T = k.id,
          D = k.t;
        if (I != null) {
          var x = { id: o("WAWebWidFactory").createWid(T), chatViewMode: I };
          (D != null && (x.t = D), L.push(x));
        }
      }
      L.length > 0 &&
        o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
          updates: L,
        });
    }
    async function L(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.requireComplete,
        i = a === void 0 ? !1 : a,
        l = await Promise.all([
          E(e),
          o("WAWebDBEncryptMultipleMsgs").encryptMultipleDBMsgs(e, !1),
          o("WAWebNewsletterDBUtils")
            .getGuestNewsletterJids(
              e.map(function (e) {
                return e.id.remote.toString();
              }),
            )
            .catch(function (e) {
              return (
                o("WALogger").WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "persistNewNewsletterMessagesInBulk: newsletter membership lookup failed",
                    ])),
                ),
                new Set()
              );
            }),
        ]),
        s = l[0],
        u = l[1],
        c = l[2];
      if (i && u.length !== e.length)
        throw r("err")("Incomplete newsletter message batch before storage");
      var d = s.capiCallingPermissionUpdates,
        m = s.chatUpdates,
        p = ["chat", "message", "message-association"];
      o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(e) &&
        p.push("experience-id");
      var _ = await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          p,
          async function (e) {
            var t = e[0];
            return (
              o("WALogger")
                .LOG(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "persistNewNewsletterMessagesInBulk: bulkCreateOrMerge",
                    ])),
                )
                .tags("missing-lid"),
              o("WAWebDBChatValidation").validateAccountLidInChatRows(
                m,
                "persistNewNewsletterMessagesInBulk",
              ),
              await t.bulkCreateOrMerge(m),
              o(
                "WAWebDBStoreNewsletterEncryptedMsgs",
              ).storeEncryptedNewsletterMessages(u, c, { requireComplete: i })
            );
          },
          "persistNewNewsletterMessagesInBulk",
        );
      (o(
        "WAWebDBStoreNewsletterEncryptedMsgs",
      ).queueNewsletterMessagesForSearch(_),
        d.length > 0 &&
          o("WAWebBackendApi").frontendFireAndForget(
            "bulkUpdateChatCapiCallingPermissionType",
            { updates: d },
          ));
    }
    async function E(e) {
      var t = new Map(),
        n = new Set(),
        a = new Set(),
        i = new Map(),
        l = !1;
      e.forEach(function (e) {
        var r = e.id,
          s = r.remote.toString();
        if (
          r.remote.isRegularUser() &&
          o(
            "WAWebBizBroadcastProHiddenChatClassifier",
          ).isBizBroadcastProHiddenChatsEnabled()
        ) {
          l = !0;
          var u = i.get(s);
          u == null ? i.set(s, [e]) : u.push(e);
        }
        var c = t.get(s) || {
            unread: 0,
            t: 0,
            unreadMentionsOfMe: [],
            broadcast: e.broadcast === !0,
          },
          d = I(e);
        if (!o("WAWebMsgGetters").getIsStatus(e) && d != null) {
          if (
            (d === "message" && n.add(s),
            o("WAWebMsgGetters").countsTowardChatUnread(e) &&
              ((c.unread += 1), o("WAWebMsgGetters").getIsImportantMessage(e)))
          ) {
            var m = { id: e.id.toString(), timestamp: e.t };
            c.unreadMentionsOfMe
              ? c.unreadMentionsOfMe.push(m)
              : (c.unreadMentionsOfMe = [m]);
          }
          (e.t != null && e.t > 0 && a.add(e.id.toString()),
            e.t != null && e.t > c.t && (c.t = Math.max(e.t, c.t)),
            t.set(s, c));
        }
        var p = o("WAWebDBMessageUtils").isCoexCallingPermissionsRequestMessage(
            e,
          ),
          _ =
            !p &&
            o("WAWebDBMessageUtils").isCoexCallingPermissionsResponseMessage(e);
        (p || _) &&
          o("WAWebVoipGatingUtils").isCoexCallingPermissionsEnabled() &&
          (n.add(s),
          p
            ? (c.capiCallingPermissionType = o(
                "WAWebDBCAPIPermissions",
              ).CloudAPICallingPermissionType.PENDING)
            : _ &&
              (c.capiCallingPermissionType = o(
                "WAWebDBMessageUtils",
              ).getSelectedCallingPermissions(e)),
          t.set(s, c));
      });
      var s = Array.from(t.keys()),
        u = Array.from(i.keys()).filter(function (e) {
          return !t.has(e);
        }),
        c = await o("WAWebSchemaChat").getChatTable().bulkGet(s.concat(u)),
        d = [],
        m = [];
      s.forEach(function (e, t) {
        (c[t] != null || n.has(e)) && (d.push(e), m.push(c[t]));
      });
      var p = r("justknobx")._("310"),
        _ = [],
        f = [],
        g = m.map(function (e, r) {
          var a,
            i,
            l,
            s = d[r],
            u = t.get(s),
            c = (u == null ? void 0 : u.unread) || 0,
            m = Math.max(0, e ? e.unreadCount : 0),
            g = (u == null ? void 0 : u.t) || void 0;
          if (
            (e && e.t != null && (g == null || e.t > g) && (g = e.t),
            e != null && !n.has(s))
          )
            return { id: s, t: g };
          var h = [],
            y =
              (a = e == null ? void 0 : e.archiveAtMentionViewedInDrawer) !=
              null
                ? a
                : !1,
            C =
              (i = u == null ? void 0 : u.unreadMentionsOfMe) != null ? i : [],
            b =
              (l = e == null ? void 0 : e.unreadMentionsOfMe) != null ? l : [];
          (C.length > 0 && (y = !1), (h = C.concat(b)));
          var v = {
            id: s,
            unreadCount: m + c,
            t: g,
            unreadMentionsOfMe: h,
            archiveAtMentionViewedInDrawer: y,
          };
          p &&
            e == null &&
            (u == null ? void 0 : u.broadcast) === !0 &&
            (v.createdLocally = !0);
          var S = o("WAWebWidFactory").createWid(s),
            R = u == null ? void 0 : u.capiCallingPermissionType;
          return (
            R != null &&
              ((v.capiCallingPermissionType = R),
              _.push({ chatId: S, capiCallingPermissionType: R })),
            o("WAWebLidMigrationUtils").shouldHaveAccountLid(S) &&
              (e == null
                ? ((v.accountLid = o("WAWebLidMigrationUtils")
                    .toUserLidOrThrow(S)
                    .toString()),
                  S.isLid() &&
                    (o("WAWebApiContact").getPhoneNumber(S) != null ||
                    o(
                      "WAWebUserPrefsPhoneNumberHidingThreadPromotionMigration",
                    ).hasPhoneNumberHidingThreadPromotionMigrationStarted()
                      ? (v.lidOriginType =
                          o("WAWebUsernameTypes").LidOriginType.GENERAL)
                      : (v.lidOriginType =
                          o("WAWebUsernameTypes").LidOriginType.PNH_CTWA)))
                : e.accountLid == null &&
                  f.length < 3 &&
                  f.push(S.toLogString())),
            v
          );
        });
      (f.length > 0 &&
        o("WALogger")
          .ERROR(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "getUpdatedChatMetadata: ",
                " chats from DB have no account_lid => ",
                "",
              ])),
            f.length,
            f,
          )
          .sendLogs("chat-in-db-has-no-account-lid")
          .tags("missing-lid"),
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume][msg-cache]: storing chat updates for ",
              " chats",
            ])),
          g.length,
        ));
      var h = m.some(function (e) {
        return e == null;
      });
      if (h) {
        var v = new Set(
            m.map(function (e) {
              return e == null ? void 0 : e.id;
            }),
          ),
          S = r("countWhere")(d, function (e) {
            return r("WAWebWid").isRegularUserNoImply(e) && !v.has(e);
          });
        S > 0 &&
          (new (o("WAWebWebcChatCreateWamEvent").WebcChatCreateWamEvent)({
            creationMethod: o("WAWebWamEnumWebcChatCreateCreationMethod")
              .WEBC_CHAT_CREATE_CREATION_METHOD.MISSING_WHEN_SAVING_MESSAGE,
            noCreated: S,
          }).commit(),
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume][msg-cache]: missing chats when saving message: ",
                  "",
                ])),
              S,
            )
            .sendLogs("missing-chats-when-saving-message", {
              sampling: r("gkx")("26258")
                ? o("WALoggerUtils").dynamicLoggingSampling(1e-4)
                : 1,
            }));
      }
      if (!l) return { chatUpdates: g, capiCallingPermissionUpdates: _ };
      var R = g.map(function (e, t) {
        return k(m[t], e, i, a);
      });
      return (
        u.forEach(function (e, t) {
          var n = c[s.length + t];
          (n == null ? void 0 : n.chatViewMode) ===
            o("WAWebChatViewMode.flow").ChatViewModeType
              .ONLY_MARKETING_FROM_SELF && R.push(k(n, { id: e }, i, a));
        }),
        { chatUpdates: R, capiCallingPermissionUpdates: _ }
      );
    }
    function k(e, t, n, r) {
      var a = n.get(t.id);
      return a == null
        ? t
        : o(
            "WAWebBizBroadcastProHiddenChatStorage",
          ).applyBizBroadcastProHiddenChatState(
            e,
            t,
            a,
            o("WAWebWidFactory").createWid(t.id),
            r,
          );
    }
    function I(e) {
      return o("WAWebMsgGetters").getIsUnreadType(e) || T(e)
        ? "message"
        : r("justknobx")._("6733") &&
            o("WAWebMsgDataUtils").isChatOrderingGroupEvent(e)
          ? "event"
          : null;
    }
    function T(e) {
      return (
        o("WAWebCommonMsgUtils").isFutureproofMsg(
          o("WAWebMsgGetters").getType(e),
        ) &&
        !e.id.remote.isBroadcast() &&
        o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(e) ==
          null &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          e.viewMode,
        )
      );
    }
    ((l.persistNewMessagesInBulk = v),
      (l.logMissingGroupParticipantLids = S),
      (l.persistNewNewsletterMessagesInBulk = L),
      (l.getChatListMessageMovement = I));
  },
  98,
);
