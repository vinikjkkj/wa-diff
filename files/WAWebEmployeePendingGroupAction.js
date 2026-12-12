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
      _ = p || (p = o("react")),
      f = "meeting_group",
      g = "offline_delivery_end_from_bridge",
      h = 300 * 1e3,
      y = 10,
      C = 256;
    function b(e) {
      return v(
        e != null
          ? e
          : o("WAWebEmployeePendingActionStore").takePendingGroupAction(),
      );
    }
    async function v(t) {
      if (t == null) return !1;
      var n = await R(t);
      if ((t.onClaimResult == null || t.onClaimResult(n != null), n == null))
        return !1;
      var a = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        f,
        a,
        "pending_action_claimed",
      );
      var i = Array.from(new Set(n.participants));
      if (i.length > C) return (H(a, "too_many"), !1);
      var l = await E(i, n).catch(function (t) {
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
        ? (H(a, "create_error"), !1)
        : l.contacts.length === 0
          ? (H(a, "no_participants"), !1)
          : (await S(t))
            ? T(V(n.subject), l, t)
            : (H(a, "timeout"), !1);
    }
    function S(e) {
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
    async function R(e) {
      var t = e.nonce,
        n = e.text,
        r = e.transport,
        a = r === "port",
        i = function (t) {
          return (
            a
              ? o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  f,
                  r,
                  t,
                )
              : H(r, t),
            null
          );
        },
        l = function () {
          return a
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(
                e.capturedAt,
              )
            : h;
        };
      if (!(await L(l()))) return a ? i("timeout") : null;
      var s = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (s === "gate_off") return null;
      if (s === "no_extension") return i("no_extension");
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            f,
            r,
            "not_allowed",
          ),
          a ||
            o("WAWebModalManager").ModalManager.open(
              _.jsx(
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
    function L(e) {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            var n = function () {
                (window.clearTimeout(r), t(!0));
              },
              r = window.setTimeout(function () {
                (o("WAWebCmd").Cmd.off(g, n), t(!1));
              }, e);
            o("WAWebCmd").Cmd.once(g, n);
          });
    }
    async function E(e, t) {
      var n = await k(e),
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
    function k(e) {
      for (var t = [], n = 0; n < e.length; n += y) t.push(e.slice(n, n + y));
      return t.reduce(function (e, t) {
        return e.then(async function (e) {
          return [].concat(e, await Promise.all(t.map(I)));
        });
      }, Promise.resolve([]));
    }
    async function I(e) {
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
    function T(e, t, n) {
      return o("WAWebEmployeePendingGroupDirectCreate").isGroupNonceSpent(
        n.nonce,
      )
        ? (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            f,
            n.transport,
            "not_found",
          ),
          !1)
        : (o("WAWebEmployeePendingGroupDirectCreate").canCreateGroupDirectly(
            e,
            t.contacts.length,
          )
            ? D(e, t, n)
            : F(e, t, n),
          !0);
    }
    function D(e, t, n) {
      var r = o("WAWebEmployeePendingGroupDirectCreate").findGroupToOffer(
          n.nonce,
          e,
          t.contacts,
        ),
        a = r.group,
        i = r.hasDisappearingMatch;
      a != null
        ? x(a, e, t, n)
        : A(e, t, n, i ? "existing_group_disappearing" : void 0);
    }
    function x(e, t, n, a) {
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
          return $(a);
        }),
        u = l(function () {
          return M(e, t, n, a);
        }),
        c = l(function () {
          return A(t, n, a, "new_group_despite_match");
        });
      (o("WAWebModalManager").ModalManager.on("close_alert", s),
        o("WAWebModalManager").ModalManager.openAlert(
          _.jsx(r("WAWebUnnamedNewGroupAlreadyExistsModal.react"), {
            existingUnnamedGroup: e.id,
            description: P(e.name),
            viewGroupText: a.text != null ? N(e.name) : void 0,
            onViewGroup: u,
            onCreateNewGroupClick: c,
            onCancel: s,
            onEnd: s,
          }),
        ));
    }
    function $(e) {
      var t = e.nonce,
        n = e.transport;
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        f,
        n,
        "pending_action_cancelled",
      ),
        o("WAWebEmployeePendingActionBusy").releaseTab(t));
    }
    function P(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function N(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "group name",
          o("WAWebEmployeePendingSendAction").shortenGroupName(e),
        ),
      ]);
    }
    function M(e, t, n, a) {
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
            F(t, n, a));
        };
      (B(),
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
              w(e, l, n.skipped, a));
          }, s));
    }
    function w(e, t, n, r) {
      var a = r.nonce,
        i = r.text,
        l = r.transport;
      if (
        (n > 0 && Q(U(n)),
        i != null && o("WAWebEmployeePendingSendAction").hasDraftInChat(e))
      ) {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          f,
          l,
          "edited",
        ),
          o("WAWebEmployeePendingActionBusy").releaseTab(a),
          Q(o("WAWebEmployeePendingSendAction").getDraftKeptText(t, !0)));
        return;
      }
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        f,
        l,
        "pending_action_done",
        { result: "existing_group" },
      ),
        i == null && Q(q(t)),
        W(o("WAWebWidFactory").asGroupWidOrThrow(e.id), r, t));
    }
    function A(e, t, n, a) {
      var i = n.nonce,
        l = n.transport;
      B();
      var s = o("WAWebChatCollection").ChatCollection.getActive();
      o("WAWebEmployeePendingGroupDirectCreate")
        .createGroupDirectly(i, e, t.contacts)
        .then(
          function (i) {
            if (i == null) {
              F(e, t, n);
              return;
            }
            (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
              f,
              l,
              "pending_action_done",
              { result: a },
            ),
              W(i, n),
              o("WAWebEmployeePendingGroupDirectCreate")
                .openCreatedGroupChat(i, s)
                .catch(function (e) {
                  o("WALogger")
                    .WARN(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[employee_pending_actions] new group chat did not open",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                }),
              t.notAdded != null
                ? o(
                    "WAWebEmployeePendingGroupDirectCreate",
                  ).showNotAddedAfterDirectCreate(t.notAdded, i)
                : t.skipped > 0 && Q(U(t.skipped)));
          },
          function (e) {
            (o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] group create unconfirmed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("employee-pending-group-create-unconfirmed"),
              o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                f,
                l,
                "create_error",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(i));
          },
        )
        .catch(function (e) {
          (o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[employee_pending_actions] direct group create failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("employee-pending-group-direct-failed"),
            o("WAWebEmployeePendingActionBusy").releaseTab(i));
        });
    }
    function F(e, t, n) {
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
                  f,
                  s,
                  "pending_action_done",
                ),
                W(e, n));
            },
            function () {},
          ),
            o("WAWebExecApiCmdNewGroup").closeDrawerOnGroupCreation(t));
        },
        d = function () {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            u ||
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                f,
                s,
                "pending_action_cancelled",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(l)));
        };
      (B(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          _.jsx(
            o("WAWebEmployeePendingNewGroupFlow.react")
              .EmployeePendingNewGroupFlow,
            {
              notice: O(a, i),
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
          f,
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
    function O(e, t) {
      return e != null
        ? o("WAWebEmployeePendingGroupNotAdded").getNotAddedBeforeCreateText(e)
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")])
          : null;
    }
    function B() {
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    function W(e, t, n) {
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
    function q(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function U(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function V(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    function H(e, t) {
      (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(f, e, t),
        Q(G(t)));
    }
    function G(e) {
      return e === "no_participants"
        ? s._(/*BTDS*/ "")
        : e === "too_many"
          ? s._(/*BTDS*/ "")
          : e === "no_extension"
            ? z()
            : e === "disabled"
              ? j()
              : K();
    }
    function z() {
      return (function (e) {
        return e === "off" ? j() : e === "no_answer" ? K() : s._(/*BTDS*/ "");
      })(
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).getEmployeeCommandExtensionState(),
      );
    }
    function j() {
      return s._(/*BTDS*/ "");
    }
    function K() {
      return s._(/*BTDS*/ "");
    }
    function Q(e) {
      o("WAWebToastManager").ToastManager.open(
        _.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    l.runPendingGroupAction = b;
  },
  226,
);
