__d(
  "WAWebContactDiscoveryJob",
  [
    "WAPhoneFindCC",
    "WAWebBackendErrors",
    "WAWebContactSyncLogger",
    "WAWebDBCreateLidPnMappings",
    "WAWebMexContactDiscoveryJob",
    "WAWebUsync",
    "WAWebUsyncContact",
    "WAWebUsyncUser",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWorkAccountContactAction",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 500,
      s = 42901,
      u = 42902;
    async function c(t, n, r) {
      var a = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
          requestOrigin:
            n != null
              ? n
              : o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.UNKNOWN,
          requestedCount: 1,
          protocols: [
            new (o("WAWebUsyncContact").USyncContactProtocol)(
              o("WAWebUsync").USYNC_ADDRESSING_MODE.LID,
            ),
          ],
        }),
        i;
      try {
        i = await o("WAWebMexContactDiscoveryJob").mexContactDiscovery({
          contacts: [t],
          context: "SEARCH",
        });
      } catch (e) {
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            e instanceof o("WAWebBackendErrors").ServerStatusCodeError
              ? e.statusCode
              : void 0,
            void 0,
            r,
          ),
          e
        );
      }
      var l = i.outcomes[0];
      if (l.type === "failed" || l.type === "withheld")
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            e,
            void 0,
            r,
          ),
          new (o("WAWebBackendErrors").MexServerStatusCodeError)(
            e,
            "contact discovery " + l.type,
            { backoffMs: i.retryAfterMs, retryable: l.type === "failed" },
          )
        );
      var s = l.type === "username_error" ? d(l.error) : null;
      if (s != null)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            s,
            void 0,
            r,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(s, l.type)
        );
      return (
        l.type === "resolved" &&
          l.isWorkAccount === !0 &&
          (await o(
            "WAWebWorkAccountContactAction",
          ).rememberWorkAccountsFromContactSync([l.lid])),
        o("WAWebContactSyncLogger").contactSyncLogger.logMexSuccess(
          a,
          l.type === "resolved" ? 1 : 0,
        ),
        l
      );
    }
    function d(e) {
      return e === "REQUESTOR_RATE_OVERLIMIT"
        ? s
        : e === "REQUESTEE_RATE_OVERLIMIT"
          ? u
          : e === "PIN_REQUIRED"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function m(e, t) {
      return p([{ lid: e, normalizedPhone: t }]);
    }
    async function p(e) {
      var t = r("compactMap")(e, function (e) {
        var t = e.lid,
          n = e.normalizedPhone;
        if (n == null) return null;
        var a = o("WAPhoneFindCC").extractDigits(n) + "@c.us";
        return r("WAWebWid").isWid(a)
          ? { pn: o("WAWebWidFactory").createUserWidOrThrow(a), lid: t }
          : null;
      });
      t.length !== 0 &&
        (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
          mappings: t,
          write: "now",
          learningSource: "usync",
        }));
    }
    async function _(e, t, n) {
      var r,
        a = new (o("WAWebUsync").USyncQuery)()
          .withBusinessProtocol()
          .withUser(new (o("WAWebUsyncUser").USyncUser)().withId(e)),
        i = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
          requestOrigin:
            t != null
              ? t
              : o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.UNKNOWN,
          requestedCount: 1,
          protocols: a.protocols,
        }),
        l = await o(
          "WAWebContactSyncLogger",
        ).contactSyncLogger.executeWithLogging(
          i,
          function () {
            return a.execute();
          },
          n,
        ),
        s = l.error.all;
      if (s)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            i,
            s.errorCode,
            l,
            n,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            s.errorCode,
            s.errorText,
          )
        );
      o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(i, l);
      var u = (r = l.list[0]) == null ? void 0 : r.business;
      return u == null
        ? null
        : (u.pn != null &&
            (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
              mappings: [{ pn: u.pn, lid: e }],
              write: "now",
              learningSource: "usync",
            })),
          u);
    }
    ((l.discoverContactForSearch = c),
      (l.storeDiscoveredLidPnMapping = m),
      (l.storeDiscoveredLidPnMappings = p),
      (l.fetchBusinessForLid = _));
  },
  98,
);
