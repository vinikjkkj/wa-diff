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
    "WAWebEmployeePendingGroupDirectCreate",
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
      c,
      d,
      m = d || (d = o("react")),
      p = "meeting_group",
      _ = "offline_delivery_end_from_bridge",
      f = 300 * 1e3,
      g = 10,
      h = 256;
    async function y() {
      var t = o("WAWebEmployeePendingActionStore").takePendingGroupAction();
      if (t == null) return !1;
      var n = await C(t);
      if ((t.onClaimResult == null || t.onClaimResult(n != null), n == null))
        return !1;
      var a = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
        p,
        a,
        "pending_action_claimed",
      );
      var i = Array.from(new Set(n.participants));
      if (i.length > h) return ($(a, "too_many"), !1);
      var l = await v(i).catch(function (t) {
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
        ? ($(a, "create_error"), !1)
        : l.contacts.length === 0
          ? ($(a, "no_participants"), !1)
          : L(x(n.subject), l, t);
    }
    async function C(e) {
      var t = e.nonce,
        n = e.text,
        r = e.transport,
        a = r === "port",
        i = function (t) {
          return (
            a
              ? o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  p,
                  r,
                  t,
                )
              : $(r, t),
            null
          );
        },
        l = function () {
          return a
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(
                e.capturedAt,
              )
            : f;
        };
      if (!(await b(l()))) return a ? i("timeout") : null;
      var s = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (s === "gate_off") return null;
      if (s === "no_extension") return i("no_extension");
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            r,
            "not_allowed",
          ),
          a ||
            o("WAWebModalManager").ModalManager.open(
              m.jsx(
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
        : { subject: c.subject, participants: c.participants };
    }
    function b(e) {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            var n = function () {
                (window.clearTimeout(r), t(!0));
              },
              r = window.setTimeout(function () {
                (o("WAWebCmd").Cmd.off(_, n), t(!1));
              }, e);
            o("WAWebCmd").Cmd.once(_, n);
          });
    }
    async function v(e) {
      var t = await S(e),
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
    function S(e) {
      for (var t = [], n = 0; n < e.length; n += g) t.push(e.slice(n, n + g));
      return t.reduce(function (e, t) {
        return e.then(async function (e) {
          return [].concat(e, await Promise.all(t.map(R)));
        });
      }, Promise.resolve([]));
    }
    async function R(e) {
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
    function L(e, t, n) {
      return o("WAWebEmployeePendingGroupDirectCreate").isGroupNonceSpent(
        n.nonce,
      )
        ? (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            n.transport,
            "not_found",
          ),
          !1)
        : (o("WAWebEmployeePendingGroupDirectCreate").canCreateGroupDirectly(
            e,
            t.contacts.length,
          )
            ? E(e, t, n)
            : k(e, t, n),
          !0);
    }
    function E(e, t, n) {
      var a = n.nonce,
        i = n.transport;
      (I(),
        o("WAWebEmployeePendingGroupDirectCreate")
          .createGroupDirectly(a, e, t.contacts)
          .then(
            function (r) {
              if (r == null) {
                k(e, t, n);
                return;
              }
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                p,
                i,
                "pending_action_done",
              ),
                T(r, n),
                t.skipped > 0 && A(D(t.skipped)));
            },
            function (e) {
              (o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[employee_pending_actions] group create unconfirmed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("employee-pending-group-create-unconfirmed"),
                o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                  p,
                  i,
                  "create_error",
                ),
                o("WAWebEmployeePendingActionBusy").releaseTab(a));
            },
          )
          .catch(function (e) {
            (o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] direct group create failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("employee-pending-group-direct-failed"),
              o("WAWebEmployeePendingActionBusy").releaseTab(a));
          }));
    }
    function k(e, t, n) {
      var r = t.contacts,
        a = t.skipped,
        i = n.nonce,
        l = n.transport,
        u = !1,
        c = function (t) {
          (t.then(
            function (e) {
              e != null &&
                ((u = !0),
                o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                  p,
                  l,
                  "pending_action_done",
                ),
                T(e, n));
            },
            function () {},
          ),
            o("WAWebExecApiCmdNewGroup").closeDrawerOnGroupCreation(t));
        },
        d = function () {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            u ||
              (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
                p,
                l,
                "pending_action_cancelled",
              ),
              o("WAWebEmployeePendingActionBusy").releaseTab(i)));
        };
      (I(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          m.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
            initialEphemeralDuration: o("WAWebEmployeePendingGroupDirectCreate")
              .MEETING_GROUP_EPHEMERAL_DURATION,
            initialParticipants: r,
            initialSubject: e,
            isSubFlow: !1,
            onCreateGroup: c,
            onEnd: d,
          }),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ),
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          p,
          l,
          "pending_action_opened",
          {
            participantCount: o(
              "WAWebEmployeePendingActionUsage",
            ).toPeopleCount(r.length),
            skippedCount: o("WAWebEmployeePendingActionUsage").toPeopleCount(a),
          },
        ),
        a > 0 && A(s._(/*BTDS*/ "", [s._plural(a, "number")])));
    }
    function I() {
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    function T(e, t) {
      var n = t.nonce,
        r = t.text,
        a = t.transport;
      if (r == null) {
        o("WAWebEmployeePendingActionBusy").releaseTab(n);
        return;
      }
      o("WAWebEmployeePendingActionStore").setPendingGroupMessage({
        nonce: n,
        groupId: e,
        text: r,
        transport: a,
        createdAt: Date.now(),
      });
    }
    function D(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function x(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    function $(e, t) {
      (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(p, e, t),
        A(P(t)));
    }
    function P(e) {
      return e === "no_participants"
        ? s._(/*BTDS*/ "")
        : e === "too_many"
          ? s._(/*BTDS*/ "")
          : e === "no_extension"
            ? N()
            : e === "disabled"
              ? M()
              : w();
    }
    function N() {
      return (function (e) {
        return e === "off" ? M() : e === "no_answer" ? w() : s._(/*BTDS*/ "");
      })(
        o(
          "WAWebEmployeeCommandExtensionTransport",
        ).getEmployeeCommandExtensionState(),
      );
    }
    function M() {
      return s._(/*BTDS*/ "");
    }
    function w() {
      return s._(/*BTDS*/ "");
    }
    function A(e) {
      o("WAWebToastManager").ToastManager.open(
        m.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    l.runPendingGroupAction = y;
  },
  226,
);
