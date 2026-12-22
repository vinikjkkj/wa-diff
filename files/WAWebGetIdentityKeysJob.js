__d(
  "WAWebGetIdentityKeysJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WALogger",
    "WAWap",
    "WAWebAeaModuleLoadObserver",
    "WAWebCommsWapMd",
    "WAWebCryptoCurve25519",
    "WAWebJidToWid",
    "WAWebProcessKeyBundle",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "cr:475",
    "cr:510",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "KeyResponseMonitor",
        function () {
          return n("cr:510");
        },
      ),
      _ = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "KeyResponseRules",
        function () {
          return n("cr:475");
        },
      ),
      f = new (r("WADeprecatedWapParser"))("identityKeysParser", function (e) {
        return e.child("list").mapChildren(function (e) {
          if (e.hasChild("error")) {
            var t = e.child("error"),
              n = t.attrInt("code"),
              a = t.attrString("text");
            throw r("err")("identityKeysParser bad response: " + n + " " + a);
          } else {
            var i, l;
            return {
              aeaEvidence:
                (i =
                  (l = _()) == null
                    ? void 0
                    : l.parseAeaEvidenceFromIdentity(e)) != null
                  ? i
                  : null,
              type: e.child("type").contentBytes(1),
              identity: e.child("identity").contentBytes(32),
              user: o("WAWebJidToWid").deviceJidToDeviceWid(
                e.attrDeviceJid("jid"),
              ),
            };
          }
        });
      });
    async function g(t) {
      var n = await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .bulkLoadIdentityKey(
            t.map(function (e) {
              return String(o("WAWebSignalCommonUtils").createSignalAddress(e));
            }),
          ),
        r = t.filter(function (e, t) {
          return n[t] == null;
        });
      if (r.length === 0) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "getAndStoreIdentityKeys: got 0 missing keys",
            ])),
        );
        return;
      }
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "getAndStoreIdentityKeys: query ",
            " missing keys for ",
            " contacts",
          ])),
        r.length,
        t.length,
      );
      var a = y(r, await C(r));
      if (a.length !== 0) {
        var i = a.map(function (e) {
            var t = e.identity,
              n = o("WAWebCryptoCurve25519").toSignalCurvePubKey(
                t.buffer.slice(t.byteOffset, t.byteLength + t.byteOffset),
              ),
              r = o("WAWebSignalCommonUtils").bufferToStr(n),
              a = o("WAWebSignalCommonUtils").createSignalAddress(e.user);
            return { identityKey: r, identifier: a.toString() };
          }),
          l = await o("WAWebProcessKeyBundle").prepareAeaKeyResponses(h(a));
        (await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .bulkCreateIdentity(i),
          await b(l));
      }
    }
    function h(e) {
      var t,
        n = (t = p()) == null ? void 0 : t.createIdentityBusinessRead(e);
      return e.map(function (e) {
        var t = e.aeaEvidence,
          r = e.identity,
          o = e.user;
        return { aeaEvidence: t, identity: r, identityBusinessRead: n, wid: o };
      });
    }
    function y(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [o("WAWebSignalCommonUtils").createSignalAddress(e), e];
          }),
        ),
        r = [];
      for (var a of t) {
        var i = n.get(o("WAWebSignalCommonUtils").createSignalAddress(a.user));
        i != null && r.push(babelHelpers.extends({}, a, { user: i }));
      }
      var l = t.length - r.length;
      return (
        l > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "getAndStoreIdentityKeys: dropped ",
                  " unrequested identity keys",
                ])),
              l,
            )
            .sendLogs("get-identity-keys-unrequested"),
        r
      );
    }
    async function C(e) {
      var t = new Map();
      if (
        (e.forEach(function (e) {
          var n = o("WAWebSignalCommonUtils").resolveLidDeviceWid(e);
          n != null && t.set(n.toString(), n);
        }),
        t.size === 0)
      )
        return [];
      var n = Array.from(t.values()).map(function (e) {
          return o("WAWap").wap("user", {
            jid: o("WAWebCommsWapMd").DEVICE_JID(e),
          });
        }),
        a = o("WAWap").wap(
          "iq",
          {
            xmlns: "encrypt",
            type: "get",
            to: o("WAWap").S_WHATSAPP_NET,
            id: o("WAWap").generateId(),
          },
          o("WAWap").wap("identity", null, n),
        ),
        i = await o("WADeprecatedSendIq").deprecatedSendIq(a, f);
      if (!i.success)
        throw r("err")("getIdentityKeys bad response " + String(i));
      return i.result;
    }
    async function b(e) {
      var t = p();
      if (
        !(
          t == null ||
          e.every(function (e) {
            return e == null;
          })
        )
      ) {
        var n = e[0];
        if (
          !(
            e.length === 1 &&
            n != null &&
            (await t.tryCommitInitialE2eeKeyResponse(n)) !== "not_stored"
          )
        ) {
          try {
            if (await t.commitAeaIdentityLookupResponses(e)) return;
          } catch (e) {
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] failed to save identity response results field-only",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("aea-get-identities-field-only-fail");
            return;
          }
          await Promise.all(
            e.map(async function (e) {
              if (e != null)
                try {
                  await t.commitAeaKeyResponse(e, {
                    source: "identity_lookup",
                  });
                } catch (e) {
                  o("WALogger")
                    .WARN(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "[aea] failed to store identity response result",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("aea-get-identities-commit-fail");
                }
            }),
          );
          try {
            await t.saveSignalStoreAfterIdentityLookup(e);
          } catch (e) {
            o("WALogger")
              .WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] failed to flush identity response results",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("aea-get-identities-flush-fail");
          }
        }
      }
    }
    l.getAndStoreIdentityKeys = g;
  },
  98,
);
