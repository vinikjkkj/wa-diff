__d(
  "WAWebGroupRootKeyJoinTelemetry",
  [
    "WACryptoHmac",
    "WAEncodeString",
    "WAHex",
    "WALogger",
    "WAPromiseQueue",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebGroupRootKeyTelemetryWakeup",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 864e5,
      u = 300 * 1e3,
      c = 101,
      d = 8,
      m = [
        [0, "zero"],
        [1, "one"],
        [2, "two"],
        [5, "3_5"],
        [10, "6_10"],
        [25, "11_25"],
        [50, "26_50"],
        [100, "51_100"],
      ],
      p = {
        joinStartedTs: null,
        joinKeyId: null,
        joinFirstShareTs: null,
        joinShareCopies: null,
        joinSenderTags: null,
      },
      _ = new (o("WAPromiseQueue").PromiseQueueMap)();
    function f(e, t) {
      if (
        (t === void 0 && (t = Date.now()),
        !o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled())
      )
        return Promise.resolve();
      var n = o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(t);
      return S(e, async function () {
        var r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          a = E(r),
          i = (a == null ? void 0 : a.isOpen) === !0 ? a : null;
        if (
          !(i != null && !k(i, t)) &&
          !(i != null && !(await T(e, i, r, n, !1)))
        ) {
          var l =
            (a == null ? void 0 : a.isOpen) === !1 && !k(a, t)
              ? a.firstShareTs
              : null;
          if (l == null) {
            var c;
            (await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(
              e,
              babelHelpers.extends({}, p, {
                joinStartedTs: t,
                joinKeyId:
                  (c = r == null ? void 0 : r.serverKeyId) != null ? c : null,
              }),
            ),
              o("WAWebGroupRootKeyTelemetryWakeup").wakeGroupRootKeyTelemetryBy(
                t + s,
                n(),
              ));
            return;
          }
          (await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
            joinStartedTs: l,
          }),
            o("WAWebGroupRootKeyTelemetryWakeup").wakeGroupRootKeyTelemetryBy(
              l + u,
              n(),
            ));
        }
      });
    }
    function g(e, t) {
      var n = e == null ? void 0 : e.joinStartedTs;
      return (
        n != null &&
        (e == null ? void 0 : e.joinFirstShareTs) == null &&
        t - n < s
      );
    }
    function h(e) {
      return S(e.groupWid, function () {
        return b(
          e.groupWid,
          o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(e.now),
          e,
        );
      });
    }
    function y(e, t) {
      return (
        t === void 0 && (t = Date.now()),
        S(e, async function () {
          var n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
            r = E(n);
          if (!(r == null || !r.isOpen)) {
            var a = r.firstShareTs != null ? r : await D(e, r, n);
            a != null &&
              (await T(
                e,
                a,
                n,
                function () {
                  return t;
                },
                !1,
                !0,
              ));
          }
        })
      );
    }
    function C(e, t) {
      if (
        (t === void 0 && (t = Date.now()),
        !o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled())
      )
        return Promise.resolve(!0);
      var n = o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(t);
      return _.enqueue(e.toString(), function () {
        return b(e, n, null);
      }).then(
        function () {
          return !0;
        },
        function (e) {
          return (R(e), !1);
        },
      );
    }
    async function b(e, t, n) {
      var r,
        a =
          n != null
            ? Math.min((r = n.sentAtMs) != null ? r : n.now, n.now)
            : null,
        i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        l = E(i);
      if (l != null && k(l, t())) {
        var s = l.firstShareTs == null && a != null && a <= I(l);
        if (!l.isOpen)
          (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            p,
          ),
            (i = i != null ? babelHelpers.extends({}, i, p) : i),
            (l = null));
        else if (!s) {
          if (await T(e, l, i, t, (n == null ? void 0 : n.isNewKey) === !0))
            return;
          ((i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)),
            (l = E(i)));
        }
      }
      var u = n != null ? await v(n, l, t()) : null;
      if (
        !(
          u != null &&
          !(await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            u,
          ))
        )
      ) {
        var c = E(u == null ? i : babelHelpers.extends({}, i, u));
        c != null &&
          o("WAWebGroupRootKeyTelemetryWakeup").wakeGroupRootKeyTelemetryBy(
            I(c),
            t(),
          );
      }
    }
    async function v(e, t, n) {
      var r,
        o =
          (t == null ? void 0 : t.isOpen) === !0 || (t != null && !k(t, n))
            ? t
            : null;
      if ((o == null && !e.isJoinPlausible) || (o != null && !L(o, e.keyId)))
        return null;
      var a = await w(
        e,
        (r = o == null ? void 0 : o.startedTs) != null ? r : e.now,
      );
      return (o == null ? void 0 : o.firstShareTs) == null
        ? {
            joinKeyId: e.keyId,
            joinFirstShareTs: e.now,
            joinShareCopies: 1,
            joinSenderTags: [a],
          }
        : o.senderTags.length === 0
          ? { joinSenderTags: [a] }
          : {
              joinShareCopies: Math.min(o.countedShares + 1, c),
              joinSenderTags: A(o.senderTags, a),
            };
    }
    function S(e, t) {
      return o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled()
        ? _.enqueue(e.toString(), t).catch(R)
        : Promise.resolve();
    }
    function R(t) {
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] failed to record a join receipt",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("group-root-key-join-receipt-telemetry-failed", {
          sampling: 0.01,
        });
    }
    function L(e, t) {
      var n = e.countedShares,
        r = e.firstShareTs,
        o = e.keyId,
        a = e.senderTags,
        i = o == null || (r == null ? t >= o : t === o);
      return i && !(n >= c && a.length >= c);
    }
    function E(e) {
      var t,
        n,
        r = e == null ? void 0 : e.joinStartedTs,
        o = r != null ? r : e == null ? void 0 : e.joinFirstShareTs;
      return o == null
        ? null
        : {
            isOpen: r != null,
            startedTs: o,
            keyId: e == null ? void 0 : e.joinKeyId,
            firstShareTs: e == null ? void 0 : e.joinFirstShareTs,
            countedShares:
              (t = e == null ? void 0 : e.joinShareCopies) != null ? t : 0,
            senderTags:
              (n = e == null ? void 0 : e.joinSenderTags) != null ? n : [],
          };
    }
    function k(e, t) {
      return t >= I(e);
    }
    function I(e) {
      var t = e.firstShareTs,
        n = e.startedTs;
      return t != null ? t + u : n + s;
    }
    async function T(e, t, n, r, a, i) {
      i === void 0 && (i = !1);
      var l = t.firstShareTs == null && !a ? await $(e, t, n) : null,
        s = l != null && l.storedTs <= I(t),
        u = l != null && !s,
        c = l != null && s ? x(t, l) : t;
      if (!i && c !== t && !k(c, r()))
        return (
          (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            {
              joinKeyId: c.keyId,
              joinFirstShareTs: c.firstShareTs,
              joinShareCopies: c.countedShares,
            },
          )) &&
            o("WAWebGroupRootKeyTelemetryWakeup").wakeGroupRootKeyTelemetryBy(
              I(c),
              r(),
            ),
          !1
        );
      var d = c.firstShareTs,
        m = d != null || a || u || (await N(e, t, n)),
        _ = m
          ? await o("WAWebGroupRootKeyTelemetry").getGroupSizeBucket(e)
          : null;
      return (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
        e,
        p,
      ))
        ? (_ == null ||
            (P(e, c, _), d == null && !a && !u && (await M(e, t, n, r()))),
          !0)
        : !1;
    }
    async function D(e, t, n) {
      var r = await $(e, t, n);
      return r != null && r.storedTs <= I(t) ? x(t, r) : null;
    }
    function x(e, t) {
      var n = t.keyId,
        r = t.storedTs;
      return babelHelpers.extends({}, e, {
        keyId: n,
        firstShareTs: r,
        countedShares: Math.max(e.countedShares, 1),
      });
    }
    async function $(e, t, n) {
      var r,
        a = (r = t.keyId) != null ? r : n == null ? void 0 : n.serverKeyId,
        i = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      if (a == null || i == null || i.keyId < a) return null;
      var l = await o("WAWebGroupRootKeyStore").getGroupRootKeyStoredTs(
        e,
        i.keyId,
      );
      return l != null && l >= t.startedTs
        ? { keyId: i.keyId, storedTs: l }
        : null;
    }
    function P(e, t, n) {
      var r = t.countedShares,
        a = t.firstShareTs,
        i = t.senderTags,
        l = t.startedTs,
        u = a != null ? Math.min(a - l, s) : null;
      o("WAWebGroupRootKeyTelemetry").logLifecycleRow(e, n, {
        operation: "join_receipt",
        result: a != null ? "success" : "failure",
        failure_reason: a != null ? null : "timeout",
        operation_duration_bucket: null,
        share_reason: "group_join",
        sharer_count_bucket: F(a != null ? Math.max(i.length, 1) : i.length),
        share_copies_bucket: F(a != null ? Math.max(r, 1) : r),
        time_to_first_share_ms: u != null ? String(Math.max(u, 0)) : null,
      });
    }
    async function N(e, t, n) {
      var r,
        a,
        i,
        l = (r = t.keyId) != null ? r : n == null ? void 0 : n.serverKeyId;
      return (
        l != null &&
        ((a =
          (i = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e)) ==
          null
            ? void 0
            : i.keyId) != null
          ? a
          : -1) < l &&
        !(await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e))
      );
    }
    async function M(e, t, n, r) {
      var a,
        i = (a = t.keyId) != null ? a : n == null ? void 0 : n.serverKeyId;
      i != null &&
        (await o(
          "WAWebGroupRootKeyRecoveryTelemetry",
        ).startRootKeyRecoveryEpisode(e, i, "new_join", r));
    }
    async function w(e, t) {
      var n = e.rootKey,
        r = e.sender,
        a = await o("WACryptoHmac").hmacSha256(
          n,
          o("WAEncodeString").toUtf8(t + ":" + r.user + "@" + r.server),
          d,
        );
      return o("WAHex").toLowerCaseHex(new Uint8Array(a));
    }
    function A(e, t) {
      return e.includes(t) || e.length >= c ? [].concat(e) : [].concat(e, [t]);
    }
    function F(e) {
      var t, n;
      return (t =
        (n = m.find(function (t) {
          var n = t[0];
          return e <= n;
        })) == null
          ? void 0
          : n[1]) != null
        ? t
        : "101_plus";
    }
    ((l.startJoinReceiptWindow = f),
      (l.isAwaitingJoinShare = g),
      (l.recordJoinShare = h),
      (l.logJoinReceiptBeforeDelete = y),
      (l.logDueJoinReceipt = C));
  },
  98,
);
