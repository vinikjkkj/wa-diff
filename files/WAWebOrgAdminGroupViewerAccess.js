__d(
  "WAWebOrgAdminGroupViewerAccess",
  [
    "WAWebChatCollection",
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
      })(g(e, t, n));
    }
    function c(e, t, n) {
      return (function (e) {
        if (e === "admin" || e === "unknown") return !0;
        if (e === "member" || e === "none") return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(g(e, t, n));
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
        n,
        a = o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(
          e.gid,
        ),
        i = r("WAWebGroupMetadataCollection").get(a);
      if ((i == null ? void 0 : i.isSuspendedOrTerminated()) === !0) return !1;
      var l = i == null ? void 0 : i.participants;
      if (
        l != null &&
        (l.length > 0 ||
          ((t = o("WAWebChatCollection").ChatCollection.get(a)) == null
            ? void 0
            : t.isReadOnly) === !0)
      )
        return l.iAmAdmin();
      var s = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        u =
          (n = e.participants) == null
            ? void 0
            : n.find(function (e) {
                var t = e.lid;
                return t === s;
              });
      return (
        (u == null ? void 0 : u.role) === "ADMIN" ||
        (u == null ? void 0 : u.role) === "SUPERADMIN"
      );
    }
    function p(e) {
      var t,
        n =
          (t = o("WAWebChatCollection").ChatCollection.get(
            o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(
              e.gid,
            ),
          )) == null || (t = t.groupMetadata) == null
            ? void 0
            : t.participants;
      return (
        n != null &&
        n.length >= e.participantCount &&
        m(e) &&
        n.getAdmins().length === 1
      );
    }
    function _(e, t) {
      var n;
      if (!o("WAWebOrgAdminGroupStatus").hasOrgAdminGroupRoom(e)) return !1;
      var r =
        (n = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
          ? void 0
          : n.user;
      if (r != null && m(e)) return !0;
      var a = o("WAWebOrgAdminGroupChatAction").getOrgAdminGroupChat(e.gid);
      return u(e, r, a) && (!t || c(e, r, a));
    }
    function f(t, n) {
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
    function g(e, t, n) {
      var r;
      if (e == null || t == null) return "unknown";
      var a =
        (r = e.participants) == null
          ? void 0
          : r.find(function (e) {
              var n = e.lid;
              return n === t;
            });
      if (a != null) return a.role === "MEMBER" && !h(n) ? "member" : "admin";
      var i = y(n, e.participantCount);
      return i === "unknown" &&
        o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(e)
        ? "none"
        : i;
    }
    function h(e) {
      var t = e == null ? void 0 : e.groupMetadata;
      return t != null && !t.stale && t.participants.iAmAdmin();
    }
    function y(e, t) {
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
      (l.isViewerOnlyAdminInOrgAdminGroup = p),
      (l.canInviteToOrgAdminGroup = _),
      (l.subscribeToOrgAdminGroupViewerAccess = f));
  },
  98,
);
