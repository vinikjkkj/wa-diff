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
        u = a.pauseOnGroupMembershipError,
        c = u === void 0 ? !0 : u,
        m = a.tombstoneOnMissing,
        p = m === void 0 ? !0 : m;
      if (o("WAWebBotStaticProfiles").isStaticProfile(t)) return !1;
      var _ = o("WATimeUtils").unixTimeMs(),
        f = await o("WAWebFetchWassBotProfileGQL").fetchWassBotProfileGQL(
          t.user,
          l,
        ),
        g = !0;
      e: {
        var h = f;
        if (
          (((typeof h == "object" && h !== null) || typeof h == "function") &&
            h.type === "error") ||
          (((typeof h == "object" && h !== null) || typeof h == "function") &&
            h.type === "graphql-error")
        ) {
          var y;
          ((g = !1),
            f.type === "graphql-error" &&
              o("WAWebBotProfileFetchPause").isPausingBotProfileErrorCode(
                (y = f.error.source) == null ? void 0 : y.errors,
                { pauseOnGroupMembershipError: c },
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
                f.type,
              )
              .sendLogs("sbp-sync-fetch-failed"));
          break e;
        }
        if (
          ((typeof h == "object" && h !== null) || typeof h == "function") &&
          h.type === "exists" &&
          "value" in h
        ) {
          var C = h.value;
          await o("WAWebPersistBotProfiles").mergeBotSupportFields(t, {
            creatorLid: C.creatorLid,
            fetchPauseUntilMs: null,
            generatedEmoji: C.generatedEmoji,
            hcaEntrypointId: C.hcaEntrypointId,
            groupTosRequirements: C.groupTosRequirements,
            name: C.name,
            product: C.product,
            isDeprecated: C.isDeprecated,
            isDeleted: !1,
            lastFetchedTimeMs: o("WATimeUtils").unixTimeMs(),
          });
          try {
            o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() &&
            o("WAWebBotProduct").usesMuseGroupTosNotice(C.product)
              ? await o("WAWebBotTos").refreshMuseGroupTosNotices()
              : await o("WAWebBotTos").refreshBotTosRequirements(
                  C.groupTosRequirements,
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
          await d(t, C, _);
          break e;
        }
        if (
          ((typeof h == "object" && h !== null) || typeof h == "function") &&
          h.type === "deleted"
        ) {
          var b = o("WATimeUtils").unixTimeMs(),
            v = {
              fetchPauseUntilMs: o(
                "WAWebBotProfileFetchPause",
              ).getBotProfileFetchPauseUntilMs(b),
            };
          if (await o("WAWebPersistBotProfiles").hasStoredBotProfile(t)) {
            var S = babelHelpers.extends({}, v, {
              groupTosRequirements: null,
              lastFetchedTimeMs: b,
            });
            await o("WAWebPersistBotProfiles").mergeBotSupportFields(
              t,
              p ? babelHelpers.extends({}, S, { isDeleted: !0 }) : S,
            );
          } else await o("WAWebPersistBotProfiles").mergeBotSupportFields(t, v);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            h,
        );
      }
      return g;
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
