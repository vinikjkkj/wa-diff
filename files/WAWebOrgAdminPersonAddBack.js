__d(
  "WAWebOrgAdminPersonAddBack",
  [
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminInviteMembersUtils",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminRosterUploadPlan",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.emailAddress,
        r = t.lastName,
        a = t.name,
        i = t.secondaryMemberTag,
        l = d(t.phoneNumber),
        s = m(e, t.memberTag),
        u = c(t, l, s);
      if (
        u != null ||
        l == null ||
        s == null ||
        n == null ||
        !o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(n)
      )
        return { problem: u, status: "not_ready" };
      var p = {
        emailAddress: n,
        lastName: r != null ? r : null,
        memberTag: s.memberTag,
        name: a,
        phoneNumber: l.phoneNumber,
      };
      return {
        emailAddress: n,
        entry:
          i == null
            ? p
            : babelHelpers.extends({}, p, { secondaryMemberTag: i }),
        status: "ready",
      };
    }
    function s(t, n, r, o, a) {
      var i = o == null || (a && u(r, o)) ? null : e(o, t);
      return (i == null ? void 0 : i.status) === "ready"
        ? i
        : babelHelpers.extends({}, n, {
            entry: babelHelpers.extends({}, n.entry, { memberTag: null }),
          });
    }
    function u(e, t) {
      return (
        e.memberDirectoryEnabled === t.memberDirectoryEnabled &&
        e.memberTagOptions.length === t.memberTagOptions.length &&
        e.memberTagOptions.every(function (e, n) {
          return e === t.memberTagOptions[n];
        })
      );
    }
    function c(e, t, n) {
      var r = e.lastName,
        a = e.name;
      return t == null
        ? "phone_number"
        : !o("WAWebOrgAdminRosterUploadPlan").isValidName(a.trim()) ||
            !o("WAWebOrgAdminRosterUploadPlan").isValidLastName(
              (r != null ? r : "").trim(),
            )
          ? "name"
          : n == null
            ? "member_tag"
            : null;
    }
    function d(e) {
      if (e == null || e.trim() === "") return { phoneNumber: null };
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).normalizeOrgAdminRosterPhoneNumber(e);
      return t == null ? null : { phoneNumber: t };
    }
    function m(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions;
      if (!n || t == null) return { memberTag: t };
      var a = o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(t),
        i = r.find(function (e) {
          return (
            o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(
              e,
            ) === a
          );
        });
      return i != null
        ? { memberTag: i }
        : r.length <
              o("WAWebOrgAdminMemberTagOptions").MAX_MEMBER_TAG_OPTIONS &&
            !o("WAWebOrgAdminMemberTagOptions").hasBlockedMemberTagCharacters(
              t,
            ) &&
            !o("WAWebOrgAdminMemberTagOptions").isMemberTagOptionTooLong(t)
          ? { memberTag: t }
          : null;
    }
    ((l.getOrgAdminPersonAddBack = e), (l.getOrgAdminPersonAddBackAgain = s));
  },
  98,
);
