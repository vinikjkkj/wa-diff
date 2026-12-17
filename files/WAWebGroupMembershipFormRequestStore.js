__d(
  "WAWebGroupMembershipFormRequestStore",
  [
    "WALogger",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebGroupMembershipFormProto",
    "WAWebGroupMembershipFormSubmitQueue",
    "WAWebJidToWid",
    "WAWebModelStorageUtils",
    "WAWebSchemaGroupMembershipFormRequest",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["identityKeyHash", "keyFingerprint"],
      s,
      u,
      c = 2592e3,
      d = 3;
    async function m(e, t, n) {
      if (
        !o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      )
        return null;
      var r = o("WAWebWidToJid").widToGroupJid(e),
        a = await p.enqueue(r, function () {
          return o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["group-membership-form-request"],
              async function (e) {
                var o,
                  a = e[0],
                  i = await a.get(r);
                if (
                  i == null ||
                  i.requestId !== t ||
                  i.answers.byteLength === 0 ||
                  i.keyFingerprint == null ||
                  L(i)
                )
                  return null;
                var l = (o = i.adminRetryNotificationIds) != null ? o : [];
                if (l.length >= d || l.includes(n)) return null;
                var s = babelHelpers.extends({}, i, {
                  adminRetryNotificationIds: [].concat(l, [n]),
                });
                return (await a.createOrReplace(s), s);
              },
              "claimGroupMembershipFormAdminRetry",
            );
        });
      if (a == null) return null;
      var i = await $(a);
      return i == null ? null : { row: a, request: i };
    }
    var p = new (o("WAPromiseQueue").PromiseQueueMap)();
    async function _(e) {
      if (
        !o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      )
        return null;
      e.type === "group" &&
        (await o(
          "WAWebGroupMembershipFormSubmitQueue",
        ).waitForGroupMembershipFormSubmits(e.groupId));
      var t = o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).getGroupMembershipFormRequestTable(),
        n =
          e.type === "group"
            ? await t.get(o("WAWebWidToJid").widToGroupJid(e.groupId))
            : (await t.equals(["inviteCode"], e.inviteCode))[0];
      return n == null
        ? null
        : L(n)
          ? (await p.enqueue(n.groupId, async function () {
              var e = await t.get(n.groupId);
              e != null && L(e) && (await t.remove(n.groupId));
            }),
            null)
          : $(n);
    }
    async function f(e) {
      if (
        !o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      )
        return null;
      var t = o("WAWebWidToJid").widToGroupJid(e),
        n = await o("WAWebSchemaGroupMembershipFormRequest")
          .getGroupMembershipFormRequestTable()
          .get(t),
        r = n == null ? void 0 : n.keyFingerprint;
      return n == null || r == null
        ? null
        : L(n)
          ? (await R(t), null)
          : babelHelpers.extends(
              {
                requestId: n.requestId,
                keyId: n.keyId,
                keyFingerprint: new Uint8Array(r),
              },
              n.identityKeyHash != null && {
                identityKeyHash: new Uint8Array(n.identityKeyHash),
              },
            );
    }
    function g(e, t) {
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
    async function h(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.joined,
        i = a === void 0 ? !1 : a,
        l = n.keepUnconfirmedSend,
        s = l === void 0 ? !1 : l,
        u = n.onlyOver,
        c = u === void 0 ? null : u;
      if (
        !o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      )
        return { type: "unavailable" };
      var d = i
          ? new ArrayBuffer(0)
          : k(
              o(
                "WAWebGroupMembershipFormProto",
              ).encodeGroupMembershipFormSubmission(e.answers),
            ),
        m = babelHelpers.extends({}, E(e.source), {
          groupId: o("WAWebWidToJid").widToGroupJid(e.groupId),
          answers: d,
          requestId: e.requestId,
          keyId: e.keyId,
          createdAt: o("WATimeUtils").unixTime(),
        });
      return p.enqueue(m.groupId, async function () {
        var t = o(
            "WAWebSchemaGroupMembershipFormRequest",
          ).getGroupMembershipFormRequestTable(),
          n = await t.get(m.groupId),
          a = n != null && !L(n) ? n : null;
        if (c != null && (n == null || !D(n, c))) return { type: "changed" };
        if (s && P(a, m.requestId))
          return { type: "unconfirmedSend", unconfirmed: r("nullthrows")(a) };
        if (N(a, m.requestId)) return { type: "otherRequestPending" };
        var i = C(y(m, a), e, a);
        return (
          await t.createOrReplace(i),
          a != null
            ? { type: "updated", previous: a, written: i }
            : { type: "stored", written: i }
        );
      });
    }
    function y(e, t) {
      var n =
        t != null && t.requestId === e.requestId
          ? t.adminRetryNotificationIds
          : void 0;
      return n == null
        ? e
        : babelHelpers.extends({}, e, { adminRetryNotificationIds: n });
    }
    function C(e, t, n) {
      var r = t.identityKeyHash,
        o = t.keyFingerprint;
      if (o == null) return e;
      var a =
          n != null && n.requestId === e.requestId ? n.identityKeyHash : null,
        i = a != null ? a : r != null ? k(r) : null;
      return babelHelpers.extends(
        {},
        e,
        { keyFingerprint: k(o) },
        i != null && { identityKeyHash: i },
      );
    }
    async function b(e, t, n, r) {
      n === void 0 && (n = null);
      var a = r === void 0 ? {} : r,
        i = a.keepKeyFingerprint,
        l = i === void 0 ? !1 : i;
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var s = o("WAWebWidToJid").widToGroupJid(e);
        await p.enqueue(s, async function () {
          var e = o(
              "WAWebSchemaGroupMembershipFormRequest",
            ).getGroupMembershipFormRequestTable(),
            r = await e.get(s);
          if (!(r == null || !D(r, t))) {
            if (l) {
              await w(r);
              return;
            }
            await (n != null ? e.createOrReplace(n) : e.remove(s));
          }
        });
      }
    }
    async function v() {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var e = await o("WAWebSchemaGroupMembershipFormRequest")
          .getGroupMembershipFormRequestTable()
          .all({ shouldDecrypt: !1 });
        await Promise.all(
          e.filter(L).map(function (e) {
            return R(e.groupId);
          }),
        );
      }
    }
    async function S(e, t, n) {
      if (
        (n === void 0 &&
          (n = function () {
            return !0;
          }),
        !!o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable())
      ) {
        var r = o("WAWebWidToJid").widToGroupJid(e);
        await p.enqueue(r, async function () {
          if (await n()) {
            var e = o(
                "WAWebSchemaGroupMembershipFormRequest",
              ).getGroupMembershipFormRequestTable(),
              a = await e.get(r, !1);
            a != null && a.createdAt <= t && (await e.remove(r));
          }
        });
      }
    }
    function R(e) {
      return p.enqueue(e, async function () {
        var t = o(
            "WAWebSchemaGroupMembershipFormRequest",
          ).getGroupMembershipFormRequestTable(),
          n = await t.get(e, !1);
        n != null && L(n) && (await t.remove(e));
      });
    }
    function L(e) {
      return o("WATimeUtils").unixTime() - e.createdAt > c;
    }
    function E(e) {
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
    function k(e) {
      var t = new ArrayBuffer(e.byteLength);
      return (new Uint8Array(t).set(e), t);
    }
    async function I(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.joined,
        a = r === void 0 ? !1 : r;
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var i = o("WAWebWidToJid").widToGroupJid(e);
        await p.enqueue(i, async function () {
          var e = o(
              "WAWebSchemaGroupMembershipFormRequest",
            ).getGroupMembershipFormRequestTable(),
            t = a ? await e.get(i) : null;
          if ((t == null ? void 0 : t.keyFingerprint) != null && !L(t)) {
            await M(t);
            return;
          }
          await e.remove(i);
        });
      }
    }
    async function T(e) {
      var t = await o("WAWebSchemaGroupMembershipFormRequest")
        .getGroupMembershipFormRequestTable()
        .get(e.groupId);
      t != null && D(t, e) && (await w(t));
    }
    function D(e, t) {
      var n, r;
      return (
        e.requestId === t.requestId &&
        e.createdAt === t.createdAt &&
        e.keyId === t.keyId &&
        x(new Uint8Array(e.answers), new Uint8Array(t.answers)) &&
        x(
          new Uint8Array(
            (n = e.keyFingerprint) != null ? n : new ArrayBuffer(0),
          ),
          new Uint8Array(
            (r = t.keyFingerprint) != null ? r : new ArrayBuffer(0),
          ),
        )
      );
    }
    function x(e, t) {
      return (
        e.length === t.length &&
        e.every(function (e, n) {
          return e === t[n];
        })
      );
    }
    async function $(e) {
      var t;
      if (e.answers.byteLength === 0) return null;
      var n;
      try {
        n = o(
          "WAWebGroupMembershipFormProto",
        ).decodeGroupMembershipFormSubmission(new Uint8Array(e.answers));
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] stored request doesn't decode; removing its answers",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-stored-request-undecodable"),
          await p.enqueue(e.groupId, function () {
            return T(e);
          }),
          null
        );
      }
      var a = o("WAWebWidFactory").asGroupWidOrThrow(
          o("WAWebWidFactory").createWid(e.groupId),
        ),
        i = g(e, a);
      return babelHelpers.extends(
        { groupId: a, inviteCode: (t = e.inviteCode) != null ? t : null },
        i != null && { source: i },
        {
          answers: n,
          requestId: e.requestId,
          keyId: e.keyId,
          createdAt: e.createdAt,
        },
      );
    }
    function P(e, t) {
      return (
        e != null &&
        e.requestId === t &&
        e.keyFingerprint != null &&
        e.answers.byteLength === 0
      );
    }
    function N(e, t) {
      return e != null && e.requestId !== t && e.answers.byteLength !== 0;
    }
    async function M(e) {
      await o("WAWebSchemaGroupMembershipFormRequest")
        .getGroupMembershipFormRequestTable()
        .createOrReplace(
          babelHelpers.extends({}, e, { answers: new ArrayBuffer(0) }),
        );
    }
    async function w(e) {
      if (e.keyFingerprint == null) {
        await o("WAWebSchemaGroupMembershipFormRequest")
          .getGroupMembershipFormRequestTable()
          .remove(e.groupId);
        return;
      }
      await M(e);
    }
    async function A(t, n, a) {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var i = o("WAWebWidToJid").widToGroupJid(t);
        await p.enqueue(i, async function () {
          var t = o(
              "WAWebSchemaGroupMembershipFormRequest",
            ).getGroupMembershipFormRequestTable(),
            l = await t.get(i);
          if ((l == null ? void 0 : l.requestId) === n) {
            var s = r("nullthrows")(l),
              u = s.keyFingerprint;
            if (!(a != null && (u == null || !x(new Uint8Array(u), a)))) {
              var c = s.identityKeyHash,
                d = s.keyFingerprint,
                m = babelHelpers.objectWithoutPropertiesLoose(s, e);
              await F(s, function (e) {
                var t = e.memberTag;
                return t && !L(s) ? m : null;
              });
            }
          }
        });
      }
    }
    async function F(e, t) {
      var n = o(
        "WAWebSchemaGroupMembershipFormRequest",
      ).getGroupMembershipFormRequestTable();
      if (e.answers.byteLength === 0) {
        await n.remove(e.groupId);
        return;
      }
      var a;
      try {
        a = o(
          "WAWebGroupMembershipFormProto",
        ).decodeGroupMembershipFormSubmission(new Uint8Array(e.answers));
      } catch (t) {
        (o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] stored request doesn't decode; removing it",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("gmf-stored-request-undecodable"),
          await n.remove(e.groupId));
        return;
      }
      var i = t(a);
      if (i != null) {
        await n.createOrReplace(i);
        return;
      }
      await n.remove(e.groupId);
    }
    ((l.claimGroupMembershipFormAdminRetry = m),
      (l.getGroupMembershipFormStoredRequest = _),
      (l.getGroupMembershipFormKeyCheck = f),
      (l.putGroupMembershipFormStoredRequest = h),
      (l.deleteGroupMembershipFormUnsentRequest = b),
      (l.pruneExpiredGroupMembershipFormStoredRequests = v),
      (l.deleteGroupMembershipFormStoredRequestStoredBy = S),
      (l.deleteGroupMembershipFormStoredRequest = I),
      (l.deleteGroupMembershipFormKeyFingerprint = A));
  },
  98,
);
