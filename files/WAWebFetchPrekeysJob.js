__d(
  "WAWebFetchPrekeysJob",
  [
    "WAJids",
    "WALogger",
    "WAParsableXmlNode",
    "WASmaxPreKeysFetchKeyBundlesRPC",
    "WAWebAeaModuleLoadObserver",
    "WAWebBackendErrors",
    "WAWebPQGatingUtils",
    "WAWebPrekeysFetchWamEvent",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "cr:475",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "KeyResponseRules",
        function () {
          return n("cr:475");
        },
      ),
      u = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    async function c(e, t, n, a) {
      var i;
      (t === void 0 && (t = !1), n != null && d(e, n, t));
      var l = (a == null ? void 0 : a.requestPqBundles) === !0,
        c = {
          userArgs: e.map(function (e) {
            return {
              userJid: o("WAWebWidToJid").widToDeviceJid(e),
              userReason: m(t, l),
            };
          }),
          hasKeyPqsupportTrue:
            l ||
            ((a == null ? void 0 : a.pqSupport) === !0 &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()),
        },
        p = null,
        _ =
          s() == null
            ? await o("WASmaxPreKeysFetchKeyBundlesRPC").sendFetchKeyBundlesRPC(
                c,
              )
            : await o("WASmaxPreKeysFetchKeyBundlesRPC").sendFetchKeyBundlesRPC(
                c,
                {
                  onResponse: function (t) {
                    p = t;
                  },
                },
              );
      if (_.name === "FetchKeyBundlesResponseServerError") {
        var f = _.value.errorServerErrors.value;
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          Number(f.code),
          "fetchPrekeys: server error: " + f.code + " " + f.text,
        );
      } else if (_.name === "FetchKeyBundlesResponseRequestError") {
        var g = _.value.errorRequestErrorsFetch.value;
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          Number(g.code),
          "fetchPrekeys: request error: " + g.code + " " + g.text,
        );
      }
      var h = [],
        y = [],
        C = [],
        b =
          (i = s()) == null
            ? void 0
            : i.getRawPrekeyUsers(p, _.value.listUser.length);
      for (var v of _.value.listUser.entries()) {
        var S = v[0],
          R = v[1],
          L =
            R.userFetchKeyBundlesSuccessOrFetchKeyBundlesErrorOrFetchKeyBundlesErrorFallbackMixinGroup;
        e: {
          var E = L;
          if (
            ((typeof E == "object" && E !== null) || typeof E == "function") &&
            E.name === "FetchKeyBundlesUserSuccess" &&
            "value" in E
          ) {
            var k,
              I,
              T,
              D,
              x = E.value,
              $ = x.deviceIdentityMixin,
              P = x.elementValue,
              N = x.nonE2EEAttestationOrForceOverrideE2EEStateMixinGroup,
              M = x.pQKeyMixin,
              w = x.preKeyMixin,
              A = x.registrationElementValue,
              F = x.skeyIdKeyIDMixin,
              O = x.skeySignatureElementValue,
              B = x.skeyValueKeyDataMixin,
              W = {
                aeaEvidence:
                  (k =
                    (I = s()) == null
                      ? void 0
                      : I.parseAeaEvidenceFromKeyNode(
                          N,
                          b == null ? void 0 : b[S],
                        )) != null
                    ? k
                    : null,
                deviceIdentity:
                  (T = $ == null ? void 0 : $.deviceIdentityElementValue) !=
                  null
                    ? T
                    : null,
                identity: P,
                skey: {
                  id: o("WAParsableXmlNode").convertBytesToUint(
                    F.elementValue,
                    3,
                  ),
                  pubkey: B.elementValue,
                  signature: O,
                },
                key: w
                  ? {
                      id: o("WAParsableXmlNode").convertBytesToUint(
                        w.keyIdKeyIDMixin.elementValue,
                        3,
                      ),
                      pubkey:
                        (D = w.keyValueKeyDataMixin) == null
                          ? void 0
                          : D.elementValue,
                    }
                  : null,
                kyberKey: M
                  ? {
                      id: o("WAParsableXmlNode").convertBytesToUint(
                        M.idKeyIDMixin.elementValue,
                        3,
                      ),
                      publicKey: M.valuePQKeyDataMixin.elementValue,
                      signature: M.signatureElementValue,
                    }
                  : null,
                regId: o("WAParsableXmlNode").convertBytesToUint(A, 4),
                wid: o("WAWebWidFactory").createWid(R.jid),
              };
            W.wid.device != null &&
            W.wid.device !== o("WAJids").DEFAULT_DEVICE_ID
              ? y.push(W)
              : h.push(W);
            break e;
          }
          if (
            ((typeof E == "object" && E !== null) || typeof E == "function") &&
            E.name === "FetchKeyBundlesUserErrorFallback" &&
            "value" in E
          ) {
            var q = E.value,
              U = q.errorCode,
              V = q.errorText;
            C.push(r("err")("fetchPrekeys: list item error: " + U + " " + V));
            break e;
          }
          if (
            ((typeof E == "object" && E !== null) || typeof E == "function") &&
            E.name === "FetchKeyBundlesUserError" &&
            "value" in E
          ) {
            var H = E.value,
              G = H.errorCode,
              z = H.errorText;
            C.push(r("err")("fetchPrekeys: list item error: " + G + " " + z));
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              E,
          );
        }
      }
      if (h.length === 0 && y.length === 0 && C.length === 0)
        throw new u("fetchPrekeys: empty key info");
      return { prekeyBundles: [].concat(h, y), errors: C };
    }
    function d(t, n, a) {
      try {
        new (o("WAWebPrekeysFetchWamEvent").PrekeysFetchWamEvent)({
          onIdentityChange: a,
          prekeysFetchContext: n,
          prekeysFetchCount: t.length,
          prekeysFetchHostedDeviceCount: t.filter(function (e) {
            return e.isHosted();
          }).length,
        }).commit();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "fetchPrekeys: failed to report the prekey fetch",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("prekeys-fetch-report-fail");
      }
    }
    function m(e, t) {
      return e ? "identity" : t ? "pq" : void 0;
    }
    ((l.EmptyKeyInfoError = u), (l.fetchPrekeys = c));
  },
  98,
);
