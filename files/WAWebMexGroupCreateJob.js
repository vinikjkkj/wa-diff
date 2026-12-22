__d(
  "WAWebMexGroupCreateJob",
  [
    "JSResourceForInteraction",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebGroupApiConst",
    "WAWebGroupMembershipFormProto",
    "WAWebMexClient",
    "WAWebMexGroupCreateJobMutation.graphql",
    "WAWebMexGroupNotCreatedError",
    "WAWebTrustedContactsUtils",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "WAWebWorkFeature",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 200,
      u = 403,
      c = 451,
      d = 1,
      m = 2,
      p = e !== void 0 ? e : (e = n("WAWebMexGroupCreateJobMutation.graphql"));
    async function _(e) {
      if (e.membershipForm == null) return f(e);
      var t = await r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormCreationKeys",
      )
        .__setRef("WAWebMexGroupCreateJob")
        .load();
      return t.createGroupWithMembershipFormKeys(function (t) {
        return f(e, t);
      });
    }
    async function f(e, t) {
      var n,
        a,
        i,
        l = await o("WAWebMexClient").fetchQueryWithoutRetry(p, {
          input: g(e, t),
        }),
        s = l.xwa2_group_create,
        u = s == null ? void 0 : s.group;
      if (u == null)
        throw o("WAWebMexGroupNotCreatedError").getMexGroupNotCreatedError(s);
      var c = r("compactMap")(
          r("compactMap")(
            (n = s == null ? void 0 : s.participant_responses) != null ? n : [],
            b,
          ),
          function (t) {
            return S(t, e);
          },
        ),
        d = e.outContactPhoneNumberWids,
        m =
          u.creator != null
            ? o("WAWebWidFactory").createWid(u.creator.jid)
            : null;
      return {
        group: {
          wid: o("WAWebWidFactory").createWid(u.jid),
          subject:
            (a = (i = u.subject) == null ? void 0 : i.value) != null ? a : "",
          creator: m != null ? m : o("WAWebUserUtils").getMeUserOrThrow(),
          ts: o("WATimeUtils").castToUnixTime(Number(u.creation_time)),
          participants: r("compactMap")(c, function (e) {
            return k(e, d);
          }),
          invitedOutContacts: r("compactMap")(c, function (e) {
            return T(e, d);
          }),
        },
        lidPnMappings: r("compactMap")(c, D),
      };
    }
    function g(e, t) {
      var n = e.createGroupArgs,
        r = e.ephemeralArgs,
        a = e.membershipForm,
        i = e.outContactPhoneNumberWids,
        l = e.participants,
        s = e.permissionTokenMap,
        u = n.announce,
        c = n.memberAddMode,
        d = n.memberLinkMode,
        m = n.memberShareGroupHistoryMode,
        p = n.membershipApprovalMode,
        _ = n.parentGroupId,
        f = n.restrict,
        g = n.title;
      return {
        subject: g === "" ? null : g,
        participants: [].concat(
          l.map(function (e) {
            return h(e, s);
          }),
          i.map(function (e) {
            return {
              user_jid: o("WAWebWidToJid").widToUserJid(e),
              privacy_token: y(s == null ? void 0 : s.get(e)),
            };
          }),
        ),
        member_add_mode: c === !1 ? "ADMIN_ADD" : "ALL_MEMBER_ADD",
        member_link_mode:
          d === !0 ? "ALL_MEMBER_LINK" : d === !1 ? "ADMIN_LINK" : null,
        member_share_group_history_mode:
          m === !0 ? "ALL_MEMBER_SHARE" : "ADMIN_SHARE",
        properties: babelHelpers.extends(
          {
            announcement: !u,
            locked: !f,
            member_approval_mode: p === !1 ? "OFF" : "ON",
            work: o("WAWebWorkFeature").isWork() ? !0 : null,
            ephemeral: C(r),
            linked_parent:
              _ != null ? o("WAWebWidToJid").widToGroupJid(_) : null,
            membership_form: a && {
              questions: o("WAWebGroupMembershipFormProto").bytesToXWA2Binary(
                o("WAWebGroupMembershipFormProto").encodeGroupMembershipForm(a),
              ),
            },
          },
          t != null && { encryption_keys: t },
        ),
      };
    }
    function h(e, t) {
      if (e.lid != null)
        return {
          user_lid: o("WAWebWidToJid").widToUserJid(e.lid),
          user_jid:
            e.phoneNumber != null
              ? o("WAWebWidToJid").widToUserJid(e.phoneNumber)
              : null,
          username: e.username,
          privacy_token: y(t == null ? void 0 : t.get(e.lid)),
        };
      var n = e.phoneNumber,
        r = y(t == null ? void 0 : t.get(n));
      return n.isFbidBot()
        ? { bot_jid: o("WAWebWidToJid").widToUserJid(n), privacy_token: r }
        : { user_jid: o("WAWebWidToJid").widToUserJid(n), privacy_token: r };
    }
    function y(e) {
      return e != null
        ? {
            tctoken: o("WAWebTrustedContactsUtils").encodeTcTokenForMex(
              e.anyElementValue,
            ),
          }
        : null;
    }
    function C(e) {
      var t = (function (e) {
        return e === d ? "CHAT_SETTING" : e === m ? "ACCOUNT_SETTING" : null;
      })(e == null ? void 0 : e.ephemeralTrigger);
      return t != null && e != null
        ? { expiration_time_in_sec: e.ephemeralExpiration, trigger: t }
        : null;
    }
    function b(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "XWA2ParticipantSuccess" &&
          "join_time" in t &&
          "participant" in t &&
          "role" in t
        ) {
          var n = t.join_time,
            r = t.participant,
            o = t.role,
            a = v(r);
          return a != null
            ? babelHelpers.extends({}, a, {
                addRequestInfo: null,
                errorCode: null,
                joinTime: n,
                role: o,
              })
            : null;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "XWA2ParticipantError" &&
          "add_request_info" in t &&
          "error_code" in t &&
          "participant" in t
        ) {
          var i = t.add_request_info,
            l = t.error_code,
            s = t.participant,
            u = v(s);
          return u != null
            ? babelHelpers.extends({}, u, {
                addRequestInfo: i,
                errorCode: l,
                joinTime: null,
                role: null,
              })
            : null;
        }
        return null;
      }
    }
    function v(e) {
      var t;
      if (e == null) return null;
      var n = e.bot_jid,
        r = e.jid,
        a = e.pn,
        i = e.username_info,
        l = r != null ? r : n;
      return l == null
        ? null
        : {
            phoneNumber: a != null ? o("WAWebWidFactory").createWid(a) : null,
            username:
              o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
              (t = i == null ? void 0 : i.username) != null
                ? t
                : null,
            wid: o("WAWebWidFactory").createWid(l),
          };
    }
    function S(e, t) {
      var n,
        r,
        o = t.outContactPhoneNumberWids,
        a = t.participants,
        i = e.errorCode,
        l = e.wid;
      if (i == null || l.isLid()) return e;
      var s = a.find(function (e) {
        var t;
        return ((t = e.phoneNumber) == null ? void 0 : t.equals(l)) === !0;
      });
      if (
        s == null &&
        o.some(function (e) {
          return e.equals(l);
        })
      )
        return e;
      var u =
        (n =
          (r = a.find(function (e) {
            var t;
            return (
              ((t = e.phoneNumber) == null ? void 0 : t.equals(l)) === !0 &&
              R(e, l)
            );
          })) != null
            ? r
            : s) != null
          ? n
          : a.find(function (e) {
              return e.phoneNumber == null && R(e, l);
            });
      return u == null
        ? null
        : u.lid != null
          ? babelHelpers.extends({}, e, { phoneNumber: l, wid: u.lid })
          : e;
    }
    function R(e, t) {
      var n;
      return (
        e.lid != null &&
        ((n = o("WAWebApiContact").getPnIfLidIsLatestMapping(e.lid)) == null
          ? void 0
          : n.equals(t)) === !0
      );
    }
    function L(e, t) {
      var n = e.addRequestInfo,
        r = e.errorCode,
        o = e.phoneNumber,
        a = e.wid;
      if (r === c || (n == null ? void 0 : n.addressable) === !1) return !0;
      var i = o != null ? o : a;
      return (
        r != null &&
        n == null &&
        !a.isLid() &&
        t.some(function (e) {
          return e.equals(i);
        })
      );
    }
    function E(e) {
      var t = e.addRequestInfo,
        n = e.errorCode;
      return n === u && (t == null ? void 0 : t.code) == null;
    }
    function k(e, t) {
      var n, r;
      if (L(e, t) || E(e)) return null;
      var o = e.addRequestInfo,
        a = e.errorCode,
        i = e.joinTime,
        l = e.role,
        s = e.username,
        u = e.wid;
      return {
        wid: u,
        error: a != null ? a : null,
        type: I(l),
        invite_code: (n = o == null ? void 0 : o.code) != null ? n : null,
        invite_code_exp:
          (r = o == null ? void 0 : o.expiration_time_in_sec) != null
            ? r
            : null,
        username: s,
        joinTime: i != null ? i : null,
      };
    }
    function I(e) {
      return e === "SUPERADMIN_MEMBER"
        ? o("WAWebGroupApiConst").GROUP_PARTICIPANT_TYPES.superadmin
        : e === "ADMIN_MEMBER"
          ? o("WAWebGroupApiConst").GROUP_PARTICIPANT_TYPES.admin
          : o("WAWebGroupApiConst").GROUP_PARTICIPANT_TYPES.participant;
    }
    function T(e, t) {
      var n, r;
      if (!L(e, t)) return null;
      var o = (n = e.phoneNumber) != null ? n : e.wid;
      return o.isUser()
        ? { phoneNumberWid: o, code: String((r = e.errorCode) != null ? r : s) }
        : null;
    }
    function D(e) {
      var t = e.phoneNumber,
        n = e.wid;
      return n.isLid() && t != null ? { id: n, phoneNumber: t } : null;
    }
    l.mexCreateGroupJob = _;
  },
  98,
);
