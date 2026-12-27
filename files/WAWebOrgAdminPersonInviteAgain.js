__d(
  "WAWebOrgAdminPersonInviteAgain",
  [
    "fbt",
    "WALogger",
    "WAWebNullFunc",
    "WAWebOrgAdminIsolatedText",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminPersonAddBack",
    "WAWebOrgAdminPersonEdit",
    "WAWebOrgAdminPersonName",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = 2;
    async function d(e, t, n) {
      var r = o("WAWebOrgAdminPersonName").getOrgAdminPersonName(t.member, t),
        a = o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntry(t, e.roster),
        i = a == null ? null : await y(e);
      if (a == null || i == null) return R(r);
      var l = o("WAWebOrgAdminPersonAddBack").getOrgAdminPersonAddBack(i, a);
      if (l.status !== "ready") return k(r, l.problem, e.memberTagName);
      var s = await h(e, i, {
          entries: [],
          inviteEmails: [],
          removes: [a],
          roster: e.roster,
        }),
        u = await p(e, a, s);
      return u == null
        ? (S(
            "could not read the roster after a write",
            s,
            "org-admin-invite-again-roster-unavailable",
          ),
          E(r))
        : o("WAWebOrgAdminPersonEdit").findOrgAdminRosterEntryByEmail(
              u,
              l.emailAddress,
            ) != null
          ? R(r)
          : await m(
              { context: e, entry: a, name: r, onAddedBack: n },
              u,
              i,
              l,
              c,
            );
    }
    async function m(e, t, n, r, a) {
      var i = e.context,
        l = e.name,
        s = await h(i, n, {
          entries: [r.entry],
          inviteEmails: [r.emailAddress],
          removes: [],
          roster: t,
        });
      if (s.status === "success")
        return _(e, r.entry.memberTag, s.invitedCount);
      s.status === "failed" &&
        S(
          "could not add back a person",
          s,
          "org-admin-invite-again-add-back-threw",
        );
      var u = await C(i);
      if (u == null)
        return (
          S(
            "could not read the roster after a write",
            s,
            "org-admin-invite-again-roster-unavailable",
          ),
          E(l)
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
        var p = await y(i);
        return await m(
          e,
          u,
          p != null ? p : n,
          o("WAWebOrgAdminPersonAddBack").getOrgAdminPersonAddBackAgain(
            e.entry,
            r,
            n,
            p,
            g(s),
          ),
          a - 1,
        );
      }
      return (
        S(
          "removed a person but could not add them back",
          s,
          "org-admin-invite-again-add-failed",
        ),
        L(l)
      );
    }
    async function p(e, t, n) {
      return n.status === "success"
        ? e.roster.filter(function (e) {
            var n = e.id;
            return n !== t.id;
          })
        : (n.status !== "network_changed" &&
            S(
              "could not remove a person",
              n,
              "org-admin-invite-again-remove-failed",
            ),
          n.status === "failed" ? await C(e) : e.roster);
    }
    function _(e, t, n) {
      var r = e.entry,
        o = e.onAddedBack;
      return (o(n, r.memberTag != null && t == null), null);
    }
    function f(e) {
      return e.status === "network_changed" || e.status === "failed" || g(e);
    }
    function g(e) {
      return (
        e.status === "validation_error" &&
        e.errorReason === "INVALID_MEMBER_TAG"
      );
    }
    async function h(e, t, n) {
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
    async function y(e) {
      try {
        return await e.loadMemberTags();
      } catch (e) {
        return (b("member tags", e), null);
      }
    }
    async function C(e) {
      try {
        var t = await e.loadRoster();
        return t.isTruncated ? null : t.entries;
      } catch (e) {
        return (b("roster", e), null);
      }
    }
    function b(t, n) {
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
    function v(e) {
      return e.status === "validation_error"
        ? "validation_error " + e.errorReason
        : e.status;
    }
    function S(e, t, n) {
      var r = o("WALogger").ERROR(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[org-admin] invite again ",
            ": ",
            "",
          ])),
        e,
        v(t),
      );
      (t.status === "failed" ? r.catching(t.error) : r).sendLogs(n);
    }
    function R(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function L(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function E(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function k(e, t, n) {
      return t === "phone_number"
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : t === "name"
          ? s._(/*BTDS*/ "")
          : t === "member_tag" && n != null
            ? s._(/*BTDS*/ "", [
                s._param(
                  "field name",
                  o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(n),
                ),
                s._param("person name", e),
              ])
            : t === "member_tag"
              ? s._(/*BTDS*/ "", [s._param("person name", e)])
              : t == null
                ? R(e)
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
