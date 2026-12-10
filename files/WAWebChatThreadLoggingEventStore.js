__d(
  "WAWebChatThreadLoggingEventStore",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAShiftTimer",
    "WAWebAfterReadUtils",
    "WAWebApiBulkGetChats",
    "WAWebApiChatThreadLoggingPendingEvents",
    "WAWebApiContact",
    "WAWebApiVerifiedBusinessName",
    "WAWebBotTypes",
    "WAWebChatThreadLoggingBoolFlagFields",
    "WAWebChatThreadLoggingCountFields",
    "WAWebChatThreadLoggingUtils",
    "WAWebDBBulkGetIsContactABusiness",
    "WAWebDBGetStarredMessagesForChat",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGetBizCatalogType",
    "WAWebGetChatTypeInd",
    "WAWebGetThreadType",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebSchemaBusinessProfile",
    "WAWebSchemaParticipant",
    "WAWebSchemaProfilePicThumb",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WAWebWamEnumChatOriginsType",
    "WAWebWamEnumChatType",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWidToJid",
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
      _ = r("JSResourceForInteraction")("WAWebOrgCoMemberThreads").__setRef(
        "WAWebChatThreadLoggingEventStore",
      ),
      f = 5,
      g = (function () {
        function t(t, n) {
          var r = this;
          ((this.metadataStore = t),
            (this.$1 = new Map()),
            (this.$2 = n != null ? n : f),
            (this.$3 = new (o("WAShiftTimer").ShiftTimer)(function () {
              r.$4().catch(function (t) {
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "ChatThreadLoggingEventStoreImpl: flush error",
                    ])),
                );
              });
            })));
        }
        var n = t.prototype;
        return (
          (n.handleMessages = async function (t) {
            var e = this,
              n = await this.metadataStore.getOffset();
            if (n == null) {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[ChatThreadLoggingEventStoreImpl] handleMessages: no offset",
                  ])),
              );
              return;
            }
            var r = await this.metadataStore.getLastUploadedStartTs();
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "ChatThreadLoggingEventStoreImpl: lastUploadedStartTs=",
                  "",
                ])),
              r,
            );
            var a = [],
              i = 0;
            (t.forEach(function (t) {
              if (
                o("WAWebChatThreadLoggingUtils").shouldUpdateChatEvent(
                  n,
                  t.ts,
                  r,
                )
              ) {
                var l = o("WAWebChatThreadLoggingUtils").computeStartTs(
                    n,
                    t.ts,
                  ),
                  s = t.chatId.toString({ legacy: !0 }),
                  u = s + "_" + String(l),
                  c = e.$1.get(u),
                  d =
                    c != null
                      ? c
                      : babelHelpers.extends(
                          {},
                          o("WAWebChatThreadLoggingCountFields").COUNT_FIELDS,
                          o("WAWebChatThreadLoggingBoolFlagFields").FLAG_FIELDS,
                          {
                            startTs: l,
                            chatId: s,
                            addMsgsSent: 0,
                            addMsgsReceived: 0,
                            addMsgsRead: 0,
                            addViewOnceMsgsSent: 0,
                            addViewOnceMsgsReceived: 0,
                            addViewOnceMsgsOpened: 0,
                            addCallOffersSent: 0,
                            addCallOffersReceived: 0,
                            addTotalCallDuration: 0,
                            addCommerceMsgsSent: 0,
                            addCommerceMsgsReceived: 0,
                            addPdpInquiriesSent: 0,
                            addReactionsSent: 0,
                            addReactionsReceived: 0,
                            addForwardMessagesSent: 0,
                            addForwardMessagesReceived: 0,
                            addEditedMsgsSent: 0,
                            addBotMessagesSent: 0,
                            addBotMessagesReceived: 0,
                            addBotMessagesEdited: 0,
                            addEventCreationMessagesSent: 0,
                            addEventCreationMessagesReceived: 0,
                            addEventResponseMessagesSent: 0,
                            addEventResponseMessagesReceived: 0,
                            addEventGroupStatusReplyOthersToOwn: 0,
                            addEventGroupStatusReplyOthersToOthers: 0,
                            addEventGroupStatusReplyOwnToOwn: 0,
                            addEventGroupStatusReplyOwnToOthers: 0,
                            addEventGroupStatusLikeOthersToOthers: 0,
                            addEventGroupStatusLikeOthersToOwn: 0,
                            addEventGroupStatusLikeOwnToOthers: 0,
                            addEventGroupStatusLikeOwnToOwn: 0,
                          },
                        );
                c == null && e.$1.set(u, d);
                var m = o(
                    "WAWebChatThreadLoggingCountFields",
                  ).toMaybeCountActionType(t.activityType),
                  p = o(
                    "WAWebChatThreadLoggingBoolFlagFields",
                  ).toMaybeBoolFlagActionType(t.activityType);
                if (m != null) d[m] += 1;
                else if (p != null)
                  d[p] = t.boolValue === void 0 ? !0 : t.boolValue;
                else
                  switch (t.activityType) {
                    case "msgSend":
                      ((d.addMsgsSent += 1),
                        t.isViewOnce && (d.addViewOnceMsgsSent += 1),
                        t.isCommerceMessage === !0 &&
                          (d.addCommerceMsgsSent += 1),
                        t.isPdpInquiry === !0 && (d.addPdpInquiriesSent += 1),
                        t.isReply && (d.repliesSent += 1),
                        t.isReaction && (d.addReactionsSent += 1),
                        t.isForwarded && (d.addForwardMessagesSent += 1),
                        t.isEdit && (d.addEditedMsgsSent += 1),
                        t.isBot && (d.addBotMessagesSent += 1),
                        t.isEventCreation &&
                          (d.addEventCreationMessagesSent += 1),
                        t.isEventResponse &&
                          (d.addEventResponseMessagesSent += 1),
                        t.isAfterRead === !0 && (d.afterReadMessagesSent += 1),
                        y(d, t.isAfterRead));
                      break;
                    case "msgReceive":
                      h(d, t);
                      break;
                    case "msgRead":
                      d.addMsgsRead += t.readCount;
                      break;
                    case "afterReadMsgExpired":
                      ((d.afterReadMessagesExpired += 1),
                        t.wasUnread && (d.afterReadMessagesUnreadExpired += 1));
                      break;
                    case "groupStatusMsgReceive":
                      ((d.addMsgsReceived += 1),
                        t.isGroupStatusReplyOthersToOwn &&
                          (d.addEventGroupStatusReplyOthersToOwn += 1),
                        t.isGroupStatusReplyOthersToOthers &&
                          (d.addEventGroupStatusReplyOthersToOthers += 1),
                        t.isGroupStatusLikeOthersToOthers &&
                          (d.addEventGroupStatusLikeOthersToOthers += 1),
                        t.isGroupStatusLikeOthersToOwn &&
                          (d.addEventGroupStatusLikeOthersToOwn += 1));
                      break;
                    case "groupStatusMsgSend":
                      ((d.addMsgsSent += 1),
                        t.isGroupStatusReplyOwnToOwn &&
                          (d.addEventGroupStatusReplyOwnToOwn += 1),
                        t.isGroupStatusReplyOwnToOthers &&
                          (d.addEventGroupStatusReplyOwnToOthers += 1));
                      break;
                    case "groupStatusLikeSend":
                      t.isOwnStatus
                        ? (d.addEventGroupStatusLikeOwnToOwn += 1)
                        : (d.addEventGroupStatusLikeOwnToOthers += 1);
                      break;
                    case "viewOnceOpen":
                      d.addViewOnceMsgsOpened += 1;
                      break;
                    case "voipCall":
                      (t.outgoing
                        ? (d.addCallOffersSent += 1)
                        : (d.addCallOffersReceived += 1),
                        (d.addTotalCallDuration += t.durationInSeconds));
                      break;
                    default:
                      (i++, a.length < 3 && a.push(t.activityType));
                  }
              }
            }),
              i > 0 &&
                o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " invalid event store info types => ",
                      "",
                    ])),
                  i,
                  a,
                ),
              await this.$5());
          }),
          (n.$5 = function () {
            this.$3.onOrBefore(this.$2 * 1e3);
          }),
          (n.$4 = async function () {
            var e = Array.from(this.$1.values());
            (this.$1.clear(),
              await o(
                "WAWebApiChatThreadLoggingPendingEvents",
              ).createOrUpdateChatEvents(e));
          }),
          (n.$6 = async function (t) {
            var e = o("WAWebApiBulkGetChats").bulkGetChats(
                t.map(function (e) {
                  return o("WAWebWidFactory").createWid(e.chatId);
                }),
              ),
              n = e.then(function (e) {
                return F(e);
              }),
              a = e.then(function (e) {
                return O(e);
              }),
              i = e.then(function (e) {
                return B(e);
              }),
              l = e.then(function (e) {
                return U(e);
              }),
              s = e.then(function (e) {
                return V(e);
              }),
              u = e.then(q),
              c = i.then(W),
              p = e.then(function (e) {
                return H(e);
              }),
              _ = e.then(function (e) {
                return G(e);
              }),
              f = e.then(C),
              g = await Promise.all([e, n, a, i, u, l, s, p, _, c, f]),
              h = g[0],
              y = g[1],
              b = g[2],
              v = g[3],
              S = g[4],
              R = g[5],
              L = g[6],
              E = g[7],
              k = g[8],
              I = g[9],
              T = g[10],
              D = await Promise.all([
                o("WAWebChatThreadLoggingUtils").getMeHasUsername(),
                o("WAWebChatThreadLoggingUtils").getMeHasUsernamePin(),
              ]),
              x = D[0],
              $ = D[1],
              P = t.length,
              N = {
                chatRows: h.length,
                starredCounts: y.length,
                isABusiness: b.length,
                groupMetadataRows: v.length,
                groupParticipantsRows: S.length,
                businessProfileRows: R.length,
                contactFromChatRows: L.length,
                profilePicThumbRows: E.length,
              };
            for (var M of Object.entries(N)) {
              var w = M[0],
                A = M[1];
              A !== P &&
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[ChatThreadLoggingEventStore] len mismatch ",
                        " exp=",
                        " got=",
                        "",
                      ])),
                    w,
                    P,
                    A,
                  )
                  .sendLogs(
                    "chatThreadLoggingEventStore-array-length-mismatch-" + w,
                  );
            }
            return Promise.all(
              t.map(async function (e, t) {
                var n,
                  a,
                  i,
                  l,
                  s,
                  u,
                  c,
                  d,
                  m,
                  p = h[t],
                  _ = o("WAWebWidFactory").createWid(e.chatId),
                  f = _.isGroup(),
                  g = v[t],
                  C = o("WAWebBotTypes").BizBotAutomatedType.cast(
                    (n = R[t]) == null ? void 0 : n.automatedType,
                  ),
                  D = f
                    ? {
                        isAGroup: f,
                        groupSize:
                          (a =
                            (i = S[t]) == null || (i = i.participants) == null
                              ? void 0
                              : i.length) != null
                            ? a
                            : 1,
                        groupType:
                          g == null
                            ? o("WAWebGroupType").GroupType.DEFAULT
                            : o("WAWebGroupMetadataGetters").getGroupType(g),
                      }
                    : {
                        isAGroup: f,
                        isAContact: _.isUserNotPSA()
                          ? await o("WAWebApiContact").isAddressBookContact(
                              o("WAWebWidToJid").widToUserJid(_),
                            )
                          : !1,
                        automatedType: C,
                      },
                  P = ((l = p == null ? void 0 : p.pin) != null ? l : 0) > 0,
                  N = (s = p == null ? void 0 : p.archive) != null ? s : !1,
                  M = y[t],
                  w = (u = p == null ? void 0 : p.unreadCount) != null ? u : 0,
                  A =
                    ((c = p == null ? void 0 : p.muteExpiration) != null
                      ? c
                      : 0) !== 0,
                  F = b[t]
                    ? await o("WAWebGetBizCatalogType").getBizCatalogType(_)
                    : null,
                  O =
                    r("WAWebWid").isStringLid(e.chatId) ||
                    (g == null ? void 0 : g.defaultSubgroup) === !0,
                  B = o("WAWebUserUtils").isMeAccount(_),
                  W = _.isBot(),
                  q = o(
                    "WAWebChatThreadLoggingUtils",
                  ).getWamDisappearingModeInitiatedByMe(
                    p == null ? void 0 : p.disappearingModeInitiatedByMe,
                  ),
                  U = o(
                    "WAWebChatThreadLoggingUtils",
                  ).getWamDisappearingModeTrigger(
                    p == null ? void 0 : p.disappearingModeTrigger,
                  );
                r("WAWebWid").isGroup(p == null ? void 0 : p.id) &&
                  ((q = o(
                    "WAWebChatThreadLoggingUtils",
                  ).getWamDisappearingModeInitiatedByMe(
                    g == null ? void 0 : g.disappearingModeInitiatedByMe,
                  )),
                  (U = o(
                    "WAWebChatThreadLoggingUtils",
                  ).getWamDisappearingModeTriggerGroups(
                    g == null ? void 0 : g.disappearingModeTrigger,
                  )));
                var V = x,
                  H = $,
                  G = null,
                  z = !1,
                  j = L[t];
                if (j != null) {
                  var K = o("WAWebWidFactory").createWid(j.id);
                  G = o(
                    "WAWebChatThreadLoggingUtils",
                  ).getOppositeVisibleIdentificationType(
                    j,
                    K.isLid() ? "lid" : "pn",
                  );
                  var Q = o("WAWebLidMigrationUtils").toPn(K) != null,
                    X = o("WAWebUsernameTypes").isPresentUsername(j.username);
                  z = !Q && X;
                }
                var Y = null,
                  J = null,
                  Z = null;
                if (!f && _.isRegularUser()) {
                  var ee, te;
                  ((Y = e.msgsSent > 0),
                    (J =
                      ((ee = E[t]) == null ? void 0 : ee.eurl) != null ||
                      ((te = E[t]) == null ? void 0 : te.previewEurl) != null),
                    (Z = p != null && k.has(p.id)));
                }
                var ne = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .OTHERS;
                if (
                  (_.isLid() &&
                    (ne = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                      .LID_CTWA),
                  p != null && p.lidOriginType)
                )
                  switch (p == null ? void 0 : p.lidOriginType) {
                    case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                      ne = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                        .LID_CTWA;
                      break;
                    case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                      ne = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                        .OTHERS;
                      break;
                  }
                return babelHelpers.extends({}, e, {
                  isPinned: P,
                  isArchived: N,
                  contactInfo: D,
                  threadType: o("WAWebGetThreadType").getThreadTypeFromWid(
                    _,
                    g == null
                      ? null
                      : o("WAWebGroupMetadataGetters").getGroupType(g),
                  ),
                  chatTypeInd: I[t],
                  messagesStarred: M,
                  messagesUnread: w,
                  isMuted: A,
                  bizCatalogType: F,
                  isPnhEnabledChat: O,
                  isMessageYourself: B,
                  isUserAgent: W,
                  ephemeralityInitiator: q,
                  ephemeralityTriggerAction: U,
                  isUsernameThread: z,
                  hasUsername: V,
                  hasUsernamePin: H,
                  oppositeVisibleIdentification: G,
                  isUsernameThreadAtCreation:
                    (d = p == null ? void 0 : p.isUsernameThreadAtCreation) !=
                    null
                      ? d
                      : void 0,
                  hasReplied1On1: Y != null ? Y : void 0,
                  sharesCommonGroup: Z != null ? Z : void 0,
                  isOrgCoMemberThread: (m = T[t]) != null ? m : void 0,
                  oppositePartyHasProfilePhoto: J != null ? J : void 0,
                  chatOrigins: ne,
                  afterReadDuration:
                    (p == null ? void 0 : p.afterReadDuration) != null &&
                    o("WAWebAfterReadUtils").isAfterReadEnabled()
                      ? p.afterReadDuration
                      : void 0,
                });
              }),
            );
            function F(e) {
              return Promise.all(
                e.map(async function (e) {
                  return e == null
                    ? 0
                    : (
                        await o(
                          "WAWebDBGetStarredMessagesForChat",
                        ).getStarredMessagesForChat(
                          o("WAWebWidFactory").createWid(e.id),
                          Number.MAX_SAFE_INTEGER,
                        )
                      ).length;
                }),
              );
            }
            function O(e) {
              return o(
                "WAWebDBBulkGetIsContactABusiness",
              ).bulkGetIsContactABusiness(
                e.map(function (e) {
                  return e == null
                    ? null
                    : o("WAWebWidFactory").createWid(e.id);
                }),
              );
            }
            function B(e) {
              return o("WAWebDBGroupsGroupMetadata").bulkGetGroupMetadata(
                e.map(function (e) {
                  return e == null
                    ? null
                    : o("WAWebWidFactory").createWid(e.id);
                }),
              );
            }
            async function W(e) {
              try {
                var n = t.map(function (t, n) {
                    var r;
                    return o("WAWebGetChatTypeInd").getChatTypeWid(
                      o("WAWebWidFactory").createWid(t.chatId),
                      (r = e[n]) == null ? void 0 : r.owner,
                    );
                  }),
                  a = Array.from(new Set(n)),
                  i = await o(
                    "WAWebApiVerifiedBusinessName",
                  ).bulkGetVerifiedBusinessNameRecordsLidAware(a),
                  l = new Map(
                    a.map(function (e, t) {
                      return [e, o("WAWebGetChatTypeInd").getChatTypeInd(i[t])];
                    }),
                  );
                return n.map(function (e) {
                  var t;
                  return (t = l.get(e)) != null
                    ? t
                    : o("WAWebWamEnumChatType").CHAT_TYPE.UNKNOWN;
                });
              } catch (e) {
                return (
                  o("WALogger")
                    .WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "[ChatThreadLoggingEventStore] chat type lookup failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs(
                      "chatThreadLoggingEventStore-chat-type-lookup-failed",
                    ),
                  t.map(function () {
                    return o("WAWebWamEnumChatType").CHAT_TYPE.UNKNOWN;
                  })
                );
              }
            }
            function q(e) {
              return o("WAWebSchemaParticipant")
                .getParticipantTable()
                .bulkGet(
                  e.map(function (e) {
                    return e == null
                      ? ""
                      : o("WAWebWidFactory").createWid(e.id).toString();
                  }),
                );
            }
            function U(e) {
              return o("WAWebSchemaBusinessProfile")
                .getBusinessProfileTable()
                .bulkGet(
                  e.map(function (e) {
                    return e == null
                      ? ""
                      : o("WAWebWidFactory").createWid(e.id).toString();
                  }),
                );
            }
            function V(e) {
              return r("WAWebLidAwareContactsDB").bulkGet(
                e.map(function (e) {
                  if (e == null) return "";
                  var t = o("WAWebWidFactory").createWid(e.id);
                  if (!t.isRegularUser()) return "";
                  if (!t.isLid()) return t.toJid();
                  var n = o("WAWebApiContact").getPhoneNumber(t);
                  return n == null ? t.toJid() : "";
                }),
              );
            }
            function H(e) {
              return o("WAWebSchemaProfilePicThumb")
                .getProfilePicThumbTable()
                .bulkGet(
                  e.map(function (e) {
                    return e == null
                      ? ""
                      : o("WAWebWidFactory").createWid(e.id).toString();
                  }),
                );
            }
            async function G(e) {
              var t = new Map();
              for (var n of e)
                if (n != null) {
                  var a = o("WAWebWidFactory").createWid(n.id);
                  if (!(!a.isRegularUser() || r("WAWebWid").isGroup(n.id))) {
                    t.set(n.id, n.id);
                    var i = n.id.replace("@c.us", "@s.whatsapp.net");
                    i !== n.id && t.set(i, n.id);
                    var l = o("WAWebApiContact").getAlternateUserWid(a);
                    l != null && t.set(l.toString(), n.id);
                  }
                }
              if (t.size === 0) return new Set();
              var s = await o("WAWebSchemaParticipant")
                  .getParticipantTable()
                  .anyOf(["participants"], Array.from(t.keys())),
                u = new Set();
              for (var c of s) {
                var d,
                  m = (d = c.participants) != null ? d : [];
                if (
                  m.some(function (e) {
                    return o("WAWebUserUtils").isMeAccount(
                      o("WAWebWidFactory").createWid(e),
                    );
                  })
                )
                  for (var p of m) {
                    var _ = t.get(p);
                    _ != null && u.add(_);
                  }
              }
              return u;
            }
          }),
          (n.getEvent = async function (t, n) {
            this.$1.size > 0 && (await this.$4());
            var e = await o(
              "WAWebApiChatThreadLoggingPendingEvents",
            ).getChatEvent(t, n);
            return e == null ? null : (await this.$6([e]))[0];
          }),
          (n.getBeforeInclusive = async function (t) {
            return (
              this.$1.size > 0 && (await this.$4()),
              this.$6(
                await o(
                  "WAWebApiChatThreadLoggingPendingEvents",
                ).getBeforeInclusive(t),
              )
            );
          }),
          (n.deleteBeforeInclusive = async function (t) {
            return (
              this.$1.size > 0 && (await this.$4()),
              o("WAWebApiChatThreadLoggingPendingEvents").deleteBeforeInclusive(
                t,
              )
            );
          }),
          t
        );
      })();
    function h(e, t) {
      if (t.isExcludedModification === !0) {
        t.isBot && t.isEdit && (e.addBotMessagesEdited += 1);
        return;
      }
      ((e.addMsgsReceived += 1),
        t.isViewOnce && (e.addViewOnceMsgsReceived += 1),
        t.isCommerceMessage === !0 && (e.addCommerceMsgsReceived += 1),
        t.isReaction && (e.addReactionsReceived += 1),
        t.isForwarded && (e.addForwardMessagesReceived += 1),
        t.isBot &&
          (t.isEdit
            ? (e.addBotMessagesEdited += 1)
            : (e.addBotMessagesReceived += 1)),
        t.isEventCreation && (e.addEventCreationMessagesReceived += 1),
        t.isEventResponse && (e.addEventResponseMessagesReceived += 1),
        t.isAfterRead === !0 && (e.afterReadMessagesReceived += 1),
        y(e, t.isAfterRead));
    }
    function y(e, t) {
      t === !0 ? (e.afterReadTurnedOn = !0) : (e.afterReadTurnedOff = !0);
    }
    async function C(e) {
      if (
        !e.some(function (e) {
          return (e == null ? void 0 : e.accountLid) != null;
        })
      )
        return e.map(function () {
          return null;
        });
      try {
        var t = await _.load();
        return await t.getOrgCoMemberThreads(e.map(b));
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[ChatThreadLoggingEventStore] org co-membership read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs(
              "chatThreadLoggingEventStore-org-co-membership-read-failed",
            ),
          e.map(function () {
            return null;
          })
        );
      }
    }
    function b(e) {
      if (e == null) return null;
      var t = e.accountLid;
      return {
        chatWid: o("WAWebWidFactory").createWid(e.id),
        accountWid: t == null ? null : o("WAWebWidFactory").createWid(t),
      };
    }
    l.ChatThreadLoggingEventStoreImpl = g;
  },
  98,
);
