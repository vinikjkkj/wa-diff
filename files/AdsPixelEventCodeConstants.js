__d(
  "AdsPixelEventCodeConstants",
  ["fbt", "GeoBaseText.react", "immutable", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = r("immutable").OrderedMap({
        CONTENT_IDS: "content_ids",
        CONTENT_TYPE: "content_type",
        CONTENTS: "contents",
        CONTENTS_DATA_ID: "id",
        CONTENTS_DATA_QUANTITY: "quantity",
        CONVERSION_VALUE: "value",
        CURRENCY: "currency",
        PREDICTED_LTV: "predicted_ltv",
        SEARCH_STRING: "search_string",
        SUBSCRIPTION_ID: "subscription_id",
      }),
      p = r("immutable").OrderedMap({
        CONTENTS: r("immutable").Set([
          "CONTENTS_DATA_ID",
          "CONTENTS_DATA_QUANTITY",
        ]),
      }),
      _ = ["CONTENT_IDS", "CONTENT_TYPE"],
      f = function (t, n, o) {
        return s._(/*BTDS*/ "", [
          s._param(
            "(hasPrefix) =If using in-line events, add || =Add",
            n ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          ),
          s._param(
            "button label",
            u.jsx(r("GeoBaseText.react"), {
              color: "placeholder",
              size: "valueDescription",
              weight: "bold",
              children: t,
            }),
          ),
          s._param("=(or similar)", o ? s._(/*BTDS*/ "") : null),
        ]);
      },
      g = [
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [d, f(s._(/*BTDS*/ ""), !0, !1)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=order confirmation page",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._param(
                "=purchase completion page",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "CONTENTS",
            "CONTENT_IDS",
            "CONTENT_TYPE",
          ]),
          paramName: "Purchase",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=form completion page",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
          ]),
          paramName: "Lead",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=form completion page",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
          ]),
          paramName: "CompleteRegistration",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [s._(/*BTDS*/ ""), c],
          parameters: r("immutable").OrderedSet([]),
          paramName: "AddPaymentInfo",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !1)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=Add to Cart",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "CONTENTS",
            "CONTENT_IDS",
            "CONTENT_TYPE",
          ]),
          paramName: "AddToCart",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !1)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=Add to Wishlist",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "CONTENT_IDS",
            "CONTENT_TYPE",
          ]),
          paramName: "AddToWishlist",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !1)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [s._(/*BTDS*/ ""), c],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
          ]),
          paramName: "InitiateCheckout",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !1)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=search results",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "SEARCH_STRING",
            "CONTENT_IDS",
            "CONTENT_TYPE",
          ]),
          paramName: "Search",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [d, f(s._(/*BTDS*/ ""), !0, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=search results",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._param(
                "=detail page",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "CONTENT_IDS",
            "CONTENT_TYPE",
          ]),
          paramName: "ViewContent",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
      ],
      h = [
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=Contact",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "Contact",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=customize product",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "CustomizeProduct",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=donate",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "Donate",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [d, f(s._(/*BTDS*/ ""), !0, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=find location",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "FindLocation",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=schedule",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "Schedule",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [d, f(s._(/*BTDS*/ ""), !0, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=start trial",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "SUBSCRIPTION_ID",
            "PREDICTED_LTV",
          ]),
          paramName: "StartTrial",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !1,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=submit application",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([]),
          paramName: "SubmitApplication",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
        {
          copyCodeLabel: s._(/*BTDS*/ ""),
          defaultParametersToggle: !0,
          description: s._(/*BTDS*/ ""),
          inlineActionMessaging: [f(s._(/*BTDS*/ ""), !1, !0)],
          label: s._(/*BTDS*/ ""),
          pageLoadMessaging: [
            s._(/*BTDS*/ "", [
              s._param(
                "=subscribe",
                u.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "valueDescription",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            c,
          ],
          parameters: r("immutable").OrderedSet([
            "CONVERSION_VALUE",
            "CURRENCY",
            "SUBSCRIPTION_ID",
            "PREDICTED_LTV",
          ]),
          paramName: "Subscribe",
          pasteCodeLabel: s._(/*BTDS*/ ""),
          sampleButtonID: s._(/*BTDS*/ ""),
          testCodeLabel: s._(/*BTDS*/ ""),
        },
      ],
      y = {
        PIXEL_EVENTS_PARAMETERS:
          "https://developers.facebook.com/docs/ads-for-websites/pixel-events/#parameters",
      },
      C = s._(/*BTDS*/ "");
    ((l.EVENT_CODE_PARAM_NAMES = m),
      (l.EVENT_CODE_PARAM_SUBCONTENT_PARAMS = p),
      (l.EVENT_CODE_PARAM_NAMES_REQUIRED_FOR_DA = _),
      (l.EVENTS = g),
      (l.NEW_EVENTS = h),
      (l.LINKS = y),
      (l.STANDARD_EVENTS_VIEW_CONTENT_DESCRIPTION = C));
  },
  226,
);
