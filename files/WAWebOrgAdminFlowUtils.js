__d(
  "WAWebOrgAdminFlowUtils",
  [
    "fbt",
    "WALogger",
    "WAWebOrgAdminAccessAfterRefusal",
    "WAWebOrgAdminGraphQL",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = 15e3,
      d = { isTruncated: !1, members: [], status: "idle" };
    function m(e, t, n, r) {
      return e && t
        ? s._(/*BTDS*/ "").toString()
        : r === "settings" && n
          ? s._(/*BTDS*/ "").toString()
          : e
            ? s._(/*BTDS*/ "").toString()
            : t
              ? s._(/*BTDS*/ "").toString()
              : n
                ? s._(/*BTDS*/ "").toString()
                : null;
    }
    function p(e, t, n, r, o, a) {
      if (n != null && n.notLoaded == null) return !1;
      if (o == null) return n != null || r;
      var i = e === "groups" && t !== "join_requests" && !(a && r);
      return !i;
    }
    function _(e, t, n, r) {
      return e || n
        ? null
        : t
          ? s._(/*BTDS*/ "")
          : r === 0
            ? s._(/*BTDS*/ "")
            : null;
    }
    async function f(t) {
      try {
        return babelHelpers.extends(
          {},
          await o("WAWebOrgAdminGraphQL").loadOrgAdminRoster(t),
          { failed: !1 },
        );
      } catch (t) {
        return (
          o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(
            t,
          ),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] managed roster request failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-load-roster-failed"),
          { entries: [], failed: !0, isTruncated: !1, totalCount: 0 }
        );
      }
    }
    async function g(e) {
      try {
        var t = await o("WAWebOrgAdminGraphQL").loadOrgAdminDirectory(e, null);
        return t.status === "roster_too_large"
          ? babelHelpers.extends({}, d, { isTruncated: !0, status: "loaded" })
          : { isTruncated: !1, members: t.members, status: "loaded" };
      } catch (e) {
        return (
          o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(
            e,
          ),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] private member directory request failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-load-private-directory-failed"),
          babelHelpers.extends({}, d, { status: "failed" })
        );
      }
    }
    function h(e, t) {
      var n = new Map(e.joinedLIDs),
        r = new Set(e.leftLIDs);
      return (
        t.forEach(function (e) {
          var t = e.id,
            o = e.status;
          if (o !== "JOINED") {
            var a = n.get(t);
            (n.delete(t), a != null && r.add(a));
          }
        }),
        t.forEach(function (e) {
          var t = e.id,
            o = e.memberLID,
            a = e.status;
          (r.delete(o),
            a === "JOINED" &&
              !n.has(t) &&
              (n.set(t, o), o == null && r.clear()));
        }),
        babelHelpers.extends({}, e, { joinedLIDs: n, leftLIDs: r })
      );
    }
    function y(e, t, n) {
      return babelHelpers.extends({}, e, {
        members: e.members.map(function (e) {
          return e.lid === t ? babelHelpers.extends({}, e, { role: n }) : e;
        }),
      });
    }
    function C(e, t) {
      return babelHelpers.extends({}, e, {
        members: e.members.filter(function (e) {
          return e.lid !== t;
        }),
      });
    }
    function b(e, t) {
      return e.status === "failed"
        ? t
          ? "not_loaded"
          : "failed"
        : e.status === "loaded"
          ? "loaded"
          : e.status === "idle"
            ? "not_loaded"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.status,
                );
              })();
    }
    function v(e, t) {
      return !e && t !== "";
    }
    function S(e, t) {
      return e ? (t ? "truncated" : "loaded") : "unavailable";
    }
    function R(e, t, n) {
      var r = new Map(e);
      return (n == null ? r.delete(t) : r.set(t, n), r);
    }
    function L(e, t) {
      var n = new Set(
        e.map(function (e) {
          return e.lid;
        }),
      );
      return (
        e.length +
        t.filter(function (e) {
          return e.memberLID == null || !n.has(e.memberLID);
        }).length
      );
    }
    ((l.ROSTER_REUSED_MS = c),
      (l.EMPTY_PRIVATE_DIRECTORY = d),
      (l.getHomeLoadErrorMessage = m),
      (l.canRetryReadsFromMessage = p),
      (l.getOrganizationStatusMessage = _),
      (l.loadAdminRosterForHome = f),
      (l.loadPrivateDirectoryForHome = g),
      (l.withLatestRoster = h),
      (l.withPrivateMemberRole = y),
      (l.withoutPrivateMember = C),
      (l.getPrivateDirectoryLoadStatus = b),
      (l.canStartRosterAppend = v),
      (l.getRosterUploadStatus = S),
      (l.withRosterMemberCount = R),
      (l.getManagedMemberCount = L));
  },
  226,
);
