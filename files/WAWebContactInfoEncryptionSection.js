__d(
  "WAWebContactInfoEncryptionSection",
  [
    "fbt",
    "WAWebABPropsSaga",
    "WAWebABPropsSupportGroup",
    "WAWebAeaAccountState",
    "WAWebChatCollection",
    "WAWebContactGetters",
    "WAWebExternalLink.react",
    "WAWebFaqUrl",
    "WAWebFormatNotificationTemplateModalText",
    "WAWebLidMigrationUtils",
    "WAWebMobilePlatforms",
    "WAWebModalManager",
    "WAWebOpenCoexSystemMessageModal.react",
    "WAWebOpenSystemMessageModal",
    "WAWebPrivacyModeSystemMsg",
    "WAWebSecurityDrawerSection.react",
    "WAWebSupportAIInfoNuxLoadable",
    "WAWebTextWithLearnMoreLink",
    "WAWebUserPrefsMultiDevice",
    "WAWebWid",
    "react",
    "useWAWebAeaEnforcedThreadState",
    "useWAWebContactValues",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t,
        n,
        a = e.contactId,
        i = e.onVerificationClick,
        l = o("useWAWebContactValues").useContactValues(a, [
          o("WAWebContactGetters").getPrivacyMode,
          o("WAWebContactGetters").getIsHosted,
          o("WAWebContactGetters").getIsBusiness,
        ]),
        c = l[0],
        p = l[1],
        _ = l[2],
        f = r("useWAWebAeaEnforcedThreadState")(
          (t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
            a,
          )) == null
            ? void 0
            : t.id,
        ),
        g = f.isResolved,
        h = f.state,
        y = o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(c),
        C = _ === !0,
        b = C ? h : null,
        v =
          (n = d(
            b === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE &&
              y === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE
              ? o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.FB
              : y,
            a,
            p === !0 ||
              b === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE,
          )) != null
            ? n
            : m(h, C);
      return g
        ? v
          ? u.jsx(r("WAWebSecurityDrawerSection.react"), {
              header: v.header,
              text: v.text,
              onClick: v.onClick,
            })
          : u.jsx(r("WAWebSecurityDrawerSection.react"), {
              onClick: i,
              text: s._(/*BTDS*/ ""),
              header: { type: "encryption" },
            })
        : null;
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e, t, n) {
      var a = o("WAWebLidMigrationUtils").toUserLid(t);
      if (o("WAWebMobilePlatforms").isSMB()) {
        var i = o(
          "WAWebUserPrefsMultiDevice",
        ).getIsHostedMeAccountFromLocalStorage();
        if (i === !0)
          return {
            text: s._(/*BTDS*/ ""),
            header: { type: "security" },
            onClick: function () {
              o(
                "WAWebOpenCoexSystemMessageModal.react",
              ).openCoexSecurityVerifySystemMessageModal({
                faqUrl: o("WAWebFaqUrl").getCoexHostedFaqUrl(),
                lid: a,
                text: o(
                  "WAWebFormatNotificationTemplateModalText",
                ).formatCoexSecurityModalTextForYourBusiness(),
                textLast: null,
                wid: t,
              });
            },
          };
      }
      if (n === !0)
        return {
          text: s._(/*BTDS*/ ""),
          header: { type: "security" },
          onClick: function () {
            o(
              "WAWebOpenCoexSystemMessageModal.react",
            ).openCoexSecurityVerifySystemMessageModal({
              faqUrl: o("WAWebFaqUrl").getCoexHostedFaqUrl(),
              lid: a,
              text: o(
                "WAWebFormatNotificationTemplateModalText",
              ).formatCoexSecurityModalText(),
              textLast: o(
                "WAWebFormatNotificationTemplateModalText",
              ).formatCoexSecurityModalTextLastParagraph(),
              wid: t,
            });
          },
        };
      if (r("WAWebABPropsSupportGroup")(t.user)) {
        var l = function () {
          _(t)
            ? p()
            : o("WAWebExternalLink.react").openExternalLink(
                o("WAWebFaqUrl").getSupportChatSafetyFaqUrl(),
              );
        };
        return {
          text: u.jsx(r("WAWebTextWithLearnMoreLink"), {
            text: s._(/*BTDS*/ ""),
            handleClick: l,
          }),
          header: { type: "none" },
          onClick: l,
        };
      }
      switch (e) {
        case o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE:
        case o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.HOSTED_GROUP:
          return null;
        case o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.BSP: {
          var c = function () {
            o("WAWebOpenSystemMessageModal").openSystemMessageModal(
              o(
                "WAWebFormatNotificationTemplateModalText",
              ).formatBspAndFbModalText(),
              o("WAWebFaqUrl").getE2EEnterpriseFaqUrl(),
            );
          };
          return {
            text: u.jsx(r("WAWebTextWithLearnMoreLink"), {
              text: s._(/*BTDS*/ ""),
              handleClick: c,
            }),
            header: { type: "none" },
            onClick: c,
          };
        }
        case o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.FB: {
          var d = t.isIAS() ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
            m = function () {
              o("WAWebOpenSystemMessageModal").openSystemMessageModal(
                o("WAWebFormatNotificationTemplateModalText").formatFbModalText(
                  t.isIAS(),
                ),
                o("WAWebFaqUrl").getE2EEnterpriseFaqUrl(),
              );
            };
          return {
            text: u.jsx(r("WAWebTextWithLearnMoreLink"), {
              text: d,
              handleClick: m,
            }),
            header: { type: "none" },
            onClick: m,
          };
        }
      }
      function p() {
        o("WAWebModalManager").ModalManager.open(
          u.jsx(
            o("WAWebSupportAIInfoNuxLoadable").SupportAIInfoNuxLoadable,
            {},
          ),
          { transition: "modal-flow" },
        );
      }
      function _(e) {
        return (
          r("WAWebWid").isCAPISupportAccount(e) &&
          o("WAWebABPropsSaga").getIsSagaV1NuxEnabled()
        );
      }
    }
    function m(e, t) {
      return t ||
        (e !== o("WAWebAeaAccountState").AeaAccountState.NON_E2EE &&
          e !== o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE)
        ? null
        : {
            text: s._(/*BTDS*/ ""),
            header: { type: "security" },
            onClick: function () {
              return o("WAWebExternalLink.react").openExternalLink(
                o("WAWebFaqUrl").getE2EFaqUrl(),
              );
            },
          };
    }
    l.default = c;
  },
  226,
);
