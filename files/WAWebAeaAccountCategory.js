__d(
  "WAWebAeaAccountCategory",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebAeaAccountState",
    "WAWebAeaAdvState",
    "WAWebAeaIdentityBusinessRead",
    "WAWebAeaOfflineResumeTiming",
    "WAWebAeaRollout",
    "WAWebApiContact",
    "WAWebApiVerifiedBusinessName",
    "WAWebBotUtils",
    "WAWebDBDeviceListFanout",
    "WAWebPrivacyModeSystemMsg",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum")({
        COEX: "coex",
        CAPI: "capi",
        OTHER: "other",
        ORDINARY: "ordinary",
        BOT: "bot",
      });
    function u(e) {
      return (
        e.isBot() ||
        e.isAiHub() ||
        e.equals(o("WAWebBotUtils").META_BOT_LID_WID)
      );
    }
    function c(e) {
      return e.isRegularUser() || u(e);
    }
    async function d(e, t, n) {
      if (u(e)) return s.BOT;
      var r = await Promise.all([
          o("WAWebApiContact").getContactRecord(e),
          n != null ? n : y(e),
          t != null
            ? t
            : o("WAWebDBDeviceListFanout").getFanOutList({
                wids: [e],
                chatWidSetToIncludeHostedInFanoutOneToOneChatOnly: e,
              }),
        ]),
        a = r[0],
        i = r[1],
        l = i.advState,
        c = i.business,
        d = r[2];
      return (a == null ? void 0 : a.isHosted) === !0 ||
        l === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE ||
        d.some(function (t) {
          return t.isHosted() && t.isSameAccountAndAddressingMode(e);
        })
        ? s.COEX
        : (function (e) {
            if (
              e ===
                o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode
                  .HOSTED_GROUP ||
              e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.FB
            )
              return s.CAPI;
            if (e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.BSP)
              return s.OTHER;
            if (e === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE)
              return l === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
                ? s.OTHER
                : s.ORDINARY;
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(b(c));
    }
    function m(e) {
      return o("WAWebAeaRollout").isAeaMonitoringEnabled()
        ? e === s.COEX || e === s.ORDINARY
          ? !0
          : e === s.CAPI
            ? r("gkx")("27887")
            : e === s.OTHER
              ? r("gkx")("27888")
              : e === s.BOT
                ? r("gkx")("27889")
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })()
        : !1;
    }
    async function p(e, t, n, r) {
      if (!o("WAWebAeaRollout").isAeaMonitoringEnabled())
        return { isReceiveEnabled: !1, isEnforcementEnabled: !1 };
      if (u(e)) return h(s.BOT);
      var a = await y(e, n, r);
      return C(a)
        ? {
            isReceiveEnabled: !0,
            isEnforcementEnabled:
              o("WAWebAeaRollout").isAeaEnforcementEnabled(),
          }
        : h(await d(e, t, a));
    }
    async function _(e) {
      return (await p(e)).isReceiveEnabled;
    }
    function f(e) {
      return !o("WAWebAeaRollout").isAeaEnforcementEnabled() || !m(e)
        ? !1
        : e === s.COEX || e === s.ORDINARY
          ? !0
          : e === s.CAPI
            ? r("gkx")("27892")
            : e === s.OTHER
              ? r("gkx")("27893")
              : e === s.BOT
                ? r("gkx")("27895")
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    async function g(e, t) {
      return o("WAWebAeaRollout").isAeaEnforcementEnabled()
        ? (await p(e, t)).isEnforcementEnabled
        : !1;
    }
    function h(e) {
      return { isReceiveEnabled: m(e), isEnforcementEnabled: f(e) };
    }
    async function y(e, t, n) {
      var r = await Promise.all([
          o("WAWebAeaOfflineResumeTiming").timeAeaOfflineRead(
            "businessRead",
            t,
            function () {
              return o("WAWebAeaIdentityBusinessRead").readIdentityBusiness(
                e,
                n,
              );
            },
          ),
          o("WAWebAeaOfflineResumeTiming").timeAeaOfflineRead(
            "deviceRead",
            t,
            function () {
              return o("WAWebAeaAdvState").readAeaAdvState(e);
            },
          ),
        ]),
        a = r[0],
        i = a[0],
        l = r[1];
      return { business: i, advState: l };
    }
    function C(e) {
      var t = e.advState,
        n = e.business;
      return (
        t === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE ||
        (b(n) === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE &&
          t !== o("WAWebAeaAccountState").AeaAccountState.NON_E2EE)
      );
    }
    function b(e) {
      return o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(
        (e == null ? void 0 : e.privacyMode) != null
          ? o("WAWebApiVerifiedBusinessName").convertPrivacyModeFromStorageType(
              e.privacyMode,
            )
          : null,
      );
    }
    var v = !1;
    function S() {
      v ||
        ((v = !0),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] gates monitoring=",
              " backfill=",
              " enforcement=",
              " receive_owned_save=",
              " receive_capi=",
              " receive_other=",
              " receive_bot=",
              " enforcement_capi=",
              " enforcement_other=",
              " enforcement_bot=",
              "",
            ])),
          String(o("WAWebAeaRollout").isAeaMonitoringEnabled()),
          String(o("WAWebAeaRollout").isAeaBackfillEnabled()),
          String(o("WAWebAeaRollout").isAeaEnforcementEnabled()),
          String(o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled()),
          String(m(s.CAPI)),
          String(m(s.OTHER)),
          String(m(s.BOT)),
          String(f(s.CAPI)),
          String(f(s.OTHER)),
          String(f(s.BOT)),
        ));
    }
    ((l.AeaAccountCategory = s),
      (l.isAeaBotAccount = u),
      (l.isRegularUserOrAeaBot = c),
      (l.getAeaAccountCategory = d),
      (l.isAeaReceiveEnabledForCategory = m),
      (l.readAeaAccountGates = p),
      (l.isAeaReceiveEnabledForAccount = _),
      (l.isAeaEnforcementEnabledForCategory = f),
      (l.isAeaEnforcementEnabledForAccount = g),
      (l.logAeaGatesOnce = S));
  },
  98,
);
