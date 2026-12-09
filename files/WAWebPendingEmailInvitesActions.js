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
    function d(e) {
      u.set(e, c(e) + 1);
    }
    function m(e, t) {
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
    async function p(t, n, r) {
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
        var d = function () {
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
          p;
        try {
          p = await o("WAWebMexGroupEmailInvitesJob").mexQueryGroupEmailInvites(
            t,
          );
        } catch (n) {
          var f = o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(
              n,
            ),
            g = f && s() && (r == null ? void 0 : r()) !== !1;
          if (!g && !d()) return;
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
            ? m(t, h === "not_admin" ? "not_admin" : "unavailable")
            : o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
                t,
                function (e) {
                  return _(e, h);
                },
              );
          return;
        }
        d() &&
          o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
            t,
            function (e) {
              return o(
                "WAWebPendingEmailInviteListConfirmation",
              ).applyConfirmedEmailInviteList(e, p, i, l.removedInviteIds);
            },
          );
      }
    }
    function _(e, t) {
      return t === "not_admin" || t === "unavailable"
        ? o(
            "WAWebPendingEmailInviteListConfirmation",
          ).clearInaccessibleEmailInviteList(e, t)
        : e.listState === "forbidden" ||
            (e.listState === "loaded" && !e.hasUnconfirmedCreate)
          ? e
          : babelHelpers.extends({}, e, { listState: "error" });
    }
    async function f(e, t, n, r) {
      var a, i, l, u;
      n === void 0 && (n = "composer");
      var d = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e);
      if (d.listState === "forbidden") {
        var p;
        return {
          kind: "request_failed",
          reason: (p = d.forbiddenReason) != null ? p : "not_admin",
        };
      }
      var _ = c(e),
        f =
          (a = (i = d.lastConfirmedList) == null ? void 0 : i.loadId) != null
            ? a
            : 0,
        b = function () {
          return (
            o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
              .accessGeneration === d.accessGeneration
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
            ? m(e, S === "not_admin" ? "not_admin" : "unavailable")
            : S === "failed" &&
              (o(
                "WAWebPendingEmailInvitesStore",
              ).updatePendingEmailInvitesState(e, function (e) {
                return h(e, t, f, n);
              }),
              g(e, r)),
          { kind: "request_failed", reason: S }
        );
      }
      if (!b()) return { kind: "request_failed", reason: "unavailable" };
      var R = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e),
        L = o("WAWebPendingEmailInviteListUpdates").reconcileCreateSummary(
          o("WAWebPendingEmailInviteListUpdates").summarizeCreateResults(t, v),
          y(R, f),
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
              d.invites,
              _,
            );
          },
        ),
        g(e, r),
        C(L)
      );
    }
    function g(e, t) {
      o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
        .listState !== "forbidden" && p(e, t);
    }
    function h(e, t, n, r) {
      if (e.listState === "forbidden") return e;
      var a = new Set(
        y(e, n).map(function (e) {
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
    function y(e, t) {
      var n = e.lastConfirmedList;
      return n == null || n.loadId <= t
        ? []
        : e.invites.filter(function (e) {
            var t = e.inviteId;
            return n.inviteIds.has(t);
          });
    }
    function C(e) {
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
    async function b(e, t, n) {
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
      var i = await v(e, t, null, function () {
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
    async function v(e, t, n, r) {
      if (!r()) return S(n, e, t, "unavailable");
      var a = t.slice(
          0,
          o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS,
        ),
        i = t.slice(o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS),
        l = await f(e, a, "resend", r);
      if (l.kind === "request_failed") return S(n, e, t, l.reason);
      var s = L(n, l);
      return i.length === 0 ? s : v(e, i, s, r);
    }
    function S(e, t, n, r) {
      return e == null ||
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
          .listState === "forbidden"
        ? { kind: "request_failed", reason: r }
        : R(e, t, n);
    }
    function R(e, t, n) {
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
    function L(e, t) {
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
    function E(e, t) {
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
      (l.supersedePendingEmailInviteLoads = d),
      (l.revokePendingEmailInviteAccess = m),
      (l.loadPendingEmailInvites = p),
      (l.createGroupEmailInvites = f),
      (l.resendNotSentEmailInvites = b),
      (l.dismissNotSentEmailInvites = E));
  },
  98,
);
