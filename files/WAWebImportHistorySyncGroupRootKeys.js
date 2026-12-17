__d(
  "WAWebImportHistorySyncGroupRootKeys",
  [
    "WALogger",
    "WAPromiseEach",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyIngest",
    "WAWebGroupRootKeyStore",
    "WAWebParseGroupRootKeyProtocolMsg",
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
      _,
      f = [];
    async function g(t) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()) return !1;
      try {
        return (
          (f = f.filter(function (e) {
            return !t.some(function (t) {
              var n = t.groupWid;
              return n.equals(e.groupWid);
            });
          })),
          await b(t)
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import bootstrap root keys",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-root-key-bootstrap-import-failed", {
              sampling: 0.01,
            }),
          !1
        );
      }
    }
    async function h(e) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()) return [];
      var t = L(e);
      return (
        S() !== "ready" ||
          (await o("WAPromiseEach").promiseEach(t, async function (e) {
            var t = function () {
              return o("WAWebGroupRootKeyIngest").stageBootstrapKeysForGroup(
                e.groupWid,
                e.entries,
              );
            };
            await t()
              .catch(function () {
                return t();
              })
              .catch(function (t) {
                ((f = [].concat(f, [e])),
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "[group-root-key] kept bootstrap root keys in memory: staging failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t))
                    .sendLogs("group-root-key-bootstrap-hold-failed", {
                      sampling: 0.01,
                    }));
              });
          })),
        t
      );
    }
    async function y(e) {
      (await C(),
        await o("WAPromiseEach").promiseEach(e, function (e) {
          return o("WAWebGroupRootKeyIngest").reconcileStagedKeysUnlessBusy(e);
        }));
    }
    async function C() {
      if (f.length === 0) return !1;
      var e = f;
      f = [];
      try {
        return await b(e);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import kept bootstrap root keys",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-bootstrap-import-failed", {
              sampling: 0.01,
            }),
          !0
        );
      }
    }
    async function b(e) {
      if (e.length === 0) return !1;
      if (v(e)) return !0;
      var t = 0,
        n = null,
        a = !1;
      return (
        await o("WAPromiseEach").promiseEach(e, async function (e) {
          var i = e.entries,
            l = e.groupWid,
            s = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(l),
            u = function () {
              return o("WAWebGroupDataEpoch").getGroupRemovalEpoch(l) === s;
            };
          try {
            (await R(e)) && (a = !0);
          } catch (s) {
            (t++,
              n != null || (n = s),
              await o("WAWebGroupRootKeyIngest")
                .stageBootstrapKeysForGroup(l, i, Date.now(), u)
                .catch(function (t) {
                  ((f = [].concat(f, [e])),
                    o("WALogger")
                      .ERROR(
                        c ||
                          (c = babelHelpers.taggedTemplateLiteralLoose([
                            "[group-root-key] kept bootstrap root keys in memory: staging failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs("group-root-key-bootstrap-hold-failed", {
                        sampling: 0.01,
                      }));
                }),
              (a = !0));
          }
        }),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] imported bootstrap keys for ",
              " of ",
              " groups",
            ])),
          e.length - t,
          e.length,
        ),
        t > 0 &&
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import bootstrap root keys for ",
                  " of ",
                  " groups",
                ])),
              t,
              e.length,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("group-root-key-bootstrap-import-failed", {
              sampling: 0.01,
            }),
        a
      );
    }
    function v(e) {
      var t = S();
      return t === "ready"
        ? !1
        : ((f = [].concat(f, e)),
          t === "check_failed" &&
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] kept bootstrap root keys: key store unavailable",
                  ])),
              )
              .sendLogs("group-root-key-bootstrap-store-unavailable", {
                sampling: 0.01,
              }),
          !0);
    }
    function S() {
      try {
        return o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore()
          ? "ready"
          : "schema_pending";
      } catch (e) {
        return "check_failed";
      }
    }
    async function R(e) {
      var t = e.entries,
        n = e.groupWid,
        r = function () {
          return o("WAWebGroupRootKeyIngest").ingestGroupRootKeys({
            entries: t,
            groupWid: n,
            source: "bootstrap",
          });
        },
        a = await r().catch(function () {
          return r();
        });
      return a.retryLater;
    }
    function L(e) {
      return e
        .filter(function (e) {
          return e.groupRootKeys.length > 0;
        })
        .flatMap(function (e) {
          try {
            var t = o("WAWebWidFactory").createWid(e.id),
              n = o(
                "WAWebParseGroupRootKeyProtocolMsg",
              ).parseHistorySyncGroupRootKeys(e.groupRootKeys);
            return t.isGroup() && n.length > 0
              ? [{ entries: n, groupWid: t }]
              : [];
          } catch (e) {
            return (
              o("WALogger")
                .ERROR(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] skipped a malformed bootstrap conversation",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-bootstrap-conversation-malformed", {
                  sampling: 0.01,
                }),
              []
            );
          }
        });
    }
    ((l.importHistorySyncGroupRootKeys = g),
      (l.stageHistorySyncGroupRootKeys = h),
      (l.reconcileBootstrapKeys = y),
      (l.importUnstoredBootstrapKeys = C));
  },
  98,
);
