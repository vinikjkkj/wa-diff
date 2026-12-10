__d(
  "WAWebEmployeePendingGroupAction",
  [
    "fbt",
    "WALogger",
    "WAWebBackendRuntime",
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
    "WAWebEmployeePendingSendAction",
    "WAWebExecApiCmdNewGroup",
    "WAWebFindChatAction",
    "WAWebGroupGatingUtils",
    "WAWebKeyboardTabUtils",
    "WAWebModalManager",
    "WAWebNavBarTypes",
    "WAWebNewGroupFlowLoadable",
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
      p = m || (m = o("react")),
      _ = "meeting_group",
      f = "offline_delivery_end_from_bridge",
      g = 300 * 1e3,
      h = 10,
      y = 256;
    function C(e) {
      return b(
        e != null
          ? e
          : o("WAWebEmployeePendingActionStore").takePendingGroupAction(),
      );
    }
    async function b(t) {
      if (t == null) return !1;
      var n = await S(t);
      if ((t.onClaimResult == null || t.onClaimResult(n != null), n == null))
        return !1;
      var a = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        _,
        a,
        "pending_action_claimed",
      );
      var i = Array.from(new Set(n.participants));
      if (i.length > y) return (U(a, "too_many"), !1);
      var l = await L(i, n).catch(function (t) {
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
        ? (U(a, "create_error"), !1)
        : l.contacts.length === 0
          ? (U(a, "no_participants"), !1)
          : (await v(t))
            ? I(q(n.subject), l, t)
            : (U(a, "timeout"), !1);
    }
    function v(e) {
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
    async function S(e) {
      var t = e.nonce,
        n = e.text,
        r = e.transport,
        a = r === "port",
        i = function (t) {
          return (
            a
              ? o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  _,
                  r,
                  t,
                )
              : U(r, t),
            null
          );
        },
        l = function () {
          return a
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(
                e.capturedAt,
              )
            : g;
        };
      if (!(await R(l()))) return a ? i("timeout") : null;
      var s = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (s === "gate_off") return null;
      if (s === "no_extension") return i("no_extension");
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            _,
            r,
            "not_allowed",
          ),
          a ||
            o("WAWebModalManager").ModalManager.open(
              p.jsx(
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
    function R(e) {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            var n = function () {
                (window.clearTimeout(r), t(!0));
              },
              r = window.setTimeout(function () {
                (o("WAWebCmd").Cmd.off(f, n), t(!1));
              }, e);
            o("WAWebCmd").Cmd.once(f, n);
          });
    }
    async function L(e, t) {
      var n = await E(e),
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
    function E(e) {
      for (var t = [], n = 0; n < e.length; n += h) t.push(e.slice(n, n + h));
      return t.reduce(function (e, t) {
        return e.then(async function (e) {
          return [].concat(e, await Promise.all(t.map(k)));
        });
      }, Promise.resolve([]));
    }
    async function k(e) {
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
    function I(e, t, n) {
      return o("WAWebEmployeePendingGroupDirectCreate").isGroupNonceSpent(
        n.nonce,
      )
        ? (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            _,
            n.transport,
            "not_found",
          ),
          !1)
        : (o("WAWebEmployeePendingGroupDirectCreate").canCreateGroupDirectly(
            e,
            t.contacts.length,
          )
            ? T(e, t, n)
            : A(e, t, n),
          !0);
    }
    function T(e, t, n) {
      var r = o("WAWebEmployeePendingGroupDirectCreate").findGroupToOffer(
          n.nonce,
          e,
          t.contacts,
        ),
        a = r.group,
        i = r.hasDisappearingMatch;
      a != null
        ? D(a, e, t, n)
        : w(e, t, n, i ? "existing_group_disappearing" : void 0);
    }
    function D(e, t, n, a) {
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
          return x(a);
        }),
        u = l(function () {
          return N(e, t, n, a);
        }),
        c = l(function () {
          return w(t, n, a, "new_group_despite_match");
        });
      (o("WAWebModalManager").ModalManager.on("close_alert", s),
        o("WAWebModalManager").ModalManager.openAlert(
          p.jsx(r("WAWebUnnamedNewGroupAlreadyExistsModal.react"), {
            existingUnnamedGroup: e.id,
            description: $(e.name),
            viewGroupText: a.text != null ? P(e.name) : void 0,
            onViewGroup: u,
            onCreateNewGroupClick: c,
            onCancel: s,
            onEnd: s,
          }),
        ));
    }
    function x(e) {
      var t = e.nonce,
        n = e.transport;
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        _,
        n,
        "pending_action_cancelled",
      ),
        o("WAWebEmployeePendingActionBusy").releaseTab(t));
    }
    function $(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function P(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "group name",
          o("WAWebEmployeePendingSendAction").shortenGroupName(e),
        ),
      ]);
    }
    function N(e, t, n, a) {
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
            A(t, n, a));
        };
      (F(),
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
              M(e, l, n.skipped, a));
          }, s));
    }
    function M(e, t, n, r) {
      var a = r.nonce,
        i = r.text,
        l = r.transport;
      if (
        (n > 0 && j(W(n)),
        i != null && o("WAWebEmployeePendingSendAction").hasDraftInChat(e))
      ) {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          _,
          l,
          "edited",
        ),
          o("WAWebEmployeePendingActionBusy").releaseTab(a),
          j(o("WAWebEmployeePendingSendAction").getDraftKeptText(t, !0)));
        return;
      }
      (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        _,
        l,
        "pending_action_done",
        { result: "existing_group" },
      ),
        i == null && j(B(t)),
        O(o("WAWebWidFactory").asGroupWidOrThrow(e.id), r, t));
    }
    function w(e, t, n, a) {
      var i = n.nonce,
        l = n.transport;
      (F(),
        o("WAWebEmployeePendingGroupDirectCreate")
          .createGroupDirectly(i, e, t.contacts)
          .then(
            function (r) {
              if (r == null) {
                A(e, t, n);
                return;
              }
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                _,
                l,
                "pending_action_done",
                { result: a },
              ),
                O(r, n),
                t.notAdded != null
                  ? o(
                      "WAWebEmployeePendingGroupDirectCreate",
                    ).showNotAddedAfterDirectCreate(t.notAdded, r)
                  : t.skipped > 0 && j(W(t.skipped)));
            },
            function (e) {
              (o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[employee_pending_actions] group create unconfirmed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("employee-pending-group-create-unconfirmed"),
                o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  _,
                  l,
                  "create_error",
                ),
                o("WAWebEmployeePendingActionBusy").releaseTab(i));
            },
          )
          .catch(function (e) {
            (o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] direct group create failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("employee-pending-group-direct-failed"),
              o("WAWebEmployeePendingActionBusy").releaseTab(i));
          }));
    }
    function A(e, t, n) {
      var r = t.contacts,
        a = t.notAdded,
        i = t.skipped,
        l = n.nonce,
        u = n.transport,
        c = !1,
        d = function (t) {
          (t.then(
            function (e) {
              e != null &&
                ((c = !0),
                o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                  _,
                  u,
                  "pending_action_done",
                ),
                O(e, n));
            },
            function () {},
          ),
            o("WAWebExecApiCmdNewGroup").closeDrawerOnGroupCreation(t));
        },
        m = function () {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            c ||
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                _,
                u,
                "pending_action_cancelled",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(l)));
        };
      (F(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          p.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
            initialEphemeralDuration: o("WAWebEmployeePendingGroupDirectCreate")
              .MEETING_GROUP_EPHEMERAL_DURATION,
            initialParticipants: r,
            initialSubject: e,
            isSubFlow: !1,
            onCreateGroup: d,
            onEnd: m,
          }),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ),
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          _,
          u,
          "pending_action_opened",
          {
            participantCount: o(
              "WAWebEmployeePendingActionUsage",
            ).toPeopleCount(r.length),
            skippedCount: o("WAWebEmployeePendingActionUsage").toPeopleCount(i),
          },
        ),
        a != null
          ? o("WAWebEmployeePendingGroupNotAdded").showNotAddedBeforeCreate(a)
          : i > 0 && j(s._(/*BTDS*/ "", [s._plural(i, "number")])));
    }
    function F() {
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    function O(e, t, n) {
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
    function B(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function W(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function q(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    function U(e, t) {
      (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(_, e, t),
        j(V(t)));
    }
    function V(e) {
      return e === "no_participants"
        ? s._(/*BTDS*/ "")
        : e === "too_many"
          ? s._(/*BTDS*/ "")
          : e === "no_extension"
            ? H()
            : e === "disabled"
              ? G()
              : z();
    }
    function H() {
      return (function (e) {
        return e === "off" ? G() : e === "no_answer" ? z() : s._(/*BTDS*/ "");
      })(
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).getEmployeeCommandExtensionState(),
      );
    }
    function G() {
      return s._(/*BTDS*/ "");
    }
    function z() {
      return s._(/*BTDS*/ "");
    }
    function j(e) {
      o("WAWebToastManager").ToastManager.open(
        p.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    l.runPendingGroupAction = C;
  },
  226,
);
