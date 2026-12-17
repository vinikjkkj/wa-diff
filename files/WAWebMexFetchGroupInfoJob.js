__d(
  "WAWebMexFetchGroupInfoJob",
  [
    "WALogger",
    "WAWebAfterReadUtils",
    "WAWebBackendErrors",
    "WAWebGroupHistoryPostJoinTypes",
    "WAWebGroupHistoryShareMode",
    "WAWebGroupMemberLinkMode",
    "WAWebGroupReactionSettings",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebLimitSharingGatingUtils",
    "WAWebMexClient",
    "WAWebMexFetchGroupInfoJobAcp2Query.graphql",
    "WAWebMexFetchGroupInfoJobQuery.graphql",
    "WAWebMexGetTypename",
    "WAWebMexGroupMembershipFormFragments",
    "WAWebNewsletterRpcUtils",
    "WAWebSchemaGroupMetadata",
    "WAWebSuspendAppealStatusType",
    "WAWebUsernameGatingUtils",
    "WAWebWidFactory",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "XWA2CommunityGroup",
      d = "XWA2CommunityDefaultSubGroup",
      m = "XWA2CommunitySubGroup",
      p = "LID",
      _ = e !== void 0 ? e : (e = n("WAWebMexFetchGroupInfoJobQuery.graphql")),
      f =
        s !== void 0
          ? s
          : (s = n("WAWebMexFetchGroupInfoJobAcp2Query.graphql"));
    async function g(e) {
      var t = e.groupId,
        n = e.includeMembershipForm,
        r = e.participantsPhash,
        a = e.queryContext;
      return o("WAWebNewsletterRpcUtils").runWithBackoff(async function () {
        var e = {
            id: t,
            query_context: a,
            include_username: o(
              "WAWebUsernameGatingUtils",
            ).usernameDisplayedEnabled(),
            include_membership_form: n,
            include_group_keys: o(
              "WAWebGroupRootKeyEntryPoints",
            ).shouldFetchServerGroupKeys(),
            participants_phash: r,
          },
          i = o("WAWebLimitSharingGatingUtils").isAcp2GroupEnabled()
            ? await o("WAWebMexClient").fetchQuery(f, e)
            : await o("WAWebMexClient").fetchQuery(_, e);
        return (
          o("WALogger")
            .LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[MEX][GROUP] fetched get group info for ",
                  "",
                ])),
              t,
            )
            .tags("GQL", "MEX"),
          i
        );
      });
    }
    async function h(e) {
      var t = e.groupId,
        n = e.includeMembershipForm,
        r = n === void 0 ? !1 : n,
        o = e.participantsPhash,
        a = e.queryContext,
        i = v(a),
        l = await g({
          groupId: t,
          includeMembershipForm: r,
          queryContext: i,
          participantsPhash: o,
        });
      if (l != null) return C(l, r);
    }
    async function y(e) {
      var t = await h({
        groupId: e.toString(),
        includeMembershipForm: !0,
        queryContext: "interactive",
      });
      return t == null ? void 0 : t.membershipForm;
    }
    function C(e, t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        _,
        f,
        g,
        h,
        y,
        C,
        v,
        L,
        E,
        k,
        I,
        T,
        D,
        x,
        $,
        P,
        N,
        M,
        w,
        A,
        F,
        O,
        B,
        W,
        q,
        U = e.xwa2_group_query_by_id;
      if (U == null) return null;
      var V = U.group_encryption_key,
        H = o("WAWebUsernameGatingUtils").usernameDisplayedEnabled(),
        G = U.id,
        z = U.creation_time,
        j = U.creator,
        K = (n = U.creator) == null ? void 0 : n.pn,
        Q = H
          ? (a = U.creator) == null || (a = a.username_info) == null
            ? void 0
            : a.username
          : null,
        X = U.description,
        Y = H
          ? (i = U.description) == null ||
            (i = i.creator) == null ||
            (i = i.username_info) == null
            ? void 0
            : i.username
          : null,
        J = (l = U.participants) == null ? void 0 : l.edges,
        Z = (s = U.properties) == null ? void 0 : s.allow_admin_reports,
        ee =
          (u = U.properties) == null
            ? void 0
            : u.allow_non_admin_sub_group_creation,
        te = (_ = U.properties) == null ? void 0 : _.announcement,
        ne =
          (f = U.properties) == null || (f = f.ephemeral) == null
            ? void 0
            : f.expiration_time_in_sec,
        re =
          ne != null &&
          o("WAWebAfterReadUtils").isAfterReadEnabled() &&
          o("WAWebAfterReadUtils").isAfterReadDuration(ne),
        oe =
          (g = U.properties) == null || (g = g.lid_migration_state) == null
            ? void 0
            : g.addressing_mode,
        ae = oe == null || oe === p,
        ie = (h = U.properties) == null ? void 0 : h.locked,
        le = (y = U.properties) == null ? void 0 : y.member_add_mode,
        se = (C = U.properties) == null ? void 0 : C.member_link_mode,
        ue =
          (v = U.properties) == null
            ? void 0
            : v.member_share_group_history_mode,
        ce =
          (L = U.properties) == null
            ? void 0
            : L.membership_approval_mode_enabled,
        de = (E = U.properties) == null ? void 0 : E.support,
        me = U.state,
        pe = U.subject,
        _e = (k = U.subject) == null || (k = k.creator) == null ? void 0 : k.pn,
        fe = H
          ? (I = U.subject) == null ||
            (I = I.creator) == null ||
            (I = I.username_info) == null
            ? void 0
            : I.username
          : null,
        ge = U.total_participants_count,
        he =
          ((T = U.participants) == null
            ? void 0
            : T.participants_phash_match) === !0,
        ye =
          (D = U.properties) == null
            ? void 0
            : D.closed_by_membership_approval_mode,
        Ce = (x = U.properties) == null ? void 0 : x.general_chat,
        be =
          U == null ||
          ($ = U.properties) == null ||
          ($ = $.growth_locked2) == null
            ? void 0
            : $.locked,
        ve =
          U == null || (P = U.properties) == null
            ? void 0
            : P.auto_add_disabled,
        Se =
          U == null || (N = U.properties) == null ? void 0 : N.parent_group_jid,
        Re = U == null || (M = U.properties) == null ? void 0 : M.capi,
        Le = U == null || (w = U.properties) == null ? void 0 : w.hidden_group,
        Ee =
          U == null || (A = U.properties) == null
            ? void 0
            : A.group_safety_check,
        ke = U == null || (F = U.properties) == null ? void 0 : F.limit_sharing,
        Ie = U == null || (O = U.properties) == null ? void 0 : O.appeal_status,
        Te =
          U == null || (B = U.properties) == null
            ? void 0
            : B.appeal_update_time,
        De = U == null ? void 0 : U.properties,
        xe =
          r("justknobx")._("7606") &&
          De != null &&
          "group_custom_reactions" in De
            ? (W =
                (q = De.group_custom_reactions) == null
                  ? void 0
                  : q.default_reactions) != null
              ? W
              : null
            : void 0,
        $e = (U == null ? void 0 : U.missing_participant_identification) === !0;
      if (G != null && z != null && (pe == null ? void 0 : pe.value) != null) {
        var Pe,
          Ne,
          Me,
          we,
          Ae,
          Fe,
          Oe,
          Be,
          We = o("WAWebMexGetTypename").getTypename(U),
          qe = babelHelpers.extends(
            {
              groupInfo: babelHelpers.extends(
                {
                  id: o("WAWebWidFactory").createWid(G),
                  owner:
                    (j == null ? void 0 : j.id) != null
                      ? o("WAWebWidFactory").createWid(
                          j == null ? void 0 : j.id,
                        )
                      : void 0,
                  creatorPn:
                    K != null ? o("WAWebWidFactory").createWid(K) : void 0,
                  creatorUsername: Q,
                  subject: pe.value,
                  creation: Number(z),
                  participants: R(he, J),
                  subjectTime: Number(pe == null ? void 0 : pe.creation_time),
                  subjectOwner:
                    (pe == null || (Pe = pe.creator) == null
                      ? void 0
                      : Pe.id) != null
                      ? o("WAWebWidFactory").createWid(
                          pe == null || (Ne = pe.creator) == null
                            ? void 0
                            : Ne.id,
                        )
                      : void 0,
                  subjectOwnerPn:
                    _e != null ? o("WAWebWidFactory").createWid(_e) : void 0,
                  subjectOwnerUsername: fe,
                  allowNonAdminSubGroupCreation: ee != null ? ee : !1,
                  generalChatAutoAddDisabled: We === m && ve != null ? ve : !1,
                  restrict: ie === !0,
                  announce: We === d || te === !0,
                  support: de != null ? de : !1,
                  desc:
                    (Me = X == null ? void 0 : X.value) != null ? Me : void 0,
                  descId:
                    (we = X == null ? void 0 : X.id) != null ? we : void 0,
                  descOwner:
                    (X == null || (Ae = X.creator) == null ? void 0 : Ae.id) !=
                    null
                      ? o("WAWebWidFactory").createWid(
                          X == null || (Fe = X.creator) == null
                            ? void 0
                            : Fe.id,
                        )
                      : void 0,
                  descOwnerUsername: Y,
                  descTime:
                    (X == null ? void 0 : X.creation_time) != null
                      ? Number(X == null ? void 0 : X.creation_time)
                      : void 0,
                  size: ge,
                  noFrequentlyForwarded: !1,
                  ephemeralDuration: re
                    ? o("WAWebAfterReadUtils").getAfterReadFallbackDuration()
                    : ne != null
                      ? ne
                      : void 0,
                  afterReadDuration: re ? ne : void 0,
                  membershipApprovalMode: ce != null ? ce : !1,
                  memberAddMode: S(le),
                },
                We !== d && We !== c
                  ? {
                      groupReactionSettings: o(
                        "WAWebGroupReactionSettings",
                      ).getGroupReactionSettingsFromMexGroupInfo(xe),
                      memberLinkMode: o(
                        "WAWebGroupMemberLinkMode",
                      ).getMemberLinkModeFromMexType(se),
                      memberShareGroupHistoryMode: o(
                        "WAWebGroupHistoryShareMode",
                      ).getMemberShareGroupHistoryModeFromMexType(ue),
                    }
                  : void 0,
                {
                  suspended: me === b.SUSPENDED,
                  suspendAppealStatus: o(
                    "WAWebSuspendAppealStatusType",
                  ).toSuspendAppealStatus(Ie),
                  suspendAppealUpdateTime: Te != null ? Te : null,
                  terminated: me === b.TERMINATED ? !0 : void 0,
                  isLidAddressingMode: ae,
                  reportToAdminMode: Z != null ? Z : !1,
                  isParentGroupClosed: ye === !0,
                  isParentGroup: We === c,
                  parentGroup:
                    Se != null ? o("WAWebWidFactory").createWid(Se) : void 0,
                  generalSubgroup: Ce === !0,
                  defaultSubgroup: We === d,
                  parentGroupSubject: We === m || We === d ? null : void 0,
                  numSubgroups: 0,
                  membershipApprovalRequest:
                    U.membership_approval_request === !0,
                  growthLockType: be === !0 ? "invite" : void 0,
                  hasCapi: Re === !0,
                  hiddenSubgroup: Le != null ? Le : void 0,
                  groupSafetyCheck: Ee != null ? Ee : void 0,
                  limitSharingEnabled:
                    (Oe = ke == null ? void 0 : ke.limit_sharing_enabled) !=
                    null
                      ? Oe
                      : void 0,
                  acp2Enabled:
                    o("WAWebLimitSharingGatingUtils").isAcp2GroupEnabled() &&
                    (Be =
                      ke == null
                        ? void 0
                        : ke.limit_companion_sharing_enabled) != null
                      ? Be
                      : void 0,
                  hasIncompleteParticipantInformation: $e,
                },
              ),
              participantPhashMatch: he,
            },
            V !== void 0 ? { serverGroupKeyData: V } : null,
          );
        if (t && We !== c && We !== d) {
          var Ue;
          qe.membershipForm =
            (Ue = o(
              "WAWebMexGroupMembershipFormFragments",
            ).parseGroupMembershipFormFromGroupInfo(U)) != null
              ? Ue
              : void 0;
        }
        return qe;
      }
    }
    var b = {
      ACTIVE: "ACTIVE",
      TERMINATED: "NON_EXISTENT",
      SUSPENDED: "SUSPENDED",
    };
    function v(e) {
      return e === "interactive" || e === "enter_group_info"
        ? "INTERACTIVE"
        : e === "missing_participant_identification"
          ? "MISSING_PARTICIPANT_IDENTIFICATION"
          : e === void 0 || e === "out_of_sync_update"
            ? "UNKNOWN"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function S(e) {
      switch (e) {
        case "ADMIN_ADD":
          return o("WAWebSchemaGroupMetadata").MemberAddMode.ADMIN_ADD;
        case "ALL_MEMBER_ADD":
          return o("WAWebSchemaGroupMetadata").MemberAddMode.ALL_MEMBER_ADD;
        default:
          return o("WAWebSchemaGroupMetadata").MemberAddMode.ADMIN_ADD;
      }
    }
    function R(e, t) {
      if (e) return [];
      if (t == null)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          500,
          "missing participants in group info participant response",
        );
      var n = o("WAWebUsernameGatingUtils").usernameDisplayedEnabled(),
        r = t.map(function (e) {
          var t,
            r,
            a = e.group_history_sent,
            i = e.join_time,
            l = e.node,
            s = e.role,
            u,
            c,
            d;
          if (l.id == null)
            throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
              500,
              "missing id in group info participant response",
            );
          return (
            (u = o("WAWebWidFactory").createWid(l.id)),
            l.lid != null && (c = o("WAWebWidFactory").createWid(l.lid)),
            l.pn != null && (d = o("WAWebWidFactory").createWid(l.pn)),
            {
              id: u,
              lid: c,
              phoneNumber: d != null ? d : null,
              displayName: (t = l.display_name) != null ? t : null,
              isAdmin: s === "ADMIN_MEMBER" || s === "SUPERADMIN_MEMBER",
              isSuperAdmin: s === "SUPERADMIN_MEMBER",
              username: n
                ? (r = l.username_info) == null
                  ? void 0
                  : r.username
                : null,
              joinTime: i != null ? i : null,
              groupHistorySentState: o(
                "WAWebGroupHistoryPostJoinTypes",
              ).groupHistorySentToState(a),
            }
          );
        });
      return r;
    }
    ((l.mexGetGroupInfo = h), (l.mexFetchGroupMembershipFormFromGroupInfo = y));
  },
  98,
);
