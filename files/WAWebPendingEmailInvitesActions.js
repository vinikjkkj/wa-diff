__d(
  "WAWebPendingEmailInvitesActions",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebEmailInviteCSVParser",
    "WAWebEmailInviteRecipientKey",
    "WAWebEmailInviteRequestErrors",
    "WAWebMexGroupEmailInvitesJob",
    "WAWebPendingEmailInviteListConfirmation",
    "WAWebPendingEmailInviteListUpdates",
    "WAWebPendingEmailInvitesStore",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Map();
    function c(e) {
      var t;
      return (t = u.get(e)) != null ? t : 0;
    }
    function d(e, t) {
      (u.set(e, c(e) + 1),
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          e,
          function (e) {
            return o(
              "WAWebPendingEmailInviteListConfirmation",
            ).clearInaccessibleEmailInviteList(e, t);
          },
        ));
    }
    async function m(t, n, r) {
      var a = o("WAWebUserUtils").getMaybeMeLidUser();
      if (!(a == null || (n == null ? void 0 : n()) === !1)) {
        var i = c(t) + 1,
          l = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t),
          s = function () {
            return (
              o("WAWebUserUtils").getMaybeMeLidUser() === a &&
              o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
                .accessGeneration === l.accessGeneration
            );
          };
        (u.set(t, i),
          o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
            t,
            function (e) {
              return e.listState === "loaded" || e.listState === "forbidden"
                ? e
                : babelHelpers.extends({}, e, { listState: "loading" });
            },
          ));
        var m = function () {
            return !s() || u.get(t) !== i
              ? !1
              : (n == null ? void 0 : n()) !== !1
                ? !0
                : (o(
                    "WAWebPendingEmailInvitesStore",
                  ).updatePendingEmailInvitesState(t, function (e) {
                    return e.listState === "loading"
                      ? babelHelpers.extends({}, e, {
                          listState: l.listState === "error" ? "error" : "idle",
                        })
                      : e;
                  }),
                  !1);
          },
          _;
        try {
          _ = await o("WAWebMexGroupEmailInvitesJob").mexQueryGroupEmailInvites(
            t,
          );
        } catch (n) {
          var f = o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(
              n,
            ),
            g = f && s() && (r == null ? void 0 : r()) !== !1;
          if (!g && !m()) return;
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[email-invites] pending invites load failed: ",
                  "",
                ])),
              o("WAWebEmailInviteRequestErrors").getEmailInviteStatusForLog(n),
            )
            .sendLogs("group-email-invites-list-failed");
          var h = o(
            "WAWebEmailInviteRequestErrors",
          ).getEmailInviteRequestFailure(n);
          f
            ? d(t, h === "not_admin" ? "not_admin" : "unavailable")
            : o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
                t,
                function (e) {
                  return p(e, h);
                },
              );
          return;
        }
        m() &&
          o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
            t,
            function (e) {
              return o(
                "WAWebPendingEmailInviteListConfirmation",
              ).applyConfirmedEmailInviteList(e, _, i, l.removedInviteIds);
            },
          );
      }
    }
    function p(e, t) {
      return t === "not_admin" || t === "unavailable"
        ? o(
            "WAWebPendingEmailInviteListConfirmation",
          ).clearInaccessibleEmailInviteList(e, t)
        : e.listState === "forbidden" ||
            (e.listState === "loaded" && !e.hasUnconfirmedCreate)
          ? e
          : babelHelpers.extends({}, e, { listState: "error" });
    }
    async function _(e, t, n, r) {
      var a, i, l, u;
      n === void 0 && (n = "composer");
      var m = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e);
      if (m.listState === "forbidden") {
        var p;
        return {
          kind: "request_failed",
          reason: (p = m.forbiddenReason) != null ? p : "not_admin",
        };
      }
      var _ = c(e),
        C =
          (a = (i = m.lastConfirmedList) == null ? void 0 : i.loadId) != null
            ? a
            : 0,
        b = function () {
          return (
            o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
              .accessGeneration === m.accessGeneration
          );
        },
        v;
      try {
        v = await o("WAWebMexGroupEmailInvitesJob").mexCreateGroupEmailInvites(
          e,
          t,
        );
      } catch (a) {
        if (!b()) return { kind: "request_failed", reason: "unavailable" };
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[email-invites] create failed: ",
                "",
              ])),
            o("WAWebEmailInviteRequestErrors").getEmailInviteStatusForLog(a),
          )
          .sendLogs("group-email-invites-create-failed");
        var S = o("WAWebEmailInviteRequestErrors").getEmailInviteRequestFailure(
          a,
        );
        return (
          o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(a)
            ? d(e, S === "not_admin" ? "not_admin" : "unavailable")
            : S === "failed" &&
              (o(
                "WAWebPendingEmailInvitesStore",
              ).updatePendingEmailInvitesState(e, function (e) {
                return g(e, t, C, n);
              }),
              f(e, r)),
          { kind: "request_failed", reason: S }
        );
      }
      if (!b()) return { kind: "request_failed", reason: "unavailable" };
      var R = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e),
        L = o("WAWebPendingEmailInviteListUpdates").reconcileCreateSummary(
          o("WAWebPendingEmailInviteListUpdates").summarizeCreateResults(t, v),
          h(R, C),
          ((l = (u = R.lastConfirmedList) == null ? void 0 : u.loadId) != null
            ? l
            : 0) > _,
        );
      return (
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          e,
          function (e) {
            return o("WAWebPendingEmailInviteListUpdates").applyCreateSummary(
              e,
              L,
              m.invites,
              _,
            );
          },
        ),
        f(e, r),
        y(L)
      );
    }
    function f(e, t) {
      o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
        .listState !== "forbidden" && m(e, t);
    }
    function g(e, t, n, r) {
      if (e.listState === "forbidden") return e;
      var a = new Set(
        h(e, n).map(function (e) {
          var t = e.email;
          return o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(
            t,
          );
        }),
      );
      return babelHelpers.extends({}, e, {
        notSent: o("WAWebPendingEmailInviteListUpdates").withUnconfirmed(
          e.notSent,
          t.filter(function (e) {
            return !a.has(
              o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(e),
            );
          }),
          r === "composer",
        ),
      });
    }
    function h(e, t) {
      var n = e.lastConfirmedList;
      return n == null || n.loadId <= t
        ? []
        : e.invites.filter(function (e) {
            var t = e.inviteId;
            return n.inviteIds.has(t);
          });
    }
    function y(e) {
      var t = e.notSent.filter(function (e) {
        var t = e.reason;
        return t === "unknown";
      }).length;
      return {
        kind: "completed",
        alreadyInvitedCount: e.alreadyInvited.length,
        invalidEmails: e.invalidEmails,
        notSentCount: e.notSent.length - t,
        sentCount: e.sent.length,
        unconfirmedCount: t,
      };
    }
    async function C(e, t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      var r = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e);
      if (r.resending || t.length === 0) return null;
      var a = function () {
        return (
          o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
            .accessGeneration === r.accessGeneration
        );
      };
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        e,
        function (e) {
          return babelHelpers.extends({}, e, { resending: !0 });
        },
      );
      var i = await b(e, t, null, function () {
        return a() && n();
      });
      return a()
        ? (o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
            e,
            function (e) {
              return babelHelpers.extends({}, e, { resending: !1 });
            },
          ),
          i)
        : i.kind === "request_failed"
          ? i
          : null;
    }
    async function b(e, t, n, r) {
      if (!r()) return v(n, e, t, "unavailable");
      var a = t.slice(
          0,
          o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS,
        ),
        i = t.slice(o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS),
        l = await _(e, a, "resend", r);
      if (l.kind === "request_failed") return v(n, e, t, l.reason);
      var s = R(n, l);
      return i.length === 0 ? s : b(e, i, s, r);
    }
    function v(e, t, n, r) {
      return e == null ||
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
          .listState === "forbidden"
        ? { kind: "request_failed", reason: r }
        : S(e, t, n);
    }
    function S(e, t, n) {
      var r = new Map(
          o("WAWebPendingEmailInvitesStore")
            .getPendingEmailInvitesState(t)
            .notSent.map(function (e) {
              var t = e.email,
                n = e.reason;
              return [
                o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(t),
                n,
              ];
            }),
        ),
        a = { invited: 0, notSent: 0, unconfirmed: 0 };
      return (
        n.forEach(function (e) {
          var t = r.get(
            o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(e),
          );
          t == null
            ? (a.invited += 1)
            : t === "unknown"
              ? (a.unconfirmed += 1)
              : (a.notSent += 1);
        }),
        babelHelpers.extends({}, e, {
          alreadyInvitedCount: e.alreadyInvitedCount + a.invited,
          notSentCount: e.notSentCount + a.notSent,
          unconfirmedCount: e.unconfirmedCount + a.unconfirmed,
        })
      );
    }
    function R(e, t) {
      return e == null
        ? t
        : {
            alreadyInvitedCount: e.alreadyInvitedCount + t.alreadyInvitedCount,
            invalidEmails: [].concat(e.invalidEmails, t.invalidEmails),
            kind: "completed",
            notSentCount: e.notSentCount + t.notSentCount,
            sentCount: e.sentCount + t.sentCount,
            unconfirmedCount: e.unconfirmedCount + t.unconfirmedCount,
          };
    }
    function L(e, t) {
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        e,
        function (e) {
          return babelHelpers.extends({}, e, {
            notSent: o("WAWebPendingEmailInviteListUpdates").withoutEmails(
              e.notSent,
              t,
            ),
          });
        },
      );
    }
    ((l.getPendingEmailInvitesLoadId = c),
      (l.revokePendingEmailInviteAccess = d),
      (l.loadPendingEmailInvites = m),
      (l.createGroupEmailInvites = _),
      (l.resendNotSentEmailInvites = C),
      (l.dismissNotSentEmailInvites = L));
  },
  98,
);
