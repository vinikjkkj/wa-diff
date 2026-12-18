__d(
  "WAWebBroadcastSenderKeyManager",
  [
    "WALogger",
    "WAWebAudienceExpressionTypes",
    "WAWebBroadcastDeviceClassifier",
    "WAWebBroadcastKeyDistribution",
    "WAWebBroadcastSenderKeyRetriedDevices",
    "WAWebModelStorageUtils",
    "WAWebSchemaBroadcastMetadata",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    async function _(e) {
      var t = await o("WAWebSchemaBroadcastMetadata")
        .getBroadcastMetadataTable()
        .get(e);
      return f(t);
    }
    function f(e) {
      var t, n;
      return {
        rotateKey:
          (t = e == null ? void 0 : e.senderKeyRotate) != null ? t : !1,
        senderKey: new Set(
          (n = e == null ? void 0 : e.senderKeyDevices) != null ? n : [],
        ),
      };
    }
    async function g(t, n, r) {
      (r === void 0 && (r = []),
        !(!n && r.length === 0) &&
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:senderkey] updateBroadcastSenderKeyState: broadcastListId=",
                ", isRotation=",
                ", devices=",
                "",
              ])),
            t,
            String(n),
            r.length,
          ),
          await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["broadcast-metadata", "user-prefs"],
              async function (e) {
                var a,
                  i,
                  l,
                  u,
                  c = e[0],
                  d = e[1],
                  m = await c.get(t);
                if (!(n && m != null && m.senderKeyRotate)) {
                  var p = await o(
                      "WAWebBroadcastSenderKeyRetriedDevices",
                    ).readRetriedDevices(d),
                    _ = (a = p[t]) != null ? a : [];
                  if (_.length > 0) {
                    var f = new Set(
                        r.map(function (e) {
                          return e.toString();
                        }),
                      ),
                      g =
                        n || (m != null && m.senderKeyRotate)
                          ? []
                          : _.filter(function (e) {
                              return !f.has(e);
                            });
                    g.length !== _.length &&
                      (await o(
                        "WAWebBroadcastSenderKeyRetriedDevices",
                      ).writeRetriedDevices(
                        d,
                        o(
                          "WAWebBroadcastSenderKeyRetriedDevices",
                        ).withListRetriedDevices(p, t, g),
                      ));
                  }
                  var h;
                  if (n) h = [];
                  else {
                    var y,
                      C =
                        m != null && m.senderKeyRotate
                          ? new Set()
                          : new Set(
                              (y = m == null ? void 0 : m.senderKeyDevices) !=
                                null
                                ? y
                                : [],
                            );
                    (r.forEach(function (e) {
                      return C.add(e.toString());
                    }),
                      (h = Array.from(C)));
                  }
                  (await c.createOrReplace({
                    id: t,
                    audienceExpression:
                      (i = m == null ? void 0 : m.audienceExpression) != null
                        ? i
                        : o("WAWebAudienceExpressionTypes")
                            .DEFAULT_AUDIENCE_EXPRESSION,
                    customAudienceFbid:
                      m == null ? void 0 : m.customAudienceFbid,
                    recipients:
                      (l = m == null ? void 0 : m.recipients) != null ? l : [],
                    labels:
                      (u = m == null ? void 0 : m.labels) != null ? u : [],
                    senderKeyDevices: h,
                    senderKeyRotate: n,
                  }),
                    o("WALogger").LOG(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "[broadcast:senderkey] updateBroadcastSenderKeyState: ",
                          "",
                        ])),
                      n
                        ? "marked for rotation"
                        : "updated " + r.length + " devices, total=" + h.length,
                    ));
                }
              },
              "updateBroadcastSenderKeyState",
            )));
    }
    async function h(e, t) {
      await g(t, !1, e);
    }
    async function y(e, t) {
      var n = e.toString();
      await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["broadcast-metadata", "user-prefs"],
          async function (r) {
            var a,
              i,
              l = r[0],
              s = r[1],
              c = await l.get(t),
              d =
                (a = c == null ? void 0 : c.senderKeyDevices) != null ? a : [];
            if (d.includes(n)) {
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[broadcast:senderkey] Removing device from sender key tracking (retry received), deviceType=",
                    "",
                  ])),
                o("WAWebBroadcastDeviceClassifier").classifyBroadcastDevice(e),
              );
              var m = await o(
                  "WAWebBroadcastSenderKeyRetriedDevices",
                ).readRetriedDevices(s),
                p = new Set((i = m[t]) != null ? i : []);
              (p.add(n),
                await o(
                  "WAWebBroadcastSenderKeyRetriedDevices",
                ).writeRetriedDevices(
                  s,
                  o(
                    "WAWebBroadcastSenderKeyRetriedDevices",
                  ).withListRetriedDevices(m, t, Array.from(p)),
                ),
                await l.merge(t, {
                  senderKeyDevices: d.filter(function (e) {
                    return e !== n;
                  }),
                }));
            }
          },
          "markForgetBroadcastSenderKey",
        );
    }
    async function C(e, t) {
      var n = y(e, t).catch(function (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:senderkey] forget on retry failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("broadcast-sk-forget-on-retry-failed");
      });
      o(
        "WAWebBroadcastSenderKeyRetriedDevices",
      ).isRetriedDeviceRotationEnabled() && (await n);
    }
    async function b(e, t, n, r) {
      o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "[broadcast:senderkey] getBroadcastSkDistribList: broadcastListId=",
            ", recipients=",
            ", devices=",
            "",
          ])),
        n,
        t.length,
        e.length,
      );
      var a = [].concat(t, [r]),
        i = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["broadcast-metadata", "user-prefs"],
            async function (e) {
              var t,
                r = e[0],
                a = e[1],
                i = await r.get(n),
                l = await o(
                  "WAWebBroadcastSenderKeyRetriedDevices",
                ).readRetriedDevices(a);
              return {
                broadcastSenderKeyRecord: f(i),
                listRetriedDevices: (t = l[n]) != null ? t : [],
              };
            },
            "readBroadcastSenderKeyState",
          ),
        l = i.broadcastSenderKeyRecord,
        s = i.listRetriedDevices;
      if (!l.rotateKey && s.length > 0) {
        var u = o("WAWebBroadcastKeyDistribution").filterRecipientDevices(e, a),
          c = new Set(u.map(String)),
          _ = s.some(function (e) {
            return !l.senderKey.has(e) && !c.has(e);
          });
        if (_)
          return (
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:senderkey] getBroadcastSkDistribList: rotating key, a device that sent a retry receipt is no longer a recipient",
                ])),
            ),
            await g(n, !0),
            { rotateKey: !0, skDistribList: u, participantList: [] }
          );
      }
      if (l.rotateKey || l.senderKey.size === 0)
        return o("WAWebBroadcastKeyDistribution").handleFullDistribution(
          e,
          a,
          l,
        );
      var h = o("WAWebBroadcastKeyDistribution").handlePartialDistribution(
          e,
          a,
          l,
        ),
        y = h.participantList,
        C = h.senderKeyHitCount,
        b = h.skDistribList,
        v = o("WAWebBroadcastKeyDistribution").checkAndHandleSecurityRotation({
          allDeviceList: e,
          extendedRecipients: a,
          senderKeyHitCount: C,
          storedKeyCount: l.senderKey.size,
        });
      return v != null
        ? (await g(n, !0), v)
        : (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:senderkey] getBroadcastSkDistribList: distributing to ",
                " devices, ",
                " already have keys",
              ])),
            b.length,
            y.length,
          ),
          { rotateKey: l.rotateKey, skDistribList: b, participantList: y });
    }
    ((l.forgetBroadcastSenderKeyOnRetry = C),
      (l.getBroadcastSenderKeyMap = _),
      (l.markBroadcastHasSenderKey = h),
      (l.markForgetBroadcastSenderKey = y),
      (l.getBroadcastSkDistribList = b));
  },
  98,
);
