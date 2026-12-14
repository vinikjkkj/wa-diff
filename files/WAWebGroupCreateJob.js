__d(
  "WAWebGroupCreateJob",
  [
    "WACustomError",
    "WALogger",
    "WASmaxGroupsCreateRPC",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebEphemeralityResolver",
    "WAWebEphemeralityUtils",
    "WAWebGroupApiConst",
    "WAWebGroupCreateCWamEvent",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupsPrivacyTokenUtils",
    "WAWebJidToWid",
    "WAWebMexGroupCreateJob",
    "WAWebSchemaChat",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "WAWebWorkFeature",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = (function (e) {
        function t() {
          var t;
          return (
            (t = e.call(this, "CreateResponseGroupAlreadyExists") || this),
            (t.name = "GroupAlreadyExistsError"),
            t
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    async function p(t, n, r) {
      (r === void 0 && (r = []),
        o("WALogger").LOG(
          e || (e = babelHelpers.taggedTemplateLiteralLoose(["createGroup"])),
        ));
      var a = n.map(function (e) {
          return e.lid ? e.lid : e.phoneNumber;
        }),
        i = await o("WAWebSchemaChat")
          .getChatTable()
          .bulkGet(
            a.map(function (e) {
              return e.toString();
            }),
          ),
        l;
      i.length > 0 &&
        (l = o("WAWebGroupsPrivacyTokenUtils").getPermissionTokenMap(i, a));
      var s = t.ephemeralDuration,
        u = s === void 0 ? 0 : s,
        c = t.membershipForm,
        d = await v(u);
      if (
        c != null ||
        o("WAWebGroupMembershipFormGating").isMexGroupCreateEnabled()
      ) {
        var m = await o("WAWebMexGroupCreateJob").mexCreateGroupJob({
            createGroupArgs: t,
            ephemeralArgs: d,
            membershipForm: c,
            outContactPhoneNumberWids: r,
            participants: n,
            permissionTokenMap: l,
          }),
          p = m.group,
          h = m.lidPnMappings;
        return (
          new (o("WAWebGroupCreateCWamEvent").GroupCreateCWamEvent)().commit(),
          await S(h),
          p
        );
      }
      var y = await o("WASmaxGroupsCreateRPC").sendCreateRPC(
        f(t, d, _(a, n, r, l)),
        { timeoutSeconds: 10 },
      );
      return g(y);
    }
    function _(e, t, n, r) {
      return [].concat(
        e.map(function (e, n) {
          var a = t[n];
          return {
            participantJid: o("WAWebWidToJid").widToUserJid(e),
            participantPhoneNumber:
              e.isLid() && a.phoneNumber
                ? o("WAWebWidToJid").widToUserJid(a.phoneNumber)
                : void 0,
            participantUsername: e.isLid() ? a.username : void 0,
            permissionTokenMixinArgs: r == null ? void 0 : r.get(e),
          };
        }),
        n.map(function (e) {
          return {
            participantJid: o("WAWebWidToJid").widToUserJid(e),
            permissionTokenMixinArgs: r == null ? void 0 : r.get(e),
          };
        }),
      );
    }
    function f(e, t, n) {
      var r = e.announce,
        a = e.memberAddMode,
        i = e.memberLinkMode,
        l = e.memberShareGroupHistoryMode,
        s = e.membershipApprovalMode,
        u = e.parentGroupId,
        c = e.restrict,
        d = e.title,
        m = babelHelpers.extends(
          {
            participantArgs: n,
            namedSubjectOrUnnamedSubjectFallbackMixinGroupArgs:
              d === ""
                ? { unnamedSubjectFallback: {} }
                : { namedSubject: { anySubject: d } },
            hasAnnouncement: !r,
            hasCapi: !1,
            hasWork: o("WAWebWorkFeature").isWork(),
            hasNoFrequentlyForwarded: !1,
            hasHiddenGroup: !1,
            hasLocked: !c,
            hasBreakout: !1,
            hasAllowNonAdminSubGroupCreation: !1,
            hasCreateGeneralChat: !1,
            hasCreatedAsLid: !1,
            membershipApprovalModeArgs: {
              membershipApprovalModesArgs:
                s === !1
                  ? { isGroupJoinMembershipApprovalModeDisabled: !0 }
                  : { isGroupJoinMembershipApprovalModeEnabled: !0 },
            },
            groupMemberAddModeMixinArgs: {
              memberAddModesArgs:
                a === !1 ? { isAdminAddMode: !0 } : { isAllMembersAddMode: !0 },
            },
          },
          i != null
            ? {
                groupMemberLinkModeMixinArgs: {
                  memberLinkModesArgs:
                    i === !0
                      ? { isAllMembersLinkMode: !0 }
                      : { isAdminLinkMode: !0 },
                },
              }
            : void 0,
          {
            groupMemberShareGroupHistoryModeMixinArgs: {
              memberShareGroupHistoryModesArgs:
                l === !0
                  ? { isAllMembersShareMode: !0 }
                  : { isAdminShareMode: !0 },
            },
          },
        );
      return (
        t != null && (m = babelHelpers.extends({}, m, { ephemeralArgs: t })),
        u != null &&
          (m = babelHelpers.extends({}, m, {
            linkedParentArgs: {
              linkedParentJid: o("WAWebWidToJid").widToGroupJid(u),
            },
          })),
        m
      );
    }
    async function g(e) {
      switch (e.name) {
        case "CreateResponseSuccess":
          return h(e.value);
        case "CreateResponseClientError": {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "createGroup failed: ",
                "",
              ])),
            e.name,
          );
          var t = e.value.errorCreateClientErrors.value,
            n = t.code,
            r = t.text,
            a =
              e.value.errorCreateClientErrors.value
                .rateLimitAddParticipantTimeOrCountRateLimitMixinGroup;
          if (a != null)
            e: {
              var i = a;
              if (
                ((typeof i == "object" && i !== null) ||
                  typeof i == "function") &&
                i.name === "AddParticipantTimeRateLimit" &&
                ((typeof i.value == "object" && i.value !== null) ||
                  typeof i.value == "function") &&
                "backoff" in i.value &&
                "type" in i.value
              ) {
                var l = i.value.backoff,
                  d = i.value.type;
                return Promise.reject(
                  new (o(
                    "WAWebBackendErrors",
                  ).GroupAddParticipantTimeRateLimitServerError)(
                    Number(n),
                    l,
                    d,
                  ),
                );
              }
              if (
                ((typeof i == "object" && i !== null) ||
                  typeof i == "function") &&
                i.name === "AddParticipantCountRateLimit" &&
                ((typeof i.value == "object" && i.value !== null) ||
                  typeof i.value == "function") &&
                "participantLimit" in i.value
              ) {
                var p = i.value.participantLimit;
                return Promise.reject(
                  new (o(
                    "WAWebBackendErrors",
                  ).GroupAddParticipantCountRateLimitServerError)(Number(n), p),
                );
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  i,
              );
            }
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(n), r),
          );
        }
        case "CreateResponseServerError": {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "createGroup failed: ",
                "",
              ])),
            e.name,
          );
          var _ = e.value.errorServerErrors.value,
            f = _.code,
            g = _.text;
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(f), g),
          );
        }
        case "CreateResponseGroupAlreadyExists":
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "createGroup failed: ",
                  "",
                ])),
              e.name,
            ),
            Promise.reject(new m())
          );
      }
    }
    async function h(e) {
      var t = e.groupCreation,
        n = e.groupCreator,
        a = e.groupId,
        i = e.groupNamedSubjectOrUnnamedSubjectFallbackMixinGroup.value.subject,
        l = e.groupParticipant,
        s = o("WAWebWidFactory").createWid(a + "@g.us");
      return (
        new (o("WAWebGroupCreateCWamEvent").GroupCreateCWamEvent)().commit(),
        await S(r("compactMap")(l, y)),
        {
          wid: s,
          subject: i != null ? i : "",
          creator: o("WAWebJidToWid").userJidToUserWid(n),
          ts: o("WATimeUtils").castToUnixTime(t),
          participants: r("compactMap")(l, C),
          invitedOutContacts: r("compactMap")(l, b),
        }
      );
    }
    function y(e) {
      var t =
        e.createParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup;
      if (t.name === "CreateParticipantAddedResponse") {
        var n = t.value,
          r = n.jid,
          a = n.phoneNumberMixin,
          i = a == null ? void 0 : a.phoneNumber;
        if (!(r == null || i == null)) {
          var l = o("WAWebJidToWid").userJidToUserWid(r);
          if (l.isLid())
            return {
              id: l,
              phoneNumber: o("WAWebJidToWid").userJidToUserWid(i),
            };
        }
      }
    }
    function C(e) {
      var t,
        n,
        r =
          e.createParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup;
      if (r.name === "CreateParticipantAddedResponse") {
        var a = r.value.jid,
          i = r.value.createParticipantMixins,
          l = (t = r.value.usernameAttMixin) == null ? void 0 : t.username;
        if (
          !(
            a == null ||
            i == null ||
            (i.name === "ParticipantRequestCodeCanBeSent" &&
              i.value.participantNotAddressableMixin != null)
          )
        ) {
          var s = i.value,
            u = s.addRequestCode,
            c = s.addRequestExpiration,
            d = s.error,
            m = s.type,
            p =
              i.name === "CreateParticipantAdded" &&
              (n = i.value.joinTime) != null
                ? n
                : null;
          return {
            wid: o("WAWebJidToWid").userJidToUserWid(a),
            username: l,
            error: d != null ? Number(d) : null,
            type: o("WAWebGroupApiConst").GROUP_PARTICIPANT_TYPES[
              m != null ? m : "participant"
            ],
            invite_code: u,
            invite_code_exp: c != null ? String(c) : void 0,
            joinTime: p,
          };
        }
      }
    }
    function b(e) {
      var t,
        n =
          e.createParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup;
      if (n.name === "NonRegisteredWaUserParticipantErrorLidResponse") {
        var r,
          a = n.value.phoneNumber,
          i =
            n.value
              .participantRequestCodeCanBeSentOrRequestCodeCannotBeCreatedForLegalConcernsOrHasInvalidPNMixinGroup;
        return a == null || i == null
          ? void 0
          : {
              phoneNumberWid: o("WAWebJidToWid").userJidToUserWid(a),
              code: String((r = i.value.error) != null ? r : "200"),
            };
      }
      if (n.name === "CreateParticipantAddedResponse") {
        var l = n.value.jid,
          s = n.value.createParticipantMixins;
        if (
          !(
            l == null ||
            s == null ||
            s.name !== "ParticipantRequestCodeCanBeSent" ||
            s.value.participantNotAddressableMixin == null
          )
        )
          return {
            phoneNumberWid: o("WAWebJidToWid").userJidToUserWid(l),
            code: String((t = s.value.error) != null ? t : "200"),
          };
      }
    }
    async function v(e) {
      if (e === 0) return { ephemeralExpiration: e };
      var t = await o("WAWebApiContact").getContactRecord(
          o("WAWebUserUtils").getMeUserOrThrow(),
        ),
        n = o("WAWebEphemeralityUtils").getEphemeralTriggerForGroupCreation(
          e,
          o("WAWebEphemeralityResolver").getEphemeralDurationForUser(t),
        );
      return n != null ? { ephemeralExpiration: e, ephemeralTrigger: n } : null;
    }
    async function S(e) {
      try {
        await o(
          "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
        ).createOrReplaceDisplayNamesAndLidPnMappings(e, !0);
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "WAWebGroupCreateJob: failed to learn lid/pn mappings from create response",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-create-lid-pn-mapping-learn-failed");
      }
    }
    ((l.GroupAlreadyExistsError = m), (l.createGroup = p));
  },
  98,
);
