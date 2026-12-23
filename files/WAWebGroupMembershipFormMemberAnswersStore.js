__d(
  "WAWebGroupMembershipFormMemberAnswersStore",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebGroupMembershipFormProto",
    "WAWebJidToWid",
    "WAWebModelStorageUtils",
    "WAWebSchemaGroupMembershipFormMemberAnswers",
    "WAWebWidToJid",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Set(["pending", "pending-undecoded"]),
      c = new Set(["member", "member-undecoded"]),
      d = !1;
    async function m(e, t) {
      var n = S(t);
      if (
        n == null ||
        !o(
          "WAWebSchemaGroupMembershipFormMemberAnswers",
        ).canUseGroupMembershipFormMemberAnswersTable()
      )
        return null;
      var r = await o("WAWebSchemaGroupMembershipFormMemberAnswers")
        .getGroupMembershipFormMemberAnswersTable()
        .get(
          [
            o("WAWebWidToJid").widToGroupJid(e),
            o("WAWebWidToJid").userLidtoLidUserJid(n),
          ],
          !0,
        );
      if (r == null) return null;
      var a = E(r);
      return a != null ? { copy: a, requestedAt: r.requestedAt } : null;
    }
    async function p(e, t, n) {
      var r = S(t);
      if (r == null) {
        R();
        return;
      }
      o(
        "WAWebSchemaGroupMembershipFormMemberAnswers",
      ).canUseGroupMembershipFormMemberAnswersTable() &&
        (await o("WAWebSchemaGroupMembershipFormMemberAnswers")
          .getGroupMembershipFormMemberAnswersTable()
          .createOrReplace(L(e, r, n)));
    }
    async function _(e, t) {
      o(
        "WAWebSchemaGroupMembershipFormMemberAnswers",
      ).canUseGroupMembershipFormMemberAnswersTable() &&
        (await o("WAWebSchemaGroupMembershipFormMemberAnswers")
          .getGroupMembershipFormMemberAnswersTable()
          .bulkRemove(v(e, t)));
    }
    async function f(e) {
      o(
        "WAWebSchemaGroupMembershipFormMemberAnswers",
      ).canUseGroupMembershipFormMemberAnswersTable() &&
        (await o("WAWebSchemaGroupMembershipFormMemberAnswers")
          .getGroupMembershipFormMemberAnswersTable()
          .bulkRemoveByIndex(
            ["groupId"],
            [o("WAWebWidToJid").widToGroupJid(e)],
          ));
    }
    function g(e, t, n) {
      return b(e, t, function (e) {
        var t = e.requestedAt;
        return n == null || t <= n;
      });
    }
    function h(e, t) {
      return b(e, t, function (e) {
        var t = e.status;
        return u.has(t);
      });
    }
    async function y() {
      if (
        !o(
          "WAWebSchemaGroupMembershipFormMemberAnswers",
        ).canUseGroupMembershipFormMemberAnswersTable()
      )
        return [];
      var e = await o("WAWebSchemaGroupMembershipFormMemberAnswers")
        .getGroupMembershipFormMemberAnswersTable()
        .allKeys({ index: ["groupId"], returnKeyType: "keys" });
      return Array.from(new Set(e));
    }
    async function C(e) {
      if (
        !o(
          "WAWebSchemaGroupMembershipFormMemberAnswers",
        ).canUseGroupMembershipFormMemberAnswersTable()
      )
        return [];
      var t = await o("WAWebSchemaGroupMembershipFormMemberAnswers")
        .getGroupMembershipFormMemberAnswersTable()
        .equals(["groupId"], o("WAWebWidToJid").widToGroupJid(e), {
          shouldDecrypt: !1,
        });
      return r("compactMap")(t, function (e) {
        var t = e.memberLid,
          n = e.status;
        return c.has(n) ? o("WAWebJidToWid").lidUserJidToUserLid(t) : null;
      });
    }
    async function b(e, t, n) {
      var a = v(e, t);
      a.length === 0 ||
        !o(
          "WAWebSchemaGroupMembershipFormMemberAnswers",
        ).canUseGroupMembershipFormMemberAnswersTable() ||
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [
              o("WAWebSchemaGroupMembershipFormMemberAnswers")
                .GROUP_MEMBERSHIP_FORM_MEMBER_ANSWERS_TABLE_NAME,
            ],
            async function (e) {
              var t = e[0],
                o = t,
                i = await o.bulkGet(a, !1);
              await o.bulkRemove(
                r("compactMap")(i, function (e) {
                  return e != null && n(e) ? [e.groupId, e.memberLid] : null;
                }),
              );
            },
            "removeGroupMembershipFormMemberAnswers",
          ));
    }
    function v(e, t) {
      var n = o("WAWebWidToJid").widToGroupJid(e);
      return r("compactMap")(t, function (e) {
        var t = S(e);
        return t != null
          ? [n, o("WAWebWidToJid").userLidtoLidUserJid(t)]
          : null;
      });
    }
    function S(e) {
      return e.isLid() ? e : o("WAWebApiContact").getCurrentLid(e);
    }
    function R() {
      d ||
        ((d = !0),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] member answers copy skipped: no LID",
              ])),
          )
          .sendLogs("gmf-member-answers-no-lid"));
    }
    function L(e, t, n) {
      var r = n.copy,
        a = n.requestedAt,
        i = r.status === "pending" || r.status === "member" ? r.answers : null,
        l = r.encryptedAnswers,
        s = l.keyId,
        u = l.payload,
        c = l.reportingToken,
        d = l.requestId;
      return {
        groupId: o("WAWebWidToJid").widToGroupJid(e),
        memberLid: o("WAWebWidToJid").userLidtoLidUserJid(t),
        status: r.status,
        answers:
          i != null
            ? o("WAWebGroupMembershipFormProto")
                .encodeGroupMembershipFormSubmission(i)
                .slice().buffer
            : void 0,
        keyId: s,
        payload: u,
        requestId: d != null ? d : void 0,
        reportingToken: c.token,
        reportingTokenVersion: c.version,
        requestedAt: a,
      };
    }
    function E(e) {
      var t = k(e);
      if (t == null) return null;
      var n = e.status;
      if (n === "pending-undecoded" || n === "member-undecoded")
        return { status: n, encryptedAnswers: t };
      var r = I(e.answers);
      return r == null
        ? {
            status: n === "member" ? "member-undecoded" : "pending-undecoded",
            encryptedAnswers: t,
          }
        : { status: n, answers: r, encryptedAnswers: t };
    }
    function k(e) {
      var t = e.keyId,
        n = e.payload,
        r = e.reportingToken,
        o = e.reportingTokenVersion,
        a = e.requestId;
      return t == null || n == null || r == null || o == null
        ? null
        : {
            keyId: t,
            payload: n,
            requestId: a != null ? a : null,
            reportingToken: { token: r, version: o },
          };
    }
    function I(e) {
      if (e == null) return null;
      try {
        return o(
          "WAWebGroupMembershipFormProto",
        ).decodeGroupMembershipFormSubmission(new Uint8Array(e));
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] stored member answers don't decode",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-member-answers-undecodable"),
          null
        );
      }
    }
    ((l.getGroupMembershipFormMemberAnswers = m),
      (l.putGroupMembershipFormMemberAnswers = p),
      (l.removeGroupMembershipFormMemberAnswers = _),
      (l.removeAllGroupMembershipFormMemberAnswers = f),
      (l.removeGroupMembershipFormMemberAnswersOfRemoved = g),
      (l.removePendingGroupMembershipFormMemberAnswers = h),
      (l.getGroupMembershipFormMemberAnswersGroupIds = y),
      (l.getGroupMembershipFormMemberCopyLids = C));
  },
  98,
);
