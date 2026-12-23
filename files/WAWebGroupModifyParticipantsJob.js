__d(
  "WAWebGroupModifyParticipantsJob",
  [
    "WALogger",
    "WASmaxGroupsAddParticipantsRPC",
    "WASmaxGroupsPromoteDemoteAdminRPC",
    "WASmaxGroupsPromoteDemoteRPC",
    "WASmaxGroupsRemoveParticipantsRPC",
    "WAWebBackendErrors",
    "WAWebCoreActionsODS",
    "WAWebGroupRemoveParticipantWids",
    "WAWebGroupsPrivacyTokenUtils",
    "WAWebJidToWid",
    "WAWebLidMigrationUtils",
    "WAWebODS",
    "WAWebSchemaChat",
    "WAWebSetUsernameJob",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "cr:2754",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C;
    async function b(t, n, a) {
      var i = r("justknobx")._("1426")
          ? o("WAWebGroupRemoveParticipantWids").toRemoveParticipantWids(n)
          : T(n, a, "remove"),
        l = new Map(
          i.map(function (e, t) {
            return [o("WAWebWidToJid").widToUserJid(e), n[t]];
          }),
        ),
        u = await o(
          "WASmaxGroupsRemoveParticipantsRPC",
        ).sendRemoveParticipantsRPC({
          participantArgs: Array.from(l.keys(), function (e) {
            return { participantJid: e };
          }),
          iqTo: o("WAWebWidToJid").widToGroupJid(t),
          hasRemoveLinkedGroupsTrue: !1,
        });
      e: {
        var c = u;
        if (
          ((typeof c == "object" && c !== null) || typeof c == "function") &&
          c.name === "RemoveParticipantsResponseSuccess" &&
          ((typeof c.value == "object" && c.value !== null) ||
            typeof c.value == "function") &&
          "removeParticipant" in c.value
        ) {
          var d = c.value.removeParticipant,
            m = d;
          if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
            var p = m.reduce(function (e, t) {
              var n,
                r = t.jid,
                a = (n = t.usernameAttMixin) == null ? void 0 : n.username;
              return (
                a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            p.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(p));
          }
          return {
            status: 207,
            participants: m.map(function (e) {
              var t,
                n,
                r,
                a,
                i =
                  (t =
                    e.participantNotInGroupOrParticipantNotAllowedOrParticipantNotAcceptableOrRemoveParticipantsLinkedGroupsServerErrorMixinGroup) ==
                  null
                    ? void 0
                    : t.value.error;
              return {
                userWid:
                  (n = l.get(e.jid)) != null
                    ? n
                    : o("WAWebJidToWid").userJidToUserWid(e.jid),
                username:
                  (r =
                    (a = e.usernameAttMixin) == null ? void 0 : a.username) !=
                  null
                    ? r
                    : null,
                code: i != null ? i : "200",
                invite_code: null,
                invite_code_exp: null,
              };
            }),
          };
        }
        if (
          ((typeof c == "object" && c !== null) || typeof c == "function") &&
          c.name === "RemoveParticipantsResponseClientError" &&
          ((typeof c.value == "object" && c.value !== null) ||
            typeof c.value == "function") &&
          ((typeof c.value.errorRemoveParticipantsClientErrors == "object" &&
            c.value.errorRemoveParticipantsClientErrors !== null) ||
            typeof c.value.errorRemoveParticipantsClientErrors == "function") &&
          ((typeof c.value.errorRemoveParticipantsClientErrors.value ==
            "object" &&
            c.value.errorRemoveParticipantsClientErrors.value !== null) ||
            typeof c.value.errorRemoveParticipantsClientErrors.value ==
              "function") &&
          "code" in c.value.errorRemoveParticipantsClientErrors.value &&
          "text" in c.value.errorRemoveParticipantsClientErrors.value
        ) {
          var _ = c.value.errorRemoveParticipantsClientErrors.value.code,
            f = c.value.errorRemoveParticipantsClientErrors.value.text;
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending remove group participants iq: ",
                  "",
                ])),
              _,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+_, f),
            )
          );
          break e;
        }
        if (
          ((typeof c == "object" && c !== null) || typeof c == "function") &&
          c.name === "RemoveParticipantsResponseServerError" &&
          ((typeof c.value == "object" && c.value !== null) ||
            typeof c.value == "function") &&
          ((typeof c.value.errorServerErrors == "object" &&
            c.value.errorServerErrors !== null) ||
            typeof c.value.errorServerErrors == "function") &&
          ((typeof c.value.errorServerErrors.value == "object" &&
            c.value.errorServerErrors.value !== null) ||
            typeof c.value.errorServerErrors.value == "function") &&
          "code" in c.value.errorServerErrors.value &&
          "text" in c.value.errorServerErrors.value
        ) {
          var g = c.value.errorServerErrors.value.code,
            h = c.value.errorServerErrors.value.text;
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending remove group participants iq: ",
                  "",
                ])),
              g,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+g, h),
            )
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            c,
        );
      }
    }
    async function v(e, t, a) {
      a === void 0 && (a = []);
      var i = t.map(function (e) {
          return e.lid ? e.lid : e.phoneNumber;
        }),
        l = await o("WAWebSchemaChat")
          .getChatTable()
          .bulkGet(
            i.map(function (e) {
              return e.toString();
            }),
          ),
        s;
      l.length > 0 &&
        (s = o("WAWebGroupsPrivacyTokenUtils").getPermissionTokenMap(l, i));
      var d = {
          participantArgs: [].concat(
            i.map(function (e, n) {
              var r,
                a = t[n];
              return {
                participantJid: o("WAWebWidToJid").widToUserJid(e),
                participantPhoneNumber:
                  e.isLid() && a.phoneNumber
                    ? o("WAWebWidToJid").widToUserJid(a.phoneNumber)
                    : void 0,
                participantUsername: e.isLid() ? a.username : void 0,
                permissionTokenMixinArgs: (r = s) == null ? void 0 : r.get(e),
              };
            }),
            a.map(function (e) {
              var t;
              return {
                participantJid: o("WAWebWidToJid").widToUserJid(e),
                permissionTokenMixinArgs: (t = s) == null ? void 0 : t.get(e),
              };
            }),
          ),
          iqTo: o("WAWebWidToJid").widToGroupJid(e),
        },
        m =
          n("cr:2754") == null
            ? void 0
            : n("cr:2754").captureWorkGroupAddParticipantLimit(),
        p;
      try {
        p =
          m == null
            ? await o("WASmaxGroupsAddParticipantsRPC").sendAddParticipantsRPC(
                d,
              )
            : await o("WASmaxGroupsAddParticipantsRPC").sendAddParticipantsRPC(
                d,
                { onResponse: m.onResponse },
              );
      } catch (e) {
        throw (o("WAWebCoreActionsODS").logGroupAddParticipantError(), e);
      }
      switch (p.name) {
        case "AddParticipantsResponseSuccess": {
          var _ = p.value.addParticipant;
          if (
            (r("WAWebODS").incr("web.group.add_participant"),
            o("WAWebUsernameGatingUtils").usernameDisplayedEnabled())
          ) {
            var f = _.reduce(function (e, t) {
              var n,
                r =
                  t
                    .addParticipantsParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup
                    .value.jid,
                a =
                  (n =
                    t.addParticipantsParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup) ==
                    null || (n = n.value.usernameAttMixin) == null
                    ? void 0
                    : n.username;
              return (
                r != null &&
                  a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            f.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(f));
          }
          return {
            status: 207,
            participants: _.flatMap(function (e) {
              return S(e, m == null ? void 0 : m.getError);
            }),
            invitedOutContacts: _.flatMap(function (e) {
              return R(e);
            }),
          };
        }
        case "AddParticipantsResponseClientError": {
          var g = p.value.errorAddParticipantsClientErrors.value,
            h = g.code,
            y = g.text,
            C =
              p.value.errorAddParticipantsClientErrors.value
                .rateLimitAddParticipantTimeOrCountRateLimitMixinGroup;
          if (
            (o("WAWebCoreActionsODS").logGroupAddParticipantError(),
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending add group participants iq: ",
                  "",
                ])),
              h,
            ),
            C != null)
          )
            switch (C.name) {
              case "AddParticipantTimeRateLimit":
                return Promise.reject(
                  new (o(
                    "WAWebBackendErrors",
                  ).GroupAddParticipantTimeRateLimitServerError)(
                    h,
                    C.value.backoff,
                    C.value.type,
                  ),
                );
              case "AddParticipantCountRateLimit":
                return Promise.reject(
                  new (o(
                    "WAWebBackendErrors",
                  ).GroupAddParticipantCountRateLimitServerError)(
                    h,
                    C.value.participantLimit,
                  ),
                );
            }
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(+h, y),
          );
        }
        case "AddParticipantsResponseServerError": {
          var b = p.value.errorServerErrors.value,
            v = b.code,
            L = b.text;
          return (
            o("WAWebCoreActionsODS").logGroupAddParticipantError(),
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending add group participants iq: ",
                  "",
                ])),
              v,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+v, L),
            )
          );
        }
      }
    }
    function S(e, t) {
      var n,
        r,
        a =
          e.addParticipantsParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup;
      if (a.name === "NonRegisteredWaUserParticipantErrorLidResponse")
        return [];
      var i = a.value.jid,
        l = a.value.addParticipantsParticipantMixins,
        s = (n = a.value.usernameAttMixin) == null ? void 0 : n.username,
        u = a.value.joinTime;
      if (
        i == null ||
        ((l == null ? void 0 : l.name) === "ParticipantRequestCodeCanBeSent" &&
          l.value.participantNotAddressableMixin != null)
      )
        return [];
      var c = l == null ? void 0 : l.value.addRequestCode,
        d = l == null ? void 0 : l.value.addRequestExpiration,
        m =
          (r = l == null ? void 0 : l.value.error) != null
            ? r
            : t == null
              ? void 0
              : t(i);
      return [
        {
          userWid: o("WAWebJidToWid").userJidToUserWid(i),
          username: s != null ? s : null,
          code: m != null ? m : "200",
          subCode: {
            membershipApprovalRequestError:
              l == null ? void 0 : l.value.membershipApprovalRequestError,
          },
          invite_code: c,
          invite_code_exp: d != null ? String(d) : void 0,
          joinTime: u,
        },
      ];
    }
    function R(e) {
      var t,
        n =
          e.addParticipantsParticipantAddedOrNonRegisteredWaUserParticipantErrorLidResponseMixinGroup;
      if (n.name === "NonRegisteredWaUserParticipantErrorLidResponse") {
        var r,
          a = n.value.phoneNumber,
          i =
            n.value
              .participantRequestCodeCanBeSentOrRequestCodeCannotBeCreatedForLegalConcernsOrHasInvalidPNMixinGroup;
        return a == null || i == null
          ? []
          : [
              {
                phoneNumberWid: o("WAWebJidToWid").userJidToUserWid(a),
                code: String((r = i.value.error) != null ? r : "200"),
              },
            ];
      }
      var l = n.value.jid,
        s = n.value.addParticipantsParticipantMixins;
      return l == null ||
        (s == null ? void 0 : s.name) !== "ParticipantRequestCodeCanBeSent" ||
        s.value.participantNotAddressableMixin == null
        ? []
        : [
            {
              phoneNumberWid: o("WAWebJidToWid").userJidToUserWid(l),
              code: String((t = s.value.error) != null ? t : "200"),
            },
          ];
    }
    async function L(e, t, n) {
      var r = T(t, n, "demote"),
        a = await o("WASmaxGroupsPromoteDemoteRPC").sendPromoteDemoteRPC({
          demoteArgs: {
            participantArgs: r.map(function (e) {
              return { participantJid: o("WAWebWidToJid").widToUserJid(e) };
            }),
          },
          iqTo: o("WAWebWidToJid").widToGroupJid(e),
        });
      switch (a.name) {
        case "PromoteDemoteResponseSuccessDemote": {
          var i = a.value.demoteParticipant;
          if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
            var l = i.reduce(function (e, t) {
              var n,
                r = t.jid,
                a = (n = t.usernameAttMixin) == null ? void 0 : n.username;
              return (
                a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            l.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(l));
          }
          return {
            status: 207,
            participants: i.map(function (e) {
              var t,
                n,
                r = e.error;
              return {
                userWid: o("WAWebJidToWid").userJidToUserWid(e.jid),
                username:
                  (t =
                    (n = e.usernameAttMixin) == null ? void 0 : n.username) !=
                  null
                    ? t
                    : null,
                code: r != null ? r : "200",
                invite_code: null,
                invite_code_exp: null,
              };
            }),
          };
        }
        case "PromoteDemoteResponseClientError": {
          var s = a.value.errorPromoteDemoteClientErrors.value,
            u = s.code,
            c = s.text;
          return (
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending demote group participants iq: ",
                  "",
                ])),
              u,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+u, c),
            )
          );
        }
        case "PromoteDemoteResponseServerError": {
          var p = a.value.errorServerErrors.value,
            _ = p.code,
            f = p.text;
          return (
            o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending demote group participants iq: ",
                  "",
                ])),
              _,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+_, f),
            )
          );
        }
        case "PromoteDemoteResponseSuccessPromote":
          return;
      }
    }
    async function E(e, t, n) {
      var r = T(t, n, "promote"),
        a = await o("WASmaxGroupsPromoteDemoteRPC").sendPromoteDemoteRPC({
          promoteArgs: {
            participantArgs: r.map(function (e) {
              return { participantJid: o("WAWebWidToJid").widToUserJid(e) };
            }),
          },
          iqTo: o("WAWebWidToJid").widToGroupJid(e),
        });
      switch (a.name) {
        case "PromoteDemoteResponseSuccessPromote": {
          var i = a.value.promoteParticipant;
          if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
            var l = i.reduce(function (e, t) {
              var n,
                r = t.jid,
                a = (n = t.usernameAttMixin) == null ? void 0 : n.username;
              return (
                a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            l.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(l));
          }
          return {
            status: 207,
            participants: i.map(function (e) {
              var t,
                n,
                r = e.error;
              return {
                userWid: o("WAWebJidToWid").userJidToUserWid(e.jid),
                username:
                  (t =
                    (n = e.usernameAttMixin) == null ? void 0 : n.username) !=
                  null
                    ? t
                    : null,
                code: r != null ? r : "200",
                invite_code: null,
                invite_code_exp: null,
              };
            }),
          };
        }
        case "PromoteDemoteResponseClientError": {
          var s = a.value.errorPromoteDemoteClientErrors.value,
            u = s.code,
            c = s.text;
          return (
            o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending promote group participants iq: ",
                  "",
                ])),
              u,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+u, c),
            )
          );
        }
        case "PromoteDemoteResponseServerError": {
          var d = a.value.errorServerErrors.value,
            m = d.code,
            f = d.text;
          return (
            o("WALogger").WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending promote group participants iq: ",
                  "",
                ])),
              m,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+m, f),
            )
          );
        }
        case "PromoteDemoteResponseSuccessDemote":
          return;
      }
    }
    async function k(e, t, n) {
      var r = T(t, n, "admin-promote"),
        a = await o(
          "WASmaxGroupsPromoteDemoteAdminRPC",
        ).sendPromoteDemoteAdminRPC({
          promoteArgs: {
            participantArgs: r.map(function (e) {
              return { participantJid: o("WAWebWidToJid").widToUserJid(e) };
            }),
          },
          iqTo: o("WAWebWidToJid").widToGroupJid(e),
        });
      switch (a.name) {
        case "PromoteDemoteAdminResponseSuccessMultiAdmin": {
          var i = a.value.adminParticipant;
          if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
            var l = i.reduce(function (e, t) {
              var n,
                r = t.jid,
                a = (n = t.usernameAttMixin) == null ? void 0 : n.username;
              return (
                a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            l.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(l));
          }
          return {
            status: 207,
            participants: i.map(function (e) {
              var t,
                n,
                r = e.error;
              return {
                userWid: o("WAWebJidToWid").userJidToUserWid(e.jid),
                username:
                  (t =
                    (n = e.usernameAttMixin) == null ? void 0 : n.username) !=
                  null
                    ? t
                    : null,
                code: r != null ? r : "200",
                invite_code: null,
                invite_code_exp: null,
              };
            }),
          };
        }
        case "PromoteDemoteAdminResponseClientError": {
          var s = a.value.errorPromoteDemoteAdminClientErrors.value,
            u = s.code,
            c = s.text;
          return (
            o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending promoting group participants iq: ",
                  "",
                ])),
              u,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+u, c),
            )
          );
        }
        case "PromoteDemoteAdminResponseServerError": {
          var d = a.value.errorServerErrors.value,
            m = d.code,
            p = d.text;
          return (
            o("WALogger").WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending promoting group participants iq: ",
                  "",
                ])),
              m,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+m, p),
            )
          );
        }
      }
    }
    async function I(e, t, n) {
      var r = T(t, n, "admin-demote"),
        a = await o(
          "WASmaxGroupsPromoteDemoteAdminRPC",
        ).sendPromoteDemoteAdminRPC({
          demoteArgs: {
            participantArgs: r.map(function (e) {
              return { participantJid: o("WAWebWidToJid").widToUserJid(e) };
            }),
          },
          iqTo: o("WAWebWidToJid").widToGroupJid(e),
        });
      switch (a.name) {
        case "PromoteDemoteAdminResponseSuccessMultiAdmin": {
          var i = a.value.adminParticipant;
          if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
            var l = i.reduce(function (e, t) {
              var n,
                r = t.jid,
                a = (n = t.usernameAttMixin) == null ? void 0 : n.username;
              return (
                a != null &&
                  e.push({
                    userId: o("WAWebJidToWid").userJidToUserWid(r),
                    username: o("WAWebUsernameTypes").asUsername(a),
                  }),
                e
              );
            }, []);
            l.length > 0 && (await o("WAWebSetUsernameJob").setUsernamesJob(l));
          }
          return {
            status: 207,
            participants: i.map(function (e) {
              var t,
                n,
                r = e.error;
              return {
                userWid: o("WAWebJidToWid").userJidToUserWid(e.jid),
                username:
                  (t =
                    (n = e.usernameAttMixin) == null ? void 0 : n.username) !=
                  null
                    ? t
                    : null,
                code: r != null ? r : "200",
                invite_code: null,
                invite_code_exp: null,
              };
            }),
          };
        }
        case "PromoteDemoteAdminResponseClientError": {
          var s = a.value.errorPromoteDemoteAdminClientErrors.value,
            u = s.code,
            c = s.text;
          return (
            o("WALogger").WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending demoting group participants iq: ",
                  "",
                ])),
              u,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+u, c),
            )
          );
        }
        case "PromoteDemoteAdminResponseServerError": {
          var d = a.value.errorServerErrors.value,
            m = d.code,
            p = d.text;
          return (
            o("WALogger").WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "error sending demoting group participants iq: ",
                  "",
                ])),
              m,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(+m, p),
            )
          );
        }
      }
    }
    function T(e, t, n) {
      var r = o("WAWebLidMigrationUtils").toAddressingModeFactory(t);
      return e.map(function (e, a) {
        var i = r(e);
        return i
          ? o("WAWebWidFactory").asUserWidOrThrow(i)
          : (o("WALogger")
              .ERROR(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[",
                    "] Failed to normalise participant #",
                    " wid to ",
                    "",
                  ])),
                n,
                a + 1,
                t ? "LID" : "PN",
              )
              .sendLogs(n + "-participant-failed-to-normalise-wids"),
            e);
      });
    }
    ((l.removeGroupParticipants = b),
      (l.addGroupParticipants = v),
      (l.demoteGroupParticipants = L),
      (l.promoteGroupParticipants = E),
      (l.promoteCommunityParticipants = k),
      (l.demoteCommunityParticipants = I));
  },
  98,
);
