__d(
  "WAWebAeaConsumerBackfill",
  [
    "WALogger",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaAdvState",
    "WAWebAeaConsumerBackfillRunHistory",
    "WAWebAeaIdentityChangeBaseline",
    "WAWebAeaRefresh",
    "WAWebAeaRollout",
    "WAWebAeaSendRules",
    "WAWebAeaSignalSaveOds",
    "WAWebAeaTelemetry",
    "WAWebApiDeviceList",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebFetchPrekeysJob",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebRunInBatches",
    "WAWebSchemaVerifiedBusinessName",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWidFactory",
    "WAWebWidFromSignalAddress",
    "getErrorSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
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
      S,
      R = 50,
      L = 10,
      E = 50,
      k = 500;
    async function I() {
      if (!o("WAWebAeaRollout").isAeaBackfillEnabled())
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea][backfill] status=disabled",
              ])),
          ),
          { status: "disabled" }
        );
      if (
        (o("WAWebAeaAccountCategory").logAeaGatesOnce(),
        await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd(),
        !o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
      )
        return T("offline_delivery_timeout", {
          incompleteReason: o("WAWebAeaConsumerBackfillRunHistory")
            .AeaBackfillRunResult.OFFLINE_DELIVERY_NOT_READY,
        });
      await o(
        "WAWebAeaIdentityChangeBaseline",
      ).restoreAeaIdentityChangeBaselines();
      var t = await D(),
        n = t.suspectedNonE2eeAccounts,
        r = await w(n, new Set(), new Set(), (await O()).stored);
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "[aea][backfill] suspected_non_e2ee=",
            " to_refetch=",
            "",
          ])),
        String(n.length),
        String(r.length),
      );
      var a = r.map(function (e) {
          var t = e.user;
          return t;
        }),
        i = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(a),
        l = await q(a),
        c = l.refetchedLids,
        d = l.unavailableLids;
      await F(a, i, c);
      var m = await D(),
        p = m.contactSyncedLids,
        _ = m.suspectedNonE2eeAccounts,
        f = await O(),
        g = await Promise.all([w(_, c, d, f.stored), V(A(_), p, f)]),
        h = g[0],
        y = g[1],
        C = y.identityCount,
        b = y.leftUnset;
      if (!o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
        return T("offline_delivery_reset", {
          incompleteReason: o("WAWebAeaConsumerBackfillRunHistory")
            .AeaBackfillRunResult.OFFLINE_DELIVERY_NOT_READY,
        });
      var v = {
        unconfirmedCount: h.length,
        leftUnsetCount: b.length,
        suspectedCount: _.length,
        accountCount: C,
      };
      return h.length > 0 || b.length > 0
        ? T(
            "unconfirmed_non_e2ee=" +
              String(h.length) +
              " left_unset=" +
              String(b.length),
            babelHelpers.extends(
              {
                incompleteReason:
                  h.length > 0
                    ? o("WAWebAeaConsumerBackfillRunHistory")
                        .AeaBackfillRunResult.PREKEY_FETCH_FAILED
                    : o("WAWebAeaConsumerBackfillRunHistory")
                        .AeaBackfillRunResult.CONTACTS_NOT_SYNCED,
              },
              v,
            ),
          )
        : (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[aea][backfill] status=complete suspected_non_e2ee=",
                "",
              ])),
            String(n.length),
          ),
          babelHelpers.extends({ status: "complete" }, v));
    }
    function T(e, t) {
      return (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[aea][backfill] status=incomplete reason=",
              "",
            ])),
          e,
        ),
        o("WAWebAeaTelemetry").reportAeaBackfillFailure(e),
        babelHelpers.extends({ status: "incomplete" }, t)
      );
    }
    async function D() {
      var e = await Promise.all([
          r("WAWebLidAwareContactsDB").all(),
          o("WAWebApiDeviceList").getAllDeviceLists(),
          o("WAWebSchemaVerifiedBusinessName")
            .getVerifiedBusinessNameTable()
            .all(),
        ]),
        t = e[0],
        n = e[1],
        a = e[2],
        i = { deviceLists: [], contacts: [], nonE2eeBusinesses: [] },
        l = [];
      return (
        await o("WAWebRunInBatches").runInBatches(
          n,
          async function (e) {
            for (var t of e) $(t, i, l);
          },
          { batchSize: k },
        ),
        await o("WAWebRunInBatches").runInBatches(
          t,
          async function (e) {
            var t = async function () {
              var e = n.id,
                t = n.isContactSyncCompleted,
                r = n.isHosted,
                a = M(e, "contact", o("WAWebWidFactory").createWid);
              if (a == null || !a.isRegularUser() || (t !== 1 && r !== !0))
                return 1;
              x(a, l, function (e) {
                i.contacts.push({
                  user: e,
                  isContactSyncCompleted: t === 1,
                  isHosted: r === !0,
                });
              });
            };
            for (var n of e) await t();
          },
          { batchSize: k },
        ),
        await o("WAWebRunInBatches").runInBatches(
          a,
          async function (e) {
            for (var t of e) {
              var n = t.id,
                a = t.privacyMode;
              if (o("WAWebAeaSendRules").isNonE2eeBusinessPrivacyMode(a)) {
                var s = void 0;
                try {
                  s = o("WAWebWidFactory").createUserWidOrThrow(n);
                } catch (e) {
                  o("WALogger")
                    .WARN(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "[aea][backfill] skipped unparseable business row",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("aea-consumer-backfill-bad-business-row");
                  continue;
                }
                s.isRegularUser() &&
                  x(s, l, function (e) {
                    i.nonE2eeBusinesses.push(e);
                  });
              }
            }
          },
          { batchSize: k },
        ),
        l.forEach(function (e) {
          return e();
        }),
        P(i)
      );
    }
    function x(e, t, n) {
      var r = o("WAWebLidMigrationUtils").toUserLid(e);
      if (r != null) {
        n(r);
        return;
      }
      t.push(function () {
        var t = o("WAWebLidMigrationUtils").toUserLid(e);
        t != null && n(t);
      });
    }
    function $(e, t, n) {
      var r = M(
          e.id,
          "device_list",
          o("WAWebWidFactory").createUserWidFromDeviceListPk,
        ),
        a = o("WAWebAeaAdvState").aeaStateFromDeviceListRow(e);
      r == null ||
        !r.isRegularUser() ||
        a == null ||
        (!r.isLid() &&
          !o("WAWebAeaAccountState").isAeaNonE2eeAccountState(a)) ||
        x(r, n, function (e) {
          t.deviceLists.push({ user: e, advState: a });
        });
    }
    async function P(e) {
      var t = e.contacts,
        n = e.deviceLists,
        r = e.nonE2eeBusinesses,
        a = new Map(),
        i = new Set(),
        l = new Set();
      return (
        await o("WAWebRunInBatches").runInBatches(
          n,
          async function (e) {
            for (var t of e) {
              var n = t.advState,
                r = t.user;
              (i.add(r.toString()),
                o("WAWebAeaAccountState").isAeaNonE2eeAccountState(n) &&
                  N(a, r, n));
            }
          },
          { batchSize: k },
        ),
        await o("WAWebRunInBatches").runInBatches(
          t,
          async function (e) {
            for (var t of e) {
              var n = t.isContactSyncCompleted,
                r = t.isHosted,
                s = t.user,
                u = s.toString();
              (n && l.add(u),
                r &&
                  !i.has(u) &&
                  a.set(u, {
                    user: s,
                    suspectedState: o("WAWebAeaAccountState").AeaAccountState
                      .HYBRID_E2EE,
                  }));
            }
          },
          { batchSize: k },
        ),
        await o("WAWebRunInBatches").runInBatches(
          r,
          async function (e) {
            for (var t of e)
              a.has(t.toString()) ||
                a.set(t.toString(), {
                  user: t,
                  suspectedState: o("WAWebAeaAccountState").AeaAccountState
                    .NON_E2EE,
                });
          },
          { batchSize: k },
        ),
        {
          suspectedNonE2eeAccounts: Array.from(a.values()),
          contactSyncedLids: l,
        }
      );
    }
    function N(e, t, n) {
      var r,
        a = t.toString();
      ((r = e.get(a)) == null ? void 0 : r.suspectedState) !==
        o("WAWebAeaAccountState").AeaAccountState.NON_E2EE &&
        e.set(a, { user: t, suspectedState: n });
    }
    function M(e, t, n) {
      try {
        return n(e);
      } catch (n) {
        return (
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[aea][backfill] unparseable ",
                " row identifier=",
                "",
              ])),
            t,
            G(e),
          ),
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea][backfill] skipped unparseable ",
                  " row",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(n)),
          null
        );
      }
    }
    async function w(e, t, n, r) {
      var a = await z(e, function (e) {
          var t = e.user;
          return t;
        }),
        i = await B(
          a.map(function (e) {
            var t = e.user;
            return t;
          }),
          r,
        );
      return a.filter(function (e, r) {
        var a = e.suspectedState,
          l = e.user,
          s = i[r],
          u = s.accountState,
          c = s.identityKey,
          d = s.isCached,
          m = l.toString();
        return c == null || n.has(m)
          ? !1
          : t.has(m)
            ? u === o("WAWebAeaAccountState").AeaAccountState.NOT_SET || !d
            : u !== a;
      });
    }
    function A(e) {
      return new Set(
        e.map(function (e) {
          var t = e.user;
          return t.toString();
        }),
      );
    }
    async function F(e, t, n) {
      var a = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(e),
        i = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore();
      await Promise.all(
        e.map(async function (e, l) {
          var s = a[l],
            u = s.identityKey,
            c = s.rawAccountState,
            d = t[l];
          if (
            !(
              !n.has(e.toString()) ||
              u == null ||
              c == null ||
              d.identityKey !== u ||
              d.rawAccountState === c
            )
          )
            try {
              var m = await o("WAWebAeaSignalSaveOds").countAeaFieldOnlyWrite(
                "backfill",
                function () {
                  return i.recordAccountStateWithoutSessionWrite(
                    o("WAWebSignalCommonUtils")
                      .createSignalAddress(e)
                      .toString(),
                    u,
                    d.rawAccountState,
                    c,
                    { cacheIfNotStored: !1 },
                  );
                },
              );
              m !== "persisted" &&
                o("WALogger").LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea][backfill] refetched state not saved result=",
                      "",
                    ])),
                  m,
                );
            } catch (e) {
              o("WALogger")
                .WARN(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea][backfill] saving a refetched state failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("aea-consumer-backfill-state-save-fail");
            }
        }),
      );
    }
    async function O() {
      var e = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore(),
        t = e.getPendingIdentityRows(),
        n = await e.getAllIdentityRows();
      return {
        stored: new Map(
          n.map(function (e) {
            return [e.identifier, e];
          }),
        ),
        pending: t,
      };
    }
    async function B(e, t) {
      var n = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(e);
      return n.map(function (n, r) {
        var a,
          i = n.identityKey,
          l = n.rawAccountState,
          s = t.get(
            o("WAWebSignalCommonUtils").createSignalAddress(e[r]).toString(),
          ),
          u =
            s != null && s.identityKey === i ? s.accountEncryptionState : null;
        return {
          identityKey: i,
          accountState:
            (a = o("WAWebAeaAccountState").AeaAccountState.cast(u)) != null
              ? a
              : o("WAWebAeaAccountState").AeaAccountState.NOT_SET,
          isCached: (u != null ? u : null) === (l != null ? l : null),
        };
      });
    }
    function W(e) {
      var t = e.pending,
        n = e.stored,
        r = Array.from(n.values()).filter(function (e) {
          var n = e.identifier;
          return !t.has(n);
        });
      return (
        t.forEach(function (e, t) {
          if (e != null) {
            var o = n.get(t);
            r.push(
              babelHelpers.extends({}, e, {
                accountEncryptionState:
                  o != null && o.identityKey === e.identityKey
                    ? o.accountEncryptionState
                    : void 0,
              }),
            );
          }
        }),
        r
      );
    }
    async function q(e) {
      var t = new Set(),
        n = new Set();
      return (
        await o("WAWebRunInBatches").runInBatches(
          e,
          async function (a) {
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea][backfill] prekey batch size=",
                  " total=",
                  "",
                ])),
              String(a.length),
              String(e.length),
            );
            try {
              var i = await o("WAWebFetchPrekeysJob").fetchPrekeys(
                  a,
                  !1,
                  o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
                    .AEA_CONSUMER_BACKFILL,
                  { pqSupport: !0 },
                ),
                l = i.errors,
                s = i.prekeyBundles;
              l.length > 0 &&
                o("WALogger")
                  .WARN(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "[aea][backfill] prekey errors=",
                        "",
                      ])),
                    String(l.length),
                  )
                  .sendLogs("aea-consumer-backfill-prekey-error");
              var u = s.filter(function (e) {
                return !e.wid.isCompanion();
              });
              if ((await U(u, t, n), l.length > 0)) return;
              var c = new Set(
                u.map(function (e) {
                  return o("WAWebWidFactory")
                    .asUserWidOrThrow(e.wid)
                    .toString();
                }),
              );
              a.filter(function (e) {
                return !c.has(e.toString());
              }).forEach(function (e) {
                return n.add(e.toString());
              });
            } catch (e) {
              if (e instanceof o("WAWebFetchPrekeysJob").EmptyKeyInfoError) {
                a.forEach(function (e) {
                  return n.add(e.toString());
                });
                return;
              }
              o("WALogger")
                .WARN(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea][backfill] prekey batch failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("aea-consumer-backfill-prekey-fetch-failed");
            }
          },
          { batchSize: R },
        ),
        n.size > 0 &&
          o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[aea][backfill] unavailable=",
                "",
              ])),
            String(n.size),
          ),
        { refetchedLids: t, unavailableLids: n }
      );
    }
    async function U(e, t, n) {
      await o("WAWebRunInBatches").runInBatches(
        e,
        async function (e) {
          var a = await Promise.allSettled(
            e.map(function (e) {
              return o("WAWebAeaRefresh").processAeaPrimaryBundle(
                e,
                o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
                  .AEA_CONSUMER_BACKFILL,
              );
            }),
          );
          a.forEach(function (a, i) {
            var l = o("WAWebWidFactory").asUserWidOrThrow(e[i].wid).toString();
            if (a.status === "rejected") {
              o("WALogger")
                .WARN(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea][backfill] processing a primary bundle failed",
                    ])),
                )
                .catching(r("getErrorSafe")(a.reason))
                .sendLogs("aea-consumer-backfill-bundle-fail");
              return;
            }
            a.value === o("WAWebAeaRefresh").AeaPrimaryBundleOutcome.RESOLVED
              ? t.add(l)
              : a.value ===
                  o("WAWebAeaRefresh").AeaPrimaryBundleOutcome
                    .IDENTITY_CHANGED && n.add(l);
          });
        },
        { batchSize: L },
      );
    }
    async function V(e, t, n) {
      var r = W(n),
        a = [],
        i = [],
        l = 0;
      (await o("WAWebRunInBatches").runInBatches(
        r,
        async function (n) {
          var r = async function (r) {
            var n = H(r);
            if (n == null) return 1;
            x(n, i, function (n) {
              l++;
              var i = n.toString();
              r.accountEncryptionState == null &&
                !o("WAWebUserUtils").isMeAccount(n) &&
                !e.has(i) &&
                !t.has(i) &&
                a.push({ row: r, accountLid: n });
            });
          };
          for (var s of n) await r(s);
        },
        { batchSize: k },
      ),
        i.forEach(function (e) {
          return e();
        }));
      var s = await z(a, function (e) {
        var t = e.accountLid;
        return t;
      });
      return {
        leftUnset: s.map(function (e) {
          var t = e.accountLid,
            n = e.row;
          return { row: n, accountLid: t.toString() };
        }),
        identityCount: l,
      };
    }
    function H(e) {
      if (e.identifier.includes("@hosted")) return null;
      try {
        var t = o("WAWebWidFromSignalAddress").widFromSignalAddress(
          e.identifier,
        );
        return !t.isRegularUser() ||
          t.isCompanion() ||
          o("WAWebAeaAccountCategory").isAeaBotAccount(t)
          ? null
          : o("WAWebWidFactory").asUserWidOrThrow(t);
      } catch (t) {
        return (
          e.accountEncryptionState == null &&
            (o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea][backfill] unparseable identity row identifier=",
                  "",
                ])),
              G(e.identifier),
            ),
            o("WALogger")
              .WARN(
                S ||
                  (S = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea][backfill] skipped unparseable identity row",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("aea-consumer-backfill-unparseable-identity", {
                sampling: 0.01,
                employeeSampling: 0.01,
              })),
          null
        );
      }
    }
    function G(e) {
      var t = r("justknobx")._("7009") ? r("gkx")("9092") : !r("gkx")("26258");
      return t ? e : e.replace(/\d+/g, "#");
    }
    async function z(e, t) {
      var n = [];
      return (
        await o("WAWebRunInBatches").runInBatches(
          e,
          async function (e) {
            var r = await Promise.all(
              e.map(function (e) {
                return o(
                  "WAWebAeaAccountCategory",
                ).isAeaReceiveEnabledForAccount(t(e));
              }),
            );
            e.forEach(function (e, t) {
              r[t] && n.push(e);
            });
          },
          { batchSize: E },
        ),
        n
      );
    }
    ((l.runAeaConsumerBackfill = I), (l.aeaIdentifierForLog = G));
  },
  98,
);
