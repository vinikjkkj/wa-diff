__d(
  "WAWebGetOrQueryUsyncInfoContactAction",
  [
    "WALogger",
    "WAPromiseCache",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBizUpdateVerifiedInfoAction",
    "WAWebBizVerifiedLevelToString",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebContactQueryService",
    "WAWebContactSyncErrorCodes",
    "WAWebContactSyncLogger",
    "WAWebDBCreateLidPnMappings",
    "WAWebQueryExistsJob",
    "WAWebUsync",
    "WAWebUsyncUser",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(e) {
      var t = e.forceUsync,
        n = e.requestOrigin,
        a = e.wid,
        i = o("WAWebContactCollection").ContactCollection.get(a);
      if (
        t !== !0 &&
        i != null &&
        (i.name != null ||
          o("WAWebChatCollection").ChatCollection.get(a) != null)
      ) {
        var l,
          s,
          u = a.isRegularUserPn() ? !1 : void 0;
        return {
          wid: a,
          biz: i.isBusiness,
          bizInfo: i.isBusiness
            ? {
                verifiedName: {
                  level: r("WAWebBizVerifiedLevelToString")(i.verifiedLevel),
                  serial: null,
                  name: i.verifiedName,
                  isApi: !!i.isEnterprise,
                  isSmb: !!i.isSmb,
                  privacyMode: i.privacyMode,
                },
              }
            : null,
          disappearingMode: {
            duration: (l = i.disappearingModeDuration) != null ? l : 0,
            settingTimestamp:
              (s = i.disappearingModeSettingTimestamp) != null ? s : 0,
          },
          isUsernameSearch: u,
        };
      }
      var c = await o("WAWebQueryExistsJob").queryWidExists(a, n);
      if (c) {
        var d = c.biz,
          m = c.bizInfo;
        return (
          d &&
            m != null &&
            (await o("WAWebBizUpdateVerifiedInfoAction").updateVerifiedInfo(
              a,
              m.verifiedName,
            )),
          c
        );
      }
      return Promise.reject(r("err")("Invalid number"));
    }
    function c() {
      var e = o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebContactQueryService").ContactQueryService,
            ).queryPhoneExistsDeferred
          : o("WAWebQueryExistsJob").queryPhoneExistsDeferred,
        t = new (r("WAPromiseCache"))(
          function (t) {
            return e(t).then(function (e) {
              var t;
              return (t = e == null ? void 0 : e.result) != null ? t : null;
            });
          },
          {
            maxCached: 100,
            maxAge: 36e4,
            shouldCache: function (t) {
              return !!t;
            },
          },
        );
      return t;
    }
    async function d(e, t) {
      return m(e, t).applied;
    }
    function m(t, n) {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[usync] querying for biz info",
          ])),
      );
      var r = (n == null ? void 0 : n.withDisappearingMode) === !0,
        a = _(t, r),
        i = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
          requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
            .BUSINESS_CONTACT_CHAT,
          requestedCount: 1,
          protocols: a.protocols,
        }),
        l = o("WAWebContactSyncLogger").contactSyncLogger.executeWithLogging(
          i,
          function () {
            return a.execute();
          },
          o("WAWebContactSyncErrorCodes").QUERY_BUSINESS,
        );
      return {
        response: l,
        applied: l.then(function (e) {
          return p(t, r, i, e);
        }),
      };
    }
    async function p(e, t, n, r) {
      var a = r.error.all;
      if (
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[usync] biz info response",
            ])),
        ),
        a)
      )
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            n,
            a.errorCode,
            r,
            o("WAWebContactSyncErrorCodes").QUERY_BUSINESS,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            a.errorCode,
            a.errorText,
          )
        );
      var i = r.list;
      if (i.length !== 1)
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(n, r),
          null
        );
      var l = i[0],
        u = l.business,
        c = l.disappearing_mode,
        d = l.id;
      (await f(e, t ? c : null),
        u != null &&
          (await o("WAWebBizUpdateVerifiedInfoAction").updateVerifiedInfo(
            e,
            u.verifiedName,
          ),
          d != null &&
            d.isLid() &&
            u.pn != null &&
            (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
              mappings: [{ pn: u.pn, lid: d }],
              write: "now",
              learningSource: "usync",
            }))));
      var m = e.isRegularUserPn() ? !1 : void 0,
        p = { wid: d, biz: u != null, bizInfo: u, isUsernameSearch: m };
      return (
        o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(
          n,
          r,
          o("WAWebContactSyncLogger").createUpdateCounterWith({
            businessChange: u != null ? 1 : 0,
          }),
        ),
        p
      );
    }
    function _(e, t) {
      var n = new (o("WAWebUsync").USyncQuery)();
      return (
        n.withUser(new (o("WAWebUsyncUser").USyncUser)().withId(e)),
        n.withBusinessProtocol(),
        t && n.withDisappearingModeProtocol(),
        n
      );
    }
    async function f(e, t) {
      var n = o("WAWebQueryExistsJob").toDisappearingMode(t);
      n != null && (await o("WAWebQueryExistsJob").storeDisappearingMode(e, n));
    }
    ((l.getOrQueryUsyncInfo = u),
      (l.usyncContactCached = c),
      (l.queryUsyncBusiness = d),
      (l.startUsyncBusinessQuery = m));
  },
  98,
);
