__d(
  "WAWebGroupRootKeyRecovery",
  [
    "WACryptoDependencies",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseEach",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebBackendErrors",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyCandidate",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyDistribution",
    "WAWebGroupRootKeyFeatures",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyJoinTelemetry",
    "WAWebGroupRootKeyMsgSend",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyRecipientEligibility",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyRecoveryWindows",
    "WAWebGroupRootKeyRemovalFence",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyServerState",
    "WAWebGroupRootKeyShareEntries",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebGroupRootKeyTelemetryWakeup",
    "WAWebLidMigrationUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["groupJid"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = 403,
      R = 404,
      L = 5,
      E = 2 * L,
      k = 1024,
      I = 60 * 1e3,
      T = Math.pow(2, 31) - 1,
      D = new (o("WAPromiseQueue").PromiseQueueMap)(),
      x = new Map(),
      $ = 1e3,
      P = 32;
    function N(e, t, n) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        n === void 0 &&
          (n = function () {
            return Promise.resolve(!0);
          }),
        D.enqueue(e.toString(), async function () {
          t() &&
            (await n()) &&
            (await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(e, t));
        })
      );
    }
    function M(e) {
      return e - o("WATimeUtils").getClockSkew() * 1e3;
    }
    async function w(e, t, n, a) {
      n === void 0 && (n = Date.now());
      try {
        await D.enqueue(e.toString(), function () {
          return q(e, t, n, a);
        });
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] root key request failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-request-failed", { sampling: 0.01 });
      }
    }
    async function A(t) {
      if (
        (t === void 0 && (t = Date.now()),
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        return null;
      var n = await o("WAWebGroupRootKeyStore").getAllGroupRootKeyStates();
      for (var a of n) {
        var i = a.groupJid,
          l = a.pendingFirstShare;
        l != null &&
          o("WAWebGroupRootKeyDistribution").retryPublishedFirstShare(
            o("WAWebWidFactory").createWid(i),
          );
      }
      var s = new Set(
        await o("WAWebGroupRootKeyStore").getGroupsWithStagedRootKeys(),
      );
      await o("WAPromiseEach").promiseEach(
        n.filter(function (e) {
          return e.serverKeyId == null || s.has(e.groupJid);
        }),
        function (e) {
          return se(o("WAWebWidFactory").createWid(e.groupJid));
        },
      );
      var c = n
          .filter(function (e) {
            return e.serverKeyId != null;
          })
          .map(function (e) {
            return e.groupJid;
          }),
        d = Date.now();
      return (
        await o("WAPromiseEach").promiseEach(c, async function (e) {
          try {
            var n = o("WAWebWidFactory").createWid(e);
            (await w(n, "server_state", t + Date.now() - d), await ge(n));
            var a = await Z(n);
            await o("WAPromiseEach").promiseEach(Array.from(a), function (e) {
              return V(n, e, t + Date.now() - d, { retryOnly: !0 });
            });
          } catch (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] skipped a group in the key sweep",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-sweep-group-failed", {
                sampling: 0.01,
              });
          }
        }),
        F(
          (await o("WAWebGroupRootKeyStore").getAllGroupRootKeyStates()).map(
            function (t) {
              var n = t.groupJid,
                r = babelHelpers.objectWithoutPropertiesLoose(t, e);
              return r;
            },
          ),
          M(t),
        )
      );
    }
    function F(e, t) {
      var n = e.flatMap(function (e) {
        var n = ve(e);
        return e.serverKeyId != null &&
          e.lastRecoveryRequestKeyId !== e.serverKeyId &&
          e.highestVerifiedKeyId !== e.serverKeyId &&
          n > t
          ? [n]
          : [];
      });
      return n.length > 0 ? Math.min.apply(Math, n) : null;
    }
    var O = new Map();
    function B(e, t, n) {
      var r = e.toString();
      if (!(o("WAWebRuntimeEnvironmentUtils").isServiceWorker() || O.has(r))) {
        var a = Math.min(ve(t) - n, T),
          i = self.setTimeout(function () {
            (O.delete(r), w(e, "server_state"));
          }, a);
        O.set(r, function () {
          return self.clearTimeout(i);
        });
      }
    }
    async function W(e) {
      if (
        (e === void 0 && (e = Date.now()),
        !o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled())
      )
        return !0;
      var t = o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(e),
        n = await o("WAWebGroupRootKeyStore").getAllGroupRootKeyStates(),
        a = !0;
      return (
        await o("WAPromiseEach").promiseEach(n, async function (e) {
          var n = e.joinStartedTs != null || e.joinFirstShareTs != null;
          if (!(!n && e.recoveryStartedTs == null))
            try {
              var i = o("WAWebWidFactory").createWid(e.groupJid),
                l =
                  !n ||
                  (await o("WAWebGroupRootKeyJoinTelemetry").logDueJoinReceipt(
                    i,
                    t(),
                  )),
                s =
                  e.recoveryStartedTs == null ||
                  (await o(
                    "WAWebGroupRootKeyRecoveryTelemetry",
                  ).logDueRecoveryCheckpoints(i, t()));
              (!l || !s) && (a = !1);
            } catch (e) {
              ((a = !1),
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[group-root-key] skipped a group in the telemetry catch-up",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-root-key-telemetry-catch-up-failed", {
                    sampling: 0.01,
                  }));
            }
        }),
        a
      );
    }
    async function q(e, t, n, r) {
      var a,
        i,
        l = M(n);
      if (
        !(
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          !o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore() ||
          o("WAWebRuntimeEnvironmentUtils").isServiceWorker()
        )
      ) {
        var s = await le(e);
        if (s != null) {
          var u = s.serverKeyId,
            c = s.state,
            d = ye(c);
          if (d == null && !Ce(c, u, t, l)) {
            t === "server_state" && !be(c, l) && B(e, c, l);
            return;
          }
          var m = await he(e);
          if (m != null) {
            var p =
              m.isMeAdmin &&
              (a =
                (i = c.recoveryMembership) == null ? void 0 : i.promotedAtMs) !=
                null
                ? a
                : null;
            (!(m.isMeAdmin && d != null) && !Ce(c, u, t, l)) ||
              (await ie(e, c, u, t, l, n), await U(e, u, c, m, p, l, r));
          }
        }
      }
    }
    async function U(e, t, n, r, a, i, l) {
      var s = x.get(e);
      if (
        !(
          s != null &&
          s.keyId === t &&
          s.promotionTs === a &&
          i - s.atMs < o("WATimeUtils").MINUTE_MILLISECONDS
        )
      ) {
        var u = Re(n, t, i),
          c = new Set(
            u.map(function (e) {
              return e.account;
            }),
          ),
          m = await Le(e, r, c),
          p = n.lastRecoveryRequestKeyId === t,
          _ = ke(r, c, m, p);
        _.length !== 0 &&
          (x.set(e, { atMs: i, keyId: t, promotionTs: a }),
          await ae(
            e,
            t,
            _,
            async function (n) {
              x.delete(e);
              var r = Math.max(i, o("WATimeUtils").unixTimeMs());
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] asked ",
                    " members for key ",
                    " in ",
                    "",
                  ])),
                n.length,
                t,
                e.toLogString(),
              );
              var l = new Map(
                u.map(function (e) {
                  return [e.account, e.atMs];
                }),
              );
              for (var s of n) {
                var c = Ee(s);
                (l.delete(c), l.set(c, r));
              }
              await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
                lastRecoveryRequestKeyId: t,
                lastRecoveryRequestTs: r,
                recoveryRequestRecipients: {
                  keyId: t,
                  asked: Array.from(l, function (e) {
                    var t = e[0],
                      n = e[1];
                    return { account: t, atMs: n };
                  }).slice(-k),
                  promotionTs: a,
                },
              });
            },
            l,
          ));
      }
    }
    async function V(e, t, n, a) {
      n === void 0 && (n = Date.now());
      try {
        await D.enqueue(e.toString(), function () {
          return H(e, t, n, (a == null ? void 0 : a.retryOnly) === !0);
        });
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] past key request failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-past-key-request-failed", {
            sampling: 0.01,
          });
      }
    }
    async function H(e, t, n, a) {
      if (j()) {
        if (
          await o("WAWebGroupRootKeyStore").isGroupRootKeyIdExpired(e, t, n)
        ) {
          await ne(e, t);
          return;
        }
        var i = await Q(e, t, n);
        if (i == null) {
          await ne(e, t);
          return;
        }
        var l = await o("WAWebGroupRootKeyParticipants")
          .getGroupMembers(e)
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] could not read the roster for older-key recovery",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              null
            );
          });
        if (
          !(
            (l == null ? void 0 : l.isMeParticipant) === !1 ||
            (await o(
              "WAWebGroupRootKeyCompanionRestriction",
            ).isGroupRestrictedForCompanions(e))
          )
        ) {
          var s = await Y(e, t, i, a, n);
          s != null &&
            l != null &&
            (await G(
              e,
              t,
              babelHelpers.extends({}, l, {
                others: l.others.filter(
                  o("WAWebGroupRootKeyRecipientEligibility")
                    .isEligibleRootKeyRecipient,
                ),
                otherAdmins: l.otherAdmins.filter(
                  o("WAWebGroupRootKeyRecipientEligibility")
                    .isEligibleRootKeyRecipient,
                ),
              }),
              s,
              n,
            ));
        }
      }
    }
    async function G(e, t, n, r, a) {
      var i;
      if (
        !(
          r.stopped ||
          (await z(e, t, n, r, a)) ||
          a - ((i = r.lastAttemptTs) != null ? i : -1 / 0) <
            o("WAWebGroupRootKeyGatingUtils").getRequestThrottleMs()
        )
      ) {
        var l = await X(e, n, r, a);
        l.length !== 0 && ((r.lastAttemptTs = a), await K(e, t, r, l, a));
      }
    }
    async function z(e, t, n, r, a) {
      var i = r.adminsOnly ? n.otherAdmins : n.others,
        l = o("WAWebGroupRootKeyRecoveryWindows").getRecipientWindowMs(),
        s = i.filter(function (e) {
          var t = r.asked.get(Ee(e));
          return t == null || a - t < l;
        });
      return r.firstAcceptedTs == null ||
        !(await o(
          "WAWebGroupRootKeyRecipientEligibility",
        ).hasNoEligibleRootKeyPeer(s))
        ? !1
        : ((r.stopped = !0),
          await J(e, t, r),
          r.adminsOnly &&
            o(
              "WAWebGroupRootKeyRecoveryTelemetry",
            ).logPastKeyRecoveryAdminsUnanswered(e, t),
          !0);
    }
    function j() {
      return (
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
        o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore() &&
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker()
      );
    }
    async function K(e, t, n, r, a) {
      var i = n.asked,
        l = n.unreachable,
        s = [],
        u = !1,
        c = await o("WAWebGroupRootKeyMsgSend").sendGroupRootKeyProtocolMsg({
          groupWid: e,
          maxRecipients: L,
          onAccepted: function (t) {
            s = t;
          },
          onLocalFailure: function () {
            u = !0;
          },
          protocolMessage: {
            type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .GROUP_ROOT_KEY_REQUEST,
            groupRootKeyRequest: { keyId: String(t) },
          },
          recipients: r,
          retryPayload: { kind: "request", keyId: t, adminsOnly: n.adminsOnly },
        });
      if (!u) {
        var d = new Set(s.map(Ee));
        r.map(Ee)
          .filter(function (e) {
            return !d.has(e);
          })
          .forEach(function (e) {
            return l.set(e, a);
          });
      }
      if (c === !0) {
        var m;
        ((m = n.firstAcceptedTs) != null || (n.firstAcceptedTs = a),
          s.forEach(function (e) {
            return i.set(Ee(e), a);
          }),
          await J(e, t, n),
          o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] asked ",
                " participants for past key ",
                " in ",
                "",
              ])),
            s.length,
            t,
            e.toLogString(),
          ));
      }
    }
    async function Q(e, t, n) {
      return (await oe(e, t))
        ? (await o("WAWebGroupRootKeyStore").getUnexpiredGroupRootKey(
            e,
            t,
            n,
          )) == null
          ? !1
          : (await o("WAWebGroupRootKeyStore").isMemberSourcedGroupRootKey(
                e,
                t,
                n,
              ))
            ? !0
            : null
        : null;
    }
    async function X(e, t, n, r) {
      var a = n.adminsOnly,
        i = n.asked,
        l = n.unreachable,
        s = a ? t.otherAdmins : t.others,
        u = new Set(i.keys()),
        c = function (t) {
          var e;
          return (
            r - ((e = l.get(Ee(t))) != null ? e : -1 / 0) >=
            o("WAWebGroupRootKeyGatingUtils").getRequestThrottleMs()
          );
        },
        d = o("WAWebGroupRootKeyRecoveryWindows").getRecipientWindowMs(),
        m = new Set(
          Array.from(i)
            .filter(function (e) {
              var t = e[1];
              return r - t < d;
            })
            .map(function (e) {
              var t = e[0];
              return t;
            }),
        ),
        p = function (t) {
          return c(t) && !m.has(Ee(t));
        },
        _ = babelHelpers.extends({}, t, {
          others: s.filter(p),
          otherAdmins: t.otherAdmins.filter(p),
        }),
        f = _.others.filter(function (e) {
          return !u.has(Ee(e));
        });
      if (
        f.length === 0 ||
        (f.length !== _.others.length &&
          (await o(
            "WAWebGroupRootKeyRecipientEligibility",
          ).hasNoEligibleRootKeyPeer(f)))
      )
        return [];
      var g = await Le(e, _, m);
      return ke(_, u, g, !1);
    }
    async function Y(e, t, n, r, a) {
      var i,
        l,
        s,
        u,
        c,
        d,
        m = re(e, t),
        p = o("WAWebGroupRootKeyStore").pastKeyRequests.get(m);
      if (p != null && p.adminsOnly === n)
        return (p.needsInitialSave && (await J(e, t, p)), p);
      var _ =
          (i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
            null || (i = i.pastKeyRecovery) == null
            ? void 0
            : i.find(function (e) {
                return e.keyId === t;
              }),
        f = p != null ? p : _,
        g = f != null && f.adminsOnly !== n;
      if (r && (f == null || g)) return null;
      var h = {
        adminsOnly: n,
        asked:
          (l = p == null ? void 0 : p.asked) != null
            ? l
            : new Map(
                _ == null
                  ? void 0
                  : _.asked.map(function (e) {
                      var t = e.account,
                        n = e.atMs;
                      return [t, n];
                    }),
              ),
        firstAcceptedTs:
          (s = f == null ? void 0 : f.firstAcceptedTs) != null ? s : null,
        firstAttemptTs:
          (u =
            (c = f == null ? void 0 : f.firstAttemptTs) != null
              ? c
              : f == null
                ? void 0
                : f.firstAcceptedTs) != null
            ? u
            : a,
        lastAttemptTs:
          (d = f == null ? void 0 : f.lastAttemptTs) != null ? d : null,
        needsInitialSave: f == null || g,
        stopped: !g && (f == null ? void 0 : f.stopped) === !0,
        unreachable: new Map(),
      };
      return (
        o("WAWebGroupRootKeyStore").pastKeyRequests.set(m, h),
        h.needsInitialSave && (await J(e, t, h)),
        h
      );
    }
    async function J(e, t, n) {
      var r,
        a,
        i = n.adminsOnly,
        l = n.asked,
        s = n.firstAcceptedTs,
        u = n.firstAttemptTs,
        c = n.lastAttemptTs,
        d = n.stopped,
        m =
          (r =
            (a = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
            null
              ? void 0
              : a.pastKeyRecovery) != null
            ? r
            : [];
      if (o("WAWebGroupRootKeyStore").pastKeyRequests.get(re(e, t)) === n) {
        var p = {
            keyId: t,
            adminsOnly: i,
            firstAcceptedTs: s,
            firstAttemptTs: u,
            lastAttemptTs: c,
            stopped: d,
            asked: Array.from(l, function (e) {
              var t = e[0],
                n = e[1];
              return { account: t, atMs: n };
            }).slice(-k),
          },
          _ = await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            {
              pastKeyRecovery: []
                .concat(
                  m.filter(function (e) {
                    return e.keyId !== t;
                  }),
                  [p],
                )
                .slice(-P),
            },
          );
        _ && (n.needsInitialSave = !1);
      }
    }
    async function Z(e) {
      var t,
        n,
        r =
          (t =
            (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
            null
              ? void 0
              : n.pastKeyRecovery) != null
            ? t
            : [],
        a = new Map(
          r
            .filter(function (e) {
              return e.stopped !== !0;
            })
            .map(function (e) {
              var t = e.firstAcceptedTs,
                n = e.keyId;
              return [n, t != null ? t : 1 / 0];
            }),
        ),
        i = e.toString() + ":";
      return (
        o("WAWebGroupRootKeyStore").pastKeyRequests.forEach(function (e, t) {
          if (t.startsWith(i)) {
            var n = Number(t.slice(i.length));
            if (e.stopped) a.delete(n);
            else {
              var r;
              a.set(n, (r = e.firstAcceptedTs) != null ? r : 1 / 0);
            }
          }
        }),
        new Set(
          Array.from(a)
            .sort(function (e, t) {
              return t[1] - e[1];
            })
            .map(function (e) {
              var t = e[0];
              return t;
            }),
        )
      );
    }
    async function ee(e, t) {
      var n,
        r,
        a = o("WAWebGroupRootKeyStore").pastKeyRequests.get(re(e, t));
      if (a != null) return a.firstAttemptTs;
      var i =
        (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
          null || (n = n.pastKeyRecovery) == null
          ? void 0
          : n.find(function (e) {
              return e.keyId === t;
            });
      return (r = i == null ? void 0 : i.firstAttemptTs) != null
        ? r
        : i == null
          ? void 0
          : i.firstAcceptedTs;
    }
    function te(e, t) {
      (o("WAWebGroupRootKeyStore").pastKeyRequests.delete(re(e, t)),
        D.enqueue(e.toString(), function () {
          return ne(e, t);
        }).catch(function (e) {
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to clear older-key recovery state",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-past-recovery-clear-failed");
        }));
    }
    async function ne(e, t) {
      var n, r;
      o("WAWebGroupRootKeyStore").pastKeyRequests.delete(re(e, t));
      var a =
        (n =
          (r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
          null
            ? void 0
            : r.pastKeyRecovery) != null
          ? n
          : [];
      a.some(function (e) {
        return e.keyId === t;
      }) &&
        (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(e, {
          pastKeyRecovery: a.filter(function (e) {
            return e.keyId !== t;
          }),
        }));
    }
    function re(e, t) {
      return e.toString() + ":" + t;
    }
    async function oe(e, t) {
      var n,
        r =
          (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
          null
            ? void 0
            : n.serverKeyId;
      return r != null && t < r;
    }
    async function ae(e, t, n, r, a) {
      var i = !1,
        l = [],
        s = await o("WAWebGroupRootKeyMsgSend")
          .sendGroupRootKeyProtocolMsg({
            groupWid: e,
            maxRecipients: L,
            onAccepted: function (t) {
              l = t;
            },
            onDispatch: function () {
              ((i = !0),
                o("WAWebGroupRootKeyRecoveryTelemetry").noteRootKeyRequestSent(
                  e,
                  t,
                  Date.now(),
                  a,
                ));
            },
            protocolMessage: {
              type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .GROUP_ROOT_KEY_REQUEST,
              groupRootKeyRequest: { keyId: String(t) },
            },
            recipients: n,
            retryPayload: { kind: "request", keyId: t },
          })
          .catch(async function (n) {
            throw (
              await o(
                "WAWebGroupRootKeyRecoveryTelemetry",
              ).noteRootKeyRequestEnded(e, t, i ? !1 : null, Date.now()),
              n
            );
          }),
        u = Date.now();
      try {
        s === !0 && (await r(l));
      } finally {
        await o("WAWebGroupRootKeyRecoveryTelemetry").noteRootKeyRequestEnded(
          e,
          t,
          s,
          u,
          l.length,
        );
      }
    }
    async function ie(e, t, n, r, a, i) {
      if (r === "needed_now")
        await o(
          "WAWebGroupRootKeyRecoveryTelemetry",
        ).startRootKeyRecoveryEpisode(e, n, "unknown", i);
      else if (be(t, a)) {
        var l = t.joinStartedTs != null ? "new_join" : "new_key_generation";
        await o(
          "WAWebGroupRootKeyRecoveryTelemetry",
        ).startRootKeyRecoveryEpisode(e, n, l, i);
      }
    }
    async function le(e) {
      var t = await Promise.all([
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
        ]),
        n = t[0],
        r = t[1],
        a = n == null ? void 0 : n.serverKeyId;
      return n == null ||
        a == null ||
        (r == null ? void 0 : r.keyId) === a ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e)) ||
        (await o("WAWebGroupRootKeyCandidate").adoptPublishedCandidate(e)) ||
        (await fe(e, a, n))
        ? null
        : { serverKeyId: a, state: n };
    }
    async function se(e) {
      try {
        var t = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e),
          n = await Promise.all([
            ue(e),
            o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          ]),
          a = n[0],
          i = n[1],
          l = a == null ? void 0 : a.serverKeyId;
        if (
          a == null ||
          l == null ||
          (await o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e))
        )
          return;
        var s = await ce(e, a, Date.now(), t),
          u = s.installedKeyId;
        if (u != null || (i == null ? void 0 : i.keyId) === l) return;
        await fe(e, l, a, t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to restore a held key",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-held-restore-failed", { sampling: 0.01 });
      }
    }
    async function ue(e) {
      var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        n =
          (await o("WAWebGroupRootKeyStore").getStagedGroupRootKeys(e)).length >
          0;
      if (
        ((t == null ? void 0 : t.serverKeyId) != null && !n) ||
        (!n &&
          (await o("WAWebGroupRootKeyStore").getGroupRootKeys(e)).length === 0)
      )
        return t;
      try {
        if (
          !(await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e))
        )
          return t;
      } catch (t) {
        if (
          t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          (t.statusCode === S || t.statusCode === R)
        )
          return (
            await o("WAWebGroupRootKeyStore").deleteStagedGroupRootKeys(e),
            null
          );
        throw t;
      }
      return o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
    }
    async function ce(e, t, n, r) {
      (n === void 0 && (n = Date.now()),
        r === void 0 && (r = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e)));
      var a = await o("WAWebGroupRootKeyStore").getStagedGroupRootKeys(e),
        i = t.serverKeyId;
      if (
        a.length === 0 ||
        i == null ||
        t.serverGroupPublicKey == null ||
        i < a[0].keyId
      )
        return { installedKeyId: null, stillStaged: a.length > 0 };
      var l = a.find(function (e) {
          return e.keyId === i;
        }),
        s = await me(e, l, t, r);
      if (s == null)
        return (
          o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) === r && pe(e, i, n),
          { installedKeyId: null, stillStaged: !0 }
        );
      var u = s.matches,
        c = s.state;
      if (c.serverKeyId !== i) return { installedKeyId: null, stillStaged: !0 };
      var d = await o("WAWebGroupRootKeyCandidate").runGroupRootKeyWrite(
        e,
        async function () {
          if (
            o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) !== r ||
            (l != null &&
              !u &&
              !(await o("WAWebGroupRootKeyStore").deleteUnverifiedGroupRootKey(
                e,
                l,
                c,
              )))
          )
            return null;
          var t = l != null && u && (await _e(e, l, c, n)),
            a = await o("WAWebGroupRootKeyStore").promoteStagedGroupRootKeys(
              e,
              i,
              n,
              u,
            );
          return { isInstalled: t, promoted: a };
        },
      );
      return (await o(
        "WAWebGroupRootKeyRemovalFence",
      ).purgeGroupRootKeyDataIfRemoved(e))
        ? { installedKeyId: null, stillStaged: !1 }
        : de(e, i, n, d, { matches: u, dropped: l != null && !u });
    }
    function de(e, t, n, r, a) {
      var i = a.dropped,
        l = a.matches;
      return r == null
        ? { installedKeyId: null, stillStaged: !0 }
        : (i &&
            o("WAWebGroupRootKeyTelemetry").logServerRecordCheck(e, "corrupt"),
          !r.isInstalled &&
            r.promoted > 0 &&
            o("WAWebGroupRootKeyFeatures").notifyPastRootKeyStored(e),
          r.isInstalled
            ? (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] made bootstrap key ",
                    " current in ",
                    "",
                  ])),
                t,
                e.toLogString(),
              ),
              o("WAWebGroupRootKeyFeatures").notifyCurrentRootKeyAvailable(e),
              o("WAWebGroupRootKeyRecoveryTelemetry").noteRootKeyInstalled(
                e,
                t,
              ),
              { installedKeyId: t, stillStaged: !1 })
            : (l ? w(e, "needed_now", n) : pe(e, t, n),
              { installedKeyId: null, stillStaged: !1 }));
    }
    async function me(e, t, n, r) {
      if (t == null) return { state: n, matches: !1 };
      if (
        await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
          t.rootKey,
          n.serverGroupPublicKey,
        )
      )
        return { state: n, matches: !0 };
      var a = await o("WAWebGroupRootKeyServerState").confirmServerGroupKey(
        e,
        n,
        r,
      );
      return a == null
        ? null
        : {
            state: a,
            matches: await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
              t.rootKey,
              a.serverGroupPublicKey,
            ),
          };
    }
    function pe(e, t, n) {
      o("WAWebGroupRootKeyRecoveryTelemetry")
        .noteRootKeyMissingAfterCompanionSetup(e, t)
        .finally(function () {
          return w(e, "needed_now", n);
        });
    }
    async function _e(e, t, n, r) {
      var a,
        i,
        l = t.createdTs,
        s = t.rootKey,
        u = n.serverKeyId,
        c = await Promise.all([
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        ]),
        d = c[0],
        m = c[1];
      return u == null ||
        m == null ||
        !o("WAWebGroupRootKeyStore").hasSameServerKeyMaterial(n, m) ||
        ((a = d == null ? void 0 : d.keyId) != null ? a : -1) >= u ||
        ((i = m.highestVerifiedKeyId) != null ? i : -1) > u
        ? !1
        : (await o("WAWebGroupRootKeyStore").storeCurrentGroupRootKey({
            groupWid: e,
            keyCreatedTs:
              m.serverKeyUpdateTime != null ? m.serverKeyUpdateTime * $ : l,
            keyId: u,
            now: r,
            rootKey: s,
          }),
          await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
            highestVerifiedKeyId: u,
          }),
          !0);
    }
    async function fe(e, t, n, r) {
      r === void 0 && (r = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e));
      var a = await o("WAWebGroupRootKeyStore").getGroupRootKey(e, t);
      if (a == null) return !1;
      var i = await me(e, a, n, r);
      if (i == null) return !1;
      var l = i.matches,
        s = i.state;
      if (s.serverKeyId !== t) return !0;
      if (!l)
        return (
          await o("WAWebGroupRootKeyCandidate").runGroupRootKeyWrite(
            e,
            async function () {
              o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) === r &&
                (await o("WAWebGroupRootKeyStore").deleteUnverifiedGroupRootKey(
                  e,
                  a,
                  s,
                )) &&
                o("WAWebGroupRootKeyTelemetry").logServerRecordCheck(
                  e,
                  "corrupt",
                );
            },
          ),
          !1
        );
      var u = await o("WAWebGroupRootKeyCandidate").runGroupRootKeyWrite(
        e,
        async function () {
          var n,
            i,
            l = await Promise.all([
              o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
              o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
            ]),
            u = l[0],
            c = l[1];
          if (
            o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) !== r ||
            c == null ||
            !o("WAWebGroupRootKeyStore").hasSameServerKeyMaterial(s, c) ||
            ((n = u == null ? void 0 : u.keyId) != null ? n : -1) >= t ||
            ((i = c.highestVerifiedKeyId) != null ? i : -1) > t
          )
            return !1;
          var d = c.serverKeyUpdateTime;
          return (
            await o("WAWebGroupRootKeyStore").storeCurrentGroupRootKey({
              keyCreatedTs: d != null ? d * $ : null,
              groupWid: e,
              keyId: t,
              now: Date.now(),
              rootKey: a.rootKey,
            }),
            await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
              highestVerifiedKeyId: t,
            }),
            !0
          );
        },
      );
      return (
        !u ||
          (await o(
            "WAWebGroupRootKeyRemovalFence",
          ).purgeGroupRootKeyDataIfRemoved(e)) ||
          (o("WAWebGroupRootKeyRecoveryTelemetry").noteRootKeyInstalled(e, t),
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] made held key ",
                " current again in ",
                "",
              ])),
            t,
            e.toLogString(),
          ),
          o("WAWebGroupRootKeyFeatures").notifyCurrentRootKeyAvailable(e)),
        !0
      );
    }
    async function ge(e) {
      var t = await Promise.all([
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
        ]),
        n = t[0],
        r = t[1];
      r != null &&
        r.keyId === (n == null ? void 0 : n.serverKeyId) &&
        o("WAWebGroupRootKeyFeatures").notifyCurrentRootKeyAvailable(e);
    }
    async function he(e) {
      var t = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      return t == null ||
        !t.isMeParticipant ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e))
        ? null
        : t;
    }
    function ye(e) {
      var t,
        n,
        r = (t = e.recoveryMembership) == null ? void 0 : t.promotedAtMs;
      if (
        r == null ||
        ((n = e.recoveryRequestRecipients) == null ? void 0 : n.promotionTs) ===
          r
      )
        return null;
      var o = e.serverKeyUpdateTime;
      return o != null && o * 1e3 > r ? null : r;
    }
    function Ce(e, t, n, r) {
      return (n !== "server_state" || be(e, r)) && !Se(e, t, r);
    }
    function be(e, t) {
      return t >= ve(e);
    }
    function ve(e) {
      var t,
        n,
        r,
        a = e.serverKeyUpdateTime,
        i = a != null ? a * 1e3 : (t = e.serverKeyFirstSeenTs) != null ? t : 0,
        l =
          (n = (r = e.recoveryMembership) == null ? void 0 : r.joinedAtMs) !=
          null
            ? n
            : 0;
      return (
        Math.max(l, i) +
        o("WAWebGroupRootKeyGatingUtils").getRequestInitialDelayMs()
      );
    }
    function Se(e, t, n) {
      var r;
      return (
        e.lastRecoveryRequestKeyId === t &&
        n - ((r = e.lastRecoveryRequestTs) != null ? r : 0) <
          o("WAWebGroupRootKeyGatingUtils").getRequestThrottleMs()
      );
    }
    function Re(e, t, n) {
      var r = e.recoveryRequestRecipients,
        a = o("WAWebGroupRootKeyRecoveryWindows").getRecipientWindowMs();
      return r != null && r.keyId === t
        ? r.asked.filter(function (e) {
            return n - e.atMs < a;
          })
        : [];
    }
    async function Le(e, t, n) {
      var r = await o("WAWebGroupRootKeyParticipants").getLatestMessageSender(
        e,
      );
      return r != null
        ? t.others.find(function (e) {
            return We([e], r) && !n.has(Ee(e));
          })
        : null;
    }
    function Ee(e) {
      var t,
        n = o("WAWebWidFactory").asUserWidOrThrow(e);
      return o("WAWebWidToJid").widToUserJid(
        (t = o("WAWebLidMigrationUtils").toUserLid(n)) != null ? t : n,
      );
    }
    function ke(e, t, n, r) {
      var o = function (t) {
          return n == null || !We([n], t);
        },
        a = Ue(e.otherAdmins.filter(o)),
        i = Ue(
          e.others.filter(function (t) {
            return o(t) && !We(e.otherAdmins, t);
          }),
        ),
        l = [].concat(a, i),
        s = function (n) {
          return t.has(Ee(n));
        },
        u = [].concat(
          n != null ? [n] : [],
          l.filter(function (e) {
            return !s(e);
          }),
          l.filter(s),
        ),
        c = u.slice(0, L);
      if (
        r &&
        c.length === L &&
        c.every(function (t) {
          return We(e.otherAdmins, t);
        })
      ) {
        var d,
          m =
            (d = i.find(function (e) {
              return !s(e);
            })) != null
              ? d
              : i[0];
        m != null && (u.splice(u.indexOf(m), 1), u.splice(L - 1, 0, m));
      }
      if (u.length <= E) return u;
      var p = u.slice(L),
        _ = new Set(Ue(p).slice(0, L));
      return [].concat(
        u.slice(0, L),
        p.filter(function (e) {
          return _.has(e);
        }),
      );
    }
    async function Ie(e) {
      return (
        (await o("WAWebGroupRootKeyParticipants").getGroupMembers(e)) != null
      );
    }
    async function Te(e) {
      var t = e.groupWid,
        n = e.isOffline,
        a = e.keyId,
        i = e.receivedAtMs,
        l = e.requester,
        s = e.sentAtMs,
        u = e.shareReason,
        c = u === void 0 ? "recovery_request" : u,
        d = e.now,
        m = d === void 0 ? o("WATimeUtils").unixTimeMs() : d;
      if (
        !o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore() ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(t))
      )
        return !1;
      var p = await o("WAWebGroupRootKeyParticipants").getGroupMembers(t);
      if (p == null) return !0;
      if (
        !p.isMeParticipant ||
        m - s >
          o("WAWebGroupRootKeyRecoveryWindows").getOfflineResponseWindowMs() ||
        (n && !we(t, l, a, s, i))
      )
        return !1;
      if (De())
        return (
          xe({
            groupWid: t,
            isOffline: n,
            keyId: a,
            requester: l,
            sentAtMs: s,
            shareReason: c,
          }),
          !1
        );
      var _ =
        c === "group_join" &&
        !p.isMeAdmin &&
        p.others.length + 1 >
          o("WAWebGroupRootKeyRecoveryWindows").getJoinResponderMaxGroupSize();
      return _
        ? (n ||
            o("WAPromiseDelays")
              .delayMs(qe())
              .then(function () {
                return Be(t, l, a, c);
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "[group-root-key] failed to answer a key request after the delay",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-root-key-delayed-answer-failed", {
                    sampling: 0.01,
                  });
              }),
          !1)
        : (await Be(t, l, a, c), !1);
    }
    function De() {
      return (
        o("WAWebGroupRootKeyGatingUtils").isKeyHistoryShareEnabled() &&
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        !o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd()
      );
    }
    async function xe(e) {
      var t = e.groupWid,
        n = e.isOffline,
        a = e.keyId,
        i = e.requester,
        l = e.sentAtMs,
        s = e.shareReason;
      try {
        var u = await o(
          "WAWebGroupRootKeyDistribution",
        ).waitForRootKeyShareRole();
        if (
          o("WATimeUtils").unixTimeMs() - l >
            o(
              "WAWebGroupRootKeyRecoveryWindows",
            ).getOfflineResponseWindowMs() ||
          (n && $e.get(Me(t, i, a)) !== l)
        )
          return;
        var c = await o("WAWebGroupRootKeyParticipants").getGroupMembers(t);
        if (c == null || !c.isMeParticipant || !We(c.others, i)) return;
        if (
          s === "group_join" &&
          !c.isMeAdmin &&
          c.others.length + 1 >
            o("WAWebGroupRootKeyRecoveryWindows").getJoinResponderMaxGroupSize()
        ) {
          if (n) return;
          await o("WAPromiseDelays").delayMs(qe());
        }
        await Be(t, i, a, s, u ? void 0 : "none");
      } catch (e) {
        o("WALogger")
          .ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to answer a key request after offline delivery",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-offline-answer-failed", { sampling: 0.01 });
      }
    }
    var $e = new Map(),
      Pe = new Map();
    function Ne() {
      (x.clear(),
        $e.clear(),
        Pe.clear(),
        O.forEach(function (e) {
          return e();
        }),
        O.clear(),
        o("WAWebGroupRootKeyStore").pastKeyRequests.clear());
    }
    function Me(e, t, n) {
      return (
        e.toString() + ":" + t.toString() + ":" + (n != null ? n : "current")
      );
    }
    function we(e, t, n, r, o) {
      var a = Me(e, t, n),
        i = $e.get(a);
      return i != null && i > r
        ? !1
        : (Oe(
            $e,
            function (e) {
              return e;
            },
            o,
          ),
          $e.set(a, r),
          !0);
    }
    function Ae(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = Pe.get(e);
      return (
        r != null &&
        n - r.ts <
          o("WAWebGroupRootKeyRecoveryWindows").getResponderDedupeMs() &&
        t.every(function (e) {
          return r.keyIds.has(e);
        })
      );
    }
    function Fe(e, t, n) {
      (n === void 0 && (n = Date.now()),
        Oe(
          Pe,
          function (e) {
            return e.ts;
          },
          n,
        ),
        Pe.set(e, { keyIds: new Set(t), ts: n }));
    }
    function Oe(e, t, n) {
      var r = o(
        "WAWebGroupRootKeyRecoveryWindows",
      ).getOfflineResponseWindowMs();
      e.forEach(function (o, a) {
        n - t(o) > r && e.delete(a);
      });
    }
    async function Be(e, t, n, r, a) {
      var i = await Promise.all([
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          o("WAWebGroupRootKeyParticipants").getGroupMembers(e),
        ]),
        l = i[0],
        s = i[1],
        u = i[2],
        c =
          u == null
            ? void 0
            : u.others.find(function (e) {
                return We([e], t);
              });
      if (
        !(
          s == null ||
          (l == null ? void 0 : l.serverKeyId) !== s.keyId ||
          (n != null && n > s.keyId) ||
          (u == null ? void 0 : u.isMeParticipant) !== !0 ||
          c == null ||
          (await o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e))
        )
      ) {
        var d = Me(e, t, n),
          m = o("WAWebGroupRootKeyGatingUtils").isKeyHistoryShareEnabled()
            ? a != null
              ? a
              : "trusted"
            : "none",
          p = await o("WAWebGroupRootKeyShareEntries").getShareKeyEntries(
            e,
            s,
            m,
            n,
          ),
          _ = p.map(function (e) {
            return Number(e.keyId);
          });
        if (!Ae(d, _)) {
          var f = await o("WAWebGroupRootKeyDistribution").sendRootKeyShare(
            e,
            p,
            [o("WAWebWidFactory").asUserWidOrThrow(c)],
            r,
            m,
            n,
          );
          f === !0 &&
            (Fe(d, _),
            o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] answered a request for key ",
                  " in ",
                  "",
                ])),
              s.keyId,
              e.toLogString(),
            ));
        }
      }
    }
    function We(e, t) {
      var n = o("WAWebLidMigrationUtils").toUserLid(
        o("WAWebWidFactory").asUserWidOrThrow(t),
      );
      return e.some(function (e) {
        var r = o("WAWebLidMigrationUtils").toUserLid(
          o("WAWebWidFactory").asUserWidOrThrow(e),
        );
        return (
          (e.user === t.user && e.server === t.server) ||
          (n != null && n.user === (r == null ? void 0 : r.user))
        );
      });
    }
    function qe() {
      return (
        o("WACryptoDependencies")
          .getCrypto()
          .getRandomValues(new Uint32Array(1))[0] %
        (I + 1)
      );
    }
    function Ue(e) {
      for (var t = [].concat(e), n = t.length - 1; n > 0; n--) {
        var r =
            o("WACryptoDependencies")
              .getCrypto()
              .getRandomValues(new Uint32Array(1))[0] %
            (n + 1),
          a = t[n];
        ((t[n] = t[r]), (t[r] = a));
      }
      return t;
    }
    ((l.deleteGroupRootKeyDataAfterRequests = N),
      (l.toRootKeyRequestTime = M),
      (l.maybeRequestMissingRootKey = w),
      (l.sweepMissingRootKeys = A),
      (l.logDueGroupRootKeyTelemetry = W),
      (l.requestPastRootKey = V),
      (l.getOutstandingPastKeyIds = Z),
      (l.getPastKeyRequestTs = ee),
      (l.resolvePastKeyRequest = te),
      (l.reconcileLocalRootKeysWithServerState = se),
      (l.reconcileStagedBootstrapKeys = ce),
      (l.isGroupMemberListKnown = Ie),
      (l.respondToRootKeyRequest = Te),
      (l.resetRootKeyRequestSession = Ne));
  },
  98,
);
