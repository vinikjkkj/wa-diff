__d(
  "WAWebOrgAdminGroupViewerAccess",
  [
    "WAWebGroupMetadataCollection",
    "WAWebNoop",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebSchemaGroupMetadata",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["change:memberAddMode", "change:stale"],
      s = ["bulk_add", "bulk_remove", "change:isAdmin", "reset"];
    function u(e, t, n) {
      return (function (e) {
        if (e === "admin" || e === "unknown") return !0;
        if (e === "member") {
          var t;
          return (
            (n == null || (t = n.groupMetadata) == null
              ? void 0
              : t.memberAddMode) !==
            o("WAWebSchemaGroupMetadata").MemberAddMode.ADMIN_ADD
          );
        }
        if (e === "none") return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(p(e, t, n));
    }
    function c(e, t, n) {
      return (function (e) {
        if (e === "admin" || e === "unknown") return !0;
        if (e === "member" || e === "none") return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(p(e, t, n));
    }
    function d(e, t) {
      var n;
      return (
        ((n = e.participants) == null
          ? void 0
          : n.some(function (e) {
              var n = e.lid;
              return n === t;
            })) === !0 ||
        r("WAWebGroupMetadataCollection").get(
          o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
        ) != null
      );
    }
    function m(t, n) {
      var o = t == null ? void 0 : t.groupMetadata;
      if (o == null) return r("WAWebNoop");
      var a = o.participants;
      return (
        o.on(e, n),
        a.on(s, n),
        function () {
          (o.off(e, n), a.off(s, n));
        }
      );
    }
    function p(e, t, n) {
      var r;
      if (e == null || t == null) return "unknown";
      var a =
        (r = e.participants) == null
          ? void 0
          : r.find(function (e) {
              var n = e.lid;
              return n === t;
            });
      if (a != null) return a.role === "MEMBER" && !_(n) ? "member" : "admin";
      var i = f(n, e.participantCount);
      return i === "unknown" &&
        o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(e)
        ? "none"
        : i;
    }
    function _(e) {
      var t = e == null ? void 0 : e.groupMetadata;
      return t != null && !t.stale && t.participants.iAmAdmin();
    }
    function f(e, t) {
      var n = e == null ? void 0 : e.groupMetadata;
      if (n == null) return "unknown";
      var r = n.participants,
        o = n.stale;
      return r.iAmMember()
        ? r.iAmAdmin()
          ? "admin"
          : "member"
        : o || r.length < t
          ? "unknown"
          : "none";
    }
    ((l.canAddOrgAdminGroupMembers = u),
      (l.canManageOrgAdminGroupMembers = c),
      (l.canViewerBeInOrgAdminGroup = d),
      (l.subscribeToOrgAdminGroupViewerAccess = m));
  },
  98,
);
