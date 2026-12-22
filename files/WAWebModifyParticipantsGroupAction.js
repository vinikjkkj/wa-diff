__d(
  "WAWebModifyParticipantsGroupAction",
  [
    "fbt",
    "WALogger",
    "WAWebABProps",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebFbtIntlList",
    "WAWebFrontendContactGetters",
    "WAWebGroupAddResultDialogs.react",
    "WAWebGroupAgentConflictAddResult",
    "WAWebGroupAgentRemoveNotFoundJob",
    "WAWebGroupIncompatibleDeviceAddResult",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupOutContactInvite",
    "WAWebGroupParticipantsService",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupStringsAction",
    "WAWebIncompatibleAgentRequestsRejectTriggers",
    "WAWebJidToWid",
    "WAWebMiscErrors",
    "WAWebModalManager",
    "WAWebModifyParticipantsRateLimitText",
    "WAWebNetworkStatus",
    "WAWebNoop",
    "WAWebOutContactInviteGating",
    "WAWebOutContactInviteUtils",
    "WAWebSentGroupAgentRequests",
    "WAWebStateUtils",
    "WAWebToastManager",
    "WAWebUserUtils",
    "WAWebWamEnumCompanionInviteOriginType",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "WAWebWorkFeature",
    "WDSToastImperativeHost",
    "countWhere",
    "cr:25113",
    "cr:3208",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = g || (g = o("react"));
    function y(e, t, n, r) {
      return (
        n === void 0 && (n = []),
        E({
          addMembersEntrypoint: r,
          chat: o("WAWebStateUtils").unproxy(e),
          contacts: t,
          outContacts: n,
        })
      );
    }
    function C(e, t, n) {
      return P(
        o("WAWebStateUtils").unproxy(e),
        t,
        n == null ? void 0 : n.formatNames,
        o("WAWebActionToast.react").genId(),
        n,
      );
    }
    function b(e, t, n) {
      return M(
        o("WAWebStateUtils").unproxy(e),
        t,
        n == null ? void 0 : n.formatNames,
        o("WAWebActionToast.react").genId(),
        n,
      );
    }
    function v(e, t, n) {
      return w(
        o("WAWebStateUtils").unproxy(e),
        t,
        n == null ? void 0 : n.formatNames,
        o("WAWebActionToast.react").genId(),
        n,
      );
    }
    function S(e, t) {
      return A(o("WAWebStateUtils").unproxy(e), t);
    }
    function R(e, t) {
      return F(o("WAWebStateUtils").unproxy(e), t);
    }
    var L = [];
    async function E(t) {
      var a,
        i,
        l = t.addMembersEntrypoint,
        c = t.chat,
        d = t.contacts,
        m = t.outContacts,
        p = m === void 0 ? L : m,
        _ = t.toastId,
        f = _ === void 0 ? o("WAWebActionToast.react").genId() : _,
        g = (a = c.groupMetadata) == null ? void 0 : a.participants;
      if (g == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      if (
        d.some(function (e) {
          return g.get(e.id);
        })
      )
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[groupMeta] addParticipants: already member",
              ])),
          ),
          Promise.reject(new (o("WAWebMiscErrors").ActionError)())
        );
      if (!g.canAdd())
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var y =
          ((i = c.groupMetadata) == null ? void 0 : i.isLidAddressingMode) ===
          !0,
        C = p.map(function (e) {
          return o("WAWebJidToWid").userJidToUserWid(e.id);
        }),
        b = T(c.id, d, y, C);
      O(
        c,
        b,
        [].concat(
          d.map(function (e) {
            var t = e.id;
            return t;
          }),
          C,
        ),
        "group_join",
      );
      var v = r("WAWebFbtIntlList")(
          d.map(function (e) {
            return o("WAWebFrontendContactGetters").getFormattedShortName(e);
          }),
          r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
          r("WAWebFbtIntlList").DELIMITERS.COMMA,
        ).toString(),
        S = r("WAWebFbtIntlList")(
          p.map(function (e) {
            return e.getName();
          }),
          r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
          r("WAWebFbtIntlList").DELIMITERS.COMMA,
        ).toString(),
        R = d.length === 0 && p.length > 0,
        D = R ? S : v,
        P = R ? p.length : d.length,
        N = new (o("WAWebActionToast.react").ActionType)(
          o("WAWebGroupStringsAction").addingString(D, P),
        ),
        M = b
          .then(function (e) {
            var t,
              a,
              i,
              u,
              m,
              _,
              f =
                n("cr:3208") == null
                  ? void 0
                  : n("cr:3208").getAddParticipantLimitResult(e),
              h = $(
                (t = f == null ? void 0 : f.remainingResponse) != null ? t : e,
                l,
              ),
              y = h.dialogRejections,
              C = h.reportedResponse,
              b = (a = e.invitedOutContacts) != null ? a : [],
              v = e.participants.some(function (e) {
                return e.code === "403";
              }),
              S = new Set(
                b
                  .filter(function (e) {
                    return e.code !== "200";
                  })
                  .map(function (e) {
                    return e.phoneNumberWid.toString();
                  }),
              ),
              L = p.filter(function (e) {
                return S.has(
                  o("WAWebJidToWid").userJidToUserWid(e.id).toString(),
                );
              }),
              E = r("countWhere")(b, function (e) {
                return e.code !== "200";
              }),
              T = {
                entryPoint: o("WAWebWamEnumCompanionInviteOriginType")
                  .COMPANION_INVITE_ORIGIN_TYPE.GROUPS_ADD_PARTICIPANT_SELECTOR,
                groupJid: o("WAWebWidToJid").widToGroupJid(c.id),
                groupName:
                  (i = (u = c.groupMetadata) == null ? void 0 : u.subject) !=
                  null
                    ? i
                    : "",
                invitedOutContacts: b,
                isStandaloneGroup:
                  ((m = c.groupMetadata) == null ? void 0 : m.parentGroup) ==
                    null &&
                  ((_ = c.groupMetadata) == null ? void 0 : _.isParentGroup) !==
                    !0,
                outContacts: p,
              },
              D =
                p.length > 0
                  ? function () {
                      var e = o(
                          "WAWebGroupOutContactInvite",
                        ).inviteGroupOutContacts(T),
                        t = e.offeredInvite,
                        n = e.uninvitedCount;
                      ((!R || t) && x(n),
                        t || o("WAWebModalManager").closeModalManager());
                    }
                  : r("WAWebNoop");
            o("WAWebGroupAddResultDialogs.react").runAfterAddResultDialogs(
              y,
              function () {
                v
                  ? g.sendForNeededAddRequest(e.participants, D)
                  : D == null || D();
              },
            );
            var P = e.participants.filter(function (e) {
              return e.code === "417";
            });
            if (P.length > 0) {
              var N = s._(/*BTDS*/ "", [
                  s._plural(P.length, "participant_count"),
                ]),
                M = e.participants.some(function (e) {
                  return e.code === "200";
                }),
                w = new (o("WAWebActionToast.react").ActionType)(
                  I(N, f == null ? void 0 : f.message),
                );
              if (!M) throw w;
              return w;
            }
            if (R && f == null) {
              if (
                o("WAWebGroupOutContactInvite").getServerSentInviteOutContacts(
                  T,
                ) != null
              )
                return null;
              if (
                L.length > 0 &&
                o("WAWebOutContactInviteGating").isOutContactInviteEnabled()
              ) {
                var A = r("WAWebFbtIntlList")(
                  L.map(function (e) {
                    return e.getName();
                  }),
                  r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
                  r("WAWebFbtIntlList").DELIMITERS.COMMA,
                ).toString();
                return new (o("WAWebActionToast.react").ActionType)(
                  o("WAWebGroupStringsAction").addSuccessString(A, L.length),
                );
              }
              throw new (o("WAWebActionToast.react").ActionType)(
                o(
                  "WAWebOutContactInviteUtils",
                ).getGroupInviteAddFailedToastText(E),
              );
            }
            return k(C, y, d, f == null ? void 0 : f.message);
          })
          .catch(function (e) {
            if (e instanceof o("WAWebActionToast.react").ActionType) throw e;
            p.length > 0 && o("WAWebModalManager").closeModalManager();
            var t = new (o("WAWebActionToast.react").ActionType)(
              R
                ? o(
                    "WAWebOutContactInviteUtils",
                  ).getGroupInviteAddFailedToastText(p.length)
                : s._(/*BTDS*/ "", [
                    s._plural(d.length),
                    s._param("participantNames", v),
                  ]),
              {
                actionText: s._(/*BTDS*/ ""),
                actionHandler: function () {
                  return E({
                    addMembersEntrypoint: l,
                    chat: c,
                    contacts: d,
                    outContacts: p,
                    toastId: f,
                  });
                },
              },
            );
            switch (e.status) {
              case 419:
                throw new (o("WAWebActionToast.react").ActionType)(
                  s._(/*BTDS*/ ""),
                );
              case 429: {
                if (
                  o("WAWebABProps").getABPropConfigValue(
                    "enable_group_create_or_add_rate_limiting_error_ux",
                  )
                )
                  switch (e.name) {
                    case "GroupAddParticipantTimeRateLimitServerError":
                      throw new (o("WAWebActionToast.react").ActionType)(
                        o(
                          "WAWebModifyParticipantsRateLimitText",
                        ).WAWebModifyParticipantsTimeRateLimitText(e),
                      );
                    case "GroupAddParticipantCountRateLimitServerError":
                      throw new (o("WAWebActionToast.react").ActionType)(
                        o(
                          "WAWebModifyParticipantsRateLimitText",
                        ).WAWebModifyParticipantsCountRateLimitText(e),
                      );
                  }
                throw t;
              }
              default:
                throw (
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[groupMeta] addParticipants dropped",
                      ])),
                  ),
                  t
                );
            }
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          h.jsx(o("WAWebActionToast.react").ActionToast, {
            id: f,
            initialAction: N,
            pendingAction: M,
          }),
        ),
        b
      );
    }
    function k(e, t, n, r) {
      if (e.participants.length === 0) {
        if (r != null) throw new (o("WAWebActionToast.react").ActionType)(r);
        if (o("WAWebGroupAddResultDialogs.react").hasAddResultDialogs(t))
          return null;
      }
      var a = o("WAWebGroupStringsAction").formatResult(
          e,
          o("WAWebGroupStringsAction").addSuccessString,
          function (e, t, n) {
            return o("WAWebGroupStringsAction").addFailedString({
              _status: n,
              memberNames: e,
              plural: t,
            });
          },
          o("WAWebGroupStringsAction").addPartialFailedString,
          n,
        ),
        i = new (o("WAWebActionToast.react").ActionType)(I(a, r));
      if (
        !e.participants.some(function (e) {
          var t = e.code;
          return t === "200";
        })
      )
        throw i;
      return i;
    }
    function I(e, t) {
      return t == null
        ? e
        : [e, t].join(`
`);
    }
    async function T(e, t, r, a) {
      o("WAWebWorkFeature").isWork() &&
        (await (n("cr:25113") == null
          ? void 0
          : n("cr:25113").resolveWorkGroupMutationIdentifiers(t, r)));
      var i = t.map(function (e) {
          var t = e.id;
          return t;
        }),
        l = t.map(function (e) {
          return o("WAWebGroupMutationParticipantUtils").getGroupAddParticipant(
            e,
            r,
            "addParticipants",
          );
        }),
        s = await o("WAWebSentGroupAgentRequests").recordSentGroupAgentRequests(
          e,
          i,
          "add",
        ),
        u;
      try {
        u = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).addGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").addGroupParticipants
        )(e, l, a);
      } catch (t) {
        throw (
          D(t) &&
            o(
              "WAWebIncompatibleAgentRequestsRejectTriggers",
            ).startIncompatibleAgentRequestRejectsAfterAnswer(e, s, i, []),
          t
        );
      }
      return (
        o(
          "WAWebIncompatibleAgentRequestsRejectTriggers",
        ).startIncompatibleAgentRequestRejectsAfterAnswer(
          e,
          s,
          i,
          u.participants
            .filter(function (e) {
              var t = e.code;
              return t === "200";
            })
            .map(function (e) {
              var t = e.userWid;
              return t;
            }),
        ),
        u
      );
    }
    function D(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError ||
        e instanceof
          o("WAWebBackendErrors").GroupAddParticipantTimeRateLimitServerError ||
        e instanceof
          o("WAWebBackendErrors").GroupAddParticipantCountRateLimitServerError
      );
    }
    function x(e) {
      e !== 0 &&
        o("WDSToastImperativeHost").showWDSToast({
          testid: "toast-body",
          align: "start",
          type: "error",
          message: o(
            "WAWebOutContactInviteUtils",
          ).getGroupInviteAddFailedToastText(e),
        });
    }
    function $(e, t) {
      var n = o(
          "WAWebGroupIncompatibleDeviceAddResult",
        ).splitIncompatibleDeviceRejections(e, t),
        r = n.hasIncompatibleDeviceRejection,
        a = n.reportedResponse,
        i = o("WAWebGroupAgentConflictAddResult").getAgentConflictRejectedWids(
          a.participants,
        ),
        l = o(
          "WAWebGroupIncompatibleDeviceAddResult",
        ).getMetaAiIncompatibleVersionRejectedWids(a.participants),
        s = {
          agentConflictWids: i,
          hasIncompatibleDeviceRejection: r,
          metaAiIncompatibleVersionWids: l,
        };
      return i.length === 0 && l.length === 0
        ? { dialogRejections: s, reportedResponse: a }
        : {
            dialogRejections: s,
            reportedResponse: babelHelpers.extends({}, a, {
              participants: a.participants.filter(function (e) {
                var t = e.code,
                  n = e.userWid;
                return (
                  !o(
                    "WAWebGroupAgentConflictAddResult",
                  ).isAgentConflictRejection(t, n) &&
                  !o(
                    "WAWebGroupIncompatibleDeviceAddResult",
                  ).isMetaAiIncompatibleVersionRejection(t, n)
                );
              }),
            }),
          };
    }
    async function P(e, t, n, r, a) {
      var i, l;
      (n === void 0 && (n = o("WAWebGroupStringsAction").formatMemberNames),
        r === void 0 && (r = o("WAWebActionToast.react").genId()));
      var u = (i = e.groupMetadata) == null ? void 0 : i.participants;
      if (u == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      if (
        t.some(function (e) {
          return !u.canRemove(e);
        })
      )
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var d = (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).removeGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").removeGroupParticipants
        )(
          e.id,
          t.map(function (e) {
            return o("WAWebWidFactory").asUserWidOrThrow(e.id);
          }),
          ((l = e.groupMetadata) == null ? void 0 : l.isLidAddressingMode) ===
            !0,
        ),
        m = n(
          t.map(function (e) {
            return e.contact;
          }),
        ),
        p = new (o("WAWebActionToast.react").ActionType)(
          o("WAWebGroupStringsAction").removingString(m, t.length),
        ),
        _ = d
          .then(function (r) {
            return N(e, r, t, n);
          })
          .catch(function (i) {
            var l, u;
            if (
              (o("WALogger").WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[groupMeta] removeParticipants dropped",
                  ])),
              ),
              (a == null || a.isRetriedByCaller == null
                ? void 0
                : a.isRetriedByCaller(i)) === !0)
            )
              return null;
            var d =
              a == null || a.getFailureMessage == null
                ? void 0
                : a.getFailureMessage(i);
            return new (o("WAWebActionToast.react").ActionType)(
              (l = d == null ? void 0 : d.message) != null
                ? l
                : s._(/*BTDS*/ "", [
                    s._plural(t.length),
                    s._param("participantNames", m),
                  ]),
              (d == null ? void 0 : d.allowRetry) === !1
                ? null
                : {
                    actionText: s._(/*BTDS*/ ""),
                    actionHandler:
                      (u = a == null ? void 0 : a.onTryAgain) != null
                        ? u
                        : function () {
                            return P(e, t, n, r, a);
                          },
                  },
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          h.jsx(o("WAWebActionToast.react").ActionToast, {
            id: r,
            initialAction: p,
            pendingAction: _,
          }),
        ),
        d
      );
    }
    function N(e, t, n, a) {
      a === void 0 && (a = o("WAWebGroupStringsAction").formatMemberNames);
      var i = o("WAWebGroupAgentRemoveNotFoundJob").getNotFoundGroupAgentWids(
        t,
      );
      if (i.length === 0)
        return new (o("WAWebActionToast.react").ActionType)(
          o("WAWebGroupStringsAction").formatRemoveResult(
            t,
            n.map(function (e) {
              return e.contact;
            }),
            a,
          ),
        );
      o("WAWebGroupAgentRemoveNotFoundJob")
        .removeDepartedGroupAgents(e.id, i)
        .catch(function (e) {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupMeta] removeParticipants: departed agent sync failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-agent-remove-404-sync-failed");
        });
      var l = new Set(i.map(String)),
        s = t.participants.filter(function (e) {
          var t = e.userWid;
          return !l.has(t.toString());
        });
      return s.length === 0
        ? null
        : new (o("WAWebActionToast.react").ActionType)(
            o("WAWebGroupStringsAction").formatRemoveResult(
              babelHelpers.extends({}, t, { participants: s }),
              n
                .filter(function (e) {
                  return !l.has(e.id.toString());
                })
                .map(function (e) {
                  return e.contact;
                }),
              a,
            ),
          );
    }
    async function M(e, t, n, r, a) {
      var i, l;
      (n === void 0 && (n = o("WAWebGroupStringsAction").formatMemberNames),
        r === void 0 && (r = o("WAWebActionToast.react").genId()));
      var u = (i = e.groupMetadata) == null ? void 0 : i.participants;
      if (u == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      if (
        t.some(function (e) {
          return !u.canPromote(e);
        })
      )
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var c = (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupParticipantsService").GroupParticipantsService,
            ).promoteGroupParticipants
          : o("WAWebGroupModifyParticipantsJob").promoteGroupParticipants
      )(
        e.id,
        t.map(function (e) {
          return o("WAWebWidFactory").asUserWidOrThrow(e.id);
        }),
        ((l = e.groupMetadata) == null ? void 0 : l.isLidAddressingMode) === !0,
      );
      O(
        e,
        c,
        t.map(function (e) {
          return e.id;
        }),
        null,
      );
      var d = n(
          t.map(function (e) {
            return e.contact;
          }),
        ),
        p = new (o("WAWebActionToast.react").ActionType)(
          s._(/*BTDS*/ "", [
            s._plural(t.length),
            s._param("participantNames", d),
          ]),
        ),
        _ = c
          .then(function (e) {
            var r,
              a = (r = o("WAWebGroupStringsAction")).formatResult(
                e,
                r.promoteSuccessString,
                r.promoteFailedString,
                r.promotePartialFailedString,
                t.map(function (e) {
                  return e.contact;
                }),
                n,
              );
            return new (o("WAWebActionToast.react").ActionType)(a);
          })
          .catch(function (i) {
            var l, u;
            if (
              (o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[groupMeta] promoteParticipants dropped",
                  ])),
              ),
              (a == null || a.isRetriedByCaller == null
                ? void 0
                : a.isRetriedByCaller(i)) === !0)
            )
              return null;
            var c =
              a == null || a.getFailureMessage == null
                ? void 0
                : a.getFailureMessage(i);
            return new (o("WAWebActionToast.react").ActionType)(
              (l = c == null ? void 0 : c.message) != null
                ? l
                : s._(/*BTDS*/ "", [
                    s._plural(t.length),
                    s._param("participantNames", d),
                  ]),
              (c == null ? void 0 : c.allowRetry) === !1
                ? null
                : {
                    actionText: s._(/*BTDS*/ ""),
                    actionHandler:
                      (u = a == null ? void 0 : a.onTryAgain) != null
                        ? u
                        : function () {
                            return M(e, t, n, r, a);
                          },
                  },
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          h.jsx(o("WAWebActionToast.react").ActionToast, {
            id: r,
            initialAction: p,
            pendingAction: _,
          }),
        ),
        c
      );
    }
    async function w(e, t, n, r, a) {
      var i, l;
      (n === void 0 && (n = o("WAWebGroupStringsAction").formatMemberNames),
        r === void 0 && (r = o("WAWebActionToast.react").genId()));
      var u = (i = e.groupMetadata) == null ? void 0 : i.participants;
      if (u == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      if (
        t.some(function (e) {
          return !u.canDemote(e);
        })
      )
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var c = (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).demoteGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").demoteGroupParticipants
        )(
          e.id,
          t.map(function (e) {
            return o("WAWebWidFactory").asUserWidOrThrow(e.id);
          }),
          ((l = e.groupMetadata) == null ? void 0 : l.isLidAddressingMode) ===
            !0,
        ),
        d = n(
          t.map(function (e) {
            return e.contact;
          }),
        ),
        m = new (o("WAWebActionToast.react").ActionType)(
          s._(/*BTDS*/ "", [
            s._plural(t.length),
            s._param("participantNames", d),
          ]),
        ),
        _ = c
          .then(function (e) {
            var r,
              a = (r = o("WAWebGroupStringsAction")).formatResult(
                e,
                r.demoteSuccessString,
                r.demoteFailedString,
                r.demotePartialFailedString,
                t.map(function (e) {
                  return e.contact;
                }),
                n,
              );
            return new (o("WAWebActionToast.react").ActionType)(a);
          })
          .catch(function (i) {
            var l, u;
            if (
              (o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[groupMeta] demoteParticipants dropped",
                  ])),
              ),
              (a == null || a.isRetriedByCaller == null
                ? void 0
                : a.isRetriedByCaller(i)) === !0)
            )
              return null;
            var c =
              a == null || a.getFailureMessage == null
                ? void 0
                : a.getFailureMessage(i);
            return new (o("WAWebActionToast.react").ActionType)(
              (l = c == null ? void 0 : c.message) != null
                ? l
                : s._(/*BTDS*/ "", [
                    s._plural(t.length),
                    s._param("participantNames", d),
                  ]),
              (c == null ? void 0 : c.allowRetry) === !1
                ? null
                : {
                    actionText: s._(/*BTDS*/ ""),
                    actionHandler:
                      (u = a == null ? void 0 : a.onTryAgain) != null
                        ? u
                        : function () {
                            return w(e, t, n, r, a);
                          },
                  },
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          h.jsx(o("WAWebActionToast.react").ActionToast, {
            id: r,
            initialAction: m,
            pendingAction: _,
          }),
        ),
        c
      );
    }
    function A(e, t, n) {
      var a, i;
      n === void 0 && (n = o("WAWebActionToast.react").genId());
      var l = (a = e.groupMetadata) == null ? void 0 : a.participants;
      if (l == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var u = o("WAWebGroupModifyParticipantsJob").promoteCommunityParticipants(
        e.id,
        t.map(function (e) {
          return o("WAWebWidFactory").asUserWidOrThrow(e.id);
        }),
        ((i = e.groupMetadata) == null ? void 0 : i.isLidAddressingMode) === !0,
      );
      O(
        e,
        u,
        t.map(function (e) {
          return e.id;
        }),
      );
      var c = r("WAWebFbtIntlList")(
          t.map(function (e) {
            return o("WAWebFrontendContactGetters").getFormattedShortName(
              e.contact,
            );
          }),
          r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
          r("WAWebFbtIntlList").DELIMITERS.COMMA,
        ).toString(),
        d = new (o("WAWebActionToast.react").ActionType)(
          s._(/*BTDS*/ "", [s._plural(t.length), s._param("userNames", c)]),
        ),
        m = u
          .then(function (e) {
            if (e.status === 207)
              return new (o("WAWebActionToast.react").ActionType)(
                s._(/*BTDS*/ "", [
                  s._plural(t.length),
                  s._param("userNames", c),
                ]),
              );
          })
          .catch(function (e) {
            return (
              o("WALogger").WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[groupMeta] promoteCommunityParticipants dropped",
                  ])),
              ),
              new (o("WAWebActionToast.react").ActionType)(
                s._(/*BTDS*/ "", [s._param("userNames", c)]),
              )
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          h.jsx(o("WAWebActionToast.react").ActionToast, {
            id: n,
            initialAction: d,
            pendingAction: m,
          }),
        ),
        u
      );
    }
    async function F(e, t, n) {
      var a, i;
      if (
        (n === void 0 && (n = o("WAWebActionToast.react").genId()),
        !r("WAWebNetworkStatus").online)
      ) {
        var l = r("WAWebFbtIntlList")(
            t.map(function (e) {
              return o("WAWebFrontendContactGetters").getFormattedShortName(
                e.contact,
              );
            }),
            r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
            r("WAWebFbtIntlList").DELIMITERS.COMMA,
          ).toString(),
          u =
            t.length === 1 && o("WAWebUserUtils").isMeAccount(t[0].id)
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "", [
                  s._plural(t.length),
                  s._param("userNames", l),
                ]);
        o("WDSToastImperativeHost").showWDSToast({
          testid: "toast-body",
          align: "start",
          type: "error",
          message: u,
        });
        return;
      }
      var c = (a = e.groupMetadata) == null ? void 0 : a.participants;
      if (c == null)
        return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
      var d = o("WAWebGroupModifyParticipantsJob").demoteCommunityParticipants(
          e.id,
          t.map(function (e) {
            return o("WAWebWidFactory").asUserWidOrThrow(e.id);
          }),
          ((i = e.groupMetadata) == null ? void 0 : i.isLidAddressingMode) ===
            !0,
        ),
        m = r("WAWebFbtIntlList")(
          t.map(function (e) {
            return o("WAWebFrontendContactGetters").getFormattedShortName(
              e.contact,
            );
          }),
          r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
          r("WAWebFbtIntlList").DELIMITERS.COMMA,
        ).toString(),
        p = new (o("WAWebActionToast.react").ActionType)(
          t.length === 1 && o("WAWebUserUtils").isMeAccount(t[0].id)
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "", [s._plural(t.length), s._param("userNames", m)]),
        ),
        _ = d
          .then(function (e) {
            if (e.status === 207)
              return new (o("WAWebActionToast.react").ActionType)(
                t.length === 1 && o("WAWebUserUtils").isMeAccount(t[0].id)
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ "", [
                      s._plural(t.length),
                      s._param("userNames", m),
                    ]),
              );
          })
          .catch(function (e) {
            return (
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[groupMeta] demoteCommunityParticipants dropped",
                  ])),
              ),
              new (o("WAWebActionToast.react").ActionType)(
                t.length === 1 && o("WAWebUserUtils").isMeAccount(t[0].id)
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ "", [
                      s._plural(t.length),
                      s._param("userNames", m),
                    ]),
              )
            );
          });
      (o("WAWebToastManager").ToastManager.open(
        h.jsx(o("WAWebActionToast.react").ActionToast, {
          id: n,
          initialAction: p,
          pendingAction: _,
        }),
      ),
        await d);
    }
    function O(e, t, n, a) {
      t.then(function (t) {
        return o(
          "WAWebGroupRootKeyEntryPoints",
        ).distributeCurrentRootKeyToChangedParticipants(
          e.id,
          n,
          t.participants,
          a,
        );
      }, r("WAWebNoop"));
    }
    ((l.addParticipants = y),
      (l.removeParticipants = C),
      (l.promoteParticipants = b),
      (l.demoteParticipants = v),
      (l.promoteCommunityParticipants = S),
      (l.demoteCommunityParticipants = R),
      (l.formatRemoveResultAction = N));
  },
  226,
);
