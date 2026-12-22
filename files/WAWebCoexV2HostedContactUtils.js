__d(
  "WAWebCoexV2HostedContactUtils",
  [
    "WALogger",
    "WAWebAeaModuleLoadObserver",
    "WAWebApiChatCommon",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBlocklistMigration",
    "WAWebProtobufsAdv.pb",
    "WAWebSchemaBlocklist",
    "WAWebWidFactory",
    "cr:17733",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "AccountCategory",
        function () {
          return n("cr:17733");
        },
      );
    async function p(e) {
      return (await _(e)) && ((await g(e)) || (await h(e)));
    }
    async function _(t) {
      try {
        var n = await o("WAWebApiContact").getContactRecord(t);
        return (n == null ? void 0 : n.isHosted) === !0;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer contact record",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("coexv2-peer-hosted-read-failed"),
          !1
        );
      }
    }
    async function f(e) {
      if (!e.isUser()) return !1;
      try {
        return o("WAWebBlocklistMigration").applyBlocklistV2Rules()
          ? await y(e)
          : await C(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer blocklist; treating peer as blocked",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-blocklist-read-failed"),
          !0
        );
      }
    }
    async function g(e) {
      var t = m();
      if (t == null || !e.isRegularUser()) return !1;
      try {
        return await t.isAeaEnforcementEnabledForAccount(
          o("WAWebWidFactory").asUserWidOrThrow(e),
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read the peer's AEA enforcement",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-aea-enforcement-read-failed"),
          !1
        );
      }
    }
    async function h(e) {
      try {
        var t = await o("WAWebApiDeviceList").getDeviceRecord(e);
        if (
          t != null &&
          t.deleted === !1 &&
          t.advAccountType ===
            o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED
        )
          return !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer device list",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-device-list-read-failed"),
          !1
        );
      }
      return (
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[coexv2] relay: hosted contact's device list is not hosted",
              ])),
          )
          .sendLogs("coexv2-peer-device-list-not-hosted"),
        !1
      );
    }
    async function y(e) {
      if (e.isRegularUserPn()) {
        var t,
          n =
            (t = await o("WAWebApiChatCommon").getChatRecord(e)) == null
              ? void 0
              : t.accountLid;
        return n == null
          ? !1
          : (await o("WAWebSchemaBlocklist").getBlocklistTable().get(n)) !=
              null;
      }
      return b(e);
    }
    async function C(e) {
      if (await b(e)) return !0;
      var t = o("WAWebApiContact").getAlternateUserWid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
      return t != null && (await b(t));
    }
    async function b(e) {
      return (
        (await o("WAWebSchemaBlocklist")
          .getBlocklistTable()
          .get(e.toString())) != null
      );
    }
    ((l.isPeerCoexV2Hosted = p),
      (l.isPeerCoexV2HostedContact = _),
      (l.isPeerCoexV2Blocked = f));
  },
  98,
);
