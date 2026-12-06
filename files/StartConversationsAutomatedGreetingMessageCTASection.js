__d(
  "StartConversationsAutomatedGreetingMessageCTASection",
  [
    "fbt",
    "AdCampaignDestination",
    "AdsFinServNuxPlacementUtils",
    "AdsIntelligentBlueTip.react",
    "AdsInterfacesLogger",
    "AdsMessengerErrorSpecUtils",
    "AdsWhatsAppNumberUtils",
    "CTWAAGMCTADefaultingLogger",
    "CTWAAGMCTADefaultingUtils",
    "ClickToMessageCTDFeatureGating",
    "GeoIcon.react",
    "GeoMediaItem.react",
    "GeoSelector.react",
    "GeoSelectorItem.react",
    "GeoTextInput.react",
    "GeoTextPairing.react",
    "adsMessengerDataModelClone",
    "adsMessengerDataModelGetCTWAAgmCtaType",
    "adsMessengerDataModelGetCTWAAgmURL",
    "getByPath",
    "meta-brand-arrow-up-diagonal-right-square-filled-16",
    "meta-brand-circle-slash-filled-16",
    "meta-brand-phone-handset-filled-16",
    "meta-brand-storefront-filled-16",
    "react",
    "setByPath",
    "stylex",
    "useAGMCTADefaulting",
    "useDebouncedAndOnCleanup",
    "useGeoTheme",
    "useVisibilityObserver",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useEffect,
      p = d.useEffectEvent,
      _ = d.useLayoutEffect,
      f = d.useRef,
      g = d.useState,
      h = {
        waNumberSection: {
          marginTop: "x14vqqas",
          paddingTop: "x1y1aw1k",
          paddingInlineStart: "xe2zdcy",
          paddingBottom: "xwib8y2",
          $$css: !0,
        },
        visitWebsiteSection: { marginTop: "x14vqqas", $$css: !0 },
      },
      y = 750,
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = "ctwa_fmx_welcome_message_cta_tool_tip_drop_down_component";
    function S(e, t, n, r, o, a, i, l) {
      var s,
        u,
        c = (s = e != null ? e : n ? r : a) != null ? s : l ? "url" : "none",
        d = (u = t != null ? t : n ? o : i) != null ? u : "";
      return { cta: c, urlInput: d };
    }
    function R(e) {
      var t,
        n,
        a,
        i = e.adgroupID,
        l = e.destinationType,
        u = e.errorSpec,
        d = e.headlineText,
        h = e.isAddAutomatedGreetingMessageCTAClick,
        C = e.onComponentReady,
        b = e.onWelcomeMessageJSONChange,
        R = e.page,
        E = e.pageWhatsAppNumberID,
        T = e.primaryText,
        D = e.shouldDefaultCTA,
        x = D === void 0 ? !1 : D,
        $ = e.welcomeMessageJSON,
        P =
          l === r("AdCampaignDestination").INSTAGRAM_DIRECT ||
          l === r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP,
        N = E != null ? E : R == null ? void 0 : R.page_whatsapp_number_id,
        M =
          !P && R
            ? (t = o("AdsWhatsAppNumberUtils").getWhatsappInfoForNumber(
                R,
                N,
              )) == null
              ? void 0
              : t.is_calling_enabled
            : !1,
        w =
          !P &&
          ((n = R == null ? void 0 : R.has_whatsapp_catalog) != null ? n : !1),
        A = r("adsMessengerDataModelGetCTWAAgmCtaType")($),
        F = r("adsMessengerDataModelGetCTWAAgmURL")($),
        O = g(null),
        B = O[0],
        W = O[1],
        q = g(null),
        U = q[0],
        V = q[1],
        H = ["text_format", "message", "automated_greeting_message_cta"],
        G = r("getByPath")(
          $,
          [].concat(H, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
          ]),
        ),
        z = r("getByPath")(
          $,
          [].concat(H, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
          ]),
        ),
        j = o("CTWAAGMCTADefaultingUtils").isAGMCTAStillDefaulted(A, F, G, z),
        K = r("useAGMCTADefaulting")({
          adAccountVertical: R == null ? void 0 : R.page_first_vertical,
          diagnostics: {
            adgroupIDs: i != null ? [i] : [],
            existingCTAURL: F,
            existingDefaultURL: z,
            existingSource: G,
            hasManualOverride: B != null || U != null,
            surface: "greeting_dialog",
          },
          existingCTAType: A,
          headlineText: d,
          isSurfaceEligible: x && l === r("AdCampaignDestination").WHATSAPP,
          page: R,
          pageWhatsAppNumberID: E,
          primaryText: T,
        }),
        Q =
          A == null &&
          K == null &&
          h === !0 &&
          o("ClickToMessageCTDFeatureGating").enableCTDWelcomeMessageCTA(l, !0),
        X = K == null ? void 0 : K.ctaType,
        Y = (a = K == null ? void 0 : K.url) != null ? a : null,
        J = K == null ? void 0 : K.source,
        Z =
          B == null &&
          U == null &&
          K != null &&
          ((A == null && G == null) || j),
        ee =
          K != null &&
          o("CTWAAGMCTADefaultingUtils").isAGMCTADefaultUpToDate(A, F, G, K),
        te = p(function (e, t, n) {
          var a = r("adsMessengerDataModelClone")($);
          if (Q) r("setByPath")(a, [].concat(H, ["type"]), "url");
          else if (e != null && n != null) {
            var l;
            ((l = r("setByPath"))(a, [].concat(H, ["type"]), e),
              l(a, [].concat(H, ["url"]), t),
              l(
                a,
                [].concat(H, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
                ]),
                n,
              ),
              l(
                a,
                [].concat(H, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
                ]),
                t,
              ));
          }
          (b(a),
            !Q &&
              K != null &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTADefaultApplied(
                i,
                K,
                "greeting_dialog",
              ));
        });
      m(
        function () {
          (Q || (Z && !ee)) && te(X, Y, J);
        },
        [Q, Z, ee, X, Y, J],
      );
      var ne = S(B, U, Z, X, Y, A, F, Q),
        re = ne.cta,
        oe = ne.urlInput,
        ae = function (t) {
          G != null &&
            (r("setByPath")(
              t,
              [].concat(H, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
              ]),
              null,
            ),
            r("setByPath")(
              t,
              [].concat(H, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
              ]),
              null,
            ));
        },
        ie = f(0),
        le = f({
          welcomeMessageJSON: $,
          cta: re,
          adgroupID: i,
          onWelcomeMessageJSONChange: b,
        });
      _(
        function () {
          ((le.current.cta !== re || le.current.adgroupID !== i) &&
            (ie.current += 1),
            (le.current = {
              welcomeMessageJSON: $,
              cta: re,
              adgroupID: i,
              onWelcomeMessageJSONChange: b,
            }));
        },
        [$, re, i, b],
      );
      var se = function (t, n) {
          var e = le.current;
          if (!(n !== ie.current || e.cta !== "url" || e.adgroupID !== i)) {
            var o = r("adsMessengerDataModelClone")(e.welcomeMessageJSON);
            (ae(o),
              r("setByPath")(o, ["user_edit"], !0),
              r("setByPath")(o, [].concat(H, ["type"]), "url"),
              r("setByPath")(o, [].concat(H, ["url"]), t.trim()),
              e.onWelcomeMessageJSONChange(o));
          }
        },
        ue = r("useDebouncedAndOnCleanup")(se, y),
        ce =
          x &&
          l === r("AdCampaignDestination").WHATSAPP &&
          j &&
          B == null &&
          U == null,
        de = function (t, n) {
          ce &&
            o("CTWAAGMCTADefaultingLogger").logAGMCTAManualOverride(i, G, t, n);
        },
        me = function (t) {
          if ((de("url_edit", "url"), V(t), G != null)) {
            var e = r("adsMessengerDataModelClone")($);
            (ae(e), b(e));
          }
          ue(t, ie.current);
        },
        pe = f(null),
        _e = function (t) {
          var e;
          (de("cta_selection", t), t !== re && (ie.current += 1), W(t));
          var n = r("adsMessengerDataModelClone")($);
          if ((ae(n), A === t)) {
            G != null && b(n);
            return;
          }
          (r("setByPath")(n, ["user_edit"], !0),
            r("setByPath")(n, [].concat(H, ["type"]), t),
            r("setByPath")(n, [].concat(H, ["url"]), ""),
            V(""),
            b(n),
            r("AdsInterfacesLogger").log({
              eventName: "ctwa_automatic_greeting_message_cta_change",
              data:
                ((e = {}),
                (e.adgroup_id = i),
                (e.campaign_destination_type = l),
                (e.status = "cta_type: " + String(t)),
                e),
            }));
        },
        fe = function (t) {
          t === re && ce && _e(t);
        },
        ge = function () {
          var e;
          (e = pe.current) == null || e.show();
        },
        he = g(!1),
        ye = he[0],
        Ce = he[1],
        be = r("useVisibilityObserver")({
          onVisible: function () {
            var e;
            ye ||
              (Ce(!0),
              r("AdsInterfacesLogger").log({
                eventName: "ctwa_automatic_greeting_message_impression",
                data:
                  ((e = {}),
                  (e.adgroup_id = i),
                  (e.campaign_destination_type = l),
                  e),
              }));
          },
        });
      return (
        _(
          function () {
            C && pe.current && C(ge);
          },
          [C],
        ),
        c.jsxs("div", {
          id: v,
          ref: be,
          children: [
            c.jsxs(r("GeoSelector.react"), {
              imperativeRef: pe,
              label: s._(/*BTDS*/ ""),
              onChange: _e,
              value: re,
              children: [
                M === !0
                  ? c.jsx(r("GeoSelectorItem.react"), {
                      description: s._(/*BTDS*/ ""),
                      label: s._(/*BTDS*/ ""),
                      media: c.jsx("div", {
                        className:
                          "x1l1zz8g xjwep3j x1t39747 x1wcsgtt x1pczhz8",
                        children: c.jsx(r("GeoMediaItem.react"), {
                          fit: "contain",
                          media: c.jsx(r("GeoIcon.react"), {
                            icon: o("meta-brand-phone-handset-filled-16")
                              .metaBrandPhoneHandsetPhoneFilled16,
                          }),
                          ratio: "square",
                          size: 24,
                        }),
                      }),
                      onSelected: fe,
                      value: "call",
                    })
                  : null,
                w === !0
                  ? c.jsx(r("GeoSelectorItem.react"), {
                      description: s._(/*BTDS*/ ""),
                      label: s._(/*BTDS*/ ""),
                      media: c.jsx("div", {
                        className:
                          "x1l1zz8g xjwep3j x1t39747 x1wcsgtt x1pczhz8",
                        children: c.jsx(r("GeoMediaItem.react"), {
                          fit: "contain",
                          media: c.jsx(r("GeoIcon.react"), {
                            icon: o("meta-brand-storefront-filled-16")
                              .metaBrandStorefrontFilled16,
                          }),
                          ratio: "square",
                          size: 24,
                        }),
                      }),
                      onSelected: fe,
                      value: "catalog",
                    })
                  : null,
                c.jsx(r("GeoSelectorItem.react"), {
                  description: s._(/*BTDS*/ ""),
                  label: s._(/*BTDS*/ ""),
                  media: c.jsx("div", {
                    className: "x1l1zz8g xjwep3j x1t39747 x1wcsgtt x1pczhz8",
                    children: c.jsx(r("GeoMediaItem.react"), {
                      fit: "contain",
                      media: c.jsx(r("GeoIcon.react"), {
                        icon: o(
                          "meta-brand-arrow-up-diagonal-right-square-filled-16",
                        )
                          .metaBrandArrowUpDiagonalRightSquareShareExternalFilled16,
                      }),
                      ratio: "square",
                      size: 24,
                    }),
                  }),
                  onSelected: fe,
                  value: "url",
                }),
                c.jsx(r("GeoSelectorItem.react"), {
                  description: " ",
                  label: s._(/*BTDS*/ ""),
                  media: c.jsx("div", {
                    className: "x1l1zz8g xjwep3j x1t39747 x1wcsgtt x1pczhz8",
                    children: c.jsx(r("GeoMediaItem.react"), {
                      fit: "contain",
                      media: c.jsx(r("GeoIcon.react"), {
                        icon: o("meta-brand-circle-slash-filled-16")
                          .metaBrandCircleSlashQuitFilled16,
                      }),
                      ratio: "square",
                      size: 24,
                    }),
                  }),
                  onSelected: fe,
                  value: "none",
                }),
              ],
            }),
            c.jsx(I, {}),
            !P &&
              re === "call" &&
              c.jsx(L, { page: R, pageWhatsAppNumberID: N }),
            re === "url" &&
              c.jsx(k, {
                adgroupID: i,
                destinationType: l,
                errorSpec: u,
                isDefaulted: (Z || j) && B == null && U == null,
                onChange: me,
                url: oe,
              }),
          ],
        })
      );
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(t) {
      var n = t.page,
        a = t.pageWhatsAppNumberID,
        i = r("useGeoTheme")(),
        l = i.selectBorderRadius,
        s = i.selectStaticBackgroundColor;
      if (n == null || a == null) return null;
      var u = o("AdsWhatsAppNumberUtils").getWhatsAppNumberFormatted(n, a);
      return c.jsx(
        "div",
        babelHelpers.extends(
          {},
          (e || (e = r("stylex"))).props(
            h.waNumberSection,
            s({ surface: "wash" }),
            l({ context: "addon" }),
          ),
          {
            children: c.jsx(r("GeoTextPairing.react"), {
              description: u,
              heading: C,
              size: "header4",
            }),
          },
        ),
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    var E =
      /^https:\/\/[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+(:\d+)?(\/[^\s]*)?$/;
    function k(e) {
      var t = e.adgroupID,
        n = e.destinationType,
        a = e.errorSpec,
        i = e.isDefaulted,
        l = e.onChange,
        s = e.url,
        u = o(
          "AdsMessengerErrorSpecUtils",
        ).getAutomatedGreetingMessageCTAURLErrorMessage(a, s),
        d = function () {
          var e,
            o = (e = s == null ? void 0 : s.trim()) != null ? e : "",
            a = null;
          o === ""
            ? (a = "empty_url")
            : o.startsWith("https://")
              ? E.test(o) || (a = "invalid_url")
              : (a = "missing_https");
          var l = JSON.stringify({ validation_stage: "blur", is_defaulted: i });
          if (a != null) {
            var u;
            r("AdsInterfacesLogger").log({
              eventName: "ctwa_agm_website_url_error",
              data:
                ((u = {}),
                (u.adgroup_id = t),
                (u.campaign_destination_type = n),
                (u.status = a),
                (u.subsequent_data = l),
                u),
            });
          } else if (o !== "") {
            var c;
            r("AdsInterfacesLogger").log({
              eventName: "ctwa_agm_website_url_success",
              data:
                ((c = {}),
                (c.adgroup_id = t),
                (c.campaign_destination_type = n),
                (c.subsequent_data = l),
                c),
            });
          }
        };
      return c.jsx(r("GeoTextInput.react"), {
        errorMessage: u,
        label: b,
        onBlur: d,
        onChange: l,
        placeholder: "https://your-website.com/your-page",
        value: s,
        xstyle: h.visitWebsiteSection,
      });
    }
    k.displayName = k.name + " [from " + i.id + "]";
    function I() {
      return c.jsx(r("AdsIntelligentBlueTip.react"), {
        contextNodeID: v,
        messageID: "ctwa_fmx_welcome_message_cta_tool_tip",
        offsetX: o("AdsFinServNuxPlacementUtils").getOffsetX() + 300,
        position: "below",
        validateCondition: function () {
          return !0;
        },
      });
    }
    ((I.displayName = I.name + " [from " + i.id + "]"), (l.default = R));
  },
  226,
);
