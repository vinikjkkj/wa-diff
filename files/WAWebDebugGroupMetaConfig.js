__d(
  "WAWebDebugGroupMetaConfig",
  [
    "WALogger",
    "WAWebApiGroupMetaConfig",
    "WAWebGroupMetaConfig",
    "WAWebGroupMetaConfigCache",
    "WAWebGroupMetaConfigConfigs",
    "WAWebGroupMetaConfigEmergencyPush",
    "WAWebGroupMetaConfigExposure",
    "WAWebGroupMetaConfigGating",
    "WAWebGroupMetaConfigSyncJob",
    "WAWebModelStorageVersions",
    "WAWebSchemaGroupMetaConfig",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 1e3,
      p =
        "group MetaConfig is off; add ?justknobs[wa_web/group_meta_config:enabled]=true&gk_enable=wa_web_group_meta_config to the URL";
    async function _(t) {
      var n,
        r,
        a = C(t),
        i = o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable(),
        l = await o("WAWebGroupMetaConfigSyncJob").getGroupMetaConfigFetchInfo(
          a,
        ),
        s = o(
          "WAWebGroupMetaConfigEmergencyPush",
        ).getGroupMetaConfigStaleBeforeMs(),
        u = {
          enabled: o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled(),
          tableAvailable: i,
          values: Array.from(
            (n = o("WAWebGroupMetaConfigCache").getCachedGroupMetaConfigValues(
              a,
            )) != null
              ? n
              : [],
            function (e) {
              var t = e[0],
                n = e[1],
                r = n.logId,
                o = n.value;
              return { key: t, value: o, logId: r };
            },
          ),
          overrides: Array.from(
            (r = o("WAWebGroupMetaConfigCache").getGroupMetaConfigOverrides(
              a,
            )) != null
              ? r
              : [],
            function (e) {
              var t = e[0],
                n = e[1];
              return { key: t, value: n };
            },
          ),
          fetchedAt:
            l == null ? null : new Date(l.fetchedAtSec * m).toISOString(),
          storedQueryHash: l == null ? void 0 : l.queryHash,
          currentQueryHash: o(
            "WAWebGroupMetaConfigSyncJob",
          ).hashGroupMetaConfigQueries(
            o("WAWebGroupMetaConfigConfigs").GROUP_META_CONFIG_QUERIES,
          ),
          epVersion: o(
            "WAWebGroupMetaConfigEmergencyPush",
          ).getGroupMetaConfigEpVersion(),
          staleBefore: s == null ? null : new Date(s).toISOString(),
          exposures: o("WAWebGroupMetaConfigExposure")
            .getLoggedGroupMetaConfigExposures()
            .filter(function (e) {
              return e.groupJid === a;
            })
            .map(function (e) {
              var t = e.key,
                n = e.logId;
              return { key: t, logId: n };
            }),
        };
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] debug state: ",
              " values, ",
              " exposures",
            ])),
          u.values.length,
          u.exposures.length,
        ),
        u
      );
    }
    _.doc =
      'show the cached group MetaConfig values, their fetch time and query hash, the emergency-push state and the logged exposures for a group JID (e.g. "120363023305337144@g.us")';
    async function f(e, t) {
      return (
        o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled() ||
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] ",
                "",
              ])),
            p,
          ),
        o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable() ||
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] ",
                "",
              ])),
            g(),
          ),
        await o("WAWebGroupMetaConfigSyncJob").syncGroupMetaConfigTask(C(e), {
          force: !0,
          queries:
            t == null
              ? void 0
              : Array.from(
                  new Set(
                    [].concat(
                      o("WAWebGroupMetaConfigConfigs")
                        .GROUP_META_CONFIG_QUERIES,
                      t,
                    ),
                  ),
                ),
        }),
        _(e)
      );
    }
    function g() {
      return (
        "the group MetaConfig table (storage version " +
        String(o("WAWebModelStorageVersions").groupMetaConfigCreateTable()) +
        ") is not in local storage, so fetched values last until reload; saving them needs wa_web/db_rollout_version:model-storage at that version or higher"
      );
    }
    f.doc =
      'fetch group MetaConfig values for a group JID now; pass queries such as ["mc_test_group_in_wa:my_param"] to also fetch configs that code does not read yet';
    function h(e, t, n) {
      return (
        n === void 0 && (n = "bool"),
        o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled() ||
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] ",
                "",
              ])),
            p,
          ),
        o("WAWebGroupMetaConfig").readGroupMetaConfigValue(
          t,
          o("WAWebWidFactory").asGroupWidOrThrow(
            o("WAWebWidFactory").createWid(e),
          ),
          n,
          !0,
        )
      );
    }
    h.doc =
      'read a group MetaConfig value the way feature code does, logging its exposure, e.g. ("120363023305337144@g.us", "mc_test_group_in_wa:my_param", "bool")';
    async function y(e) {
      var t = C(e);
      (await o("WAWebGroupMetaConfigSyncJob").waitForGroupMetaConfigSync(t),
        o("WAWebGroupMetaConfigSyncJob").clearGroupMetaConfigRetryBackoff(t),
        o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable() &&
          (await o("WAWebApiGroupMetaConfig").removeGroupMetaConfigRow(t)),
        o("WAWebGroupMetaConfigCache").removeGroupMetaConfigValues(t),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] cleared stored values",
            ])),
        ));
    }
    y.doc =
      "remove the stored group MetaConfig values of a group JID, so its next open fetches again";
    function C(e) {
      return o("WAWebWidToJid").widToGroupJid(
        o("WAWebWidFactory").createWid(e),
      );
    }
    function b(e, t, n) {
      o("WAWebGroupMetaConfigCache").updateGroupMetaConfigOverride(C(e), t, n);
    }
    b.doc =
      'override a group setting for this page only: (group JID, "config:param", boolean, number or string value); does not log an exposure';
    function v(e, t) {
      var n = C(e);
      if (t == null) {
        o("WAWebGroupMetaConfigCache").resetGroupMetaConfigOverrides(n);
        return;
      }
      o("WAWebGroupMetaConfigCache").updateGroupMetaConfigOverride(n, t, null);
    }
    v.doc =
      'remove one local override (group JID, "config:param") or omit the key to reset all overrides for that group';
    var S = {
      clearGroupMetaConfig: y,
      getGroupMetaConfig: _,
      overrideGroupMetaConfig: b,
      readGroupMetaConfig: h,
      resetGroupMetaConfig: v,
      syncGroupMetaConfig: f,
    };
    l.default = S;
  },
  98,
);
