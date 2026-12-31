__d(
  "WAWebOrgAdminDirectoryAdapters",
  [
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebOrgContactIdentityResolver",
    "WAWebOrgMemberLidEligibility",
    "WAWebOrgViewerRoleUtils",
    "WAWebSchemaOrg",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e3;
    function s(e, t) {
      var n = u(e.filter(o("WAWebOrgViewerRoleUtils").canViewerAdministerOrg));
      return {
        live: n,
        visible:
          n.length === 0
            ? u(t.filter(o("WAWebOrgViewerRoleUtils").canViewerAdministerOrg))
            : n,
      };
    }
    function u(e) {
      return e.map(function (e) {
        return babelHelpers.extends({}, e, {
          isMemberDirectoryEnabled: e.isMemberDirectoryEnabled === !0,
          viewerRole: f(e.viewerRole),
        });
      });
    }
    function c(e) {
      return e.flatMap(function (e) {
        var t = f(e.role);
        if (t == null) return [];
        var n = o("WAWebOrgContactIdentityResolver").resolveOrgContactIdentity(
          d(e.lid),
          { memberName: e.displayName, username: e.username },
        );
        return [
          {
            displayName: n.displayName,
            lid: e.lid,
            memberTag: e.memberTag === "" ? null : e.memberTag,
            phoneNumber: e.phoneNumber,
            role: t,
            username: n.username,
          },
        ];
      });
    }
    function d(e) {
      var t = o("WAWebOrgMemberLidEligibility").parseWAWebOrgMemberLidUser(e),
        n =
          t == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(t);
      return n == null
        ? null
        : {
            name: o("WAWebContactGetters").getName(n),
            pushname: o("WAWebContactGetters").getPushname(n),
            username: o("WAWebFrontendContactGetters").getUsername(n),
          };
    }
    function m(e, t) {
      return e
        ? "loaded"
        : t === "error"
          ? "failed"
          : t === "ready"
            ? "loaded"
            : "not_loaded";
    }
    function p(e) {
      var t = e
        .map(function (e) {
          var t = e.memberTag;
          return t;
        })
        .filter(Boolean);
      return Array.from(new Set(t)).sort(function (e, t) {
        return e.localeCompare(t);
      });
    }
    function _(t, n) {
      if (t.length <= e) return t;
      var r = function (t) {
          var e;
          return (e = n.get(t)) != null ? e : 0;
        },
        o = new Set(
          t
            .filter(function (e) {
              return r(e) > 0;
            })
            .sort(function (e, t) {
              return r(t) - r(e);
            })
            .slice(0, e),
        );
      return t.filter(function (e) {
        return o.has(e);
      });
    }
    function f(e) {
      return e === o("WAWebSchemaOrg").OrgMemberRole.Admin
        ? "ADMIN"
        : e === o("WAWebSchemaOrg").OrgMemberRole.Creator
          ? "CREATOR"
          : e === o("WAWebSchemaOrg").OrgMemberRole.Member
            ? "MEMBER"
            : e == null
              ? null
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.getAdministeredOrgViews = s),
      (l.toOrgAdminDirectoryMembers = c),
      (l.getDirectoryLoadStatus = m),
      (l.getAllMemberTags = p),
      (l.getTopMemberTags = _));
  },
  98,
);
