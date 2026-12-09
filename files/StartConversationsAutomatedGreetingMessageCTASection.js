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
        l = e.defaultToWAFlows,
        u = l === void 0 ? !1 : l,
        d = e.destinationType,
        h = e.errorSpec,
        C = e.headlineText,
        b = e.isAddAutomatedGreetingMessageCTAClick,
        R = e.onComponentReady,
        E = e.onWelcomeMessageJSONChange,
        T = e.page,
        D = e.pageWhatsAppNumberID,
        x = e.primaryText,
        $ = e.shouldDefaultCTA,
        P = $ === void 0 ? !1 : $,
        N = e.welcomeMessageJSON,
        M =
          d === r("AdCampaignDestination").INSTAGRAM_DIRECT ||
          d === r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP,
        w = D != null ? D : T == null ? void 0 : T.page_whatsapp_number_id,
        A =
          !M && T
            ? (t = o("AdsWhatsAppNumberUtils").getWhatsappInfoForNumber(
                T,
                w,
              )) == null
              ? void 0
              : t.is_calling_enabled
            : !1,
        F =
          !M &&
          ((n = T == null ? void 0 : T.has_whatsapp_catalog) != null ? n : !1),
        O = r("adsMessengerDataModelGetCTWAAgmCtaType")(N),
        B = r("adsMessengerDataModelGetCTWAAgmURL")(N),
        W = g(null),
        q = W[0],
        U = W[1],
        V = g(null),
        H = V[0],
        G = V[1],
        z =
          d === r("AdCampaignDestination").INSTAGRAM_DIRECT
            ? JSON.stringify([
                i,
                T == null ? void 0 : T.id,
                d,
                r("getByPath")(N, ["template_id"]),
                r("getByPath")(N, ["ctm_lead_gen_template_id"]),
              ])
            : null,
        j = g(z),
        K = j[0],
        Q = j[1];
      K !== z && (Q(z), U(null), G(null));
      var X = ["text_format", "message", "automated_greeting_message_cta"],
        Y = r("getByPath")(
          N,
          [].concat(X, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
          ]),
        ),
        J = r("getByPath")(
          N,
          [].concat(X, [
            o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
          ]),
        ),
        Z = o("CTWAAGMCTADefaultingUtils").isAGMCTAStillDefaulted(O, B, Y, J),
        ee = r("useAGMCTADefaulting")({
          adAccountVertical: T == null ? void 0 : T.page_first_vertical,
          diagnostics: {
            adgroupIDs: i != null ? [i] : [],
            existingCTAURL: B,
            existingDefaultURL: J,
            existingSource: Y,
            hasManualOverride: q != null || H != null,
            surface: "greeting_dialog",
          },
          existingCTAType: O,
          headlineText: C,
          isSurfaceEligible:
            P && d === r("AdCampaignDestination").WHATSAPP && !u,
          page: T,
          pageWhatsAppNumberID: D,
          primaryText: x,
        }),
        te =
          O == null &&
          ee == null &&
          b === !0 &&
          o("ClickToMessageCTDFeatureGating").enableCTDWelcomeMessageCTA(d, !0),
        ne = ee == null ? void 0 : ee.ctaType,
        re = (a = ee == null ? void 0 : ee.url) != null ? a : null,
        oe = ee == null ? void 0 : ee.source,
        ae =
          q == null &&
          H == null &&
          ee != null &&
          ((O == null && Y == null) || Z),
        ie =
          ee != null &&
          o("CTWAAGMCTADefaultingUtils").isAGMCTADefaultUpToDate(O, B, Y, ee),
        le = p(function (e, t, n) {
          var a = r("adsMessengerDataModelClone")(N);
          if (te) r("setByPath")(a, [].concat(X, ["type"]), "url");
          else if (e != null && n != null) {
            var l;
            ((l = r("setByPath"))(a, [].concat(X, ["type"]), e),
              l(a, [].concat(X, ["url"]), t),
              l(
                a,
                [].concat(X, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
                ]),
                n,
              ),
              l(
                a,
                [].concat(X, [
                  o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
                ]),
                t,
              ));
          }
          (E(a),
            !te &&
              ee != null &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTADefaultApplied(
                i,
                ee,
                "greeting_dialog",
              ));
        });
      m(
        function () {
          (te || (ae && !ie)) && le(ne, re, oe);
        },
        [te, ae, ie, ne, re, oe],
      );
      var se = S(q, H, ae, ne, re, O, B, te),
        ue = se.cta,
        ce = se.urlInput,
        de = function (t) {
          Y != null &&
            (r("setByPath")(
              t,
              [].concat(X, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
              ]),
              null,
            ),
            r("setByPath")(
              t,
              [].concat(X, [
                o("CTWAAGMCTADefaultingUtils").AGM_CTA_DEFAULT_URL_FIELD,
              ]),
              null,
            ));
        },
        me = f(0),
        pe = f({
          welcomeMessageJSON: N,
          cta: ue,
          adgroupID: i,
          ctdContextKey: z,
          onWelcomeMessageJSONChange: E,
        });
      (_(
        function () {
          ((pe.current.cta !== ue ||
            pe.current.adgroupID !== i ||
            pe.current.ctdContextKey !== z) &&
            (me.current += 1),
            (pe.current = {
              welcomeMessageJSON: N,
              cta: ue,
              adgroupID: i,
              ctdContextKey: z,
              onWelcomeMessageJSONChange: E,
            }));
        },
        [N, ue, i, z, E],
      ),
        _(function () {
          return function () {
            pe.current.ctdContextKey != null && (me.current += 1);
          };
        }, []));
      var _e = function (t, n) {
          var e = pe.current;
          if (!(n !== me.current || e.cta !== "url" || e.adgroupID !== i)) {
            var a = r("adsMessengerDataModelClone")(e.welcomeMessageJSON);
            (d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                a,
                "url",
                t,
              ),
              de(a),
              r("setByPath")(a, ["user_edit"], !0),
              r("setByPath")(a, [].concat(X, ["type"]), "url"),
              r("setByPath")(a, [].concat(X, ["url"]), t.trim()),
              e.onWelcomeMessageJSONChange(a));
          }
        },
        fe = r("useDebouncedAndOnCleanup")(_e, y),
        ge =
          P &&
          d === r("AdCampaignDestination").WHATSAPP &&
          Z &&
          q == null &&
          H == null,
        he = function (t, n, a) {
          (a === void 0 &&
            (a = o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM),
            d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              Z &&
              Y ===
                o("CTWAAGMCTAOwnershipUtils")
                  .AGM_CTA_DEFAULT_SOURCE_VISIT_WEBSITE &&
              q == null &&
              H == null &&
              o("CTDWebsiteCTAOverrideLogger").logCTDWebsiteCTAManualOverride(
                i,
                d,
                T == null ? void 0 : T.id,
                t,
                a,
              ),
            ge &&
              o("CTWAAGMCTADefaultingLogger").logAGMCTAManualOverride(
                i,
                Y,
                t,
                n,
              ));
        },
        ye = function (t) {
          if (
            (he(
              "url_edit",
              "url",
              t.trim() === ""
                ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
                : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
            ),
            G(t),
            Y != null || d === r("AdCampaignDestination").INSTAGRAM_DIRECT)
          ) {
            var e = r("adsMessengerDataModelClone")(N);
            (d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                e,
                "url",
                t,
              ),
              de(e),
              E(e));
          }
          fe(t, me.current);
        },
        Ce = f(null),
        be = function (t) {
          var e;
          (he(
            "cta_selection",
            t,
            t === "none"
              ? o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
              : o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_CUSTOM,
          ),
            t !== ue && (me.current += 1),
            U(t));
          var n = r("adsMessengerDataModelClone")(N);
          if (
            (d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("CTDWelcomeMessageCTAUtils").recordCTDWebsiteCTAManualChange(
                n,
                t,
                O === t ? B : "",
              ),
            de(n),
            O === t)
          ) {
            (Y != null || d === r("AdCampaignDestination").INSTAGRAM_DIRECT) &&
              E(n);
            return;
          }
          (r("setByPath")(n, ["user_edit"], !0),
            r("setByPath")(n, [].concat(X, ["type"]), t),
            r("setByPath")(n, [].concat(X, ["url"]), ""),
            G(""),
            E(n),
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
        ve = function (t) {
          t === ue &&
            (ge ||
              (d === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
                (Z || O == null))) &&
            be(t);
        },
        Se = function () {
          var e;
          (e = Ce.current) == null || e.show();
        },
        Re = g(!1),
        Le = Re[0],
        Ee = Re[1],
        ke = r("useVisibilityObserver")({
          onVisible: function () {
            var e;
            Le ||
              (Ee(!0),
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
            R && Ce.current && R(Se);
          },
          [R],
        ),
        c.jsxs("div", {
          id: v,
          ref: ke,
          children: [
            c.jsxs(r("GeoSelector.react"), {
              imperativeRef: Ce,
              label: s._(/*BTDS*/ ""),
              onChange: be,
              value: ue,
              children: [
                A === !0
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
                      onSelected: ve,
                      value: "call",
                    })
                  : null,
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
                            icon: o("meta-brand-storefront-filled-16")
                              .metaBrandStorefrontFilled16,
                          }),
                          ratio: "square",
                          size: 24,
                        }),
                      }),
                      onSelected: ve,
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
                  onSelected: ve,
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
                  onSelected: ve,
                  value: "none",
                }),
              ],
            }),
            c.jsx(I, {}),
            !M &&
              ue === "call" &&
              c.jsx(L, { page: T, pageWhatsAppNumberID: w }),
            ue === "url" &&
              c.jsx(k, {
                adgroupID: i,
                destinationType: d,
                errorSpec: h,
                isDefaulted: (ae || Z) && q == null && H == null,
                onChange: ye,
                url: ce,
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
