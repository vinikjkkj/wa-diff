__d(
  "WAWebGroupRootKeyRetryStore",
  [
    "WACryptoSha256",
    "WATimeUtils",
    "WAWebModelStorageUtils",
    "WAWebSchemaGroupRootKeyState",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 60 * o("WATimeUtils").DAY_MILLISECONDS,
      s = 256;
    async function u(e, t, n) {
      var r = await Promise.all(
        Array.from(n, async function (e) {
          var t = e[0],
            n = e[1];
          return {
            deviceJid: o("WAWebWidToJid").widToDeviceJid(t),
            identityHash: await y(n),
          };
        }),
      );
      if (r.length !== 0) {
        var a = {
          stanzaId: e.id,
          msgKey: String(e),
          sentAtMs: Date.now(),
          payload: t,
          targets: r,
        };
        await C(o("WAWebWidToJid").widToGroupJid(e.remote), function (e) {
          return []
            .concat(
              e.filter(function (e) {
                return m(e);
              }),
              [a],
            )
            .slice(-s);
        });
      }
    }
    async function c(e, t) {
      var n,
        r,
        a = await o("WAWebSchemaGroupRootKeyState")
          .getGroupRootKeyStateTable()
          .get(o("WAWebWidToJid").widToGroupJid(e), !1);
      return (n =
        a == null || (r = a.protocolRetrySends) == null
          ? void 0
          : r.find(function (e) {
              return e.stanzaId === t;
            })) != null
        ? n
        : null;
    }
    async function d(e, t) {
      await C(o("WAWebWidToJid").widToGroupJid(e), function (e) {
        return e.filter(function (e) {
          return e.stanzaId !== t;
        });
      });
    }
    function m(t, n) {
      return (n === void 0 && (n = Date.now()), n - t.sentAtMs <= e);
    }
    function p(e) {
      var t = e.attempt,
        n = e.deviceJid,
        r = e.group,
        o = e.stanzaId;
      return f(r, o, n, function (e) {
        var n = e.pending;
        return n == null ||
          n.count !== t.count ||
          n.registrationId !== t.registrationId
          ? e
          : babelHelpers.extends({}, e, { pending: null });
      });
    }
    function _(e) {
      var t = e.attempt,
        n = e.completed,
        r = e.deviceJid,
        o = e.group,
        a = e.stanzaId;
      return f(o, a, r, function (e) {
        var r,
          o,
          a = e.pending;
        return ((r = e.lastCompletedCount) != null ? r : 0) >= t.count ||
          ((o = a == null ? void 0 : a.count) != null ? o : 0) > t.count ||
          (a != null &&
            a.count === t.count &&
            a.registrationId !== t.registrationId) ||
          ((n || t.sessionRepaired === !0) &&
            (a == null ? void 0 : a.count) !== t.count)
          ? e
          : babelHelpers.extends({}, e, {
              pending: n
                ? null
                : babelHelpers.extends(
                    {},
                    t,
                    {
                      needsFreshSession:
                        t.needsFreshSession === !0 ||
                        ((a == null ? void 0 : a.count) === t.count &&
                          (a == null ? void 0 : a.needsFreshSession) === !0),
                    },
                    (a == null ? void 0 : a.count) === t.count &&
                      (a == null ? void 0 : a.sessionRepaired) === !0
                      ? { sessionRepaired: !0 }
                      : {},
                  ),
              lastCompletedCount: n ? t.count : e.lastCompletedCount,
            });
      });
    }
    function f(e, t, n, r) {
      return C(o("WAWebWidToJid").widToGroupJid(e), function (e) {
        var o = e.find(function (e) {
            return e.stanzaId === t;
          }),
          a =
            o == null
              ? void 0
              : o.targets.find(function (e) {
                  return e.deviceJid === n;
                });
        if (o == null || a == null || !m(o)) return e;
        var i = r(a);
        return i === a
          ? e
          : e.map(function (e) {
              return e === o
                ? babelHelpers.extends({}, o, {
                    targets: o.targets.map(function (e) {
                      return e === a ? i : e;
                    }),
                  })
                : e;
            });
      });
    }
    async function g() {
      var e = await o("WAWebSchemaGroupRootKeyState")
        .getGroupRootKeyStateTable()
        .all({ shouldDecrypt: !1 });
      return e.flatMap(function (e) {
        var t = e.groupJid,
          n = e.protocolRetrySends;
        return (n != null ? n : [])
          .filter(function (e) {
            return m(e);
          })
          .flatMap(function (e) {
            return e.targets.flatMap(function (n) {
              var r = n.deviceJid,
                o = n.pending;
              return o != null
                ? [
                    {
                      groupJid: t,
                      stanzaId: e.stanzaId,
                      deviceJid: r,
                      attempt: o,
                    },
                  ]
                : [];
            });
          });
      });
    }
    async function h(e) {
      var t = await o("WAWebSchemaGroupRootKeyState")
        .getGroupRootKeyStateTable()
        .all({ shouldDecrypt: !1 });
      await Promise.all(
        t
          .filter(function (t) {
            var n;
            return (
              ((n = t.protocolRetrySends) == null
                ? void 0
                : n.some(function (t) {
                    return !m(t, e);
                  })) === !0
            );
          })
          .map(function (t) {
            return C(t.groupJid, function (t) {
              return t.filter(function (t) {
                return m(t, e);
              });
            });
          }),
      );
    }
    async function y(e) {
      return Array.from(
        new Uint8Array(await o("WACryptoSha256").sha256(e)),
        function (e) {
          return e.toString(16).padStart(2, "0");
        },
      ).join("");
    }
    function C(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key-state"],
          async function (n) {
            var r,
              o = n[0],
              a = await o.get(e, !1);
            if (a == null) return !1;
            var i = (r = a.protocolRetrySends) != null ? r : [],
              l = t(i);
            return l === i
              ? !1
              : (await o.merge(e, { protocolRetrySends: l }), !0);
          },
          "updateGroupRootKeyRetrySends",
        );
    }
    ((l.recordGroupRootKeySend = u),
      (l.readGroupRootKeySend = c),
      (l.discardGroupRootKeySend = d),
      (l.isRetrySendFresh = m),
      (l.clearGroupRootKeyRetryAttempt = p),
      (l.updateGroupRootKeyRetryAttempt = _),
      (l.readPendingGroupRootKeyRetries = g),
      (l.pruneGroupRootKeyRetrySends = h),
      (l.hashRetryIdentity = y));
  },
  98,
);
