__d(
  "WAWebAdvSyncDeviceListApi",
  [
    "WALogger",
    "WAWebAdvHandlerApi",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebContactSyncErrorCodes",
    "WAWebContactSyncLogger",
    "WAWebContactSyncUtils",
    "WAWebDeviceListPk",
    "WAWebGetIdentityKeysJob",
    "WAWebIdentityFunction",
    "WAWebPhashUtils",
    "WAWebUserUtils",
    "WAWebUsync",
    "WAWebUsyncUser",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = new Map();
    async function d(e, t) {
      var n = e.context,
        r = e.phash,
        a = e.wids;
      if (r != null) {
        var i = await o("WAWebApiDeviceList").getDeviceIds(a),
          l = i.map(function (e) {
            return e == null
              ? []
              : e.devices.map(function (t) {
                  return o("WAWebWidFactory").createDeviceWidFromDeviceListPk(
                    e.id,
                    t.id,
                    t.isHosted,
                  );
                });
          }),
          s = l.flatMap(o("WAWebIdentityFunction").identityFunction),
          u = await o("WAWebPhashUtils").phashV2(s);
        if (r === u) return;
      }
      var d = new Set(),
        _ = [];
      if (
        (a.forEach(function (e) {
          var t = c.get(o("WAWebDeviceListPk").createDeviceListPK(e));
          t ? d.add(t) : _.push(e);
        }),
        _.length === 0)
      ) {
        await m(Array.from(d), t);
        return;
      }
      var f = p(_, n);
      (_.map(function (e) {
        c.set(o("WAWebDeviceListPk").createDeviceListPK(e), f);
      }),
        await m([f].concat(Array.from(d)), t));
    }
    async function m(e, t) {
      var n = await Promise.all(e),
        r = n.find(function (e) {
          return e != null;
        });
      if ((t == null ? void 0 : t.throwOnFailure) === !0 && r != null) throw r;
    }
    async function p(t, n) {
      try {
        var a = await o("WAWebApiDeviceList").getDeviceInfoForSync(t),
          i = a.map(function (e) {
            return e == null
              ? []
              : e.devices.map(function (t) {
                  return o("WAWebWidFactory").createDeviceWidFromDeviceListPk(
                    e.id,
                    t.id,
                    t.isHosted,
                  );
                });
          }),
          l = await Promise.all(
            i.map(function (e) {
              return e.length === 0 ? "" : o("WAWebPhashUtils").phashV2(e);
            }),
          ),
          s = t.map(function (e, t) {
            var n, r;
            return {
              id: e,
              hash: l[t],
              ts: (n = a[t]) == null ? void 0 : n.timestamp,
              expectedTs: (r = a[t]) == null ? void 0 : r.expectedTs,
            };
          });
        return g(s, n);
      } catch (t) {
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to sync device list with error: ",
                "",
              ])),
            t,
          ),
          r("getErrorSafe")(t)
        );
      } finally {
        t.map(function (e) {
          c.delete(o("WAWebDeviceListPk").createDeviceListPK(e));
        });
      }
    }
    async function _() {
      await d({
        wids: o("WAWebUserUtils").getMeDeviceWids(),
        context: null,
        phash: null,
      });
    }
    async function f(e) {
      return (
        await d({ wids: e, context: null, phash: null }),
        o("WAWebApiDeviceList").getDeviceIds(e)
      );
    }
    async function g(e, t) {
      if (e.length !== 0) {
        var n = e.map(function (e) {
            return e.id;
          }),
          a = o("WAWebContactSyncUtils").getDeviceSyncBackfillPnWids(n);
        o("WAWebApiContact").checkPnToLidMapping(
          n,
          o("WAWebApiContact").CheckPnToLidMappingCaller
            .WAWEB_ADV_SYNC_DEVICE_LIST_SEND_DEVICE_SYNC_REQUEST,
        );
        var i = new (o("WAWebUsync").USyncQuery)()
          .withContext(t || "interactive")
          .withDeviceProtocol();
        y(e).forEach(function (e) {
          e.id.user !== "0" &&
            i.withUser(
              new (o("WAWebUsyncUser").USyncUser)()
                .withId(e.id)
                .withDeviceHash(String(e.hash))
                .withTs(e.ts)
                .withExpectedTs(e.expectedTs),
            );
        });
        var l = o(
            "WAWebContactSyncLogger",
          ).contactSyncLogger.createEventContext({
            syncType: o("WAWebContactSyncLogger").getSyncTypeString(
              t || "interactive",
              "query",
            ),
            requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
              .DEVICE_REQUEST,
            requestedCount: e.length,
            protocols: i.protocols,
          }),
          c = await o(
            "WAWebContactSyncLogger",
          ).contactSyncLogger.executeWithLogging(
            l,
            function () {
              return i.execute();
            },
            o("WAWebContactSyncErrorCodes").DEVICE_SYNC,
          ),
          d = c.error.all;
        if (d)
          throw (
            o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
              l,
              d.errorCode,
              c,
              o("WAWebContactSyncErrorCodes").DEVICE_SYNC,
            ),
            r("err")(
              "syncDeviceList: error " + d.errorCode + ": " + d.errorText,
            )
          );
        c.error.devices &&
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "syncDeviceList: error ",
                ": ",
                "",
              ])),
            c.error.devices.errorCode,
            c.error.devices.errorText,
          );
        var m = c.list.filter(function (e) {
          return !("errorCode" in e.devices);
        });
        ((m = m.map(function (e) {
          return { wid: e.id, devices: e.devices };
        })),
          (m = o("WAWebContactSyncUtils").backfillMissingDeviceSyncEntries(
            a,
            m,
          )));
        var p = m
            .filter(function (e) {
              var t;
              return (t = e.devices.keyIndex) == null
                ? void 0
                : t.signedKeyIndexBytes;
            })
            .map(function (e) {
              return e.wid;
            }),
          _ = c.list.length - p.length,
          f = p
            .map(function (e) {
              return e.toString();
            })
            .join(",");
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[syncDeviceList] skip ",
                "/",
                " users=",
                "",
              ])),
            _,
            c.list.length,
            f,
          ),
          await o("WAWebGetIdentityKeysJob").getAndStoreIdentityKeys(p),
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(
            l,
            c,
            o("WAWebContactSyncLogger").createUpdateCounterWith({
              deviceChange: m.length,
            }),
          ),
          await o("WAWebAdvHandlerApi").handleADVDeviceSyncResult(m),
          h(c)
        );
      }
    }
    function h(e) {
      var t,
        n,
        o =
          (t = e.list.find(function (e) {
            return "errorCode" in e.devices;
          })) == null
            ? void 0
            : t.devices,
        a = (n = e.error.devices) != null ? n : o;
      return a != null && "errorCode" in a
        ? r("err")(
            "syncDeviceList: device error " + a.errorCode + ": " + a.errorText,
          )
        : null;
    }
    function y(e) {
      if (!r("justknobx")._("109")) return e;
      var t = o("WAWebUserUtils").getMaybeMeLidUser();
      if (t == null) return e;
      var n = function (t) {
        return !t.id.isHosted() && o("WAWebUserUtils").isMePnUser(t.id);
      };
      if (!e.some(n)) return e;
      var a = [],
        i = !1;
      for (var l of e) {
        var s =
          n(l) || (!l.id.isHosted() && l.id.isSameAccountAndAddressingMode(t));
        s
          ? i ||
            (a.push(babelHelpers.extends({}, l, { id: t, hash: "" })), (i = !0))
          : a.push(l);
      }
      return a;
    }
    ((l.syncDeviceList = d),
      (l.syncMyDeviceList = _),
      (l.syncAndGetDeviceList = f));
  },
  98,
);
