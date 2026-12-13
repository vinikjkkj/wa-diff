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
    function R(e, t, n, a) {
      t === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
        o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(e, n, a);
    }
    function L(e) {
      var t,
        n,
        a,
        i = e.adgroupID,
        l = e.defaultToWAFlows,
        u = l === void 0 ? !1 : l,
        d = e.destinationType,
        h = e.errorSpec,
        C = e.headlineText,
        b = e.isAddAutomatedGreetingMessageCTAClick,
        L = e.onComponentReady,
        k = e.onWelcomeMessageJSONChange,
        D = e.page,
        x = e.pageWhatsAppNumberID,
        $ = e.primaryText,
        P = e.shouldDefaultCTA,
        N = P === void 0 ? !1 : P,
        M = e.welcomeMessageJSON,
        w =
          d === r("AdCampaignDestination").INSTAGRAM_DIRECT ||
          d === r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP,
        A = x != null ? x : D == null ? void 0 : D.page_whatsapp_number_id,
        F =
          !w && D
            ? (t = o("AdsWhatsAppNumberUtils").getWhatsappInfoForNumber(
                D,
                A,
              )) == null
              ? void 0
              : t.is_calling_enabled
            : !1,
        O =
          !w &&
          ((n = D == null ? void 0 : D.has_whatsapp_catalog) != null ? n : !1),
        B = r("adsMessengerDataModelGetCTWAAgmCtaType")(M),
        W = r("adsMessengerDataModelGetCTWAAgmURL")(M),
        q = g(null),
        U = q[0],
        V = q[1],
        H = g(null),
        G = H[0],
        z = H[1],
        j =
          d === r("AdCampaignDestination").INSTAGRAM_DIRECT
            ? JSON.stringify([
                i,
                D == null ? void 0 : D.id,
                d,
                r("getByPath")(M, ["template_id"]),
                r("getByPath")(M, ["ctm_lead_gen_template_id"]),
              ])
            : null,
        K = g(j),
        Q = K[0],
        X = K[1];
      Q !== j && (X(j), V(null), z(null));
      var Y = ["text_format", "message", "automated_greeting_message_cta"],
        J = r("getByPath")(
          M,
          [].concat(Y, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
          ]),
        ),
        Z = r("getByPath")(
          M,
          [].concat(Y, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
          ]),
        ),
        ee = o("CTWAAGMCTADefaultingUtils").isAGMCTAStillDefaulted(B, W, J, Z),
        te = r("useAGMCTADefaulting")({
          adAccountVertical: D == null ? void 0 : D.page_first_vertical,
          diagnostics: {
            adgroupIDs: i != null ? [i] : [],
            existingCTAURL: W,
            existingDefaultURL: Z,
            existingSource: J,
            hasManualOverride: U != null || G != null,
            surface: "greeting_dialog",
          },
          existingCTAType: B,
          headlineText: C,
          isSurfaceEligible:
            N && d === r("AdCampaignDestination").WHATSAPP && !u,
          page: D,
          pageWhatsAppNumberID: x,
          primaryText: $,
        }),
        ne =
          B == null &&
          te == null &&
          b === !0 &&
          o("ClickToMessageCTDFeatureGating").enableCTDWelcomeMessageCTA(d, !0),
        re = te == null ? void 0 : te.ctaType,
        oe = (a = te == null ? void 0 : te.url) != null ? a : null,
        ae = te == null ? void 0 : te.source,
        ie =
          U == null &&
          G == null &&
          te != null &&
          ((B == null && J == null) || ee),
        le =
          te != null &&
          o("CTWAAGMCTADefaultingUtils").isAGMCTADefaultUpToDate(B, W, J, te),
        se = p(function (e, t, n) {
          var a = r("adsMessengerDataModelClone")(M);
          if (ne) r("setByPath")(a, [].concat(Y, ["type"]), "url");
          else if (e != null && n != null) {
            var l;
            ((l = r("setByPath"))(a, [].concat(Y, ["type"]), e),
              l(a, [].concat(Y, ["url"]), t),
              l(
                a,
                [].concat(Y, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
                ]),
                n,
              ),
              l(
                a,
                [].concat(Y, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
                ]),
                t,
              ));
          }
          (k(a),
            !ne &&
              te != null &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTADefaultApplied(
                i,
                te,
                "greeting_dialog",
              ));
        });
      m(
        function () {
          (ne || (ie && !le)) && se(re, oe, ae);
        },
        [ne, ie, le, re, oe, ae],
      );
      var ue = S(U, G, ie, re, oe, B, W, ne),
        ce = ue.cta,
        de = ue.urlInput,
        me = function (t) {
          J != null &&
            (r("setByPath")(
              t,
              [].concat(Y, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
              ]),
              null,
            ),
            r("setByPath")(
              t,
              [].concat(Y, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
              ]),
              null,
            ));
        },
        pe = f(0),
        _e = f({
          welcomeMessageJSON: M,
          cta: ce,
          adgroupID: i,
          ctdContextKey: j,
          onWelcomeMessageJSONChange: k,
        });
      (_(
        function () {
          ((_e.current.cta !== ce ||
            _e.current.adgroupID !== i ||
            _e.current.ctdContextKey !== j) &&
            (pe.current += 1),
            (_e.current = {
              welcomeMessageJSON: M,
              cta: ce,
              adgroupID: i,
              ctdContextKey: j,
              onWelcomeMessageJSONChange: k,
            }));
        },
        [M, ce, i, j, k],
      ),
        _(function () {
          return function () {
            _e.current.ctdContextKey != null && (pe.current += 1);
          };
        }, []));
      var fe = function (t, n) {
          var e = _e.current;
          if (!(n !== pe.current || e.cta !== "url" || e.adgroupID !== i)) {
            var o = r("adsMessengerDataModelClone")(e.welcomeMessageJSON);
            (R(o, d, "url", t),
              me(o),
              r("setByPath")(o, ["user_edit"], !0),
              r("setByPath")(o, [].concat(Y, ["type"]), "url"),
              r("setByPath")(o, [].concat(Y, ["url"]), t.trim()),
              e.onWelcomeMessageJSONChange(o));
          }
        },
        ge = r("useDebouncedAndOnCleanup")(fe, y),
        he =
          N &&
          d === r("AdCampaignDestination").WHATSAPP &&
          ee &&
          U == null &&
          G == null,
        ye = function (t, n, a) {
          (a === void 0 &&
            (a = o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM),
            d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              ee &&
              J ===
                o("CTWAAGMCTAOwnershipUtils")
                  .AGM_CTA_DEFAULT_SOURCE_VISIT_WEBSITE &&
              U == null &&
              G == null &&
              o("CTDWebsiteCTAOverrideLogger").logCTDWebsiteCTAManualOverride(
                i,
                d,
                D == null ? void 0 : D.id,
                t,
                a,
              ),
            he &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTAManualOverride(
                i,
                J,
                t,
                n,
              ));
        },
        Ce = function (t) {
          if (
            (ye(
              "url_edit",
              "url",
              t.trim() === ""
                ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
                : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
            ),
            z(t),
            J != null || d === r("AdCampaignDestination").INSTAGRAM_DIRECT)
          ) {
            var e = r("adsMessengerDataModelClone")(M);
            (R(e, d, "url", t), me(e), k(e));
          }
          ge(t, pe.current);
        },
        be = f(null),
        ve = function (t) {
          var e;
          (ye(
            "cta_selection",
            t,
            t === "none"
              ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
              : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
          ),
            t !== ce && (pe.current += 1),
            V(t));
          var n = r("adsMessengerDataModelClone")(M);
          if ((R(n, d, t, B === t ? W : ""), me(n), B === t)) {
            (J != null || d === r("AdCampaignDestination").INSTAGRAM_DIRECT) &&
              k(n);
            return;
          }
          (r("setByPath")(n, ["user_edit"], !0),
            r("setByPath")(n, [].concat(Y, ["type"]), t),
            r("setByPath")(n, [].concat(Y, ["url"]), ""),
            z(""),
            k(n),
            r("AdsInterfacesLogger").log({
              eventName: "ctwa_automatic_greeting_message_cta_change",
              data:
                ((e = {}),
                (e.adgroup_id = i),
                (e.campaign_destination_type = d),
                (e.status = "cta_type: " + String(t)),
                e),
            }));
        },
        Se = function (t) {
          t === ce &&
            (he ||
              (d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
                (ee || B == null))) &&
            ve(t);
        },
        Re = function () {
          var e;
          (e = be.current) == null || e.show();
        },
        Le = g(!1),
        Ee = Le[0],
        ke = Le[1],
        Ie = r("useVisibilityObserver")({
          onVisible: function () {
            var e;
            Ee ||
              (ke(!0),
              r("AdsInterfacesLogger").log({
                eventName: "ctwa_automatic_greeting_message_impression",
                data:
                  ((e = {}),
                  (e.adgroup_id = i),
                  (e.campaign_destination_type = d),
                  e),
              }));
          },
        });
      return (
        _(
          function () {
            L && be.current && L(Re);
          },
          [L],
        ),
        c.jsxs("div", {
          id: v,
          ref: Ie,
          children: [
            c.jsxs(r("GeoSelector.react"), {
              imperativeRef: be,
              label: s._(/*BTDS*/ ""),
              onChange: ve,
              value: ce,
              children: [
                F === !0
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
                      onSelected: Se,
                      value: "call",
                    })
                  : null,
                O === !0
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
                      onSelected: Se,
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
                  onSelected: Se,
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
                  onSelected: Se,
                  value: "none",
                }),
              ],
            }),
            c.jsx(T, {}),
            !w &&
              ce === "call" &&
              c.jsx(E, { page: D, pageWhatsAppNumberID: A }),
            ce === "url" &&
              c.jsx(I, {
                adgroupID: i,
                destinationType: d,
                errorSpec: h,
                isDefaulted: (ie || ee) && U == null && G == null,
                onChange: Ce,
                url: de,
              }),
          ],
        })
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(t) {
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
    E.displayName = E.name + " [from " + i.id + "]";
    var k =
      /^https:\/\/[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+(:\d+)?(\/[^\s]*)?$/;
    function I(e) {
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
              ? k.test(o) || (a = "invalid_url")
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
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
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
    ((T.displayName = T.name + " [from " + i.id + "]"), (l.default = L));
  },
  226,
);
