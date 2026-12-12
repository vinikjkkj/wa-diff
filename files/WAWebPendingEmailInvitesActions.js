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
      var a = o(
        "WAWebPendingEmailInvitesStore",
      ).capturePendingEmailInvitesAccess(t);
      if (!(a == null || (n == null ? void 0 : n()) === !1)) {
        var i = c(t) + 1,
          l = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t),
          s = function () {
            return o(
              "WAWebPendingEmailInvitesStore",
            ).isPendingEmailInvitesAccessCurrent(t, a);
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
          o("WAWebPendingEmailInvitesStore").confirmPendingEmailInvitesList(
            t,
            a.actor,
            function (e, t) {
              return o(
                "WAWebPendingEmailInviteListConfirmation",
              ).applyConfirmedEmailInviteList(e, p, i, l.removedInviteIds, t);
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
    async function f(e, t, n, r, a) {
      var i, l, u, d;
      n === void 0 && (n = "composer");
      var p = o(
          "WAWebPendingEmailInvitesStore",
        ).capturePendingEmailInvitesAccess(e),
        _ = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e),
        f = g(e, _, p);
      if (f != null || p == null)
        return {
          kind: "request_failed",
          reason: f != null ? f : "unavailable",
        };
      var S = c(e),
        R =
          (i = (l = _.lastConfirmedList) == null ? void 0 : l.loadId) != null
            ? i
            : 0,
        L = function () {
          return o(
            "WAWebPendingEmailInvitesStore",
          ).isPendingEmailInvitesAccessCurrent(e, p);
        },
        E;
      try {
        E = await o("WAWebMexGroupEmailInvitesJob").mexCreateGroupEmailInvites(
          e,
          t,
          a,
        );
      } catch (a) {
        if (!L()) return { kind: "request_failed", reason: h(e, p) };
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
        var k = o("WAWebEmailInviteRequestErrors").getEmailInviteRequestFailure(
          a,
        );
        return (
          o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(a)
            ? m(e, k === "not_admin" ? "not_admin" : "unavailable")
            : k === "failed" &&
              (o(
                "WAWebPendingEmailInvitesStore",
              ).updatePendingEmailInvitesState(e, function (e) {
                return C(e, t, R, n);
              }),
              y(e, r)),
          { kind: "request_failed", reason: k }
        );
      }
      if (!L()) return { kind: "request_failed", reason: h(e, p) };
      var I = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e),
        T = o("WAWebPendingEmailInviteListUpdates").reconcileCreateSummary(
          o("WAWebPendingEmailInviteListUpdates").summarizeCreateResults(t, E),
          b(I, R),
          ((u = (d = I.lastConfirmedList) == null ? void 0 : d.loadId) != null
            ? u
            : 0) > S,
        );
      return (
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          e,
          function (e) {
            return o("WAWebPendingEmailInviteListUpdates").applyCreateSummary(
              e,
              T,
              _.invites,
              S,
            );
          },
        ),
        y(e, r),
        v(T)
      );
    }
    function g(e, t, n) {
      if (t.listState === "forbidden") {
        var r;
        return (r = t.forbiddenReason) != null ? r : "not_admin";
      }
      return n == null
        ? "unavailable"
        : o(
              "WAWebPendingEmailInvitesStore",
            ).isPendingEmailInvitesReauthRequired(e)
          ? "failed"
          : null;
    }
    function h(e, t) {
      return o(
        "WAWebPendingEmailInvitesStore",
      ).getPendingEmailInvitesDisconnectEpoch() !== t.disconnectEpoch &&
        o("WAWebUserUtils").getMaybeMeLidUser() === t.actor &&
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
          .accessGeneration === t.accessGeneration
        ? "failed"
        : "unavailable";
    }
    function y(e, t) {
      o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e)
        .listState !== "forbidden" && p(e, t);
    }
    function C(e, t, n, r) {
      if (e.listState === "forbidden") return e;
      var a = new Set(
        b(e, n).map(function (e) {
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
    function b(e, t) {
      var n = e.lastConfirmedList;
      return n == null || n.loadId <= t
        ? []
        : e.invites.filter(function (e) {
            var t = e.inviteId;
            return n.inviteIds.has(t);
          });
    }
    function v(e) {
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
    async function S(e, t, n, r) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      var a = o(
        "WAWebPendingEmailInvitesStore",
      ).capturePendingEmailInvitesAccess(e);
      if (
        a == null ||
        !R(
          e,
          o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e),
          t,
        )
      )
        return null;
      var i = function () {
        return o(
          "WAWebPendingEmailInvitesStore",
        ).isPendingEmailInvitesAccessCurrent(e, a);
      };
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        e,
        function (e) {
          return babelHelpers.extends({}, e, { resending: !0 });
        },
      );
      var l = await E(
        e,
        t,
        null,
        function () {
          return i() && n();
        },
        r,
      );
      return i()
        ? (o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
            e,
            function (e) {
              return babelHelpers.extends({}, e, { resending: !1 });
            },
          ),
          l)
        : L(a, l);
    }
    function R(e, t, n) {
      return (
        !t.resending &&
        n.length > 0 &&
        !o("WAWebPendingEmailInvitesStore").isPendingEmailInvitesReauthRequired(
          e,
        )
      );
    }
    function L(e, t) {
      return o(
        "WAWebPendingEmailInvitesStore",
      ).getPendingEmailInvitesDisconnectEpoch() !== e.disconnectEpoch
        ? null
        : t.kind === "request_failed"
          ? t
          : null;
    }
    async function E(e, t, n, r, a) {
      if (!r()) return k(n, e, t, "unavailable");
      var i = t.slice(
          0,
          o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS,
        ),
        l = t.slice(o("WAWebEmailInviteCSVParser").MAX_EMAIL_INVITE_RECIPIENTS),
        s = await f(e, i, "resend", r, a);
      if (s.kind === "request_failed") return k(n, e, t, s.reason);
      var u = T(n, s);
      return l.length === 0 ? u : E(e, l, u, r, a);
    }
    function k(e, t, n, r) {
      return e == null ||
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
          .listState === "forbidden"
        ? { kind: "request_failed", reason: r }
        : I(e, t, n);
    }
    function I(e, t, n) {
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
    function T(e, t) {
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
    function D(e, t) {
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        e,
        function (n) {
          return x(e, n, t);
        },
      );
    }
    function x(e, t, n) {
      return o(
        "WAWebPendingEmailInvitesStore",
      ).isPendingEmailInvitesReauthRequired(e)
        ? t
        : babelHelpers.extends({}, t, {
            notSent: o("WAWebPendingEmailInviteListUpdates").withoutEmails(
              t.notSent,
              n,
            ),
          });
    }
    ((l.getPendingEmailInvitesLoadId = c),
      (l.supersedePendingEmailInviteLoads = d),
      (l.revokePendingEmailInviteAccess = m),
      (l.loadPendingEmailInvites = p),
      (l.createGroupEmailInvites = f),
      (l.resendNotSentEmailInvites = S),
      (l.dismissNotSentEmailInvites = D));
  },
  98,
);
