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
    "WAWebAeaTelemetry",
    "WAWebApiDeviceList",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebFetchPrekeysJob",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebRunInBatches",
    "WAWebSchemaVerifiedBusinessName",
    "WAWebSignalProtocolStore",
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
      v = 50,
      S = 10,
      R = 50,
      L = 500;
    async function E() {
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
        return k("offline_delivery_timeout", {
          incompleteReason: o("WAWebAeaConsumerBackfillRunHistory")
            .AeaBackfillRunResult.OFFLINE_DELIVERY_NOT_READY,
        });
      await o(
        "WAWebAeaIdentityChangeBaseline",
      ).restoreAeaIdentityChangeBaselines();
      var t = await I(),
        n = t.suspectedNonE2eeAccounts,
        r = await N(n, new Set());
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
      var a = await w(
          r.map(function (e) {
            var t = e.user;
            return t;
          }),
        ),
        i = a.refetchedLids,
        l = a.unavailableLids,
        c = await I(),
        d = c.contactSyncedLids,
        m = c.suspectedNonE2eeAccounts,
        p = await Promise.all([N(m, i, l), F(M(m), d)]),
        _ = p[0],
        f = p[1],
        g = f.identityCount,
        h = f.leftUnset;
      if (!o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
        return k("offline_delivery_reset", {
          incompleteReason: o("WAWebAeaConsumerBackfillRunHistory")
            .AeaBackfillRunResult.OFFLINE_DELIVERY_NOT_READY,
        });
      var y = {
        unconfirmedCount: _.length,
        leftUnsetCount: h.length,
        suspectedCount: m.length,
        accountCount: g,
      };
      return _.length > 0 || h.length > 0
        ? k(
            "unconfirmed_non_e2ee=" +
              String(_.length) +
              " left_unset=" +
              String(h.length),
            babelHelpers.extends(
              {
                incompleteReason:
                  _.length > 0
                    ? o("WAWebAeaConsumerBackfillRunHistory")
                        .AeaBackfillRunResult.PREKEY_FETCH_FAILED
                    : o("WAWebAeaConsumerBackfillRunHistory")
                        .AeaBackfillRunResult.CONTACTS_NOT_SYNCED,
              },
              y,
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
          babelHelpers.extends({ status: "complete" }, y));
    }
    function k(e, t) {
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
    async function I() {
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
            for (var t of e) D(t, i, l);
          },
          { batchSize: L },
        ),
        await o("WAWebRunInBatches").runInBatches(
          t,
          async function (e) {
            var t = async function () {
              var e = n.id,
                t = n.isContactSyncCompleted,
                r = n.isHosted,
                a = P(e, "contact", o("WAWebWidFactory").createWid);
              if (a == null || !a.isRegularUser() || (t !== 1 && r !== !0))
                return 1;
              T(a, l, function (e) {
                i.contacts.push({
                  user: e,
                  isContactSyncCompleted: t === 1,
                  isHosted: r === !0,
                });
              });
            };
            for (var n of e) await t();
          },
          { batchSize: L },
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
                  T(s, l, function (e) {
                    i.nonE2eeBusinesses.push(e);
                  });
              }
            }
          },
          { batchSize: L },
        ),
        l.forEach(function (e) {
          return e();
        }),
        x(i)
      );
    }
    function T(e, t, n) {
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
    function D(e, t, n) {
      var r = P(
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
        T(r, n, function (e) {
          t.deviceLists.push({ user: e, advState: a });
        });
    }
    async function x(e) {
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
                  $(a, r, n));
            }
          },
          { batchSize: L },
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
          { batchSize: L },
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
          { batchSize: L },
        ),
        {
          suspectedNonE2eeAccounts: Array.from(a.values()),
          contactSyncedLids: l,
        }
      );
    }
    function $(e, t, n) {
      var r,
        a = t.toString();
      ((r = e.get(a)) == null ? void 0 : r.suspectedState) !==
        o("WAWebAeaAccountState").AeaAccountState.NON_E2EE &&
        e.set(a, { user: t, suspectedState: n });
    }
    function P(e, t, n) {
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
            B(e),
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
    async function N(e, t, n) {
      n === void 0 && (n = new Set());
      var r = await W(e, function (e) {
          var t = e.user;
          return t;
        }),
        a = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(
          r.map(function (e) {
            var t = e.user;
            return t;
          }),
        );
      return r.filter(function (e, r) {
        var i = e.suspectedState,
          l = e.user,
          s = a[r],
          u = s.accountState,
          c = s.identityKey;
        return c == null || u === i || n.has(l.toString())
          ? !1
          : u === o("WAWebAeaAccountState").AeaAccountState.NOT_SET ||
              !t.has(l.toString());
      });
    }
    function M(e) {
      return new Set(
        e.map(function (e) {
          var t = e.user;
          return t.toString();
        }),
      );
    }
    async function w(e) {
      var t = new Set(),
        n = new Set();
      return (
        await o("WAWebRunInBatches").runInBatches(
          e,
          async function (a) {
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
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
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "[aea][backfill] prekey errors=",
                        "",
                      ])),
                    String(l.length),
                  )
                  .sendLogs("aea-consumer-backfill-prekey-error");
              var u = s.filter(function (e) {
                return !e.wid.isCompanion();
              });
              if ((await A(u, t, n), l.length > 0)) return;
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
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea][backfill] prekey batch failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("aea-consumer-backfill-prekey-fetch-failed");
            }
          },
          { batchSize: v },
        ),
        n.size > 0 &&
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[aea][backfill] unavailable=",
                "",
              ])),
            String(n.size),
          ),
        { refetchedLids: t, unavailableLids: n }
      );
    }
    async function A(e, t, n) {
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
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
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
        { batchSize: S },
      );
    }
    async function F(e, t) {
      var n = await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .getAllIdentityRows(),
        r = [],
        a = [],
        i = 0;
      (await o("WAWebRunInBatches").runInBatches(
        n,
        async function (n) {
          var o = async function (o) {
            var n = O(o);
            if (n == null) return 1;
            T(n, a, function (n) {
              i++;
              var a = n.toString();
              o.accountEncryptionState == null &&
                !e.has(a) &&
                !t.has(a) &&
                r.push({ row: o, accountLid: n });
            });
          };
          for (var l of n) await o(l);
        },
        { batchSize: L },
      ),
        a.forEach(function (e) {
          return e();
        }));
      var l = await W(r, function (e) {
        var t = e.accountLid;
        return t;
      });
      return {
        leftUnset: l.map(function (e) {
          var t = e.accountLid,
            n = e.row;
          return { row: n, accountLid: t.toString() };
        }),
        identityCount: i,
      };
    }
    function O(e) {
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
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea][backfill] unparseable identity row identifier=",
                  "",
                ])),
              B(e.identifier),
            ),
            o("WALogger")
              .WARN(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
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
    function B(e) {
      var t = r("justknobx")._("7009") ? r("gkx")("9092") : !r("gkx")("26258");
      return t ? e : e.replace(/\d+/g, "#");
    }
    async function W(e, t) {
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
          { batchSize: R },
        ),
        n
      );
    }
    ((l.runAeaConsumerBackfill = E), (l.aeaIdentifierForLog = B));
  },
  98,
);
