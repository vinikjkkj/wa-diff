__d(
  "WAWebGroupMetaConfigLoadFromStorage",
  [
    "WALogger",
    "WAWebApiGroupMetaConfig",
    "WAWebGroupMetaConfigCache",
    "WAWebGroupMetaConfigGating",
    "WAWebSchemaGroupMetaConfig",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 0.01;
    async function m() {
      if (o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled()) {
        if (!o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable()) {
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] skipping load: the local database has no groupMetaConfig table yet",
              ])),
          );
          return;
        }
        try {
          var t = o(
              "WAWebGroupMetaConfigCache",
            ).getGroupMetaConfigCacheGeneration(),
            n = await o("WAWebApiGroupMetaConfig").getAllGroupMetaConfigRows();
          if (
            t !==
            o("WAWebGroupMetaConfigCache").getGroupMetaConfigCacheGeneration()
          ) {
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-mc] skipping load: the cache was reset while reading",
                ])),
            );
            return;
          }
          for (var a of n)
            o("WAWebGroupMetaConfigCache").addStoredGroupMetaConfigValues(
              a.groupJid,
              o("WAWebGroupMetaConfigCache").decodeGroupMetaConfigValues(
                a.valuesJson,
              ),
            );
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] loaded stored values of ",
                " groups",
              ])),
            n.length,
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-mc] loading stored values failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-mc-hydrate-failed", { sampling: d });
        }
      }
    }
    async function p(e) {
      if (
        !(
          !o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable() ||
          o("WAWebGroupMetaConfigCache").getCachedGroupMetaConfigValues(e) !=
            null
        )
      ) {
        var t = o(
            "WAWebGroupMetaConfigCache",
          ).getGroupMetaConfigCacheGeneration(),
          n = await o("WAWebApiGroupMetaConfig").getGroupMetaConfigRow(e);
        n == null ||
          t !==
            o(
              "WAWebGroupMetaConfigCache",
            ).getGroupMetaConfigCacheGeneration() ||
          o("WAWebGroupMetaConfigCache").addStoredGroupMetaConfigValues(
            e,
            o("WAWebGroupMetaConfigCache").decodeGroupMetaConfigValues(
              n.valuesJson,
            ),
          );
      }
    }
    ((l.hydrateGroupMetaConfigCacheFromStorage = m),
      (l.loadGroupMetaConfigFromStorage = p));
  },
  98,
);
