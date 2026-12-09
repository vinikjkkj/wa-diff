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
    "CTDWebsiteCTAOverrideLogger",
    "CTDWelcomeMessageCTAFields",
    "CTDWelcomeMessageCTAUtils",
    "CTWAAGMCTADefaultingLogger",
    "CTWAAGMCTADefaultingUtils",
    "CTWAAGMCTAOwnershipUtils",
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
        H =
          l === r("AdCampaignDestination").INSTAGRAM_DIRECT
            ? JSON.stringify([
                i,
                R == null ? void 0 : R.id,
                l,
                r("getByPath")($, ["template_id"]),
                r("getByPath")($, ["ctm_lead_gen_template_id"]),
              ])
            : null,
        G = g(H),
        z = G[0],
        j = G[1];
      z !== H && (j(H), W(null), V(null));
      var K = ["text_format", "message", "automated_greeting_message_cta"],
        Q = r("getByPath")(
          $,
          [].concat(K, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
          ]),
        ),
        X = r("getByPath")(
          $,
          [].concat(K, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
          ]),
        ),
        Y = o("CTWAAGMCTADefaultingUtils").isAGMCTAStillDefaulted(A, F, Q, X),
        J = r("useAGMCTADefaulting")({
          adAccountVertical: R == null ? void 0 : R.page_first_vertical,
          diagnostics: {
            adgroupIDs: i != null ? [i] : [],
            existingCTAURL: F,
            existingDefaultURL: X,
            existingSource: Q,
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
        Z =
          A == null &&
          J == null &&
          h === !0 &&
          o("ClickToMessageCTDFeatureGating").enableCTDWelcomeMessageCTA(l, !0),
        ee = J == null ? void 0 : J.ctaType,
        te = (a = J == null ? void 0 : J.url) != null ? a : null,
        ne = J == null ? void 0 : J.source,
        re =
          B == null &&
          U == null &&
          J != null &&
          ((A == null && Q == null) || Y),
        oe =
          J != null &&
          o("CTWAAGMCTADefaultingUtils").isAGMCTADefaultUpToDate(A, F, Q, J),
        ae = p(function (e, t, n) {
          var a = r("adsMessengerDataModelClone")($);
          if (Z) r("setByPath")(a, [].concat(K, ["type"]), "url");
          else if (e != null && n != null) {
            var l;
            ((l = r("setByPath"))(a, [].concat(K, ["type"]), e),
              l(a, [].concat(K, ["url"]), t),
              l(
                a,
                [].concat(K, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
                ]),
                n,
              ),
              l(
                a,
                [].concat(K, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
                ]),
                t,
              ));
          }
          (b(a),
            !Z &&
              J != null &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTADefaultApplied(
                i,
                J,
                "greeting_dialog",
              ));
        });
      m(
        function () {
          (Z || (re && !oe)) && ae(ee, te, ne);
        },
        [Z, re, oe, ee, te, ne],
      );
      var ie = S(B, U, re, ee, te, A, F, Z),
        le = ie.cta,
        se = ie.urlInput,
        ue = function (t) {
          Q != null &&
            (r("setByPath")(
              t,
              [].concat(K, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
              ]),
              null,
            ),
            r("setByPath")(
              t,
              [].concat(K, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
              ]),
              null,
            ));
        },
        ce = f(0),
        de = f({
          welcomeMessageJSON: $,
          cta: le,
          adgroupID: i,
          ctdContextKey: H,
          onWelcomeMessageJSONChange: b,
        });
      (_(
        function () {
          ((de.current.cta !== le ||
            de.current.adgroupID !== i ||
            de.current.ctdContextKey !== H) &&
            (ce.current += 1),
            (de.current = {
              welcomeMessageJSON: $,
              cta: le,
              adgroupID: i,
              ctdContextKey: H,
              onWelcomeMessageJSONChange: b,
            }));
        },
        [$, le, i, H, b],
      ),
        _(function () {
          return function () {
            de.current.ctdContextKey != null && (ce.current += 1);
          };
        }, []));
      var me = function (t, n) {
          var e = de.current;
          if (!(n !== ce.current || e.cta !== "url" || e.adgroupID !== i)) {
            var a = r("adsMessengerDataModelClone")(e.welcomeMessageJSON);
            (l === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                a,
                "url",
                t,
              ),
              ue(a),
              r("setByPath")(a, ["user_edit"], !0),
              r("setByPath")(a, [].concat(K, ["type"]), "url"),
              r("setByPath")(a, [].concat(K, ["url"]), t.trim()),
              e.onWelcomeMessageJSONChange(a));
          }
        },
        pe = r("useDebouncedAndOnCleanup")(me, y),
        _e =
          x &&
          l === r("AdCampaignDestination").WHATSAPP &&
          Y &&
          B == null &&
          U == null,
        fe = function (t, n, a) {
          (a === void 0 &&
            (a = o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM),
            l === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              Y &&
              Q ===
                o("CTWAAGMCTAOwnershipUtils")
                  .AGM_CTA_DEFAULT_SOURCE_VISIT_WEBSITE &&
              B == null &&
              U == null &&
              o("CTDWebsiteCTAOverrideLogger").logCTDWebsiteCTAManualOverride(
                i,
                l,
                R == null ? void 0 : R.id,
                t,
                a,
              ),
            _e &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTAManualOverride(
                i,
                Q,
                t,
                n,
              ));
        },
        ge = function (t) {
          if (
            (fe(
              "url_edit",
              "url",
              t.trim() === ""
                ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
                : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
            ),
            V(t),
            Q != null || l === r("AdCampaignDestination").INSTAGRAM_DIRECT)
          ) {
            var e = r("adsMessengerDataModelClone")($);
            (l === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                e,
                "url",
                t,
              ),
              ue(e),
              b(e));
          }
          pe(t, ce.current);
        },
        he = f(null),
        ye = function (t) {
          var e;
          (fe(
            "cta_selection",
            t,
            t === "none"
              ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
              : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
          ),
            t !== le && (ce.current += 1),
            W(t));
          var n = r("adsMessengerDataModelClone")($);
          if (
            (l === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                n,
                t,
                A === t ? F : "",
              ),
            ue(n),
            A === t)
          ) {
            (Q != null || l === r("AdCampaignDestination").INSTAGRAM_DIRECT) &&
              b(n);
            return;
          }
          (r("setByPath")(n, ["user_edit"], !0),
            r("setByPath")(n, [].concat(K, ["type"]), t),
            r("setByPath")(n, [].concat(K, ["url"]), ""),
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
        Ce = function (t) {
          t === le &&
            (_e ||
              (l === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
                (Y || A == null))) &&
            ye(t);
        },
        be = function () {
          var e;
          (e = he.current) == null || e.show();
        },
        ve = g(!1),
        Se = ve[0],
        Re = ve[1],
        Le = r("useVisibilityObserver")({
          onVisible: function () {
            var e;
            Se ||
              (Re(!0),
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
            C && he.current && C(be);
          },
          [C],
        ),
        c.jsxs("div", {
          id: v,
          ref: Le,
          children: [
            c.jsxs(r("GeoSelector.react"), {
              imperativeRef: he,
              label: s._(/*BTDS*/ ""),
              onChange: ye,
              value: le,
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
                      onSelected: Ce,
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
                      onSelected: Ce,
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
                  onSelected: Ce,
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
                  onSelected: Ce,
                  value: "none",
                }),
              ],
            }),
            c.jsx(I, {}),
            !P &&
              le === "call" &&
              c.jsx(L, { page: R, pageWhatsAppNumberID: N }),
            le === "url" &&
              c.jsx(k, {
                adgroupID: i,
                destinationType: l,
                errorSpec: u,
                isDefaulted: (re || Y) && B == null && U == null,
                onChange: ge,
                url: se,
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
