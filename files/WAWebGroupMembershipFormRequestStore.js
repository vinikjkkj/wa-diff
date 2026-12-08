__d(
  "WAWebGroupMembershipFormRequestStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebGroupMembershipFormProto",
    "WAWebJidToWid",
    "WAWebSchemaGroupMembershipFormRequest",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 2592e3;
    async function u(t) {
      var n;
      if (
        !o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      )
        return null;
      var a = o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).getGroupMembershipFormRequestTable(),
        i =
          t.type === "group"
            ? await a.get(o("WAWebWidToJid").widToGroupJid(t.groupId))
            : (await a.equals(["inviteCode"], t.inviteCode))[0];
      if (i == null) return null;
      if (o("WATimeUtils").unixTime() - i.createdAt > s)
        return (await a.remove(i.groupId), null);
      var l;
      try {
        l = o(
          "WAWebGroupMembershipFormProto",
        ).decodeGroupMembershipFormSubmission(new Uint8Array(i.answers));
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] stored request doesn't decode; removing it",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-stored-request-undecodable"),
          await a.remove(i.groupId),
          null
        );
      }
      var u = o("WAWebWidFactory").asGroupWidOrThrow(
          o("WAWebWidFactory").createWid(i.groupId),
        ),
        d = c(i, u);
      return babelHelpers.extends(
        { groupId: u, inviteCode: (n = i.inviteCode) != null ? n : null },
        d != null && { source: d },
        {
          answers: l,
          requestId: i.requestId,
          keyId: i.keyId,
          createdAt: i.createdAt,
        },
      );
    }
    function c(e, t) {
      var n = e.inviteCode,
        r = e.parentGroupId,
        a = e.privateInviteAdmin,
        i = e.privateInviteCode,
        l = e.privateInviteExpiration;
      return e.sourceType === "inviteCode" && n != null
        ? { type: "inviteCode", inviteCode: n }
        : e.sourceType === "subgroup" && r != null
          ? {
              type: "subgroup",
              parentGroupId: o("WAWebWidFactory").asGroupWidOrThrow(
                o("WAWebWidFactory").createWid(r),
              ),
              subgroupId: t,
            }
          : e.sourceType === "privateInvite" && i != null && l != null
            ? {
                type: "privateInvite",
                groupId: t,
                code: i,
                adminId:
                  a != null ? o("WAWebJidToWid").userJidToUserWid(a) : null,
                expiration: Number(l),
              }
            : null;
    }
    async function d(e) {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var t = o(
            "WAWebGroupMembershipFormProto",
          ).encodeGroupMembershipFormSubmission(e.answers),
          n = babelHelpers.extends({}, m(e.source), {
            groupId: o("WAWebWidToJid").widToGroupJid(e.groupId),
            answers: p(t),
            requestId: e.requestId,
            keyId: e.keyId,
            createdAt: o("WATimeUtils").unixTime(),
          });
        await o("WAWebSchemaGroupMembershipFormRequest")
          .getGroupMembershipFormRequestTable()
          .createOrReplace(n);
      }
    }
    function m(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "inviteCode" &&
          "inviteCode" in e
        ) {
          var t = e.inviteCode;
          return { sourceType: "inviteCode", inviteCode: t };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "subgroup" &&
          "parentGroupId" in e
        ) {
          var n = e.parentGroupId;
          return {
            sourceType: "subgroup",
            parentGroupId: o("WAWebWidToJid").widToGroupJid(n),
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "privateInvite" &&
          "adminId" in e &&
          "code" in e &&
          "expiration" in e
        ) {
          var r = e.adminId,
            a = e.code,
            i = e.expiration;
          return babelHelpers.extends(
            { sourceType: "privateInvite", privateInviteCode: a },
            r != null && {
              privateInviteAdmin: o("WAWebWidToJid").widToUserJid(r),
            },
            { privateInviteExpiration: String(i) },
          );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function p(e) {
      var t = new ArrayBuffer(e.byteLength);
      return (new Uint8Array(t).set(e), t);
    }
    async function _(e) {
      o(
        "WAWebSchemaGroupMembershipFormRequest",
      ).canUseGroupMembershipFormRequestTable() &&
        (await o("WAWebSchemaGroupMembershipFormRequest")
          .getGroupMembershipFormRequestTable()
          .remove(o("WAWebWidToJid").widToGroupJid(e)));
    }
    ((l.getGroupMembershipFormStoredRequest = u),
      (l.putGroupMembershipFormStoredRequest = d),
      (l.deleteGroupMembershipFormStoredRequest = _));
  },
  98,
);
