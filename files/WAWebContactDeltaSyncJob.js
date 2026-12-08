__d(
  "WAWebContactDeltaSyncJob",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAWebBackendErrors",
    "WAWebContactDiscoveryJob",
    "WAWebContactSyncApi",
    "WAWebContactSyncLogger",
    "WAWebHandleUsernameSync",
    "WAWebLidMigrationUtils",
    "WAWebMexContactSyncGating",
    "WAWebMexContactsDeltaSyncJob",
    "WAWebUsync",
    "WAWebUsyncContact",
    "WAWebUsyncUser",
    "WAWebWidFactory",
    "compactMap",
    "err",
    "getErrorSafe",
    "uniqueBy",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 500,
      m = 5e3;
    async function p(t, n) {
      if (!o("WAWebMexContactSyncGating").isMexContactsDeltaSyncEnabled())
        return null;
      var a = f(t),
        i = n.clientErrorCode,
        l = n.context,
        s = n.requestOrigin,
        u = n.waitForUsernameFollowUp,
        c = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "delta",
          ),
          requestOrigin: s,
          requestedCount: t.length,
          protocols: [
            new (o("WAWebUsyncContact").USyncContactProtocol)(
              o("WAWebUsync").USYNC_ADDRESSING_MODE.LID,
            ),
          ],
        }),
        p = a.phoneAdds,
        g = a.removedContacts,
        v = a.removes,
        S = a.usernameAdds,
        R;
      try {
        R = await o("WAWebMexContactsDeltaSyncJob").mexContactsDeltaSync({
          phoneAdds: p,
          usernameAdds: S.map(function (e) {
            var t = e.lid;
            return t;
          }),
          removes: v,
          context: l,
        });
      } catch (e) {
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            c,
            e instanceof o("WAWebBackendErrors").ServerStatusCodeError
              ? e.statusCode
              : void 0,
            void 0,
            i,
          ),
          _(e)
        );
      }
      if (C(R))
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            c,
            d,
            void 0,
            i,
          ),
          new (o("WAWebBackendErrors").MexServerStatusCodeError)(
            d,
            "contacts delta sync failed",
            { backoffMs: R.retryAfterMs, retryable: !0 },
          )
        );
      var L = S.filter(function (e) {
          var t = e.lid;
          return R.usernameOutcomes.get(t) === "on_whatsapp";
        }),
        E = r("uniqueBy")(
          [].concat(
            await y(R),
            L.map(function (e) {
              var t = e.lid;
              return t;
            }),
          ),
          function (e) {
            return e.toString();
          },
        );
      o("WAWebContactSyncLogger").contactSyncLogger.logMexSuccess(c, E.length);
      var k = [].concat(E, h(p, R.phoneOutcomes), g);
      k.length > 0 &&
        (await o("WAWebContactSyncApi")
          .markContactsSyncCompleted(k)
          .catch(function (t) {
            throw (
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[contacts-delta-sync] markContactsSyncCompleted failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("contacts-delta-sync-mark-sync-completed-error"),
              t
            );
          }));
      var I = b(E, L, s);
      return (
        u === !0 && (await Promise.race([I, o("WAPromiseDelays").delayMs(m)])),
        k
      );
    }
    function _(e) {
      return e instanceof o("WAWebBackendErrors").MexServerStatusCodeError ||
        !(e instanceof o("WAWebBackendErrors").ServerStatusCodeError)
        ? e
        : new (o("WAWebBackendErrors").MexServerStatusCodeError)(
            e.statusCode,
            e.message,
            { backoffMs: null, retryable: null },
          );
    }
    function f(e) {
      var t = [],
        n = [],
        r = [],
        o = [];
      for (var a of e)
        e: {
          var i = a;
          if (
            ((typeof i == "object" && i !== null) || typeof i == "function") &&
            i.type === "add"
          ) {
            var l = i;
            t.push(l.internationalPhoneNumber);
            break e;
          }
          if (
            ((typeof i == "object" && i !== null) || typeof i == "function") &&
            i.type === "add_username"
          ) {
            var s = i;
            n.push({ lid: s.lid, username: s.username });
            break e;
          }
          if (
            ((typeof i == "object" && i !== null) || typeof i == "function") &&
            i.type === "delete"
          ) {
            var u = i;
            (r.push(g(u.contact)), o.push(u.contact));
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              i,
          );
        }
      return { phoneAdds: t, usernameAdds: n, removes: r, removedContacts: o };
    }
    function g(e) {
      if (e.isLid())
        return {
          lid: o("WAWebLidMigrationUtils").toUserLid(e),
          normalizedPhone: null,
        };
      if (e.isRegularUserPn())
        return {
          lid: o("WAWebLidMigrationUtils").toUserLid(e),
          normalizedPhone: e.user,
        };
      throw (
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[contacts-delta-sync] delete of non LID/PN contact ",
                "",
              ])),
            e.toLogString(),
          )
          .sendLogs("unexpected_contact_type_in_delta_delete", {
            sampling: 0.1,
          }),
        r("err")("[contacts-delta-sync] contact to delete has no LID or phone")
      );
    }
    function h(e, t) {
      return r("compactMap")(e, function (e, n) {
        var a,
          i = (a = t[n]) == null ? void 0 : a.type;
        if (
          i !== "resolved" &&
          i !== "not_on_whatsapp" &&
          i !== "on_whatsapp_without_lid"
        )
          return null;
        try {
          return o("WAWebWidFactory").createUserWidOrThrow(e);
        } catch (e) {
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[contacts-delta-sync] answered phone number is not a valid user",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .tags("contact-sync")
              .sendLogs("contacts-delta-sync-invalid-answered-phone"),
            null
          );
        }
      });
    }
    async function y(e) {
      var t = r("compactMap")(e.phoneOutcomes, function (e) {
        return e.type === "resolved" ? e : null;
      });
      return (
        await o("WAWebContactDiscoveryJob").storeDiscoveredLidPnMappings(t),
        t.map(function (e) {
          var t = e.lid;
          return t;
        })
      );
    }
    function C(e) {
      return (
        e.removeFailed ||
        e.phoneOutcomes.some(function (e) {
          return e.type === "failed";
        }) ||
        Array.from(e.usernameOutcomes.values()).includes("failed")
      );
    }
    async function b(e, t, n) {
      if (e.length !== 0)
        try {
          var a,
            i = new (o("WAWebUsync").USyncQuery)()
              .withMode("query")
              .withContext("interactive")
              .withUsernameProtocol(),
            l = new Map(
              t.map(function (e) {
                var t = e.lid,
                  n = e.username;
                return [t.toString(), n];
              }),
            );
          e.forEach(function (e) {
            var t = new (o("WAWebUsyncUser").USyncUser)().withId(e),
              n = l.get(e.toString());
            i.withUser(n != null ? t.withUsername(n) : t);
          });
          var s = o(
              "WAWebContactSyncLogger",
            ).contactSyncLogger.createEventContext({
              syncType: o("WAWebContactSyncLogger").getSyncTypeString(
                "interactive",
                "query",
              ),
              requestOrigin: n,
              requestedCount: e.length,
              protocols: i.protocols,
            }),
            u = await i.execute(),
            d = (a = u.error.all) != null ? a : u.error.username;
          if (d != null) {
            o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
              s,
              d.errorCode,
            );
            return;
          }
          (o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(s, u),
            await o("WAWebHandleUsernameSync").handleUsernameSync(u));
        } catch (e) {
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-delta-sync] username follow-up failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("contact-sync")
            .sendLogs("contacts-delta-sync-username-follow-up-failed");
        }
    }
    l.syncContactDeltaViaMex = p;
  },
  98,
);
