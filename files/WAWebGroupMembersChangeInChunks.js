__d(
  "WAWebGroupMembersChangeInChunks",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendRuntime",
    "WAWebGroupMemberListLogger",
    "WAWebGroupMembersGoneStore",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupParticipantsService",
    "WAWebGroupStringsAction",
    "WAWebModifyParticipantsGroupAction",
    "WAWebToastManager",
    "WAWebWidFactory",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = 1024,
      d = 207,
      m = "0";
    async function p(t, n, a, i) {
      var l = _(a),
        s = [],
        c = null,
        m = !1;
      await o("WAConcurrentIterate").concurrentIterate(
        l.length,
        async function (a) {
          var i = l[a];
          if (m) {
            s.push.apply(s, i.map(g));
            return;
          }
          try {
            var u = await f(t, n, i);
            (n === "remove" &&
              o("WAWebGroupMembersGoneStore").hideGoneGroupMembers(t, u),
              s.push.apply(s, u.participants),
              c != null ||
                (c = o("WAWebGroupMemberListLogger").getFailedMembersErrorCode(
                  u,
                  null,
                )));
          } catch (t) {
            ((m = !0),
              c != null ||
                (c = o("WAWebGroupMemberListLogger").getFailedMembersErrorCode(
                  null,
                  t,
                )),
              s.push.apply(s, i.map(g)),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-members] ",
                      " of a chunk failed",
                    ])),
                  n,
                )
                .catching(r("getErrorSafe")(t)));
          }
        },
        1,
      );
      var p = { status: d, participants: s };
      return (
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebActionToast.react").ActionToast, {
            id: o("WAWebActionToast.react").genId(),
            initialAction: null,
            pendingAction: Promise.resolve(h(t, n, p, a, i)),
          }),
        ),
        {
          errorCode: c,
          failedCount: o("WAWebGroupMemberListLogger").countFailedMembers(
            p,
            a.length,
          ),
        }
      );
    }
    function _(e) {
      for (var t = [], n = 0; n < e.length; n += c) t.push(e.slice(n, n + c));
      return t;
    }
    function f(e, t, n) {
      var r,
        a = n.map(function (e) {
          return o("WAWebWidFactory").asUserWidOrThrow(e.id);
        }),
        i =
          ((r = e.groupMetadata) == null ? void 0 : r.isLidAddressingMode) ===
          !0;
      return t === "demote"
        ? (o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).demoteGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").demoteGroupParticipants)(
            e.id,
            a,
            i,
          )
        : t === "promote"
          ? (o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebGroupParticipantsService").GroupParticipantsService,
                ).promoteGroupParticipants
              : o("WAWebGroupModifyParticipantsJob").promoteGroupParticipants)(
              e.id,
              a,
              i,
            )
          : t === "remove"
            ? (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebGroupParticipantsService").GroupParticipantsService,
                  ).removeGroupParticipants
                : o("WAWebGroupModifyParticipantsJob").removeGroupParticipants)(
                e.id,
                a,
              )
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function g(e) {
      return {
        code: m,
        invite_code: null,
        invite_code_exp: null,
        userWid: e.id,
        username: null,
      };
    }
    function h(e, t, n, r, a) {
      var i = r.map(function (e) {
        return e.contact;
      });
      return t === "demote"
        ? new (o("WAWebActionToast.react").ActionType)(
            o("WAWebGroupStringsAction").formatResult(
              n,
              o("WAWebGroupStringsAction").demoteSuccessString,
              o("WAWebGroupStringsAction").demoteFailedString,
              o("WAWebGroupStringsAction").demotePartialFailedString,
              i,
              a,
            ),
          )
        : t === "promote"
          ? new (o("WAWebActionToast.react").ActionType)(
              o("WAWebGroupStringsAction").formatResult(
                n,
                o("WAWebGroupStringsAction").promoteSuccessString,
                o("WAWebGroupStringsAction").promoteFailedString,
                o("WAWebGroupStringsAction").promotePartialFailedString,
                i,
                a,
              ),
            )
          : t === "remove"
            ? o("WAWebModifyParticipantsGroupAction").formatRemoveResultAction(
                e,
                n,
                r,
                a,
              )
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    ((l.MAX_MEMBERS_PER_REQUEST = c), (l.changeGroupMembersInChunks = p));
  },
  98,
);
