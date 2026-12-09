__d(
  "WAWebFetchResendMissingKeyJob",
  [
    "WALogger",
    "WAParsableXmlNode",
    "WAPromiseQueue",
    "WASmaxPreKeysFetchMissingPreKeysRPC",
    "WAWap",
    "WAWebApiDeviceList",
    "WAWebBackendErrors",
    "WAWebDeviceListPk",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebPQGatingUtils",
    "WAWebProcessKeyBundle",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "cr:475",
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
      f,
      g,
      h,
      y = new (o("WAPromiseQueue").PromiseQueueMap)();
    async function C(t) {
      await o(
        "WAWebEventsWaitForOfflineDeliveryEnd",
      ).waitForOfflineDeliveryEnd();
      var n = Array.from(
          new Set(
            t.map(function (e) {
              return o("WAWebWidFactory").asUserWidOrThrow(e).toString();
            }),
          ),
        ).map(function (e) {
          return o("WAWebWidFactory").createUserWidOrThrow(e);
        }),
        r = n
          .map(function (e) {
            return e.toString();
          })
          .join();
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "fetchResendMissingKeys ",
            "",
          ])),
        r,
      );
      var a = y.waitIfPending(r);
      return a
        ? (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "fetchResendMissingKeys deduped ",
                "",
              ])),
            r,
          ),
          a)
        : y.enqueueHandlers(r, b(n));
    }
    async function b(e) {
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "fetchResendMissingKeys: start fetching key for ",
            " wids",
          ])),
        e.length,
      );
      var t = await R(e),
        r = await L(t),
        a = new Map();
      t.forEach(function (e, t) {
        var n = r[t],
          i = o("WAWebWidFactory").asUserWidOrThrow(e).toString(),
          l = a.get(i) || [];
        if (n != null) {
          var s;
          l.push({ id: (s = e.device) != null ? s : 0, regId: n });
        }
        a.set(i, l);
      });
      var i = v(a, t),
        l = i.args,
        s = i.remap;
      if (l.length !== 0) {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "fetchResendMissingKeys: start sending fetching iq for ",
              " wids",
            ])),
          e.length,
        );
        var _ = {
            userArgs: l,
            hasKeyFetchPqsupportTrue:
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled(),
          },
          f = null,
          g =
            n("cr:475") == null
              ? await o(
                  "WASmaxPreKeysFetchMissingPreKeysRPC",
                ).sendFetchMissingPreKeysRPC(_)
              : await o(
                  "WASmaxPreKeysFetchMissingPreKeysRPC",
                ).sendFetchMissingPreKeysRPC(_, {
                  onResponse: function (t) {
                    f = t;
                  },
                });
        e: {
          var h = g;
          if (
            ((typeof h == "object" && h !== null) || typeof h == "function") &&
            h.name === "FetchMissingPreKeysResponseSuccess" &&
            "value" in h
          ) {
            var y = h.value;
            return (
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "fetchResendMissingKeys: start processing keys for ",
                    " wids",
                  ])),
                e.length,
              ),
              E(y, f, s)
            );
            break e;
          }
          if (
            ((typeof h == "object" && h !== null) || typeof h == "function") &&
            h.name === "FetchMissingPreKeysResponseServerError" &&
            "value" in h
          ) {
            var C = h.value,
              b = C.errorServerErrors.value;
            return (
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "fetchResendMissingKeys failed: ",
                    ":",
                    "",
                  ])),
                b.code,
                b.text,
              ),
              Promise.reject(
                new (o("WAWebBackendErrors").ServerStatusCodeError)(
                  Number(b.code),
                  b.text,
                ),
              )
            );
            break e;
          }
          if (
            ((typeof h == "object" && h !== null) || typeof h == "function") &&
            h.name === "FetchMissingPreKeysResponseRequestError" &&
            "value" in h
          ) {
            var S = h.value,
              k = S.errorRequestErrorsFetch.value;
            return (
              o("WALogger").LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "fetchResendMissingKeys failed: ",
                    ":",
                    "",
                  ])),
                k.code,
                k.text,
              ),
              Promise.reject(
                new (o("WAWebBackendErrors").ServerStatusCodeError)(
                  Number(k.code),
                  k.text,
                ),
              )
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              h,
          );
        }
      }
    }
    function v(e, t) {
      var n = new Map();
      e.forEach(function (e, t) {
        var r,
          a = o("WAWebWidFactory").createUserWidOrThrow(t),
          i = o("WAWebSignalCommonUtils").resolveLidDeviceWid(a);
        if (i != null) {
          var l = o("WAWebWidFactory").asUserWidOrThrow(i),
            s = l.toString(),
            u = (r = n.get(s)) != null ? r : { user: l, devices: new Map() };
          (e.forEach(function (e) {
            u.devices.has(e.id) || u.devices.set(e.id, e.regId);
          }),
            n.set(s, u));
        }
      });
      var r = [];
      return (
        n.forEach(function (e) {
          var t = e.devices,
            n = e.user;
          r.push({
            userJid: o("WAWebWidToJid").widToUserJid(
              o("WAWebWidFactory").asUserWidOrThrow(n),
            ),
            hasUserReasonIdentity: !1,
            deviceArgs: Array.from(t.entries()).map(function (e) {
              var t = e[0],
                n = e[1];
              return {
                deviceId: t,
                registrationElementValue: o("WAWap").BIG_ENDIAN_CONTENT(n),
              };
            }),
          });
        }),
        { args: r, remap: S(e, t) }
      );
    }
    function S(e, t) {
      var n = new Map();
      e.forEach(function (e, t) {
        var r = o("WAWebWidFactory").createUserWidOrThrow(t),
          a = o("WAWebSignalCommonUtils").resolveLidDeviceWid(r);
        if (a != null) {
          var i = o("WAWebWidFactory").asUserWidOrThrow(a),
            l = i.toString();
          (r.equals(i) || !n.has(l)) && n.set(l, r);
        }
      });
      var r = new Map();
      return (
        t.forEach(function (e) {
          var t,
            n = o("WAWebWidFactory").asUserWidOrThrow(e),
            a = o("WAWebSignalCommonUtils").resolveLidDeviceWid(n);
          if (a != null) {
            var i = o("WAWebWidFactory").asUserWidOrThrow(a),
              l = i.toString() + ":" + ((t = e.device) != null ? t : 0);
            (n.equals(i) || !r.has(l)) && r.set(l, n);
          }
        }),
        { requestedUserByDeviceKey: r, requestedUserByWireKey: n }
      );
    }
    async function R(e) {
      o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "fetchResendMissingKeys: find ",
            " users",
          ])),
        e.length,
      );
      var t = await o("WAWebApiDeviceList").getDeviceIds(e),
        n = new Map();
      return (
        t.forEach(function (t, r) {
          if (t) {
            var a = t.devices;
            a.forEach(function (e) {
              if (e.id !== 0) {
                var r = o("WAWebWidFactory").createDeviceWidFromDeviceListPk(
                  t.id,
                  e.id,
                  e.isHosted,
                );
                n.set(r.toString(), r);
              }
            });
          }
          var i = o("WAWebWidFactory").asUserWidOrThrow(e[r]);
          n.set(i.toString(), i);
        }),
        Array.from(n.values())
      );
    }
    function L(e) {
      var t = e.map(function (e) {
        return o("WAWebUserUtils").isMeDevice(e)
          ? o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .getLocalRegistrationId()
          : o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .loadSession(
                String(o("WAWebSignalCommonUtils").createSignalAddress(e)),
              )
              .then(function (e) {
                var t,
                  n = e instanceof ArrayBuffer ? void 0 : e,
                  r = n == null ? void 0 : n.sessions;
                if (r) {
                  for (var o in r)
                    if (r[o].indexInfo.closed === -1)
                      return r[o].registrationId;
                }
                return n == null || (t = n.remote) == null ? void 0 : t.regId;
              });
      });
      return Promise.all(t);
    }
    async function E(e, t, r) {
      var a =
          n("cr:475") == null
            ? void 0
            : n("cr:475").getRawPrekeyUsers(t, e.listUser.length),
        i = [],
        l = 0,
        s = [];
      if (
        (e.listUser.forEach(function (e, t) {
          var u =
            e.userFetchMissingPreKeysSuccessOrFetchMissingPreKeysErrorOrFetchMissingPreKeysErrorFallbackMixinGroup;
          switch (u.name) {
            case "FetchMissingPreKeysUserSuccess": {
              var c = u.value,
                d = c.device,
                m = c.jid,
                p = o("WAWebWidFactory").createWid(m),
                _ =
                  n("cr:475") == null
                    ? void 0
                    : n("cr:475").getRawPrekeyDevices(
                        a == null ? void 0 : a[t],
                        d.length,
                      );
              d.forEach(function (e, t) {
                var a,
                  u,
                  c,
                  d = e.deviceSuccessOrFetchMissingPreKeysErrorMixinGroup;
                if (d.name === "FetchMissingPreKeysDeviceError") {
                  (l++,
                    s.length < 3 &&
                      s.push(
                        m +
                          ":" +
                          e.id +
                          ": " +
                          d.value.errorCode +
                          ":" +
                          d.value.errorText,
                      ));
                  return;
                }
                var f = d.value,
                  g = f.preKeyMixin,
                  h = f.pQKeyMixin,
                  y = k(p, e.id, r);
                i.push({
                  aeaEvidence:
                    (a =
                      n("cr:475") == null
                        ? void 0
                        : n("cr:475").parseAeaEvidenceFromKeyNode(
                            f.nonE2EEAttestationOrForceOverrideE2EEStateMixinGroup,
                            _ == null ? void 0 : _[t],
                          )) != null
                      ? a
                      : null,
                  identity: f.elementValue,
                  deviceIdentity:
                    (u =
                      (c = f.deviceIdentityMixin) == null
                        ? void 0
                        : c.deviceIdentityElementValue) != null
                      ? u
                      : null,
                  skey: {
                    id: o("WAParsableXmlNode").convertBytesToUint(
                      f.skeyIdKeyIDMixin.elementValue,
                      3,
                    ),
                    pubkey: f.skeyValueKeyDataMixin.elementValue,
                    signature: f.skeySignatureElementValue,
                  },
                  key: g && {
                    id: o("WAParsableXmlNode").convertBytesToUint(
                      g.keyIdKeyIDMixin.elementValue,
                      3,
                    ),
                    pubkey: g.keyValueKeyDataMixin.elementValue,
                  },
                  kyberKey: h
                    ? {
                        id: o("WAParsableXmlNode").convertBytesToUint(
                          h.idKeyIDMixin.elementValue,
                          3,
                        ),
                        publicKey: h.valuePQKeyDataMixin.elementValue,
                        signature: h.signatureElementValue,
                      }
                    : null,
                  regId: o("WAParsableXmlNode").convertBytesToUint(
                    f.registrationElementValue,
                    4,
                  ),
                  wid: o("WAWebWidFactory").createDeviceWidFromDeviceListPk(
                    o("WAWebDeviceListPk").createDeviceListPK(y),
                    e.id,
                    !1,
                  ),
                });
              });
              return;
            }
            case "FetchMissingPreKeysUserErrorFallback":
            case "FetchMissingPreKeysUserError": {
              var f = u.value;
              (l++,
                s.length < 3 &&
                  s.push(e.jid + ": " + f.errorCode + ":" + f.errorText));
              return;
            }
          }
        }),
        l > 0 &&
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "fetchResendMissingKeys failed for ",
                  " users/devices => ",
                  "",
                ])),
              l,
              s,
            )
            .sendLogs("fetchResendMissingKeys-user-error"),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "fetchResendMissingKeys: parsed ",
              " keys",
            ])),
          i.length,
        ),
        i.length > 0)
      ) {
        var u = await o("WAWebProcessKeyBundle").processKeyBundles(i),
          c = u.processedPrekeyCount;
        o("WALogger").LOG(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "fetchResendMissingKeys: ",
              "/",
              " E2E sessions",
            ])),
          c,
          i.length,
        );
      }
    }
    function k(e, t, n) {
      var r,
        o,
        a = e.toString();
      return (r =
        (o = n.requestedUserByDeviceKey.get(a + ":" + t)) != null
          ? o
          : n.requestedUserByWireKey.get(a)) != null
        ? r
        : e;
    }
    l.fetchResendMissingKeys = C;
  },
  98,
);
