__d(
  "WAWebOrgAdminPersonInviteAgain",
  [
    "fbt",
    "WALogger",
    "WAWebNullFunc",
    "WAWebOrgAdminIsolatedText",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminPeopleColumns",
    "WAWebOrgAdminPersonAddBack",
    "WAWebOrgAdminPersonEdit",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminRosterUploadMessages",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = 2;
    async function d(e, t, n) {
      var r = o("WAWebOrgAdminPersonName").getOrgAdminPersonName(t.member, t),
        a = o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntry(t, e.roster),
        i = a == null ? null : await C(e);
      if (a == null || i == null) return L(r);
      var l = o("WAWebOrgAdminPersonAddBack").getOrgAdminPersonAddBack(i, a);
      if (l.status !== "ready") {
        var s;
        return I(
          r,
          l.problem,
          (s = e.memberTagName) != null
            ? s
            : o("WAWebOrgAdminPeopleColumns")
                .getOrgAdminPeopleColumnLabel("member_tag")
                .toString(),
        );
      }
      var u = await y(e, i, {
        entries: [],
        inviteEmails: [],
        removes: [a],
        roster: e.roster,
      });
      if (g(u))
        return o(
          "WAWebOrgAdminRosterUploadMessages",
        ).getOrgAdminStillSavingMessage();
      var d = await p(e, a, u);
      return d == null
        ? (R(
            "could not read the roster after a write",
            u,
            "org-admin-invite-again-roster-unavailable",
          ),
          k(r))
        : o("WAWebOrgAdminPersonEdit").findOrgAdminRosterEntryByEmail(
              d,
              l.emailAddress,
            ) != null
          ? L(r)
          : await m(
              { context: e, entry: a, name: r, onAddedBack: n },
              d,
              i,
              l,
              c,
            );
    }
    async function m(e, t, n, r, a) {
      var i = e.context,
        l = e.name,
        s = await y(i, n, {
          entries: [r.entry],
          inviteEmails: [r.emailAddress],
          removes: [],
          roster: t,
        });
      if (s.status === "success")
        return _(e, r.entry.memberTag, s.invitedCount);
      s.status === "failed" &&
        R(
          "could not add back a person",
          s,
          "org-admin-invite-again-add-back-threw",
        );
      var u = await b(i);
      if (u == null)
        return (
          R(
            "could not read the roster after a write",
            s,
            "org-admin-invite-again-roster-unavailable",
          ),
          k(l)
        );
      var c = o(
          "WAWebOrgAdminManagedRosterUtils",
        ).getSavedOrgAdminRosterEntries(u, [r.entry]),
        d = c[0];
      if (d != null)
        return _(
          e,
          d.memberTag,
          o("WAWebOrgAdminManagedRosterUtils").getOrgAdminRosterInviteStatus(
            d,
          ) === "invited"
            ? 1
            : 0,
        );
      if (a > 1 && f(s)) {
        var p = await C(i);
        return await m(
          e,
          u,
          p != null ? p : n,
          o("WAWebOrgAdminPersonAddBack").getOrgAdminPersonAddBackAgain(
            e.entry,
            r,
            n,
            p,
            h(s),
          ),
          a - 1,
        );
      }
      return (
        R(
          "removed a person but could not add them back",
          s,
          "org-admin-invite-again-add-failed",
        ),
        E(l)
      );
    }
    async function p(e, t, n) {
      return n.status === "success"
        ? e.roster.filter(function (e) {
            var n = e.id;
            return n !== t.id;
          })
        : (n.status !== "network_changed" &&
            R(
              "could not remove a person",
              n,
              "org-admin-invite-again-remove-failed",
            ),
          n.status === "failed" ? await b(e) : e.roster);
    }
    function _(e, t, n) {
      var r = e.entry,
        o = e.onAddedBack;
      return (o(n, r.memberTag != null && t == null), null);
    }
    function f(e) {
      return (
        e.status === "network_changed" || e.status === "failed" || h(e) || g(e)
      );
    }
    function g(e) {
      return (
        e.status === "validation_error" && e.errorReason === "STILL_SAVING"
      );
    }
    function h(e) {
      return (
        e.status === "validation_error" &&
        e.errorReason === "INVALID_MEMBER_TAG"
      );
    }
    async function y(e, t, n) {
      try {
        return await e.upload(
          babelHelpers.extends({}, n, {
            memberTagOptions: t.memberTagOptions,
            mode: "append",
            newMemberTagOptions: n.entries.flatMap(function (e) {
              var n = e.memberTag;
              return o("WAWebOrgAdminPersonEdit").getNewMemberTagOptions(t, n);
            }),
            updates: n.entries.map(o("WAWebNullFunc").returnNull),
          }),
        );
      } catch (e) {
        return { error: r("getErrorSafe")(e), status: "failed" };
      }
    }
    async function C(e) {
      try {
        return await e.loadMemberTags();
      } catch (e) {
        return (v("member tags", e), null);
      }
    }
    async function b(e) {
      try {
        var t = await e.loadRoster();
        return t.isTruncated ? null : t.entries;
      } catch (e) {
        return (v("roster", e), null);
      }
    }
    function v(t, n) {
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-admin] invite again could not read the ",
              "",
            ])),
          t,
        )
        .catching(r("getErrorSafe")(n))
        .sendLogs("org-admin-invite-again-read-failed");
    }
    function S(e) {
      return e.status === "validation_error"
        ? "validation_error " + e.errorReason
        : e.status;
    }
    function R(e, t, n) {
      var r = o("WALogger").ERROR(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[org-admin] invite again ",
            ": ",
            "",
          ])),
        e,
        S(t),
      );
      (t.status === "failed" ? r.catching(t.error) : r).sendLogs(n);
    }
    function L(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function E(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function k(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function I(e, t, n) {
      return t === "phone_number"
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : t === "name"
          ? s._(/*BTDS*/ "")
          : t === "member_tag"
            ? s._(/*BTDS*/ "", [
                s._param(
                  "field name",
                  o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(n),
                ),
                s._param("person name", e),
              ])
            : t == null
              ? L(e)
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    l.inviteOrgAdminPersonAgain = d;
  },
  226,
);
