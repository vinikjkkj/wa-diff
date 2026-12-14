__d(
  "WAWebOrgRefreshListAction",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebGraphQLConstants",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebNoop",
    "WAWebOrgAdminGraphQL",
    "WAWebOrgBridgeApi",
    "WAWebOrgCollection",
    "WAWebOrgLazyActions",
    "WAWebOrgListSyncJob",
    "WAWebOrgViewerRoleUtils",
    "WAWebUserPrefsOrgs",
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
      f = { error: null, liveOrgIds: null, status: "idle" },
      g = 1e3,
      h = 0,
      y = new Set([
        o("WAWebGraphQLConstants").WHATSAPP_GRAPHQL_UNAUTHORIZED_ERROR_CODE,
        h,
      ]),
      C = "Bootloading module",
      b = [
        "Failed to fetch",
        "Load failed",
        "NetworkError when attempting to fetch resource.",
        "The network connection was lost.",
      ],
      v = f,
      S = null,
      R = null,
      L = null,
      E = 0,
      k = K(),
      I = new Set();
    function T() {
      return (S != null || (S = w()), S);
    }
    function D(t) {
      var n = t.bypassCooldown;
      if (R != null) return R;
      if (!o("WAWebCanonicalUtils").isCanonicalPresent())
        return (U(), Promise.resolve({ status: "skipped" }));
      if (!n && o("WAWebOrgCollection").OrgCollection.length > 0 && z())
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-list] refresh skipped within the cooldown",
              ])),
          ),
          Promise.resolve({ status: "skipped" })
        );
      var r = A().finally(function () {
        R === r && (R = null);
      });
      return ((R = r), r);
    }
    function x() {
      return k.promise;
    }
    function $() {
      return R == null ? Promise.resolve() : R.then(r("WAWebNoop"));
    }
    function P() {
      return v;
    }
    function N(e) {
      return (
        I.add(e),
        function () {
          I.delete(e);
        }
      );
    }
    function M() {
      (E++,
        (v = f),
        (S = null),
        (R = null),
        (L = null),
        (k = K()),
        I.forEach(function (e) {
          return e();
        }));
    }
    async function w() {
      v.status === "idle" && j({ status: "loading" });
      try {
        var e = await o("WAWebOrgListSyncJob").loadStoredOrgs();
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[org-list] restored cached orgs=",
              "",
            ])),
          e.length,
        ),
          o("WAWebOrgBridgeApi").applyOrgRows({ isFullList: !0, rows: e }),
          e.length > 0 && k.resolve(),
          v.status === "loading" &&
            R == null &&
            j({ error: null, status: "ready" }));
      } catch (e) {
        var t = r("getErrorSafe")(e);
        (o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[org-list] cached org list read failed",
              ])),
          )
          .catching(t)
          .sendLogs("org-list-cache-read-failed"),
          v.status === "loading" &&
            R == null &&
            j({ error: t, status: "error" }));
      }
    }
    async function A() {
      var e = E;
      j({
        error: null,
        status:
          o("WAWebOrgCollection").OrgCollection.length === 0
            ? "loading"
            : "refreshing",
      });
      try {
        if ((await r("WAWebNetworkStatus").waitIfOffline(), e !== E))
          return { status: "skipped" };
        if (!o("WAWebCanonicalUtils").isCanonicalPresent())
          return (
            j({
              status:
                o("WAWebOrgCollection").OrgCollection.length === 0
                  ? "idle"
                  : "ready",
            }),
            U(),
            { status: "skipped" }
          );
        var t = await V(await o("WAWebOrgListSyncJob").syncOrgList());
        return e !== E
          ? { status: "skipped" }
          : (H(t),
            o("WAWebOrgBridgeApi").applyOrgRows({ isFullList: !0, rows: t }),
            G(),
            j({
              liveOrgIds: new Set(
                t.map(function (e) {
                  return e.orgId;
                }),
              ),
              status: "ready",
            }),
            k.resolve(),
            { rows: t, status: "refreshed" });
      } catch (t) {
        if (e !== E) return { status: "skipped" };
        var n = r("getErrorSafe")(t);
        return (
          F(t, n),
          j({ error: n, status: "error" }),
          { error: n, status: "failed" }
        );
      }
    }
    function F(e, t) {
      var n = o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(e);
      if (O(e, t)) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] organizations load failed: ",
                "",
              ])),
            n,
          )
          .catching(t);
        return;
      }
      o("WALogger")
        .ERROR(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[org-admin] organizations load failed: ",
              "",
            ])),
          n,
        )
        .catching(t)
        .sendLogs("org-admin-orgs-load-failed");
    }
    function O(e, t) {
      return B(t) || W(t) || q(e);
    }
    function B(e) {
      return (
        e.name === "TypeError" &&
        b.some(function (t) {
          return e.message.includes(t);
        })
      );
    }
    function W(e) {
      return e.message.includes(C);
    }
    function q(e) {
      var t, n;
      if (!(e instanceof o("WAWebGraphQLServerError").GraphQLServerError))
        return !1;
      var r = (t = (n = e.source) == null ? void 0 : n.errors) != null ? t : [];
      return (
        r.length > 0 &&
        r.every(function (e) {
          var t = e.code;
          return y.has(t);
        })
      );
    }
    function U() {
      if (!(L != null || !o("WAWebCanonicalGating").isCanonicalEnabled())) {
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[org-list] refresh waits for canonical credentials",
            ])),
        );
        var e = o("WAWebCanonicalUtils")
          .waitForCanonicalPresent()
          .then(function () {
            L === e && ((L = null), D({ bypassCooldown: !0 }));
          });
        L = e;
      }
    }
    async function V(e) {
      var t = e
        .filter(function (e) {
          return !o("WAWebOrgViewerRoleUtils").canReadOrgDirectory(e);
        })
        .map(function (e) {
          return e.orgId;
        });
      if (t.length === 0) return e;
      var n = t.flatMap(function (e) {
        var t, n;
        return (t =
          (n = o("WAWebOrgCollection").OrgCollection.get(e)) == null
            ? void 0
            : n.members.map(function (e) {
                return e.id;
              })) != null
          ? t
          : [];
      });
      (t.forEach(function (e) {
        return o("WAWebOrgBridgeApi").removeOrgContacts({ orgId: e });
      }),
        n.length > 0 &&
          o("WAWebOrgLazyActions")
            .loadOrgRequestContactAction()
            .then(
              function (e) {
                return e.uncheckOrgContacts(n);
              },
              function () {},
            ));
      var r = new Map(
        (await o("WAWebOrgListSyncJob").clearHiddenOrgDirectories(t)).map(
          function (e) {
            return [e.orgId, e];
          },
        ),
      );
      return e.map(function (e) {
        var t;
        return (t = r.get(e.orgId)) != null ? t : e;
      });
    }
    function H(e) {
      var t = e.filter(function (e) {
          return o("WAWebOrgViewerRoleUtils").canViewerAdministerOrg(e);
        }).length,
        n = e.filter(function (e) {
          return !o("WAWebOrgViewerRoleUtils").canReadOrgDirectory(e);
        }).length;
      o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "[org-list] refreshed orgs=",
            " administered=",
            " hidden_directories=",
            "",
          ])),
        e.length,
        t,
        n,
      );
    }
    function G() {
      o("WAWebUserPrefsOrgs")
        .setOrgListFetchedTs(Date.now())
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-list] could not store the org list fetch time",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-list-stamp-write-failed");
        });
    }
    function z() {
      var e = o("WAWebUserPrefsOrgs").getOrgListFetchedTs();
      if (e == null) return !1;
      var t = Date.now() - e;
      return (
        t >= 0 &&
        t <
          o("WAWebABProps").getABPropConfigValue(
            "whatsapp_orgs_fetch_cooldown_secs",
          ) *
            g
      );
    }
    function j(e) {
      ((v = babelHelpers.extends({}, v, e)),
        I.forEach(function (e) {
          return e();
        }));
    }
    function K() {
      var e = r("WAWebNoop"),
        t = new Promise(function (t) {
          e = t;
        });
      return { promise: t, resolve: e };
    }
    ((l.restoreCachedOrgList = T),
      (l.refreshOrgList = D),
      (l.whenOrgListReady = x),
      (l.whenOrgListRefreshSettles = $),
      (l.getOrgListState = P),
      (l.subscribeToOrgListState = N),
      (l.resetOrgListAction = M));
  },
  98,
);
