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
      var d = { memberTagName: _(i), secondaryMemberTagName: _(l) };
      return (
        (a = d[r]) != null || (d[r] = f(i, l)),
        {
          changed: !0,
          changes: c,
          errors: d,
          invalid: d.memberTagName != null || d.secondaryMemberTagName != null,
        }
      );
    }
    function d(e, t) {
      var n, r;
      if (t.memberTagName != null) return { error: null };
      var a = o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(e);
      return {
        changes: { memberTagName: a },
        error:
          a === ""
            ? s._(/*BTDS*/ "")
            : (n = _(a)) != null
              ? n
              : f(a, (r = t.secondaryMemberTagName) != null ? r : ""),
      };
    }
    function m(e) {
      var t = {};
      return (
        e.memberTagName != null && (t.memberTagName = p(e.memberTagName)),
        e.secondaryMemberTagName != null &&
          (t.secondaryMemberTagName = p(e.secondaryMemberTagName)),
        t
      );
    }
    function p(e) {
      return e === "" ? null : e;
    }
    function _(e) {
      return o("WAWebOrgAdminMemberTagOptions").hasBlockedMemberTagCharacters(e)
        ? s._(/*BTDS*/ "")
        : o("WAWebOrgAdminMemberTagOptions").isMemberTagOptionTooLong(e)
          ? s._(/*BTDS*/ "")
          : null;
    }
    function f(e, t) {
      return t === "" ||
        o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(e) !==
          o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(t)
        ? null
        : s._(/*BTDS*/ "");
    }
    ((l.createOrgAdminMemberTagNameDrafts = u),
      (l.getOrgAdminMemberTagNameEdit = c),
      (l.getOrgAdminFirstMemberTagNameEdit = d),
      (l.getSavedOrgAdminMemberTagNames = m));
  },
  226,
);
