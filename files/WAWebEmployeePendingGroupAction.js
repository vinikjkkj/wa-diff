__d(
  "WAWebEmployeePendingGroupAction",
  [
    "fbt",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebCmd",
    "WAWebContactCollection",
    "WAWebContactQueryService",
    "WAWebContactSyncLogger",
    "WAWebDrawerManager",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeePendingActionBusy",
    "WAWebEmployeePendingActionGate",
    "WAWebEmployeePendingActionStore",
    "WAWebEmployeePendingActionUsage",
    "WAWebEmployeePendingSendAction",
    "WAWebExecApiCmdNewGroup",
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
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = "meeting_group",
      m = "offline_delivery_end_from_bridge",
      p = 300 * 1e3,
      _ = 10,
      f = 256;
    async function g() {
      var t = o("WAWebEmployeePendingActionStore").takePendingGroupAction();
      if (t == null) return !1;
      var n = await h(t);
      if ((t.onClaimResult == null || t.onClaimResult(n != null), n == null))
        return !1;
      var a = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        d,
        a,
        "pending_action_claimed",
      );
      var i = Array.from(new Set(n.participants));
      if (i.length > f) return (L(a, "too_many"), !1);
      var l = await C(i).catch(function (t) {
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
        ? (L(a, "create_error"), !1)
        : l.contacts.length === 0
          ? (L(a, "no_participants"), !1)
          : (S(n.subject, l, t), !0);
    }
    async function h(e) {
      var t = e.nonce,
        n = e.text,
        r = e.transport,
        a = r === "port",
        i = function (t) {
          return (
            a
              ? o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  d,
                  r,
                  t,
                )
              : L(r, t),
            null
          );
        },
        l = function () {
          return a
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(
                e.capturedAt,
              )
            : p;
        };
      if (!(await y(l()))) return a ? i("timeout") : null;
      var s = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (s === "gate_off") return null;
      if (s === "no_extension") return i("no_extension");
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            r,
            "not_allowed",
          ),
          a ||
            o("WAWebModalManager").ModalManager.open(
              c.jsx(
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
      var m = await (a
        ? o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(u, l())
        : o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(u));
      return !m.ok || m.kind !== "group"
        ? i(
            m.ok
              ? "claim_error"
              : o("WAWebEmployeePendingActionUsage").toClaimFallbackReason(
                  m.error,
                ),
          )
        : { subject: m.subject, participants: m.participants };
    }
    function y(e) {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            var n = function () {
                (window.clearTimeout(r), t(!0));
              },
              r = window.setTimeout(function () {
                (o("WAWebCmd").Cmd.off(m, n), t(!1));
              }, e);
            o("WAWebCmd").Cmd.once(m, n);
          });
    }
    async function C(e) {
      var t = await b(e),
        n = t.filter(Boolean).filter(function (e) {
          return !o("WAWebUserUtils").isMeAccount(e);
        });
      return {
        contacts: n.map(function (e) {
          return o("WAWebContactCollection").ContactCollection.gadd(e);
        }),
        skipped: e.length - t.filter(Boolean).length,
      };
    }
    function b(e) {
      for (var t = [], n = 0; n < e.length; n += _) t.push(e.slice(n, n + _));
      return t.reduce(function (e, t) {
        return e.then(async function (e) {
          return [].concat(e, await Promise.all(t.map(v)));
        });
      }, Promise.resolve([]));
    }
    async function v(e) {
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
    function S(e, t, n) {
      var r = t.contacts,
        a = t.skipped,
        i = n.nonce,
        l = n.text,
        u = n.transport,
        m = !1,
        p = function (t) {
          (t.then(
            function (e) {
              e != null &&
                ((m = !0),
                o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                  d,
                  u,
                  "pending_action_done",
                ),
                l != null
                  ? o("WAWebEmployeePendingActionStore").setPendingGroupMessage(
                      {
                        nonce: i,
                        groupId: e,
                        text: l,
                        transport: u,
                        createdAt: Date.now(),
                      },
                    )
                  : o("WAWebEmployeePendingActionBusy").releaseTab(i));
            },
            function () {},
          ),
            o("WAWebExecApiCmdNewGroup").closeDrawerOnGroupCreation(t));
        },
        _ = function () {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            m ||
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                d,
                u,
                "pending_action_cancelled",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(i)));
        };
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          c.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
            initialParticipants: r,
            initialSubject: R(e),
            isSubFlow: !1,
            onCreateGroup: p,
            onEnd: _,
          }),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ),
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          d,
          u,
          "pending_action_opened",
          {
            participantCount: o(
              "WAWebEmployeePendingActionUsage",
            ).toPeopleCount(r.length),
            skippedCount: o("WAWebEmployeePendingActionUsage").toPeopleCount(a),
          },
        ),
        a > 0 && D(s._(/*BTDS*/ "", [s._plural(a, "number")])));
    }
    function R(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    function L(e, t) {
      (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(d, e, t),
        D(E(t)));
    }
    function E(e) {
      return e === "no_participants"
        ? s._(/*BTDS*/ "")
        : e === "too_many"
          ? s._(/*BTDS*/ "")
          : e === "no_extension"
            ? k()
            : e === "disabled"
              ? I()
              : T();
    }
    function k() {
      return (function (e) {
        return e === "off" ? I() : e === "no_answer" ? T() : s._(/*BTDS*/ "");
      })(
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).getEmployeeCommandExtensionState(),
      );
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    function T() {
      return s._(/*BTDS*/ "");
    }
    function D(e) {
      o("WAWebToastManager").ToastManager.open(
        c.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    l.runPendingGroupAction = g;
  },
  226,
);
