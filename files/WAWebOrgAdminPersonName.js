__d(
  "WAWebOrgAdminPersonName",
  [
    "fbt",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgMemberDisplayName",
    "WAWebPhoneUtils",
    "WAWebUserPrefsMeUser",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t, n) {
      var r,
        a,
        i =
          (r = o("WAWebOrgMemberDisplayName").resolveWAWebOrgMemberDisplayName({
            memberName: e == null ? void 0 : e.displayName.trim(),
            pushName: null,
            savedName: o("WAWebOrgMemberDisplayName")
              .getOrgMemberFullName(
                (a = t == null ? void 0 : t.name) != null ? a : "",
                t == null ? void 0 : t.lastName,
              )
              .trim(),
          })) != null
            ? r
            : "";
      if (i !== "") return i;
      var l = _(e, t, n);
      return o(
        "WAWebOrgMemberDisplayName",
      ).getOrgMemberNameWithUsernameFallback(
        i,
        (e == null ? void 0 : e.username) != null && e.username !== ""
          ? e.username
          : n == null
            ? void 0
            : n.username,
        l == null ? null : o("WAWebPhoneUtils").formatPhone(l),
      );
    }
    function d(e) {
      return e === "" ? s._(/*BTDS*/ "").toString() : e;
    }
    function m(e, t) {
      var n = d(e);
      return p(t)
        ? s._(/*BTDS*/ "", [
            s._param("admin name", u.jsx("bdi", { children: n })),
          ])
        : n;
    }
    function p(e) {
      var t;
      return (
        e != null &&
        e ===
          ((t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : t.user)
      );
    }
    function _(e, t, n) {
      var r, a, i;
      return (r =
        (a =
          (i = t == null ? void 0 : t.phoneNumber) != null
            ? i
            : e == null
              ? void 0
              : e.phoneNumber) != null
          ? a
          : n == null
            ? void 0
            : n.phoneNumber) != null
        ? r
        : e == null
          ? null
          : o(
              "WAWebOrgAdminDirectoryMemberDisplay",
            ).getOrgAdminDirectoryMemberMappedPhoneNumber(e);
    }
    ((l.getOrgAdminPersonName = c),
      (l.getOrgAdminPersonLabel = d),
      (l.getOrgAdminPersonLabelWithYou = m),
      (l.isOrgAdminViewer = p),
      (l.getOrgAdminPersonPhoneNumber = _));
  },
  226,
);
