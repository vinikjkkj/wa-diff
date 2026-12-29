__d(
  "WAWebOrgAdminMemberTagNames",
  ["fbt", "WAWebOrgAdminMemberTagOptions"],
  function (t, n, r, o, a, i, l, s) {
    var e = {
      changed: !1,
      changes: {},
      errors: { memberTagName: null, secondaryMemberTagName: null },
      invalid: !1,
    };
    function u(e) {
      var t, n;
      return {
        memberTagName: (t = e.memberTagName) != null ? t : "",
        secondaryMemberTagName: (n = e.secondaryMemberTagName) != null ? n : "",
      };
    }
    function c(t, n, r) {
      var a,
        i = o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(
          t.memberTagName,
        ),
        l = o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(
          t.secondaryMemberTagName,
        ),
        s = u(n),
        c = {};
      if (
        (i !== s.memberTagName && (c.memberTagName = i),
        l !== s.secondaryMemberTagName && (c.secondaryMemberTagName = l),
        Object.keys(c).length === 0)
      )
        return e;
      var d = { memberTagName: p(i), secondaryMemberTagName: p(l) };
      return (
        (a = d[r]) != null || (d[r] = _(i, l)),
        {
          changed: !0,
          changes: c,
          errors: d,
          invalid: d.memberTagName != null || d.secondaryMemberTagName != null,
        }
      );
    }
    function d(e) {
      var t = {};
      return (
        e.memberTagName != null && (t.memberTagName = m(e.memberTagName)),
        e.secondaryMemberTagName != null &&
          (t.secondaryMemberTagName = m(e.secondaryMemberTagName)),
        t
      );
    }
    function m(e) {
      return e === "" ? null : e;
    }
    function p(e) {
      return o("WAWebOrgAdminMemberTagOptions").hasBlockedMemberTagCharacters(e)
        ? s._(/*BTDS*/ "")
        : o("WAWebOrgAdminMemberTagOptions").isMemberTagOptionTooLong(e)
          ? s._(/*BTDS*/ "")
          : null;
    }
    function _(e, t) {
      return t === "" ||
        o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(e) !==
          o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(t)
        ? null
        : s._(/*BTDS*/ "");
    }
    ((l.createOrgAdminMemberTagNameDrafts = u),
      (l.getOrgAdminMemberTagNameEdit = c),
      (l.getSavedOrgAdminMemberTagNames = d));
  },
  226,
);
