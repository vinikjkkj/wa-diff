__d(
  "WAWebSyncBotSupportFields",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileFetchPause",
    "WAWebBotStaticProfiles",
    "WAWebBotTos",
    "WAWebFetchWassBotProfileGQL",
    "WAWebPersistBotProfiles",
    "WAWebSyncBotProfilePhoto",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t, n) {
      var a = n === void 0 ? {} : n,
        i = a.groupJid,
        l = i === void 0 ? null : i,
        u = a.tombstoneOnMissing,
        c = u === void 0 ? !0 : u;
      if (o("WAWebBotStaticProfiles").isStaticProfile(t)) return !1;
      var m = o("WATimeUtils").unixTimeMs(),
        p = await o("WAWebFetchWassBotProfileGQL").fetchWassBotProfileGQL(
          t.user,
          l,
        ),
        _ = !0;
      e: {
        var f = p;
        if (
          (((typeof f == "object" && f !== null) || typeof f == "function") &&
            f.type === "error") ||
          (((typeof f == "object" && f !== null) || typeof f == "function") &&
            f.type === "graphql-error")
        ) {
          var g;
          ((_ = !1),
            p.type === "graphql-error" &&
              o("WAWebBotProfileFetchPause").isPausingBotProfileErrorCode(
                (g = p.error.source) == null ? void 0 : g.errors,
              ) &&
              (await o("WAWebPersistBotProfiles").mergeBotSupportFields(t, {
                fetchPauseUntilMs: o(
                  "WAWebBotProfileFetchPause",
                ).getBotProfileFetchPauseUntilMs(o("WATimeUtils").unixTimeMs()),
              })),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[syncBotSupportFields] WASS fetch failed (",
                    ")",
                  ])),
                p.type,
              )
              .sendLogs("sbp-sync-fetch-failed"));
          break e;
        }
        if (
          ((typeof f == "object" && f !== null) || typeof f == "function") &&
          f.type === "exists" &&
          "value" in f
        ) {
          var h = f.value;
          await o("WAWebPersistBotProfiles").mergeBotSupportFields(t, {
            creatorLid: h.creatorLid,
            fetchPauseUntilMs: null,
            generatedEmoji: h.generatedEmoji,
            hcaEntrypointId: h.hcaEntrypointId,
            groupTosRequirements: h.groupTosRequirements,
            name: h.name,
            product: h.product,
            isDeprecated: h.isDeprecated,
            isDeleted: !1,
            lastFetchedTimeMs: o("WATimeUtils").unixTimeMs(),
          });
          try {
            o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() &&
            o("WAWebBotProduct").usesMuseGroupTosNotice(h.product)
              ? await o("WAWebBotTos").refreshMuseGroupTosNotices()
              : await o("WAWebBotTos").refreshBotTosRequirements(
                  h.groupTosRequirements,
                );
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[syncBotSupportFields] ToS state refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("sbp-sync-tos-refresh-failed");
          }
          await d(t, h, m);
          break e;
        }
        if (
          ((typeof f == "object" && f !== null) || typeof f == "function") &&
          f.type === "deleted"
        ) {
          var y = o("WATimeUtils").unixTimeMs(),
            C = {
              fetchPauseUntilMs: o(
                "WAWebBotProfileFetchPause",
              ).getBotProfileFetchPauseUntilMs(y),
            };
          if (await o("WAWebPersistBotProfiles").hasStoredBotProfile(t)) {
            var b = babelHelpers.extends({}, C, {
              groupTosRequirements: null,
              lastFetchedTimeMs: y,
            });
            await o("WAWebPersistBotProfiles").mergeBotSupportFields(
              t,
              c ? babelHelpers.extends({}, b, { isDeleted: !0 }) : b,
            );
          } else await o("WAWebPersistBotProfiles").mergeBotSupportFields(t, C);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            f,
        );
      }
      return _;
    }
    async function d(e, t, n) {
      try {
        await o("WAWebSyncBotProfilePhoto").syncBotProfilePhoto(e, t, n);
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[syncBotSupportFields] failed to persist bot profile pic",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sbp-sync-persist-pic-error");
      }
    }
    l.syncBotSupportFields = c;
  },
  98,
);
