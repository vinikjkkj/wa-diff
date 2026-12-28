__d(
  "WAWebOrgAdminGroupParticipantsAction",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebBackendRuntime",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupParticipantsService",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebMiscErrors",
    "WAWebMiscGatingUtils",
    "WAWebSchemaGroupMetadata",
    "WAWebSendForNeededAddRequest",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "getErrorSafe",
    "justknobx",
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
      g = 207,
      h = "409",
      y = "404",
      C = "406";
    function b() {
      return Math.max(0, o("WAWebMiscGatingUtils").getGroupSizeLimit() - 1);
    }
    var v = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebMiscErrors").ActionError);
    function S(e, t) {
      var n,
        r,
        o = Math.min(e, (n = t.duplicateMemberCount) != null ? n : 0),
        a = Math.max(0, e - o);
      if (t.status !== g)
        return {
          addedMemberCount: 0,
          failedMemberCount: a,
          invitedMemberCount: 0,
        };
      var i = (r = t.invitedOutContacts) != null ? r : [],
        l = t.participants.filter(function (e) {
          return e.code === "200";
        }).length,
        s = i.filter(function (e) {
          return e.code !== "200";
        }).length,
        u =
          t.participants.filter(function (e) {
            return e.code === "403";
          }).length +
          i.filter(function (e) {
            return e.code === "200";
          }).length,
        c = t.participants.length + i.length,
        d = Math.max(0, a - t.skippedMemberCount),
        m =
          t.skippedMemberCount +
          t.participants.filter(function (e) {
            return e.code !== "200" && e.code !== "403" && e.code !== h;
          }).length +
          s +
          Math.max(0, d - c),
        p = Math.min(a, Math.max(m, c > d ? 1 : 0)),
        _ = a - p,
        f = Math.min(l, _);
      return {
        addedMemberCount: f,
        failedMemberCount: p,
        invitedMemberCount: Math.min(u, _ - f),
      };
    }
    function R(e) {
      return e.source === "directory" || L(e.rosterEntry);
    }
    function L(e) {
      var t = e.memberLID;
      if (t == null) return !1;
      try {
        return (
          o("WAWebApiContact").getPnIfLidIsLatestMapping(
            o("WAWebWidFactory").createUserLidOrThrow(t, "lid"),
          ) != null
        );
      } catch (e) {
        return !1;
      }
    }
    async function E(t, n, r) {
      var a = await D(t),
        i = a.groupWid,
        l = a.isLidAddressingMode,
        s = a.requestNeededAdds,
        u = k(n, function (e) {
          return (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.source === "directory" &&
              "directoryMember" in e
            ) {
              var t = e.directoryMember;
              return N(t, l);
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              ((typeof e.rosterEntry == "object" && e.rosterEntry !== null) ||
                typeof e.rosterEntry == "function") &&
              "memberLID" in e.rosterEntry
            ) {
              var n = e.rosterEntry.memberLID;
              if (n != null) return N({ lid: n, username: null }, l);
            }
            return null;
          })(e);
        }),
        c = u.duplicateMemberCount,
        d = u.participants,
        m = u.skippedMemberCount;
      (m > 0 &&
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "addOrgGroupCandidatesToGroup: skipped ",
                " of ",
                " entries without a usable group identity",
              ])),
            m,
            n.length,
          )
          .sendLogs("org-admin-group-candidates-skipped"),
        d.length > 0 && (await (r == null ? void 0 : r())));
      var p =
        d.length === 0
          ? { status: g, participants: [] }
          : await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebGroupParticipantsService").GroupParticipantsService,
                  ).addGroupParticipants
                : o("WAWebGroupModifyParticipantsJob").addGroupParticipants
            )(i, d);
      return (
        o(
          "WAWebGroupRootKeyEntryPoints",
        ).distributeCurrentRootKeyToChangedParticipants(
          i,
          d.map(M),
          p.participants,
          "group_join",
        ),
        babelHelpers.extends({}, p, {
          duplicateMemberCount: c,
          runParticipantFollowUp: x(p, s),
          skippedMemberCount: m,
        })
      );
    }
    function k(e, t) {
      var n = [],
        r = new Set(),
        o = 0,
        a = 0,
        i = 0,
        l = b();
      for (var s of e) {
        if (n.length >= l) {
          a += e.length - i;
          break;
        }
        i++;
        var u = t(s);
        if (u == null) a++;
        else {
          var c =
            u.lid != null
              ? "lid:" + u.lid.toString()
              : "phone:" + u.phoneNumber.toString();
          if (r.has(c)) {
            o++;
            continue;
          }
          (r.add(c), n.push(u));
        }
      }
      return {
        duplicateMemberCount: o,
        participants: n,
        skippedMemberCount: a,
      };
    }
    async function I(e, t) {
      var n = await D(e),
        a = n.groupWid,
        i = n.isLidAddressingMode,
        l = t.lid;
      if (l == null)
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "removeOrgGroupParticipantFromGroup: participant has no lid",
                ])),
            )
            .sendLogs("org-admin-remove-participant-missing-lid"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      var d = o("WAWebWidFactory").createUserLidOrThrow(l, "lid"),
        m =
          r("justknobx")._("1426") || i
            ? d
            : o("WAWebApiContact").getPnIfLidIsLatestMapping(d);
      if (m == null)
        throw (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "removeOrgGroupParticipantFromGroup: participant has no usable phone number",
                ])),
            )
            .sendLogs("org-admin-remove-participant-missing-pn"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      var p = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).removeGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").removeGroupParticipants
        )(a, [m], i),
        _ = p.participants.find(function (e) {
          return e.code !== "200" && e.code !== y;
        });
      if (p.status !== g || _ != null) {
        var f;
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "removeOrgGroupParticipantFromGroup: GroupD rejected participant removal with status ",
                  " and code ",
                  "",
                ])),
              p.status,
              (f = _ == null ? void 0 : _.code) != null ? f : "missing",
            )
            .sendLogs("org-admin-remove-participant-failed"),
          (_ == null ? void 0 : _.code) === C
            ? new v()
            : new (o("WAWebMiscErrors").ActionError)()
        );
      }
    }
    async function T(e, t, n, r) {
      var a = await D(e),
        i = a.groupWid,
        l = a.isLidAddressingMode,
        s = t.lid;
      if (s == null)
        throw (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "setOrgGroupParticipantAdmin: participant has no lid",
                ])),
            )
            .sendLogs("org-admin-set-participant-admin-missing-lid"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      var u = o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupParticipantsService").GroupParticipantsService,
            )
          : {
              promoteGroupParticipants: o("WAWebGroupModifyParticipantsJob")
                .promoteGroupParticipants,
              demoteGroupParticipants: o("WAWebGroupModifyParticipantsJob")
                .demoteGroupParticipants,
            },
        c = n ? u.promoteGroupParticipants : u.demoteGroupParticipants;
      await (r == null ? void 0 : r());
      var p = await c(
          i,
          [o("WAWebWidFactory").createUserLidOrThrow(s, "lid")],
          l,
        ),
        _ = p.participants.find(function (e) {
          return e.code !== "200";
        });
      if (p.status !== g || _ != null) {
        var f;
        throw (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "setOrgGroupParticipantAdmin: GroupD rejected the admin change with status ",
                  " and code ",
                  "",
                ])),
              p.status,
              (f = _ == null ? void 0 : _.code) != null ? f : "missing",
            )
            .sendLogs("org-admin-set-participant-admin-failed"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      }
      n &&
        o(
          "WAWebGroupRootKeyEntryPoints",
        ).distributeCurrentRootKeyToChangedParticipants(
          i,
          [o("WAWebWidFactory").createUserLidOrThrow(s, "lid")],
          p.participants,
          null,
        );
    }
    async function D(e) {
      var t = P(e),
        n = o("WAWebSchemaGroupMetadata").getGroupMetadataTable(),
        a = await n.get(t.toString());
      if (a == null) {
        try {
          await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebGroupQueryService").GroupQueryService,
                ).queryAndUpdateGroupMetadataById
              : o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById
          )({ id: t, request: "interactive" });
        } catch (e) {
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "getLocalGroupContext: group metadata refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-group-participants-refresh-failed");
        }
        a = await n.get(t.toString());
      }
      if (a == null)
        throw (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "getLocalGroupContext: missing group metadata",
                ])),
            )
            .sendLogs("org-admin-group-participants-missing-group-metadata"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      var i = a,
        l = i.desc,
        s = i.isLidAddressingMode,
        u = i.subject;
      return {
        groupWid: t,
        isLidAddressingMode: s === !0,
        requestNeededAdds: function (n) {
          return o("WAWebSendForNeededAddRequest").sendForNeededAddRequest({
            groupAddResponse: { gid: t, participants: n.participants },
            groupDesc: l,
            subject: u,
          });
        },
      };
    }
    function x(e, t) {
      if (e.status !== g) return null;
      var n = e.participants.some(function (e) {
        return e.code === "403";
      });
      return n
        ? function (n) {
            return t(
              babelHelpers.extends({}, e, {
                participants: e.participants.filter(function (e) {
                  var t = e.userWid;
                  return (n == null ? void 0 : n(t)) !== !0;
                }),
              }),
            );
          }
        : null;
    }
    function $(e) {
      return e.includes("@") ? e : e + "@g.us";
    }
    function P(e) {
      var t = $(e);
      try {
        return o("WAWebWidFactory").asGroupWidOrThrow(
          o("WAWebWidFactory").createWid(t),
        );
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "getOrgAdminGroupWid: invalid group identifier",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-group-participants-invalid-gid"),
          new (o("WAWebMiscErrors").ActionError)()
        );
      }
    }
    function N(e, t) {
      try {
        var n = o("WAWebWidFactory").createUserLidOrThrow(e.lid, "lid");
        return o(
          "WAWebGroupMutationParticipantUtils",
        ).getGroupMutationParticipantFromIdentity(
          n,
          o("WAWebApiContact").getPnIfLidIsLatestMapping(n),
          e.username == null || e.username === ""
            ? null
            : o("WAWebUsernameTypes").serializeUsername(
                o("WAWebUsernameTypes").asUsername(e.username),
              ),
          t,
          "addOrgGroupCandidatesToGroup",
        );
      } catch (e) {
        if (!(e instanceof o("WAWebMiscErrors").ActionError)) throw e;
        return null;
      }
    }
    function M(e) {
      return e.lid != null ? e.lid : e.phoneNumber;
    }
    ((l.ALREADY_MEMBER_CODE = h),
      (l.getMaxOrgAdminParticipantsPerRequest = b),
      (l.OrgAdminGroupCreatorNotRemovedError = v),
      (l.getOrgAdminGroupParticipantOutcomeCounts = S),
      (l.canAddOrgGroupCandidateDirectly = R),
      (l.canAddOrgAdminRosterEntryDirectly = L),
      (l.addOrgGroupCandidatesToGroup = E),
      (l.removeOrgGroupParticipantFromGroup = I),
      (l.setOrgGroupParticipantAdmin = T),
      (l.getOrgAdminGroupJid = $));
  },
  98,
);
