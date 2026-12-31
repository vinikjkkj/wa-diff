__d(
  "WAWebOrgAdminGraphQL",
  [
    "WALogger",
    "WAWebGraphQLServerError",
    "WAWebOrgAdminGraphQLAddChannelMutation.graphql",
    "WAWebOrgAdminGraphQLAddGroupMutation.graphql",
    "WAWebOrgAdminGraphQLAdminRosterQuery.graphql",
    "WAWebOrgAdminGraphQLApplyAdminRosterChangesMutation.graphql",
    "WAWebOrgAdminGraphQLDirectoryPageQuery.graphql",
    "WAWebOrgAdminGraphQLEventRsvpCountsQuery.graphql",
    "WAWebOrgAdminGraphQLGroupQuery.graphql",
    "WAWebOrgAdminGraphQLInviteMembersMutation.graphql",
    "WAWebOrgAdminGraphQLLeaveMutation.graphql",
    "WAWebOrgAdminGraphQLManagedChannelAdminsQuery.graphql",
    "WAWebOrgAdminGraphQLManagedChannelsQuery.graphql",
    "WAWebOrgAdminGraphQLManagedEventsQuery.graphql",
    "WAWebOrgAdminGraphQLManagedGroupsQuery.graphql",
    "WAWebOrgAdminGraphQLMemberSearchQuery.graphql",
    "WAWebOrgAdminGraphQLOrgsQuery.graphql",
    "WAWebOrgAdminGraphQLRemoveMemberMutation.graphql",
    "WAWebOrgAdminGraphQLSendManagedGroupEmailInvitesMutation.graphql",
    "WAWebOrgAdminGraphQLSetMemberRoleMutation.graphql",
    "WAWebOrgAdminGraphQLSubmitBulkGroupRequestMutation.graphql",
    "WAWebOrgAdminGraphQLUpdateOrgMutation.graphql",
    "WAWebOrgMemberDisplayName",
    "WAWebOrgRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P = e !== void 0 ? e : (e = n("WAWebOrgAdminGraphQLOrgsQuery.graphql")),
      N =
        s !== void 0
          ? s
          : (s = n("WAWebOrgAdminGraphQLUpdateOrgMutation.graphql")),
      M =
        u !== void 0
          ? u
          : (u = n("WAWebOrgAdminGraphQLSetMemberRoleMutation.graphql")),
      w =
        c !== void 0 ? c : (c = n("WAWebOrgAdminGraphQLLeaveMutation.graphql")),
      A =
        d !== void 0
          ? d
          : (d = n("WAWebOrgAdminGraphQLRemoveMemberMutation.graphql")),
      F =
        m !== void 0
          ? m
          : (m = n("WAWebOrgAdminGraphQLAdminRosterQuery.graphql")),
      O =
        p !== void 0
          ? p
          : (p = n(
              "WAWebOrgAdminGraphQLApplyAdminRosterChangesMutation.graphql",
            )),
      B =
        _ !== void 0
          ? _
          : (_ = n("WAWebOrgAdminGraphQLManagedGroupsQuery.graphql")),
      W =
        f !== void 0
          ? f
          : (f = n("WAWebOrgAdminGraphQLManagedChannelsQuery.graphql")),
      q =
        g !== void 0
          ? g
          : (g = n("WAWebOrgAdminGraphQLManagedChannelAdminsQuery.graphql")),
      U =
        h !== void 0
          ? h
          : (h = n("WAWebOrgAdminGraphQLManagedEventsQuery.graphql")),
      V =
        y !== void 0
          ? y
          : (y = n("WAWebOrgAdminGraphQLEventRsvpCountsQuery.graphql")),
      H =
        C !== void 0
          ? C
          : (C = n("WAWebOrgAdminGraphQLDirectoryPageQuery.graphql")),
      G =
        b !== void 0
          ? b
          : (b = n("WAWebOrgAdminGraphQLMemberSearchQuery.graphql")),
      z = v !== void 0 ? v : (v = n("WAWebOrgAdminGraphQLGroupQuery.graphql")),
      j =
        S !== void 0
          ? S
          : (S = n("WAWebOrgAdminGraphQLAddGroupMutation.graphql")),
      K =
        R !== void 0
          ? R
          : (R = n("WAWebOrgAdminGraphQLAddChannelMutation.graphql")),
      Q =
        L !== void 0
          ? L
          : (L = n("WAWebOrgAdminGraphQLInviteMembersMutation.graphql")),
      X =
        E !== void 0
          ? E
          : (E = n(
              "WAWebOrgAdminGraphQLSendManagedGroupEmailInvitesMutation.graphql",
            )),
      Y =
        k !== void 0
          ? k
          : (k = n(
              "WAWebOrgAdminGraphQLSubmitBulkGroupRequestMutation.graphql",
            )),
      J = { environmentType: "whatsapp_web" },
      Z = "web_org_group_email_invite",
      ee = 5e3,
      te = 25;
    async function ne() {
      var e = await o("WAWebOrgRelayClient").fetchQuery(
          P,
          {},
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        t = e == null ? void 0 : e.xwa_org_list;
      if (t == null) throw $e(null);
      var n = t.orgs.flatMap(function (e) {
        var t;
        return (t = Me(e)) != null ? t : [];
      });
      if (n.length !== t.orgs.length) throw xe("xwa_org_list", Ee);
      return (Te("xwa_org_list", "orgs=" + n.length), n);
    }
    async function re(e, t) {
      var n = {
          cover_photo_blob: t.coverPhotoBlob,
          description: t.description,
          icon_blob: t.iconBlob,
          member_tag_name: t.memberTagName,
          member_tag_options: t.memberTagOptions,
          name: t.name,
          org_id: e,
          secondary_member_tag_name: t.secondaryMemberTagName,
        },
        a = await o("WAWebOrgRelayClient").commitMutation(N, { input: n }, J),
        i = a == null ? void 0 : a.xwa_org_update;
      if (i == null) throw r("err")("EMPTY_ANSWER");
      if (i.status !== "SUCCESS") throw $e(i.error_reason);
      var l = i.org == null ? null : Me(i.org);
      if (l == null || l.id !== e) throw $e(Ee);
      return (Te("xwa_org_update", "", "id=" + l.id), l);
    }
    async function oe(e) {
      var t,
        n = await o("WAWebOrgRelayClient").fetchQuery(
          F,
          { orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        a = n == null ? void 0 : n.xwa_org_get,
        i = a == null || (t = a.org_info) == null ? void 0 : t.admin_roster;
      if (a == null || a.status !== "SUCCESS" || i == null) {
        var l;
        throw r("err")(
          (l = a == null ? void 0 : a.error_reason) != null
            ? l
            : "NOT_FOUND_OR_UNAVAILABLE",
        );
      }
      var s = we(i, a.org_info),
        u = i.version;
      if (s == null || !Oe(u)) throw r("err")("NOT_FOUND_OR_UNAVAILABLE");
      return babelHelpers.extends({}, s, { version: u });
    }
    async function ae(e, t, n, a) {
      var i,
        l = await o("WAWebOrgRelayClient").commitMutation(
          O,
          {
            input: {
              adds: n.map(We),
              changes: a.map(qe),
              expected_version: t,
              org_id: e,
            },
          },
          J,
        ),
        s = l == null ? void 0 : l.xwa_org_admin_roster_apply_changes;
      if (s == null) throw r("err")("NOT_FOUND_OR_UNAVAILABLE");
      if (s.status === "SUCCESS")
        return {
          addedEntryIDs: s.added_entry_ids,
          status: "success",
          version: s.version,
        };
      var u = (i = s.error_reason) != null ? i : "NOT_FOUND_OR_UNAVAILABLE";
      if (u === "STALE_ROSTER_VERSION") return { status: "stale" };
      if (!Be(u)) throw r("err")(u);
      return {
        errorReason: u,
        invalidChange: Ue(s.invalid_change),
        status: "validation_error",
      };
    }
    async function ie(e, t, n) {
      n === void 0 && (n = new Set());
      var o = function () {
          return le(e, t, n);
        },
        a = await o(),
        i = (a == null ? void 0 : a.status) === "stale" ? await o() : a;
      if (i != null && i.status !== "success")
        throw r("err")(
          i.status === "stale" ? "STALE_ROSTER_VERSION" : i.errorReason,
        );
    }
    async function le(e, t, n) {
      var o = await oe(e),
        a = o.version;
      if (o.isTruncated || a == null)
        throw r("err")("NOT_FOUND_OR_UNAVAILABLE");
      var i = function (t) {
        var e = t.id,
          r = t.memberLID;
        return r != null && n.has(e);
      };
      if (o.entries.some(i)) throw r("err")("ROSTER_ENTRY_JOINED");
      var l = new Set(t),
        s = o.entries.flatMap(function (e) {
          return l.has(e.id) ? [{ entry: e, type: "remove" }] : [];
        });
      return s.length === 0 ? null : await ae(e, a, [], s);
    }
    async function se(e, t, n) {
      var a,
        i = await o("WAWebOrgRelayClient").commitMutation(
          M,
          { input: { member_lid: t, org_id: e, role: n } },
          J,
        ),
        l = i == null ? void 0 : i.xwa_org_member_set_role;
      if (l == null || l.status !== "SUCCESS") {
        var s;
        throw r("err")(
          (s = l == null ? void 0 : l.error_reason) != null
            ? s
            : "NOT_FOUND_OR_UNAVAILABLE",
        );
      }
      var u = l.org,
        c =
          u != null && u.id === e
            ? (a = u.members) == null
              ? void 0
              : a.count
            : null;
      return c != null
        ? { memberCount: c, status: "success" }
        : { status: "success_needs_refresh" };
    }
    async function ue(e, t) {
      var n,
        a = await o("WAWebOrgRelayClient").commitMutation(
          A,
          { input: { member_lid: t, org_id: e } },
          J,
        ),
        i = a == null ? void 0 : a.xwa_org_member_remove;
      if (i == null || i.status !== "SUCCESS") {
        var l;
        throw r("err")(
          (l = i == null ? void 0 : i.error_reason) != null
            ? l
            : "NOT_FOUND_OR_UNAVAILABLE",
        );
      }
      var s = i.org,
        u =
          s != null && s.id === e
            ? (n = s.members) == null
              ? void 0
              : n.count
            : null;
      return u != null
        ? { memberCount: u, status: "success" }
        : { status: "success_needs_refresh" };
    }
    async function ce(e) {
      var t = await o("WAWebOrgRelayClient").commitMutation(w, { orgID: e }, J),
        n = t == null ? void 0 : t.xwa_org_leave;
      if (n == null || n.status !== "SUCCESS")
        throw xe("xwa_org_leave", n == null ? void 0 : n.error_reason);
      Te("xwa_org_leave", "", "id=" + e);
    }
    async function de(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u = await o("WAWebOrgRelayClient").fetchQuery(
          G,
          { after: r, first: te, memberTag: n, orgID: e, query: t.trim() },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        c = u == null ? void 0 : u.xwa_org_member_search;
      if (c == null) throw xe("xwa_org_member_search", null);
      var d = c.page_info;
      return (
        Te("xwa_org_member_search", "count=" + ((a = c.count) != null ? a : 0)),
        {
          count: (i = c.count) != null ? i : 0,
          endCursor: (l = d == null ? void 0 : d.end_cursor) != null ? l : null,
          hasNextPage:
            (s = d == null ? void 0 : d.has_next_page) != null ? s : !1,
          members: c.nodes.flatMap(function (e) {
            var t = e.member;
            return t == null
              ? []
              : Ge(
                  t.lid,
                  t.display_name,
                  t.display_last_name,
                  t.role,
                  t.username,
                  t.member_tag,
                  t.phone_number,
                );
          }),
        }
      );
    }
    async function me(e) {
      var t,
        n = await o("WAWebOrgRelayClient").fetchQuery(
          W,
          { orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        r = n == null ? void 0 : n.xwa_org_get,
        a =
          r == null ||
          (t = r.org_info) == null ||
          (t = t.managed_channels) == null
            ? void 0
            : t.nodes;
      if (a == null) throw $e(r == null ? void 0 : r.error_reason);
      return (
        Te("xwa_org_get.managed_channels", "channels=" + a.length),
        a.flatMap(function (e) {
          var t, n;
          return (t = Ve(
            e.id,
            e.name,
            e.description,
            e.invite_code,
            (n = e.picture) == null ? void 0 : n.uri,
            e.follower_count,
            e.creation_timestamp_s,
          )) != null
            ? t
            : [];
        })
      );
    }
    async function pe(e, t) {
      var n,
        r,
        a = await o("WAWebOrgRelayClient").fetchQuery(
          q,
          { channelID: t, orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        i = a == null ? void 0 : a.xwa_org_get,
        l = i == null || (n = i.org_info) == null ? void 0 : n.managed_channel;
      if (l == null) throw $e(i == null ? void 0 : i.error_reason);
      Te("xwa_org_get.managed_channel", "", "id=" + t);
      var s = l.admins;
      return s == null
        ? null
        : {
            members: s.members.flatMap(function (e) {
              var t = e.lid,
                n = e.role;
              return t == null || n == null ? [] : [{ lid: t, role: n }];
            }),
            outsideOrganizationCount:
              (r = s.outside_organization_count) != null ? r : 0,
          };
    }
    async function _e(e) {
      var t,
        n = await o("WAWebOrgRelayClient").fetchQuery(
          U,
          { orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        r = n == null ? void 0 : n.xwa_org_get,
        a =
          r == null ||
          (t = r.org_info) == null ||
          (t = t.managed_events) == null
            ? void 0
            : t.nodes;
      if (a == null) throw $e(r == null ? void 0 : r.error_reason);
      return (
        Te("xwa_org_get.managed_events", "events=" + a.length),
        a.flatMap(function (e) {
          var t = e.end_timestamp_s,
            n = e.id,
            r = e.name,
            o = e.start_timestamp_s,
            a = e.status;
          return n == null || r == null || a == null || o == null
            ? []
            : [
                {
                  endTsSec: t != null ? t : null,
                  id: n,
                  name: r,
                  startTsSec: o,
                  status: a,
                },
              ];
        })
      );
    }
    async function fe(e) {
      var t,
        n,
        r,
        a,
        i = await o("WAWebOrgRelayClient").fetchQuery(
          V,
          { eventID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        l =
          i == null ||
          (t = i.xwa_event_get) == null ||
          (t = t.privacy_aware_invitation) == null
            ? void 0
            : t.count_by_rsvp_status;
      return l == null
        ? null
        : {
            going: (n = l.going) != null ? n : 0,
            maybe: (r = l.maybe) != null ? r : 0,
            noResponse: (a = l.no_response) != null ? a : 0,
          };
    }
    async function ge(e, t) {
      var n, r, a;
      if (t != null && t > ee)
        return { memberCount: t, status: "roster_too_large" };
      var i = await o("WAWebOrgRelayClient").fetchQuery(
          H,
          { first: ee, orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        l = i == null ? void 0 : i.xwa_org_get;
      if (l == null || l.status !== "SUCCESS")
        throw $e(l == null ? void 0 : l.error_reason);
      var s = (n = l.org_info) == null ? void 0 : n.members;
      if (s == null) throw $e(ke);
      var u = s.page_info;
      if (u == null || u.has_next_page == null) throw xe("xwa_org_get", Ee);
      var c = s.count;
      if (c == null || (u.has_next_page && c <= ee))
        throw xe("xwa_org_get", Ee);
      if (c > ee) return { memberCount: c, status: "roster_too_large" };
      var d = s.nodes.flatMap(function (e) {
          return Ge(
            e.lid,
            e.display_name,
            e.display_last_name,
            e.role,
            e.username,
            e.member_tag,
            e.phone_number,
          );
        }),
        m = new Set(
          d.map(function (e) {
            return e.lid;
          }),
        ).size;
      if (d.length !== s.nodes.length || m !== d.length || d.length !== c)
        throw xe("xwa_org_get", Ee);
      return {
        memberCount: c,
        memberUpdatedTsUsec:
          (r =
            (a = l.org_info) == null ? void 0 : a.org_member_updated_ts_usec) !=
          null
            ? r
            : null,
        members: d,
        status: "success",
      };
    }
    async function he(e) {
      var t,
        n = await o("WAWebOrgRelayClient").fetchQuery(
          B,
          { orgID: e },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        r = n == null ? void 0 : n.xwa_org_get,
        a =
          r == null ||
          (t = r.org_info) == null ||
          (t = t.managed_groups) == null
            ? void 0
            : t.nodes;
      if (a == null) throw $e(r == null ? void 0 : r.error_reason);
      var i = a.flatMap(function (e) {
        var t, n, r, o;
        return (t = He(
          e.gid,
          e.subject,
          e.creation_timestamp_s,
          e.participant_count,
          ((n = e.participants) != null ? n : []).flatMap(function (e) {
            return ze(e.lid, e.role);
          }),
          e.roster_partial,
          (r = (o = e.picture) == null ? void 0 : o.uri) != null ? r : null,
        )) != null
          ? t
          : [];
      });
      return (Te("xwa_org_get.managed_groups", "groups=" + i.length), i);
    }
    async function ye(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s = await o("WAWebOrgRelayClient").fetchQuery(
          z,
          { orgID: e, gid: t },
          babelHelpers.extends({}, J, { fetchPolicy: "network-only" }),
        ),
        u = s == null ? void 0 : s.xwa_org_get,
        c = u == null || (n = u.org_info) == null ? void 0 : n.managed_group;
      if (c == null) throw $e(u == null ? void 0 : u.error_reason);
      var d = He(
        c.gid,
        c.subject,
        c.creation_timestamp_s,
        c.participant_count,
        ((r = c.participants) != null ? r : []).flatMap(function (e) {
          return ze(e.lid, e.role);
        }),
        c.roster_partial,
      );
      if (d == null) throw $e(null);
      return (
        Te("xwa_org_get.managed_group", "", "gid=" + d.gid),
        babelHelpers.extends({}, d, {
          description: (a = c.description) != null ? a : null,
          pictureURI:
            (i = (l = c.picture) == null ? void 0 : l.uri) != null ? i : null,
        })
      );
    }
    async function Ce(e, t) {
      var n = await o("WAWebOrgRelayClient").commitMutation(
          j,
          { orgID: e, gid: t },
          J,
        ),
        r = n == null ? void 0 : n.xwa_org_managed_group_add;
      if (r == null || r.status !== "SUCCESS")
        throw $e(r == null ? void 0 : r.error_reason);
      var a = r.group;
      if (a == null) throw $e(null);
      var i = He(a.gid, a.subject, a.creation_timestamp_s, a.participant_count);
      if (i == null) throw $e(null);
      return (Te("xwa_org_managed_group_add", "", "gid=" + i.gid), i);
    }
    async function be(e, t) {
      var n,
        r = await o("WAWebOrgRelayClient").commitMutation(
          K,
          { channelID: t, orgID: e },
          J,
        ),
        a = r == null ? void 0 : r.xwa_org_managed_channel_add;
      if (a == null || a.status !== "SUCCESS")
        throw $e(a == null ? void 0 : a.error_reason);
      var i = a.channel;
      if (i == null) throw $e(null);
      var l = Ve(
        i.id,
        i.name,
        i.description,
        i.invite_code,
        (n = i.picture) == null ? void 0 : n.uri,
        i.follower_count,
        i.creation_timestamp_s,
      );
      if (l == null) throw $e(null);
      return (Te("xwa_org_managed_channel_add", "", "id=" + l.id), l);
    }
    async function ve(e, t, n) {
      n === void 0 && (n = !1);
      var a = await o("WAWebOrgRelayClient").commitMutation(
          Q,
          { orgID: e, resend: n, rosterEntryIDs: t },
          J,
        ),
        i = a == null ? void 0 : a.xwa_org_invite_members;
      if ((i == null ? void 0 : i.status) === "SUCCESS")
        return (Te("xwa_org_invite_members", "entries=" + t.length), "success");
      if ((i == null ? void 0 : i.error_reason) === "INVALID_EMAIL_BATCH")
        return (
          o("WALogger").WARN(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] xwa_org_invite_members rejected the email batch",
              ])),
          ),
          "invalid_email_batch"
        );
      if ((i == null ? void 0 : i.error_reason) === "STALE_ROSTER_VERSION")
        return (
          o("WALogger").WARN(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] xwa_org_invite_members refused a stale roster",
              ])),
          ),
          "stale_roster"
        );
      if ((i == null ? void 0 : i.error_reason) === "INVALID_ROSTER_ENTRY")
        return (
          o("WALogger").WARN(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] xwa_org_invite_members refused a roster entry",
              ])),
          ),
          "stale_roster"
        );
      throw i == null ? r("err")("EMPTY_ANSWER") : $e(i.error_reason);
    }
    async function Se(e, t, n) {
      var a = await o("WAWebOrgRelayClient").commitMutation(
          X,
          { gid: t, orgID: e, rosterEntryIDs: n, utmCampaign: Z },
          J,
        ),
        i = a == null ? void 0 : a.xwa_org_managed_group_send_email_invites;
      if ((i == null ? void 0 : i.status) !== "SUCCESS") {
        var l = De(
          "xwa_org_managed_group_send_email_invites",
          i == null ? "EMPTY_ANSWER" : i.error_reason,
        );
        throw i == null ? r("err")(l) : Pe(l);
      }
      return (
        Te("xwa_org_managed_group_send_email_invites", "emails=" + n.length),
        n.filter(function (e, t) {
          var n;
          return ((n = i.results[t]) == null ? void 0 : n.status) !== "SENT";
        })
      );
    }
    async function Re(e, t) {
      var n = await o("WAWebOrgRelayClient").commitMutation(
          Y,
          {
            createGroupsPlan: t.groups.map(function (e) {
              return {
                announcement: e.announcement,
                locked: e.locked,
                member_add_mode: e.memberAddMode,
                membership_approval: e.membershipApproval,
                participant_roster_entry_ids: e.participantRosterEntryIDs,
                subject: e.subject,
              };
            }),
            operation: t.operation,
            orgID: e,
          },
          J,
        ),
        r = n == null ? void 0 : n.xwa_org_bulk_group_request_submit,
        a = r == null ? void 0 : r.request_id,
        i = r == null ? void 0 : r.error_reason;
      if ((r == null ? void 0 : r.status) === "SUCCESS") {
        if (a == null) throw $e(Ee);
        return (
          Te("xwa_org_bulk_group_request_submit", "id=" + a),
          { requestID: a, status: "accepted" }
        );
      }
      if (i === "BULK_GROUP_REQUEST_ALREADY_ACTIVE" && a != null)
        return { requestID: a, status: "already_active" };
      if (i === "INVALID_BULK_GROUP_PLAN" || i === "INVALID_ROSTER_ENTRY") {
        var l;
        return {
          errorReason: i,
          invalidGroupNumber:
            (l = r == null ? void 0 : r.invalid_group_index) != null ? l : null,
          status: "validation_error",
        };
      }
      throw $e(i);
    }
    var Le = "NOT_FOUND_OR_UNAVAILABLE",
      Ee = "MALFORMED_SUCCESS_RESPONSE",
      ke = "MISSING_MEMBERS_CONNECTION",
      Ie = new WeakSet();
    function Te(e, t, n) {
      (o("WALogger").LOG(
        x ||
          (x = babelHelpers.taggedTemplateLiteralLoose([
            "[org-admin] ",
            " ok ",
            "",
          ])),
        e,
        t,
      ),
        n != null);
    }
    function De(e, t) {
      var n = t != null ? t : Le;
      return (
        o("WALogger")
          .ERROR(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] ",
                " failed: ",
                "",
              ])),
            e,
            n,
          )
          .sendLogs("org-admin-request-failed"),
        n
      );
    }
    function xe(e, t) {
      return Pe(De(e, t));
    }
    function $e(e) {
      return Pe(e != null ? e : Le);
    }
    function Pe(e) {
      var t = r("err")(e);
      return (Ie.add(t), t);
    }
    function Ne(e) {
      return e instanceof o("WAWebGraphQLServerError").GraphQLServerError
        ? e.source.errors
            .map(function (e) {
              var t = e.code;
              return "code=" + t;
            })
            .join("; ")
        : e instanceof Error && Ie.has(e)
          ? e.message
          : "non_server_error";
    }
    function Me(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _,
        f = e.id,
        g = e.name;
      return f == null || g == null
        ? null
        : {
            coverPhotoHandle: (t = e.cover_photo) == null ? void 0 : t.handle,
            coverPhotoURI: (n = e.cover_photo) == null ? void 0 : n.uri,
            description: (r = e.description) != null ? r : null,
            iconHandle:
              (o = (a = e.icon_small) == null ? void 0 : a.handle) != null
                ? o
                : null,
            iconLargeURI:
              (i = (l = e.icon_large) == null ? void 0 : l.uri) != null
                ? i
                : null,
            iconURI:
              (s = (u = e.icon_small) == null ? void 0 : u.uri) != null
                ? s
                : null,
            id: f,
            isMemberDirectoryEnabled: e.is_member_directory_enabled === !0,
            memberCount: (c = e.members) == null ? void 0 : c.count,
            memberTagOptions: (d = e.member_tag_options) != null ? d : [],
            memberUpdatedTsUsec:
              (m = e.org_member_updated_ts_usec) != null ? m : null,
            name: g,
            orgUpdatedTsUsec: (p = e.org_updated_ts_usec) != null ? p : null,
            viewerRole: (_ = e.viewer_role) != null ? _ : null,
          };
    }
    function we(e, t) {
      var n = e.entries;
      if (!Array.isArray(n)) return null;
      var r = [];
      for (var o of n) {
        if (o == null) return null;
        var a = Fe(
          o.id,
          o.name,
          o.last_name,
          o.member_tag,
          o.email_address,
          o.phone_number,
          o.member_lid,
          o.secondary_member_tag,
          o.status,
          o.invite_expiry,
        );
        if (a == null) return null;
        r.push(a);
      }
      var i = e.is_truncated;
      return typeof i != "boolean"
        ? null
        : babelHelpers.extends({}, Ae(t), { entries: r, isTruncated: i });
    }
    function Ae(e) {
      var t, n;
      return {
        memberTagName:
          (t = e == null ? void 0 : e.member_tag_name) != null ? t : null,
        secondaryMemberTagName:
          (n = e == null ? void 0 : e.secondary_member_tag_name) != null
            ? n
            : null,
      };
    }
    function Fe(e, t, n, r, o, a, i, l, s, u) {
      return typeof e != "string" ||
        typeof t != "string" ||
        ![n, r, o, a, i, l].every(Oe) ||
        (u != null && typeof u != "number")
        ? null
        : {
            emailAddress: o,
            id: e,
            inviteExpiry: u,
            lastName: n,
            memberLID: i,
            memberTag: r,
            name: t,
            phoneNumber: a,
            secondaryMemberTag: l,
            status: s,
          };
    }
    function Oe(e) {
      return e == null || typeof e == "string";
    }
    function Be(e) {
      return (
        e === "INVALID_ROSTER_ENTRY" ||
        e === "DUPLICATE_ROSTER_CONTACT" ||
        e === "INVALID_MEMBER_TAG" ||
        e === "TOO_MANY_ROSTER_ENTRIES" ||
        e === "DUPLICATE_EMAIL"
      );
    }
    function We(e) {
      var t;
      return {
        email_address: (t = e.emailAddress) != null ? t : "",
        last_name: e.lastName,
        member_tag: e.memberTag,
        name: e.name,
        phone_number: e.phoneNumber,
        secondary_member_tag: e.secondaryMemberTag,
      };
    }
    function qe(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "remove" &&
          "entry" in e
        ) {
          var t,
            n = e.entry;
          return {
            entry_id: n.id,
            remove: { email_address: (t = n.emailAddress) != null ? t : "" },
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "update" &&
          "update" in e
        ) {
          var r = e.update;
          return {
            entry_id: r.id,
            update: {
              last_name: r.lastName,
              member_tag: r.memberTag,
              name: r.name,
              phone_number: r.phoneNumber,
              secondary_member_tag: r.secondaryMemberTag,
            },
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function Ue(e) {
      var t = e == null ? void 0 : e.index,
        n = e == null ? void 0 : e.kind;
      return t == null || n == null ? null : { index: t, kind: n };
    }
    function Ve(e, t, n, r, o, a, i) {
      return e == null || t == null
        ? null
        : {
            creationTimestampS: i != null ? i : null,
            description: n != null ? n : null,
            followerCount: a != null ? a : null,
            id: e,
            inviteCode: r != null ? r : null,
            name: t,
            pictureURI: o != null ? o : null,
          };
    }
    function He(e, t, n, r, o, a, i) {
      if (e == null || t == null || n == null || r == null) return null;
      var l = {
        gid: e,
        subject: t,
        creationTimestampS: n,
        participantCount: r,
      };
      return (
        o != null && (l = babelHelpers.extends({}, l, { participants: o })),
        a !== void 0 && (l = babelHelpers.extends({}, l, { rosterPartial: a })),
        i !== void 0 && (l = babelHelpers.extends({}, l, { pictureURI: i })),
        l
      );
    }
    function Ge(e, t, n, r, a, i, l) {
      if (e == null || e === "" || t == null || r == null) return [];
      var s = t === e ? "" : t;
      return [
        {
          displayName: o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
            s,
            n,
          ),
          firstName: s,
          lastName: n != null ? n : null,
          lid: e,
          memberTag: i,
          phoneNumber: l,
          role: r,
          username: a,
        },
      ];
    }
    function ze(e, t) {
      return e == null || t == null ? [] : [{ lid: e, role: t }];
    }
    ((l.MAX_ORG_DIRECTORY_MEMBERS = ee),
      (l.loadOrgAdminOrgs = ne),
      (l.updateOrgAdminSettings = re),
      (l.loadOrgAdminRoster = oe),
      (l.applyOrgAdminRosterChanges = ae),
      (l.removeOrgAdminRosterEntries = ie),
      (l.setOrgAdminMemberRole = se),
      (l.removeOrgAdminMember = ue),
      (l.leaveOrg = ce),
      (l.loadOrgAdminMemberSearchPage = de),
      (l.loadOrgAdminChannels = me),
      (l.loadOrgAdminChannelAdmins = pe),
      (l.loadOrgAdminEvents = _e),
      (l.loadOrgAdminEventRsvpCounts = fe),
      (l.loadOrgAdminDirectory = ge),
      (l.loadOrgAdminManagedGroups = he),
      (l.loadOrgAdminGroup = ye),
      (l.addOrgManagedGroup = Ce),
      (l.addOrgManagedChannel = be),
      (l.inviteOrgMembers = ve),
      (l.sendOrgManagedGroupEmailInvites = Se),
      (l.submitOrgBulkGroupRequest = Re),
      (l.getOrgAdminServerFailureReason = Ne));
  },
  98,
);
