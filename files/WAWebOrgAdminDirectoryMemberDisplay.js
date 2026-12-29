__d(
  "WAWebOrgAdminDirectoryMemberDisplay",
  [
    "fbt",
    "WALogger",
    "WAWebApiContact",
    "WAWebFbtCommon",
    "WAWebInitialsFromNameUtils",
    "WAWebOrgAdminSearch",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "WAWebWidFormat",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = 25,
      c = "",
      d = new WeakMap(),
      m = o("WAWebOrgAdminSearch").createOrgAdminSearch(function (e) {
        return [e.displayName, b(e.username)];
      }, v);
    function p(e, t) {
      return t ? [] : e;
    }
    function _(e, t) {
      var n = Array.from(t).filter(function (t) {
        return !e.includes(t);
      });
      return n.length > 0 ? [].concat(n, e) : e;
    }
    function f(e) {
      var t = S(e);
      return t != null ? t.formatted : b(e.username);
    }
    function g(e) {
      var t;
      return (t = S(e)) == null ? void 0 : t.user;
    }
    function h(e, t) {
      return t === "" || m(e, t);
    }
    function y(e) {
      var t = o("WAWebInitialsFromNameUtils").getInitialsFromNames({
          name: e,
          pushname: null,
          shortName: e.split(" ")[0],
        }),
        n = t.firstInitial,
        r = t.secondInitial;
      return "" + (n != null ? n : "") + (r != null ? r : "");
    }
    function C(e) {
      return e === "CREATOR"
        ? s._(/*BTDS*/ "")
        : e === "ADMIN"
          ? r("WAWebFbtCommon")("Admin")
          : s._(/*BTDS*/ "");
    }
    function b(e) {
      return e == null || e === ""
        ? null
        : o("WAWebUsernameTypes").displayUsername(
            o("WAWebUsernameTypes").asUsername(e),
          );
    }
    function v(e) {
      var t;
      return [(t = S(e)) == null ? void 0 : t.user, e.phoneNumber];
    }
    function S(t) {
      if (d.has(t)) return d.get(t);
      try {
        var n = o("WAWebApiContact").getPnIfLidIsLatestMapping(
          o("WAWebWidFactory").createUserLidOrThrow(t.lid, "lid"),
        );
        if (n == null) return null;
        var a = {
          formatted: o("WAWebWidFormat").widToFormattedUser(n),
          user: n.user,
        };
        return (d.set(t, a), a);
      } catch (n) {
        return (
          d.set(t, null),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Org admin directory member phone lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("org-admin-directory-member-phone-lookup-failed"),
          null
        );
      }
    }
    function R(e) {
      return e.replace(/\D/g, "");
    }
    ((l.ORG_ADMIN_MEMBER_PAGE_SIZE = u),
      (l.UNTAGGED_MEMBER_FILTER = c),
      (l.getOrgAdminDirectoryMemberTagsForDisplay = p),
      (l.getAvailableMemberTags = _),
      (l.getOrgAdminDirectoryMemberIdentityLabel = f),
      (l.getOrgAdminDirectoryMemberMappedPhoneNumber = g),
      (l.orgAdminDirectoryMemberMatchesQuery = h),
      (l.getOrgAdminDirectoryMemberInitials = y),
      (l.getOrgAdminDirectoryMemberRoleLabel = C),
      (l.getOrgAdminShownUsername = b),
      (l.getOrgAdminDirectoryMemberSearchedPhoneNumbers = v),
      (l.normalizeOrgAdminPhoneSearchValue = R));
  },
  226,
);
