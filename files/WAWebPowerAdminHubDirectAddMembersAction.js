__d(
  "WAWebPowerAdminHubDirectAddMembersAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebContactCollection",
    "WAWebGroupAdminChats",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupParticipantsService",
    "WAWebLidMigrationUtils",
    "WAWebMiscGatingUtils",
    "WAWebReachoutTimelockUtils",
    "WAWebStateUtils",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 20,
      c = { 200: "added", 403: "privacyRestricted", 409: "alreadyMember" };
    function d(e) {
      return p(o("WAWebStateUtils").unproxy(e));
    }
    async function m(e, t) {
      var n,
        r,
        a = o("WAWebStateUtils").unproxy(e),
        i = (n = a.groupMetadata) == null ? void 0 : n.participants,
        l = p(a);
      if (l != null || i == null)
        return {
          reason: l != null ? l : "notAdmin",
          receipts: [],
          type: "blocked",
        };
      var s = g(i, t),
        u = s.alreadyMembers,
        c = s.candidates,
        d = u.map(function (e) {
          return S(e, "alreadyMember", null);
        }),
        m = _(c.length, f(a));
      if (m != null) return { reason: m, receipts: d, type: "blocked" };
      var C =
          ((r = a.groupMetadata) == null ? void 0 : r.isLidAddressingMode) ===
          !0,
        b = h(c, C),
        v = b.recipients,
        R = b.unresolved,
        L = R.map(function (e) {
          return S(e, "failed", null);
        });
      if (v.length === 0) return { receipts: [].concat(d, L), type: "sent" };
      var E = await y(a.id, v);
      return { receipts: [].concat(d, L, E), type: "sent" };
    }
    function p(e) {
      var t;
      return o("WAWebWorkFeature").isWork() ||
        !o("WAWebABProps").getABPropConfigValue("web_admin_hub")
        ? "unavailable"
        : o("WAWebGroupAdminChats").isAdminGroupChat(e)
          ? ((t = e.groupMetadata) == null
              ? void 0
              : t.participants.canAdd()) !== !0
            ? "cannotAdd"
            : o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()
              ? "restricted"
              : null
          : "notAdmin";
    }
    function _(e, t) {
      return e === 0
        ? "noEligiblePeople"
        : e > u
          ? "tooManyPeople"
          : e > t
            ? "groupFull"
            : null;
    }
    function f(e) {
      var t = e.groupMetadata;
      return t == null
        ? 0
        : o("WAWebMiscGatingUtils").getGroupSizeLimit(
            o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(t),
          ) - t.participants.length;
    }
    function g(e, t) {
      var n = new Set(
          e.getModelsArray().map(function (e) {
            return b(o("WAWebWidFactory").asUserWidOrThrow(e.id));
          }),
        ),
        r = new Set(),
        a = [],
        i = [];
      return (
        t.forEach(function (e) {
          var t = b(e);
          r.has(t) ||
            o("WAWebUserUtils").isMeAccount(e) ||
            e.isBot() ||
            (r.add(t), (n.has(t) ? a : i).push(e));
        }),
        { alreadyMembers: a, candidates: i }
      );
    }
    function h(t, n) {
      var r = [],
        a = [];
      return (
        t.forEach(function (t) {
          try {
            r.push({
              key: b(t),
              params: o(
                "WAWebGroupMutationParticipantUtils",
              ).getGroupAddParticipant(
                o("WAWebContactCollection").ContactCollection.gadd(t),
                n,
                "adminHubDirectAdd",
              ),
              wid: t,
            });
          } catch (n) {
            (o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-admin-hub] direct add: unresolved identity",
                ])),
            ),
              a.push(t));
          }
        }),
        { recipients: r, unresolved: a }
      );
    }
    async function y(e, t) {
      var n,
        r = t.map(function (e) {
          return e.params;
        }),
        a;
      try {
        a = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).addGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").addGroupParticipants
        )(e, r);
      } catch (e) {
        var i = C(e);
        return (
          i == null &&
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-admin-hub] direct add: outcome unknown",
                ])),
            ),
          t.map(function (e) {
            var t = e.wid;
            return S(t, i == null ? "unknown" : "failed", i);
          })
        );
      }
      var l = new Map();
      a.participants.forEach(function (e) {
        return l.set(
          b(o("WAWebWidFactory").asUserWidOrThrow(e.userWid)).toString(),
          e,
        );
      });
      var u = new Map();
      return (
        (n = a.invitedOutContacts) == null ||
          n.forEach(function (e) {
            return u.set(b(e.phoneNumberWid).toString(), e.code);
          }),
        t.map(function (e) {
          var t,
            n = e.key,
            r = e.params,
            o = e.wid,
            a = l.get(n.toString());
          if (a != null) {
            var i,
              s = (i = c[a.code]) != null ? i : "failed";
            return S(o, s, a.code, s === "privacyRestricted" ? v(a) : null);
          }
          var d =
            (t = u.get(n.toString())) != null
              ? t
              : r.phoneNumber == null
                ? null
                : u.get(b(r.phoneNumber).toString());
          return d == null ? S(o, "unknown", null) : S(o, "failed", d);
        })
      );
    }
    function C(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError ||
        e instanceof
          o("WAWebBackendErrors").GroupAddParticipantTimeRateLimitServerError ||
        e instanceof
          o("WAWebBackendErrors").GroupAddParticipantCountRateLimitServerError
        ? String(e.status)
        : null;
    }
    function b(e) {
      var t;
      return (t = o("WAWebLidMigrationUtils").toUserLid(e)) != null ? t : e;
    }
    function v(e) {
      var t = e.invite_code,
        n = e.invite_code_exp,
        r = Number(n);
      return t == null || t === "" || !(r > o("WATimeUtils").unixTime())
        ? null
        : { code: t, expiration: r };
    }
    function S(e, t, n, r) {
      return r == null
        ? { code: n, status: t, wid: e }
        : { code: n, invite: r, status: t, wid: e };
    }
    ((l.MAX_DIRECT_ADD_MEMBERS = u),
      (l.getDirectAddMembersBlockedReason = d),
      (l.directAddPowerAdminHubMembers = m));
  },
  98,
);
