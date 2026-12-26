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
      c = new WeakMap(),
      d = o("WAWebOrgAdminSearch").createOrgAdminSearch(function (e) {
        return [e.displayName, C(e.username)];
      }, b);
    function m(e, t) {
      return t ? [] : e;
    }
    function p(e, t) {
      var n = Array.from(t).filter(function (t) {
        return !e.includes(t);
      });
      return n.length > 0 ? [].concat(n, e) : e;
    }
    function _(e) {
      var t = v(e);
      return t != null ? t.formatted : C(e.username);
    }
    function f(e) {
      var t;
      return (t = v(e)) == null ? void 0 : t.user;
    }
    function g(e, t) {
      return t === "" || d(e, t);
    }
    function h(e) {
      var t = o("WAWebInitialsFromNameUtils").getInitialsFromNames({
          name: e,
          pushname: null,
          shortName: e.split(" ")[0],
        }),
        n = t.firstInitial,
        r = t.secondInitial;
      return "" + (n != null ? n : "") + (r != null ? r : "");
    }
    function y(e) {
      return e === "CREATOR"
        ? s._(/*BTDS*/ "")
        : e === "ADMIN"
          ? r("WAWebFbtCommon")("Admin")
          : s._(/*BTDS*/ "");
    }
    function C(e) {
      return e == null || e === ""
        ? null
        : o("WAWebUsernameTypes").displayUsername(
            o("WAWebUsernameTypes").asUsername(e),
          );
    }
    function b(e, t) {
      var n =
        /^[\t-\r \(\)\+\x2D\.0-9\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+$/.test(
          t,
        )
          ? v(e)
          : c.get(e);
      return [n == null ? void 0 : n.user, e.phoneNumber];
    }
    function v(t) {
      if (c.has(t)) return c.get(t);
      try {
        var n = o("WAWebApiContact").getPnIfLidIsLatestMapping(
          o("WAWebWidFactory").createUserLidOrThrow(t.lid, "lid"),
        );
        if (n == null) return null;
        var a = {
          formatted: o("WAWebWidFormat").widToFormattedUser(n),
          user: n.user,
        };
        return (c.set(t, a), a);
      } catch (n) {
        return (
          c.set(t, null),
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
    function S(e) {
      return e.replace(/\D/g, "");
    }
    ((l.ORG_ADMIN_MEMBER_PAGE_SIZE = u),
      (l.getOrgAdminDirectoryMemberTagsForDisplay = m),
      (l.getAvailableMemberTags = p),
      (l.getOrgAdminDirectoryMemberIdentityLabel = _),
      (l.getOrgAdminDirectoryMemberMappedPhoneNumber = f),
      (l.orgAdminDirectoryMemberMatchesQuery = g),
      (l.getOrgAdminDirectoryMemberInitials = h),
      (l.getOrgAdminDirectoryMemberRoleLabel = y),
      (l.getOrgAdminShownUsername = C),
      (l.getOrgAdminDirectoryMemberSearchedPhoneNumbers = b),
      (l.normalizeOrgAdminPhoneSearchValue = S));
  },
  226,
);
