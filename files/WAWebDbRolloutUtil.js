__d(
  "WAWebDbRolloutUtil",
  [
    "WALogger",
    "WAWebLocalSchemaVersions",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaVersions",
    "WAWebWamEnumWebDbVersionSourceType",
    "WAWebWebDbVersionsSourceWamEvent",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = -1,
      p = new Set([
        o("WAWebSchemaVersions").DatabaseNames.SW,
        o("WAWebSchemaVersions").DatabaseNames.WAWC,
        o("WAWebSchemaVersions").DatabaseNames.WAWCDBEnc,
      ]),
      _ = null;
    async function f() {
      if (
        !(
          o("WAWebRuntimeEnvironmentUtils").isWorker() &&
          !o("WAWebRuntimeEnvironmentUtils").isServiceWorker()
        )
      ) {
        if (g()) {
          var e =
            _ != null
              ? _
              : h().finally(function () {
                  _ = null;
                });
          return ((_ = e), e);
        }
        o("WAWebSchemaVersions").hasSchemaVersions() || (await h());
      }
    }
    function g() {
      return (
        o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        r("justknobx")._("4592") !== !0
      );
    }
    async function h() {
      if (r("justknobx")._("1854") === !0) {
        o("WAWebSchemaVersions").setSchemaVersions(new Map());
        return;
      }
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[storage] start load schema versions",
          ])),
      );
      var t = new Map();
      (Array.from(
        o("WAWebSchemaVersions").DatabaseNames.members(),
        function (e) {
          var n = null;
          e: {
            if (e === o("WAWebSchemaVersions").DatabaseNames.ModelStorage) {
              n = r("justknobx")._("1617");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.FtsStorage) {
              n = r("justknobx")._("1618");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.JobsStorage) {
              n = r("justknobx")._("1619");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.LruMediaStorage) {
              n = r("justknobx")._("1620");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.OffdStorage) {
              n = r("justknobx")._("1621");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.SignalStorage) {
              n = r("justknobx")._("1623");
              break e;
            }
            if (
              e === o("WAWebSchemaVersions").DatabaseNames.GuestEventsStorage
            ) {
              n = r("justknobx")._("3982");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.WorkerStorage) {
              n = r("justknobx")._("1624");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.SW) {
              n = r("justknobx")._("1662");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.WAWC) {
              n = r("justknobx")._("1663");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.WAWCDBEnc) {
              n = r("justknobx")._("1664");
              break e;
            }
            if (e === o("WAWebSchemaVersions").DatabaseNames.StatusStorage) {
              n = r("justknobx")._("3717");
              break e;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          }
          n != null && n !== m && t.set(e, n);
        },
      ),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[storage] database allowed versions: ",
              "",
            ])),
          Array.from(t),
        ));
      var n = await o("WAWebLocalSchemaVersions").getLocalSchemaVersions();
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[storage] found ",
            " local versions",
          ])),
        n.size,
      );
      var a = 0,
        i = [];
      if (
        (n.forEach(function (e, n) {
          var r = t == null ? void 0 : t.get(n);
          r != null &&
            e > r &&
            (a++,
            i.length < 3 && i.push({ key: n, ksVersion: r, localVersion: e }),
            t == null || t.set(n, e));
        }),
        a > 0)
      ) {
        var l = JSON.stringify(i);
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[storage] ks->local override cnt=",
                " ",
                "",
              ])),
            a,
            l,
          )
          .sendLogs("[storage] overriding ks version with local version");
      }
      (y(t, n),
        o("WAWebSchemaVersions").hasSchemaVersions()
          ? g() && o("WAWebSchemaVersions").setSchemaVersions(t)
          : (new (o(
              "WAWebWebDbVersionsSourceWamEvent",
            ).WebDbVersionsSourceWamEvent)({
              webDbVersionSource: o("WAWebWamEnumWebDbVersionSourceType")
                .WEB_DB_VERSION_SOURCE_TYPE.KNOB,
              webSchemaInitiator: o("WAWebSchemaVersions").getLoaderType(),
            }).commit(),
            o("WAWebSchemaVersions").setSchemaVersions(t)));
    }
    function y(e, t) {
      if (g()) {
        var n = 0;
        (t.forEach(function (t, r) {
          var o = e.get(r);
          o != null && t < o && !p.has(r) && (n++, e.set(r, t));
        }),
          n > 0 &&
            o("WALogger")
              .LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[storage] sw kept ",
                    " local versions below ks",
                  ])),
                n,
              )
              .sendLogs("sw-kept-local-db-versions", { sampling: 0.01 }));
      }
    }
    ((l.AnyDbVersion = m),
      (l.loadSchemaVersions = f),
      (l.isServiceWorkerLocalVersionCapEnabled = g));
  },
  98,
);
