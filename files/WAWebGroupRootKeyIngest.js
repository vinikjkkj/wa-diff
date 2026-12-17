__d(
  "WAWebGroupRootKeyIngest",
  [
    "WALogger",
    "WAPromiseEach",
    "WAPromiseQueue",
    "WAWebBackendErrors",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyCandidate",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyFeatures",
    "WAWebGroupRootKeyJoinTelemetry",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyRemovalFence",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyStore",
    "WAWebLidMigrationUtils",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 403,
      f = 404,
      g = new (o("WAPromiseQueue").PromiseQueueMap)(),
      h = 1e3;
    function y(e) {
      var t = e.entries,
        n = e.groupWid,
        r = e.now,
        o = r === void 0 ? Date.now() : r,
        a = e.sender,
        i = e.sentAtMs,
        l = e.source,
        s = l === void 0 ? "share" : l;
      return g.enqueue(n.toString(), function () {
        return b(q(t), n, o, s, a, i);
      });
    }
    function C(e, t, n) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        n === void 0 &&
          (n = function () {
            return Promise.resolve(!0);
          }),
        g.enqueue(e.toString(), async function () {
          !t() ||
            !(await n()) ||
            (await o(
              "WAWebGroupRootKeyJoinTelemetry",
            ).logJoinReceiptBeforeDelete(e),
            t() &&
              (await n()) &&
              (await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(e, t)));
        })
      );
    }
    async function b(t, n, a, i, l, u) {
      var c,
        d = {
          currentKeyId: null,
          rejectedCurrentKeyId: null,
          alreadyCurrent: !1,
          retryLater: !1,
        },
        m = o("WAWebGroupDataEpoch").getGroupJoinEpoch(n);
      if (!o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore())
        return babelHelpers.extends({}, d, {
          retryLater: !(await o(
            "WAWebGroupRootKeyParticipants",
          ).isCurrentUserConfirmedRemoved(n)),
        });
      if (!(await R(t, n))) return d;
      if (i === "bootstrap") return v(t, n, a, m);
      var p = await S(n);
      if (p !== "member")
        return babelHelpers.extends({}, d, {
          retryLater: p === "unknown" || !(await k(n)),
        });
      var _ = await E(t, n, i),
        f = _.current,
        g = _.serverUnknown,
        h = _.state,
        y = h == null ? void 0 : h.serverKeyId;
      if (y == null) return babelHelpers.extends({}, d, { retryLater: g });
      l != null &&
        t.some(function (e) {
          return e.keyId < y;
        }) &&
        (await M(
          n,
          t,
          y,
          a,
          (await N(n, l).catch(function (t) {
            return (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to read the role of the sender of older keys",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("group-root-key-history-sender-role-failed", {
                  sampling: 0.01,
                }),
              !1
            );
          }))
            ? "admin_shared"
            : "member_shared",
        ));
      var C = f.verified;
      if (C == null) return L(n, f);
      var b =
          ((c = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(n)) ==
          null
            ? void 0
            : c.keyId) === C.keyId,
        I = !b && (h == null ? void 0 : h.highestVerifiedKeyId) == null,
        T = await o("WAWebGroupRootKeyCandidate").runGroupRootKeyWrite(
          n,
          async function () {
            return $(
              n,
              C,
              await o("WAWebGroupRootKeyStore").getGroupRootKeyState(n),
              a,
            );
          },
        );
      if (!T) return d;
      var D = Date.now();
      return (
        l != null &&
          o("WAWebGroupRootKeyJoinTelemetry").recordJoinShare({
            groupWid: n,
            isJoinPlausible: I,
            isNewKey: !b,
            keyId: C.keyId,
            now: a,
            rootKey: C.rootKey,
            sender: l,
            sentAtMs: u,
          }),
        (await o(
          "WAWebGroupRootKeyRemovalFence",
        ).purgeGroupRootKeyDataIfRemoved(n))
          ? d
          : (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] stored key ",
                  " from a ",
                  " in ",
                  "",
                ])),
              C.keyId,
              i,
              n.toLogString(),
            ),
            o("WAWebGroupRootKeyFeatures").notifyCurrentRootKeyAvailable(n),
            o("WAWebGroupRootKeyRecoveryTelemetry").noteRootKeyInstalled(
              n,
              C.keyId,
              D,
            ),
            {
              currentKeyId: C.keyId,
              rejectedCurrentKeyId: null,
              alreadyCurrent: b,
              retryLater: !1,
            })
      );
    }
    async function v(e, t, n, r) {
      if (await F(t, e, n))
        return {
          currentKeyId: null,
          rejectedCurrentKeyId: null,
          alreadyCurrent: !1,
          retryLater: !1,
        };
      var a = await E(e, t, "bootstrap"),
        i = a.serverGone,
        l = a.serverUnknown,
        s = a.state;
      if (s == null || s.serverKeyId == null)
        return (
          i === !0 && (await I(t, r)),
          {
            currentKeyId: null,
            rejectedCurrentKeyId: null,
            alreadyCurrent: !1,
            retryLater: l,
          }
        );
      var u = await o("WAWebGroupRootKeyRecovery").reconcileStagedBootstrapKeys(
          t,
          s,
          n,
        ),
        c = u.installedKeyId,
        d = u.stillStaged;
      return {
        currentKeyId: c,
        rejectedCurrentKeyId: null,
        alreadyCurrent: !1,
        retryLater: d,
      };
    }
    async function S(e) {
      var t = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      return t == null
        ? "unknown"
        : t.isMeParticipant
          ? "member"
          : "not_member";
    }
    async function R(e, t) {
      return (
        e.length > 0 &&
        !(await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(t))
      );
    }
    function L(e, t) {
      var n,
        r = t.rejected;
      return (
        r != null &&
          (o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] discarded a root key that does not match the server",
                ])),
            )
            .sendLogs("group-root-key-share-mismatch", { sampling: 0.01 }),
          o("WAWebGroupRootKeyRecovery").maybeRequestMissingRootKey(
            e,
            "needed_now",
          )),
        {
          currentKeyId: null,
          rejectedCurrentKeyId:
            (n = r == null ? void 0 : r.keyId) != null ? n : null,
          missingCurrentEntry: r == null,
          alreadyCurrent: !1,
          retryLater: !1,
        }
      );
    }
    async function E(e, t, n) {
      var r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(t);
      if (n === "share" && !D(e, r)) {
        var a = await x(e, r);
        if (a.rejected == null)
          return { current: a, state: r, serverUnknown: !1 };
      }
      var i = await T(t);
      return babelHelpers.extends({}, i, { current: await x(e, i.state) });
    }
    async function k(e) {
      try {
        return (await T(e)).serverGone === !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to read the server keys of a group not listing this user",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    async function I(e, t) {
      var n = function () {
        return o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, t);
      };
      n() &&
        (o("WAWebGroupDataEpoch").bumpGroupRemovalEpoch(e),
        await o(
          "WAWebGroupRootKeyCandidate",
        ).deleteGroupRootKeyDataAfterAdoptions(e, n));
    }
    async function T(e) {
      try {
        if (
          await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e)
        ) {
          var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
          if ((t == null ? void 0 : t.serverKeyId) != null)
            return { state: t, serverUnknown: !1 };
        }
        return { state: null, serverUnknown: !0 };
      } catch (e) {
        if (
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          (e.statusCode === _ || e.statusCode === f)
        )
          return { state: null, serverUnknown: !1, serverGone: !0 };
        throw e;
      }
    }
    function D(e, t) {
      var n = t == null ? void 0 : t.serverKeyId;
      return (
        n == null ||
        e.some(function (e) {
          return e.keyId > n;
        })
      );
    }
    async function x(e, t) {
      var n = e.find(function (e) {
        return e.keyId === (t == null ? void 0 : t.serverKeyId);
      });
      return n == null || t == null
        ? { verified: null, rejected: null }
        : (await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
              n.rootKey,
              t.serverGroupPublicKey,
            ))
          ? { verified: n, rejected: null }
          : { verified: null, rejected: n };
    }
    async function $(e, t, n, r) {
      var a = n == null ? void 0 : n.highestVerifiedKeyId;
      if (a != null && t.keyId < a) return !1;
      var i = await o("WAWebGroupRootKeyStore").getGroupRootKey(e, t.keyId);
      return (i == null ? void 0 : i.isCurrent) === !0 &&
        !o("WAWebGroupRootKeyCrypto").constantTimeEqual(i.rootKey, t.rootKey)
        ? (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] kept the verified current key over a conflicting share",
                ])),
            )
            .sendLogs("group-root-key-same-id-conflict"),
          !1)
        : (await o("WAWebGroupRootKeyStore").storeCurrentGroupRootKey({
            keyCreatedTs: P(n, t.keyId),
            groupWid: e,
            keyId: t.keyId,
            now: r,
            rootKey: t.rootKey,
          }),
          await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
            highestVerifiedKeyId: t.keyId,
          }),
          !0);
    }
    function P(e, t) {
      var n = e == null ? void 0 : e.serverKeyUpdateTime;
      return (e == null ? void 0 : e.serverKeyId) === t && n != null
        ? n * h
        : null;
    }
    async function N(e, t) {
      var n = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      if (n == null) return !1;
      var r = o("WAWebWidFactory").asUserWidOrThrow(t);
      if (n.isMeAdmin && o("WAWebUserUtils").isMeAccount(r)) return !0;
      var a = o("WAWebLidMigrationUtils").toUserLid(r);
      return n.otherAdmins.some(function (e) {
        return (
          e.equals(r) ||
          (a != null && a.equals(o("WAWebLidMigrationUtils").toUserLid(e)))
        );
      });
    }
    async function M(e, t, n, a, i) {
      var l = await B(e, a),
        s = [];
      (await o("WAPromiseEach").promiseEach(
        t
          .filter(function (e) {
            return e.keyId < n;
          })
          .sort(function (e, t) {
            return t.keyId - e.keyId;
          }),
        async function (t) {
          try {
            s.push({ status: "fulfilled", value: await O(e, t, a, i, l) });
          } catch (e) {
            s.push({ status: "rejected", reason: e });
          }
        },
      ),
        s.some(function (e) {
          return e.status === "fulfilled" && e.value;
        }) && o("WAWebGroupRootKeyFeatures").notifyPastRootKeyStored(e));
      var u = s.find(function (e) {
        return e.status === "rejected";
      });
      (u == null ? void 0 : u.status) === "rejected" &&
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to store some past root keys",
              ])),
          )
          .catching(r("getErrorSafe")(u.reason))
          .sendLogs("group-root-key-past-keys-store-failed", {
            sampling: 0.01,
          });
    }
    function w(e, t, n, r) {
      return (
        n === void 0 && (n = Date.now()),
        r === void 0 &&
          (r = function () {
            return !0;
          }),
        g.enqueue(e.toString(), async function () {
          r() &&
            !(await o(
              "WAWebGroupRootKeyCompanionRestriction",
            ).isGroupRestrictedForCompanions(e)) &&
            (await F(e, t, n));
        })
      );
    }
    function A(e) {
      var t,
        n = e.toString();
      return (t = g.waitIfPending(n)) != null
        ? t
        : g.enqueue(n, function () {
            return o(
              "WAWebGroupRootKeyRecovery",
            ).reconcileLocalRootKeysWithServerState(e);
          });
    }
    async function F(e, t, n) {
      return (
        await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {}),
        await Promise.all(
          q(t).map(function (t) {
            var r = t.createdTimestampMs,
              a = t.keyId,
              i = t.rootKey;
            return o("WAWebGroupRootKeyStore").stageGroupRootKey({
              createdTs: W(r, 0, n),
              groupWid: e,
              keyId: a,
              now: n,
              rootKey: i,
            });
          }),
        ),
        o("WAWebGroupRootKeyRemovalFence").purgeGroupRootKeyDataIfRemoved(e)
      );
    }
    async function O(e, t, n, r, a) {
      var i = await o("WAWebGroupRootKeyStore").storeOlderGroupRootKey({
        createdTs: W(t.createdTimestampMs, a, n),
        groupWid: e,
        keyId: t.keyId,
        now: n,
        rootKey: t.rootKey,
        source: r,
      });
      return (
        i &&
          r === "admin_shared" &&
          o("WAWebGroupRootKeyRecovery").resolvePastKeyRequest(e, t.keyId),
        i
      );
    }
    async function B(e, t) {
      var n,
        a = await o("WAWebDBGroupsGroupMetadata")
          .getGroupMetadata(e)
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] could not read group creation time",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              null
            );
          }),
        i = ((n = a == null ? void 0 : a.creation) != null ? n : 0) * h;
      return Number.isSafeInteger(i) && i <= t ? i : 0;
    }
    function W(e, t, n) {
      return e != null && Number.isSafeInteger(e) && e > 0 && e >= t
        ? Math.min(e, n)
        : n;
    }
    function q(e) {
      var t = new Map();
      for (var n of e) t.has(n.keyId) || t.set(n.keyId, n);
      return Array.from(t.values());
    }
    ((l.ingestGroupRootKeys = y),
      (l.deleteGroupRootKeyDataAfterIngests = C),
      (l.stageBootstrapKeysForGroup = w),
      (l.reconcileStagedKeysUnlessBusy = A));
  },
  98,
);
