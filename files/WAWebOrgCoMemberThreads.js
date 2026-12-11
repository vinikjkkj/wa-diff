__d(
  "WAWebOrgCoMemberThreads",
  [
    "WAWebApiContact",
    "WAWebBotUtils",
    "WAWebContactExternalUserState",
    "WAWebDBOrg",
    "WAWebLidAwareContactsDB",
    "WAWebNullFunc",
    "WAWebOrgGatingUtils",
    "WAWebOrgMemberLidEligibility",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.map(s),
        n = await o("WAWebDBOrg").readOrgCoMemberships(c(t));
      if (!d(n) || !o("WAWebOrgGatingUtils").isOrgsEnabled())
        return e.map(o("WAWebNullFunc").returnNull);
      var r = await m(t);
      return t.map(function (e) {
        return e == null || r.has(e.user) ? null : g(n.get(e.user));
      });
    }
    function s(e) {
      var t = o("WAWebOrgMemberLidEligibility").getWAWebOrgMemberLid(
        e == null ? void 0 : e.accountWid,
      );
      if (e == null || t == null) return null;
      var n = e.chatWid;
      return !n.isRegularUser() ||
        o("WAWebUserUtils").isMeAccount(n) ||
        [n, t].some(u)
        ? null
        : t;
    }
    function u(e) {
      return (
        e != null &&
        (e.isBot() ||
          e.equals(o("WAWebBotUtils").META_BOT_LID_WID) ||
          e.isMetaForBusiness() ||
          o("WAWebBotUtils").isMetaOperatedAccount(e))
      );
    }
    function c(e) {
      return Array.from(
        new Set(
          e.filter(Boolean).map(function (e) {
            return e.user;
          }),
        ),
      );
    }
    function d(e) {
      return Array.from(e.values()).some(function (e) {
        return e !== "unavailable";
      });
    }
    async function m(e) {
      var t = Array.from(
          new Map(
            e.filter(Boolean).map(function (e) {
              return [e.user, e];
            }),
          ).values(),
        ),
        n = await r("WAWebLidAwareContactsDB").bulkGet(
          t.map(function (e) {
            return e.toJid();
          }),
        );
      return new Set(
        t
          .filter(function (e, t) {
            return p(e, n[t]);
          })
          .map(function (e) {
            return e.user;
          }),
      );
    }
    function p(e, t) {
      return f(t) || [o("WAWebApiContact").getPhoneNumber(e), _(t)].some(u);
    }
    function _(e) {
      var t = e == null ? void 0 : e.phoneNumber;
      return t == null ? null : o("WAWebWidFactory").createWid(t);
    }
    function f(e) {
      return (function (e) {
        if (
          e ===
            o("WAWebContactExternalUserState").ExternalUserState.GuestUser ||
          e ===
            o("WAWebContactExternalUserState").ExternalUserState
              .DeactivatedGuestUserInactive ||
          e ===
            o("WAWebContactExternalUserState").ExternalUserState
              .DeactivatedGuestUserRegistered ||
          e ===
            o("WAWebContactExternalUserState").ExternalUserState
              .PendingInviteUser
        )
          return !0;
        if (
          e === o("WAWebContactExternalUserState").ExternalUserState.Unset ||
          e === void 0
        )
          return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e == null ? void 0 : e.externalUserState);
    }
    function g(e) {
      return e === "member"
        ? !0
        : e === "not_member"
          ? !1
          : e === "unavailable" || e === null || e === void 0
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    l.getOrgCoMemberThreads = e;
  },
  98,
);
