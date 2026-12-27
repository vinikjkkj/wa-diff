__d(
  "WAWebOrgManagedGroupEmailInvites",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebCopyToClipboard",
    "WAWebGroupInviteService",
    "WAWebMexFetchGroupInviteCodeJob",
    "WAWebOrgAdminGraphQL",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgManagedGroupsRepository",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 50,
      m = 1;
    function p(e) {
      var t = e.filter(function (e) {
        return !o(
          "WAWebOrgAdminGroupParticipantsAction",
        ).canAddOrgGroupCandidateDirectly(e);
      });
      return {
        directMemberCount: e.length - t.length,
        emailInvitees: t.filter(function (e) {
          return (
            o(
              "WAWebOrgAdminGroupCandidate",
            ).getOrgAdminGroupCandidateEmailInviteID(e) != null
          );
        }),
      };
    }
    function _(e) {
      return p(e).emailInvitees;
    }
    function f(e) {
      return m + e;
    }
    function g(e) {
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).getOrgAdminGroupCandidateEmailInviteID(e);
      return t == null ? [] : [t];
    }
    async function h(t, n, a) {
      if (a.length === 0) return { notSentIDs: [], sentIDs: [] };
      try {
        await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupInviteService").GroupInviteService,
              ).fetchMexGroupInviteCode
            : o("WAWebMexFetchGroupInviteCodeJob").fetchMexGroupInviteCode
        )(
          o("WAWebWidFactory").asGroupWidOrThrow(
            o("WAWebWidFactory").createWid(
              o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(n),
            ),
          ),
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] group invite link for email invites failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-create-group-invite-link-failed"),
          { notSentIDs: a, sentIDs: [] }
        );
      }
      return await b(t, n, a, 0);
    }
    async function y(e, t, n) {
      var r = await h(e, t, n.flatMap(g)),
        a = new Set(r.notSentIDs),
        i = new Set(r.sentIDs);
      return (
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          e,
          t,
          n,
          a,
        ),
        {
          notSent: n.filter(function (e) {
            return g(e).some(function (e) {
              return a.has(e);
            });
          }),
          removed: n.filter(function (e) {
            return g(e).some(function (e) {
              return !a.has(e) && !i.has(e);
            });
          }),
          sentCount: i.size,
        }
      );
    }
    async function C(e) {
      try {
        var t = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupInviteService").GroupInviteService,
              ).fetchMexGroupInviteCode
            : o("WAWebMexFetchGroupInviteCodeJob").fetchMexGroupInviteCode
        )(
          o("WAWebWidFactory").asGroupWidOrThrow(
            o("WAWebWidFactory").createWid(
              o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e),
            ),
          ),
        );
        return await o("WAWebCopyToClipboard").copyTextToClipboard(
          "https://chat.whatsapp.com/" + t,
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] group invite link copy failed",
                ])),
            )
            .sendLogs("org-admin-group-invite-link-copy-failed"),
          !1
        );
      }
    }
    async function b(e, t, n, r) {
      if (r >= n.length) return { notSentIDs: [], sentIDs: [] };
      var a = n.slice(r, r + d),
        i = a;
      try {
        i = await o("WAWebOrgAdminGraphQL").sendOrgManagedGroupEmailInvites(
          e,
          t,
          a,
        );
      } catch (a) {
        var l = n.slice(r),
          s = await v(e, l, a);
        if (s.length < l.length) return await b(e, t, s, 0);
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] group email invites failed",
              ])),
          )
          .sendLogs("org-admin-create-group-email-invites-failed");
      }
      var c = await b(e, t, n, r + d),
        m = c.notSentIDs,
        p = c.sentIDs;
      return {
        notSentIDs: i.concat(m),
        sentIDs: a
          .filter(function (e) {
            return !i.includes(e);
          })
          .concat(p),
      };
    }
    async function v(e, t, n) {
      if (!(n instanceof Error) || n.message !== "INVALID_ROSTER_ENTRY")
        return t;
      try {
        var a = await o("WAWebOrgAdminGraphQL").loadOrgAdminRoster(e),
          i = a.entries,
          l = a.isTruncated,
          s = new Set(
            i.map(function (e) {
              var t = e.id;
              return t;
            }),
          );
        return l
          ? t
          : t.filter(function (e) {
              return s.has(e);
            });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] organization list for group email invites failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-group-email-invites-list-failed"),
          t
        );
      }
    }
    ((l.splitOrgAdminGroupMembers = p),
      (l.getOrgAdminGroupEmailInvitees = _),
      (l.getOrgAdminGroupMemberCountAtEmailInvite = f),
      (l.getEmailInviteRosterEntryIDs = g),
      (l.sendEmailInvites = h),
      (l.resendEmailInvites = y),
      (l.copyOrgManagedGroupInviteLink = C));
  },
  98,
);
