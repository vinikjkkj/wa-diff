__d(
  "WAWebEmployeePendingGroupAction",
  [
    "fbt",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebContactCollection",
    "WAWebContactQueryService",
    "WAWebContactSyncLogger",
    "WAWebDrawerManager",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeePendingActionBusy",
    "WAWebEmployeePendingActionGate",
    "WAWebEmployeePendingActionStore",
    "WAWebEmployeePendingActionUsage",
    "WAWebEmployeePendingGroupBackgroundSend",
    "WAWebEmployeePendingGroupDirectCreate",
    "WAWebEmployeePendingGroupNotAdded",
    "WAWebEmployeePendingNewGroupFlow.react",
    "WAWebEmployeePendingSendAction",
    "WAWebExecApiCmdNewGroup",
    "WAWebFindChatAction",
    "WAWebGroupGatingUtils",
    "WAWebKeyboardTabUtils",
    "WAWebModalManager",
    "WAWebNavBarTypes",
    "WAWebQueryExistsJob",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUnnamedNewGroupAlreadyExistsModal.react",
    "WAWebUserUtils",
    "WAWebWidFactory",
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
      f = _ || (_ = o("react")),
      g = "meeting_group",
      h = "offline_delivery_end_from_bridge",
      y = 300 * 1e3,
      C = 10,
      b = 256;
    function v(e) {
      return S(
        e != null
          ? e
          : o("WAWebEmployeePendingActionStore").takePendingGroupAction(),
      );
    }
    async function S(t) {
      if (t == null) return !1;
      var n = await L(t);
      if ((t.onClaimResult == null || t.onClaimResult(n != null), n == null))
        return !1;
      var a = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        g,
        a,
        "pending_action_claimed",
      );
      var i = Array.from(new Set(n.participants));
      if (i.length > b) return (G(a, "too_many"), !1);
      var l = await k(i, n).catch(function (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[employee_pending_actions] attendee lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("employee-pending-group-lookup-failed"),
          null
        );
      });
      return l == null
        ? (G(a, "create_error"), !1)
        : l.contacts.length === 0
          ? (G(a, "no_participants"), !1)
          : (await R(t))
            ? D(H(n.subject), l, t)
            : (G(a, "timeout"), !1);
    }
    function R(e) {
      var t = e.capturedAt,
        n = e.nonce,
        r = e.transport;
      return r === "url"
        ? Promise.resolve(!0)
        : o("WAWebEmployeePendingActionBusy").holdTabWhenFree(
            n,
            t +
              o("WAWebEmployeePendingActionStore").PENDING_ACTION_TTL_MS -
              Date.now(),
          );
    }
    async function L(e) {
      var t = e.nonce,
        n = e.text,
        r = e.transport,
        a = r === "port",
        i = function (t) {
          return (
            a
              ? o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  g,
                  r,
                  t,
                )
              : G(r, t),
            null
          );
        },
        l = function () {
          return a
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(
                e.capturedAt,
              )
            : y;
        };
      if (!(await E(l()))) return a ? i("timeout") : null;
      var s = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (s === "gate_off") return null;
      if (s === "no_extension") return i("no_extension");
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            g,
            r,
            "not_allowed",
          ),
          a ||
            o("WAWebModalManager").ModalManager.open(
              f.jsx(
                o("WAWebReachoutTimelockRestrictedModalLoadable")
                  .ReachoutTimelockRestrictedModalLoadable,
                {},
              ),
            ),
          null
        );
      var u =
        n != null
          ? {
              kind: "group",
              nonce: t,
              textSha256: await o("WAWebEmployeePendingSendAction").sha256Hex(
                n,
              ),
            }
          : { kind: "group", nonce: t };
      if (a && l() <= 0) return i("timeout");
      var c = await (a
        ? o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(u, l())
        : o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(u));
      return !c.ok || c.kind !== "group"
        ? i(
            c.ok
              ? "claim_error"
              : o("WAWebEmployeePendingActionUsage").toClaimFallbackReason(
                  c.error,
                ),
          )
        : c;
    }
    function E(e) {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            var n = function () {
                (window.clearTimeout(r), t(!0));
              },
              r = window.setTimeout(function () {
                (o("WAWebCmd").Cmd.off(h, n), t(!1));
              }, e);
            o("WAWebCmd").Cmd.once(h, n);
          });
    }
    async function k(e, t) {
      var n = await I(e),
        r = n.filter(Boolean).filter(function (e) {
          return !o("WAWebUserUtils").isMeAccount(e);
        });
      return {
        contacts: r.map(function (e) {
          return o("WAWebContactCollection").ContactCollection.gadd(e);
        }),
        notAdded: o("WAWebEmployeePendingGroupNotAdded").getNotAddedPeople(
          t,
          e.filter(function (e, t) {
            return n[t] == null;
          }),
        ),
        skipped: e.length - n.filter(Boolean).length,
      };
    }
    function I(e) {
      for (var t = [], n = 0; n < e.length; n += C) t.push(e.slice(n, n + C));
      return t.reduce(function (e, t) {
        return e.then(async function (e) {
          return [].concat(e, await Promise.all(t.map(T)));
        });
      }, Promise.resolve([]));
    }
    async function T(e) {
      var t = o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebContactQueryService").ContactQueryService,
            ).queryPhoneExists
          : o("WAWebQueryExistsJob").queryPhoneExists,
        n = await t(
          e,
          o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.DEEPLINK,
        ),
        r = n == null ? void 0 : n.wid;
      return r == null
        ? null
        : o("WAWebWidFactory").createUserWidOrThrow(r.toString());
    }
    function D(e, t, n) {
      return o("WAWebEmployeePendingGroupDirectCreate").isGroupNonceSpent(
        n.nonce,
      )
        ? (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            g,
            n.transport,
            "not_found",
          ),
          !1)
        : (o("WAWebEmployeePendingGroupDirectCreate").canCreateGroupDirectly(
            e,
            t.contacts.length,
          )
            ? x(e, t, n)
            : O(e, t, n),
          !0);
    }
    function x(e, t, n) {
      var r = o("WAWebEmployeePendingGroupDirectCreate").findGroupToOffer(
          n.nonce,
          e,
          t.contacts,
        ),
        a = r.group,
        i = r.hasDisappearingMatch;
      a != null
        ? $(a, e, t, n)
        : F(e, t, n, i ? "existing_group_disappearing" : void 0);
    }
    function $(e, t, n, a) {
      var i = !1,
        l = function (t) {
          return function () {
            i ||
              ((i = !0),
              o("WAWebModalManager").ModalManager.off("close_alert", s),
              o("WAWebModalManager").ModalManager.closeAlert(),
              t());
          };
        },
        s = l(function () {
          return P(a);
        }),
        u = l(function () {
          return w(e, t, n, a);
        }),
        c = l(function () {
          return F(t, n, a, "new_group_despite_match");
        });
      (o("WAWebModalManager").ModalManager.on("close_alert", s),
        o("WAWebModalManager").ModalManager.openAlert(
          f.jsx(r("WAWebUnnamedNewGroupAlreadyExistsModal.react"), {
            existingUnnamedGroup: e.id,
            description: N(e.name),
            viewGroupText: a.text != null ? M(e.name) : void 0,
            onViewGroup: u,
            onCreateNewGroupClick: c,
            onCancel: s,
            onEnd: s,
          }),
        ));
    }
    function P(e) {
      var t = e.nonce,
        n = e.transport;
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        g,
        n,
        "pending_action_cancelled",
      ),
        o("WAWebEmployeePendingActionBusy").releaseTab(t));
    }
    function N(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function M(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "group name",
          o("WAWebEmployeePendingSendAction").shortenGroupName(e),
        ),
      ]);
    }
    function w(e, t, n, a) {
      var i = e.id,
        l = e.name,
        s = function (i) {
          (o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[employee_pending_actions] existing group open failed",
                ])),
            )
            .catching(r("getErrorSafe")(i))
            .sendLogs("employee-pending-group-reuse-open-failed"),
            O(t, n, a));
        };
      (W(),
        o("WAWebFindChatAction")
          .findOrCreateLatestChat(i, "existingMeetingGroup")
          .then(function (e) {
            var t = e.chat;
            return o("WAWebCmd")
              .Cmd.openChatBottom({
                chat: t,
                chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                  .ExistingGroupRedirect,
              })
              .then(function (e) {
                return e ? t : null;
              });
          })
          .then(function (e) {
            if (e == null) {
              s();
              return;
            }
            (o("WAWebComposeBoxActions").ComposeBoxActions.focus(e),
              A(e, l, n.skipped, a));
          }, s));
    }
    function A(e, t, n, r) {
      var a = r.nonce,
        i = r.text,
        l = r.transport;
      if (
        (n > 0 && X(V(n)),
        i != null && o("WAWebEmployeePendingSendAction").hasDraftInChat(e))
      ) {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          g,
          l,
          "edited",
        ),
          o("WAWebEmployeePendingActionBusy").releaseTab(a),
          X(o("WAWebEmployeePendingSendAction").getDraftKeptText(t, !0)));
        return;
      }
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        g,
        l,
        "pending_action_done",
        { result: "existing_group" },
      ),
        i == null && X(U(t)),
        q(o("WAWebWidFactory").asGroupWidOrThrow(e.id), r, t));
    }
    function F(e, t, n, a) {
      var i = n.nonce,
        l = n.transport;
      W();
      var s = o("WAWebChatCollection").ChatCollection.getActive();
      o("WAWebEmployeePendingGroupDirectCreate")
        .createGroupDirectly(i, e, t.contacts)
        .then(
          function (i) {
            if (i == null) {
              O(e, t, n);
              return;
            }
            (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
              g,
              l,
              "pending_action_done",
              { result: a },
            ),
              q(i, n),
              o("WAWebEmployeePendingGroupDirectCreate")
                .openCreatedGroupChat(i, s)
                .then(
                  function (e) {
                    e === "moved_on" &&
                      o("WAWebEmployeePendingGroupBackgroundSend")
                        .sendGroupMessageInBackground(i)
                        .catch(function (e) {
                          o("WALogger")
                            .ERROR(
                              c ||
                                (c = babelHelpers.taggedTemplateLiteralLoose([
                                  "[employee_pending_actions] background group message rejected",
                                ])),
                            )
                            .catching(r("getErrorSafe")(e))
                            .sendLogs(
                              "employee-pending-group-message-background-rejected",
                            );
                        });
                  },
                  function (e) {
                    o("WALogger")
                      .WARN(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
                            "[employee_pending_actions] new group chat did not open",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e));
                  },
                ),
              t.notAdded != null
                ? o(
                    "WAWebEmployeePendingGroupDirectCreate",
                  ).showNotAddedAfterDirectCreate(t.notAdded, i)
                : t.skipped > 0 && X(V(t.skipped)));
          },
          function (e) {
            (o("WALogger")
              .ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] group create unconfirmed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("employee-pending-group-create-unconfirmed"),
              o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                g,
                l,
                "create_error",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(i));
          },
        )
        .catch(function (e) {
          (o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[employee_pending_actions] direct group create failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("employee-pending-group-direct-failed"),
            o("WAWebEmployeePendingActionBusy").releaseTab(i));
        });
    }
    function O(e, t, n) {
      var r = t.contacts,
        a = t.notAdded,
        i = t.skipped,
        l = n.nonce,
        s = n.transport,
        u = !1,
        c = function (t) {
          (t.then(
            function (e) {
              e != null &&
                ((u = !0),
                o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                  g,
                  s,
                  "pending_action_done",
                ),
                q(e, n));
            },
            function () {},
          ),
            o("WAWebExecApiCmdNewGroup").closeDrawerOnGroupCreation(t));
        },
        d = function () {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            u ||
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                g,
                s,
                "pending_action_cancelled",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(l)));
        };
      (W(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          f.jsx(
            o("WAWebEmployeePendingNewGroupFlow.react")
              .EmployeePendingNewGroupFlow,
            {
              notice: B(a, i),
              initialEphemeralDuration: o(
                "WAWebEmployeePendingGroupDirectCreate",
              ).MEETING_GROUP_EPHEMERAL_DURATION,
              initialParticipants: r,
              initialSubject: e,
              isSubFlow: !1,
              onCreateGroup: c,
              onEnd: d,
            },
          ),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ),
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          g,
          s,
          "pending_action_opened",
          {
            participantCount: o(
              "WAWebEmployeePendingActionUsage",
            ).toPeopleCount(r.length),
            skippedCount: o("WAWebEmployeePendingActionUsage").toPeopleCount(i),
          },
        ));
    }
    function B(e, t) {
      return e != null
        ? o("WAWebEmployeePendingGroupNotAdded").getNotAddedBeforeCreateText(e)
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")])
          : null;
    }
    function W() {
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    function q(e, t, n) {
      var r = t.nonce,
        a = t.text,
        i = t.transport;
      if (a == null) {
        o("WAWebEmployeePendingActionBusy").releaseTab(r);
        return;
      }
      (o("WAWebEmployeePendingActionStore").setPendingGroupMessage({
        nonce: r,
        groupId: e,
        existingGroupName: n,
        text: a,
        transport: i,
        createdAt: Date.now(),
      }),
        window.setTimeout(function () {
          var e = o("WAWebEmployeePendingActionStore").takeUntakenGroupMessage(
            r,
          );
          e != null &&
            (o("WAWebEmployeePendingSendAction").keepGroupMessageAsDraft(
              e,
              "timeout",
            ),
            o("WAWebEmployeePendingActionBusy").releaseTab(r));
        }, o("WAWebEmployeePendingActionStore").GROUP_MESSAGE_TTL_MS));
    }
    function U(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function V(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function H(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    function G(e, t) {
      (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(g, e, t),
        X(z(t)));
    }
    function z(e) {
      return e === "no_participants"
        ? s._(/*BTDS*/ "")
        : e === "too_many"
          ? s._(/*BTDS*/ "")
          : e === "no_extension"
            ? j()
            : e === "disabled"
              ? K()
              : Q();
    }
    function j() {
      return (function (e) {
        return e === "off" ? K() : e === "no_answer" ? Q() : s._(/*BTDS*/ "");
      })(
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).getEmployeeCommandExtensionState(),
      );
    }
    function K() {
      return s._(/*BTDS*/ "");
    }
    function Q() {
      return s._(/*BTDS*/ "");
    }
    function X(e) {
      o("WAWebToastManager").ToastManager.open(
        f.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    l.runPendingGroupAction = v;
  },
  226,
);
