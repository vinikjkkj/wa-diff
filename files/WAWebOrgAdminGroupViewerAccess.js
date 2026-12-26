__d(
  "WAWebOrgAdminGroupViewerAccess",
  [
    "WAWebGroupMetadataCollection",
    "WAWebNoop",
    "WAWebOrgAdminGroupChatAction",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminGroupStatus",
    "WAWebSchemaGroupMetadata",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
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
      })(f(e, t, n));
    }
    function c(e, t, n) {
      return (function (e) {
        if (e === "admin" || e === "unknown") return !0;
        if (e === "member" || e === "none") return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(f(e, t, n));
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
    function m(e) {
      var t,
        n = r("WAWebGroupMetadataCollection").get(
          o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
        );
      if ((n == null ? void 0 : n.isSuspendedOrTerminated()) === !0) return !1;
      var a = n == null ? void 0 : n.participants;
      if (a != null && a.length > 0) return a.iAmAdmin();
      var i = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        l =
          (t = e.participants) == null
            ? void 0
            : t.find(function (e) {
                var t = e.lid;
                return t === i;
              });
      return (
        (l == null ? void 0 : l.role) === "ADMIN" ||
        (l == null ? void 0 : l.role) === "SUPERADMIN"
      );
    }
    function p(e, t) {
      var n;
      if (o("WAWebOrgAdminGroupStatus").isGroupAtMemberLimit(e)) return !1;
      var r =
        (n = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
          ? void 0
          : n.user;
      if (r != null && m(e)) return !0;
      var a = o("WAWebOrgAdminGroupChatAction").getOrgAdminGroupChat(e.gid);
      return u(e, r, a) && (!t || c(e, r, a));
    }
    function _(t, n) {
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
    function f(e, t, n) {
      var r;
      if (e == null || t == null) return "unknown";
      var a =
        (r = e.participants) == null
          ? void 0
          : r.find(function (e) {
              var n = e.lid;
              return n === t;
            });
      if (a != null) return a.role === "MEMBER" && !g(n) ? "member" : "admin";
      var i = h(n, e.participantCount);
      return i === "unknown" &&
        o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(e)
        ? "none"
        : i;
    }
    function g(e) {
      var t = e == null ? void 0 : e.groupMetadata;
      return t != null && !t.stale && t.participants.iAmAdmin();
    }
    function h(e, t) {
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
      (l.isViewerAdminInOrgAdminGroup = m),
      (l.canInviteToOrgAdminGroup = p),
      (l.subscribeToOrgAdminGroupViewerAccess = _));
  },
  98,
);
