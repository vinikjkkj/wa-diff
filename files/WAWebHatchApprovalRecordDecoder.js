__d(
  "WAWebHatchApprovalRecordDecoder",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchApprovalRequestPreview",
    "WAWebHatchCredentialSelection",
    "WAWebHatchJsonReaders",
    "WAWebHatchSecureMediaDecoder",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "pending",
      c = 16,
      d = 9,
      m = "rich",
      p = "purchase_preapproval",
      _ = new Set([
        "connector",
        "network",
        "device",
        "browser_action",
        "outgoing_media",
      ]),
      f = "deny",
      g = "allow_once",
      h = "delivery",
      y = "flight",
      C = "order",
      b = "connector_checkout_payload",
      v = "connector_payload",
      S = "request_preview_document",
      R = "turn_grant_eligible",
      L = new Set([h, y, C]),
      E = "opentable",
      k = "background";
    function I(t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnFalse);
      var r = T(t),
        a = o("WAWebHatchJsonReaders").readStringOrEmpty(r, "approval_id");
      if (o("WAWebHatchJsonReaders").isBlankText(a))
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: dropping record with no approval id",
                ])),
            )
            .sendLogs("hatch-approval-no-approval-id"),
          null
        );
      var i = o("WAWebHatchJsonReaders").readStringOrEmpty(r, "decision"),
        l = o("WAWebHatchJsonReaders").readStringOrEmpty(t, "lifecycle"),
        s = o("WAWebHatchJsonReaders").isBlankText(l)
          ? o("WAWebHatchJsonReaders").readStringOrEmpty(r, "status")
          : l;
      if (
        !o("WAWebHatchJsonReaders").isBlankText(i) ||
        (!o("WAWebHatchJsonReaders").isBlankText(s) && s !== u)
      ) {
        var c = o("WAWebHatchJsonReaders").readStringOrEmpty(
          o("WAWebHatchJsonReaders").readField(r, "display"),
          "outcome_label",
        );
        return babelHelpers.extends(
          {
            approvalId: a,
            resolvedDecision: o("WAWebHatchJsonReaders").isBlankText(i) ? s : i,
            record: null,
          },
          o("WAWebHatchJsonReaders").isBlankText(c)
            ? null
            : { outcomeLabel: c },
        );
      }
      return {
        approvalId: a,
        resolvedDecision: null,
        record: D(
          r,
          a,
          o("WAWebHatchSecureMediaDecoder").decodeSecureMediaMap(
            o("WAWebHatchJsonReaders").readField(t, "secure_media"),
          ),
          n,
        ),
      };
    }
    function T(e) {
      var t,
        n,
        r =
          (t =
            (n = o("WAWebHatchJsonReaders").readObject(e, "record")) != null
              ? n
              : o("WAWebHatchJsonReaders").readObject(e, "approval_record")) !=
          null
            ? t
            : o("WAWebHatchJsonReaders").readObject(e, "approval");
      return r != null ? r : e;
    }
    function D(e, t, n, r) {
      var a,
        i,
        l,
        u,
        c = (u = o("WAWebHatchJsonReaders")).readField(e, "display"),
        d = u.readField(e, "payload"),
        p = u.readStringOrEmpty(d, "type"),
        _ = se(p),
        f = u.readStringOrEmpty(c, "presentation_kind") === m,
        g = w(e, d),
        h = babelHelpers.extends(
          {},
          j(f ? d : null, _),
          H(
            f && _ === "shopify_checkout" ? d : null,
            o("WAWebHatchJsonReaders").readStringOrEmpty(c, "icon_url"),
            (a = g.checkoutProvider) != null ? a : "",
          ),
          V(f && _ === "browser_task_confirmation" ? d : null),
        ),
        y = ie(o("WAWebHatchJsonReaders").readArray(e, "decision_options")),
        C = o(
          "WAWebHatchCredentialSelection",
        ).readHatchCredentialSelectionMarker(d),
        b = babelHelpers.extends(
          {},
          x(f && _ === "flight_checkout" && C == null ? d : null, y, r),
          $(f && _ === "delivery_checkout" && C == null ? d : null, y, r),
        ),
        v = P(e, f && _ === "connector" && C == null ? d : null, y, r),
        S = B(p, _, f, babelHelpers.extends({}, h, b, v), n, d),
        R = O(y, q(C, S));
      return R.length === 0
        ? (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: dropping record without decision options approvalId=",
                  " payloadType=",
                  "",
                ])),
              t,
              p,
            )
            .sendLogs("hatch-approval-no-decision-options"),
          null)
        : babelHelpers.extends(
            {
              approvalId: t,
              isExclusive:
                o("WAWebHatchJsonReaders").readBool(e, "is_exclusive") === !0,
              attentionMode:
                o("WAWebHatchJsonReaders").readStringOrEmpty(
                  c,
                  "attention_mode",
                ) === k
                  ? "background"
                  : "foreground",
              threadId: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readField(e, "scope"),
                "thread_id",
              ),
              requestedAtMs:
                (i = o("WAWebHatchJsonReaders").readNumber(
                  e,
                  "requested_at_ms",
                )) != null
                  ? i
                  : 0,
              requestExpiresAtMs:
                (l = o("WAWebHatchJsonReaders").readNumber(
                  e,
                  "request_expires_at_ms",
                )) != null
                  ? l
                  : 0,
              permissionCaption: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "permission_caption",
              ),
              attentionLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "attention_label",
              ),
              totalPromoCaption: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "total_promo_caption",
              ),
              reviewText: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "review_text",
              ),
              iconKey: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "icon_key",
              ),
              summaryTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "summary_title",
              ),
              requestPresentation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "request_presentation",
              ),
              permissionQuestion: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readField(c, "permission_question"),
                "text",
              ),
              cardTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "card_title",
              ),
              purposeSummary: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "purpose_summary",
              ),
              richExplanation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "rich_explanation",
              ),
              detailRows: le(
                o("WAWebHatchJsonReaders").readArray(c, "detail_rows"),
              ),
              requestPreview: o(
                "WAWebHatchApprovalRequestPreview",
              ).decodeHatchApprovalRequestPreview(
                o("WAWebHatchJsonReaders").readField(
                  c,
                  "request_preview_document",
                ),
              ),
              requestPreviewText: o(
                "WAWebHatchApprovalRequestPreview",
              ).hatchApprovalFlatPreview(d),
              payloadType: _,
              rawPayloadType: p,
              connectorHost: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(d, "connector_payload"),
                "host",
              ),
              connectorMethod: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(d, "connector_payload"),
                "method",
              ),
              iconUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "icon_url",
              ),
              decisionOptions: R,
            },
            h,
            b,
            v,
            A(o("WAWebHatchJsonReaders").readObject(c, "payment_provider")),
            g,
            U(C, y, S),
            { secureMedia: n },
          );
    }
    function x(e, t, n) {
      if (e == null || !M(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "flight_checkout_payload",
      );
      return r != null && n(y) ? { cardPayload: { card: y, raw: r } } : {};
    }
    function $(e, t, n) {
      if (e == null || !M(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "delivery_checkout_payload",
      );
      return r != null && n(h) ? { cardPayload: { card: h, raw: r } } : {};
    }
    function P(e, t, n, r) {
      if (t == null || !M(n) || !N(t)) return {};
      var a = o("WAWebHatchJsonReaders").readObject(t, b);
      return a != null &&
        o("WAWebHatchJsonReaders").readObject(
          o("WAWebHatchJsonReaders").readField(e, "display"),
          S,
        ) != null &&
        r(C)
        ? {
            cardPayload: {
              card: C,
              raw: {
                display: o("WAWebHatchJsonReaders").readField(e, "display"),
                payload: t,
              },
            },
          }
        : {};
    }
    function N(e) {
      return (
        o("WAWebHatchJsonReaders").readField(
          o("WAWebHatchJsonReaders").readObject(e, v),
          R,
        ) === !1
      );
    }
    function M(e) {
      var t = new Set(
        e.map(function (e) {
          return e.kind;
        }),
      );
      return e.length === 2 && t.has(f) && t.has(g);
    }
    function w(e, t) {
      var n = o("WAWebHatchJsonReaders")
          .readStringOrEmpty(e, "checkout_provider")
          .trim(),
        r =
          n !== ""
            ? n
            : o("WAWebHatchJsonReaders")
                .readStringOrEmpty(
                  o("WAWebHatchJsonReaders").readObject(
                    t,
                    "shopify_checkout_payload",
                  ),
                  "checkout_provider",
                )
                .trim();
      return r !== "" ? { checkoutProvider: r } : {};
    }
    function A(e) {
      return e == null
        ? {}
        : {
            paymentProvider: {
              displayName: o("WAWebHatchJsonReaders").readTrimmedString(
                e,
                "display_name",
              ),
              paymentLabel: o("WAWebHatchJsonReaders").readTrimmedString(
                e,
                "payment_label",
              ),
              terms: F(o("WAWebHatchJsonReaders").readObject(e, "terms")),
            },
          };
    }
    function F(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "text");
      if (t == null) return null;
      var n = [];
      for (var a of o("WAWebHatchJsonReaders").readObjects(e, "links")) {
        var i = o("WAWebHatchJsonReaders").readTrimmedString(a, "label"),
          l = o("WAWebHatchJsonReaders").readStringOrEmpty(a, "url");
        i !== "" &&
          n.push({
            label: i,
            url: r("WAWebURLUtils").isHttps(l) === !0 ? l : null,
          });
      }
      return { text: t.trim(), links: n };
    }
    function O(e, t) {
      return t
        ? e
        : e.filter(function (e) {
            return e.kind === f;
          });
    }
    function B(e, t, n, r, a, i) {
      var l;
      return e === p ||
        (o("WAWebHatchJsonReaders").readField(i, b) != null &&
          ((l = r.cardPayload) == null ? void 0 : l.card) !== C)
        ? !1
        : !n ||
            _.has(t) ||
            r.browserCheckout != null ||
            r.shopifyCheckout != null ||
            (r.cardPayload != null && L.has(r.cardPayload.card)) ||
            W(r.browserTaskConfirmation, a);
    }
    function W(e, t) {
      var n,
        r,
        o = e == null || (n = e.screenshot) == null ? void 0 : n.url;
      return (
        o != null && ((r = t.get(o)) == null ? void 0 : r.mediaType) === "image"
      );
    }
    function q(e, t) {
      return e !== "required" && t;
    }
    function U(e, t, n) {
      return e == null
        ? {}
        : { credentialSelection: { marker: e, decisionOptions: O(t, n) } };
    }
    function V(e) {
      var t = o("WAWebHatchJsonReaders").readObject(
        e,
        "browser_task_confirmation_payload",
      );
      return t == null
        ? {}
        : {
            browserTaskConfirmation: {
              title: o("WAWebHatchJsonReaders").readStringOrEmpty(t, "title"),
              body: o("WAWebHatchJsonReaders").readStringOrEmpty(t, "body"),
              actionLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
                t,
                "browser_action_label",
              ),
              screenshot: ae(
                o("WAWebHatchJsonReaders").readField(t, "screenshot"),
              ),
            },
          };
    }
    function H(e, t, n) {
      var r = e != null ? K(e, t) : null;
      if (r == null) return {};
      var a = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return {
        shopifyCheckout:
          o("WAWebHatchJsonReaders").readField(a, "lodging") != null || G(r, n)
            ? babelHelpers.extends({}, r, {
                bookingPayload: { rawCheckout: a, checkoutProvider: n },
              })
            : r,
      };
    }
    function G(e, t) {
      var n;
      return (
        t.trim().toLowerCase() === E &&
        e.items.length === 1 &&
        ((n = e.totals.at(-1)) == null
          ? void 0
          : n.type.trim().toLowerCase()) === "total"
      );
    }
    function z(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? null : t(e.trim());
    }
    function j(e, t) {
      var n = e != null ? ne(e, t) : null;
      return n != null ? { browserCheckout: n } : {};
    }
    function K(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(
          e,
          "shopify_checkout_payload",
        );
      if (r == null) return null;
      var a = o("WAWebHatchJsonReaders").readField(r, "merchant"),
        i = o("WAWebHatchJsonReaders").readField(r, "delivery"),
        l = o("WAWebHatchJsonReaders").readField(r, "contact");
      return babelHelpers.extends(
        {
          merchantName: o("WAWebHatchJsonReaders").readStringOrEmpty(a, "name"),
          merchantUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(a, "url"),
          merchantIconUrl: te(
            o("WAWebHatchJsonReaders").readStringOrEmpty(a, "icon_url"),
            t,
          ),
          items: Q(o("WAWebHatchJsonReaders").readArray(r, "items")),
          deliveryLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "label",
          ),
          estimatedDelivery: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "estimated_delivery",
          ),
          recipientName: J(
            o("WAWebHatchJsonReaders").readField(r, "shipping_address"),
          ),
          shippingAddress: Z(
            o("WAWebHatchJsonReaders").readField(r, "shipping_address"),
          ),
          contactEmail: o("WAWebHatchJsonReaders").readStringOrEmpty(
            l,
            "email",
          ),
          contactPhoneNumber: o("WAWebHatchJsonReaders").readStringOrEmpty(
            l,
            "phone_number",
          ),
        },
        z(
          o("WAWebHatchJsonReaders").readStringOrEmpty(l, "display_name"),
          function (e) {
            return { contactDisplayName: e };
          },
        ),
        {
          paymentMethodLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
            r,
            "payment_method_label",
          ),
          cardBrand: o("WAWebHatchJsonReaders").readStringOrEmpty(
            r,
            "card_brand",
          ),
          cardLast4: o("WAWebHatchJsonReaders").readStringOrEmpty(
            r,
            "card_last4",
          ),
          amount: o("WAWebHatchJsonReaders").readStringOrEmpty(r, "amount"),
          currency: o("WAWebHatchJsonReaders").readStringOrEmpty(r, "currency"),
          totals: X(o("WAWebHatchJsonReaders").readArray(r, "totals")),
          cardExpiresInMs:
            (n = o("WAWebHatchJsonReaders").readNumber(
              r,
              "card_expires_in_ms",
            )) != null
              ? n
              : 0,
          paymentId: re(r),
          paymentOptions: oe(
            o("WAWebHatchJsonReaders").readArray(r, "payment_options"),
          ),
          legalLinks: Y(o("WAWebHatchJsonReaders").readArray(r, "legal_links")),
        },
      );
    }
    function Q(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "name");
        o("WAWebHatchJsonReaders").isBlankText(r) ||
          t.push({
            name: r,
            imageUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(
              n,
              "image_url",
            ),
            quantity: o("WAWebHatchJsonReaders").readTextOrNumber(
              n,
              "quantity",
            ),
            unitAmount: o("WAWebHatchJsonReaders").readStringOrEmpty(
              n,
              "unit_amount",
            ),
          });
      }
      return t;
    }
    function X(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "display_text"),
          a = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "amount");
        o("WAWebHatchJsonReaders").isBlankText(r) ||
          o("WAWebHatchJsonReaders").isBlankText(a) ||
          t.push({
            displayText: r,
            amount: a,
            currency: o("WAWebHatchJsonReaders").readStringOrEmpty(
              n,
              "currency",
            ),
            type: o("WAWebHatchJsonReaders")
              .readStringOrEmpty(n, "type")
              .trim()
              .toLowerCase(),
          });
      }
      return t;
    }
    function Y(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var a = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "label"),
          i = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "url");
        !o("WAWebHatchJsonReaders").isBlankText(a) &&
          r("WAWebURLUtils").isHttps(i) === !0 &&
          t.push(
            babelHelpers.extends(
              { label: a, url: i },
              z(
                o("WAWebHatchJsonReaders").readStringOrEmpty(n, "role"),
                function (e) {
                  return { role: e };
                },
              ),
            ),
          );
      }
      return t;
    }
    function J(e) {
      return ee(
        [
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "first_name"),
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "last_name"),
        ],
        " ",
      );
    }
    function Z(e) {
      var t,
        n = ee(
          [
            (t = o("WAWebHatchJsonReaders")).readStringOrEmpty(e, "city"),
            t.readStringOrEmpty(e, "state"),
            t.readStringOrEmpty(e, "postal_code"),
          ],
          " ",
        );
      return ee(
        [
          t.readStringOrEmpty(e, "street1"),
          t.readStringOrEmpty(e, "street2"),
          n,
          t.readStringOrEmpty(e, "country"),
        ],
        ", ",
      );
    }
    function ee(e, t) {
      return e
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(t);
    }
    function te(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? t : e;
    }
    function ne(e, t) {
      var n,
        r =
          t === "browser_checkout"
            ? "browser_checkout_payload"
            : t === "stripe_link_checkout"
              ? "stripe_link_checkout_payload"
              : null;
      if (r == null) return null;
      var a = o("WAWebHatchJsonReaders").readObject(e, r);
      if (a == null) return null;
      var i = o("WAWebHatchJsonReaders").readField(a, "tab");
      return {
        merchantUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(
          a,
          "merchant_url",
        ),
        paymentMethodLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
          a,
          "payment_method_label",
        ),
        cardBrand: o("WAWebHatchJsonReaders").readStringOrEmpty(
          a,
          "card_brand",
        ),
        cardLast4: o("WAWebHatchJsonReaders").readStringOrEmpty(
          a,
          "card_last4",
        ),
        amount: o("WAWebHatchJsonReaders").readStringOrEmpty(a, "amount"),
        currency: o("WAWebHatchJsonReaders").readStringOrEmpty(a, "currency"),
        cardExpiresInMs:
          (n = o("WAWebHatchJsonReaders").readNumber(
            a,
            "card_expires_in_ms",
          )) != null
            ? n
            : 0,
        networkTokenEligible: o("WAWebHatchJsonReaders").readBool(
          a,
          "network_token_eligible",
        ),
        tabTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(i, "title"),
        tabDomain: o("WAWebHatchJsonReaders").readStringOrEmpty(i, "domain"),
        screenshot: ae(o("WAWebHatchJsonReaders").readField(a, "screenshot")),
        paymentId: re(a),
        paymentOptions: oe(
          o("WAWebHatchJsonReaders").readArray(a, "payment_options"),
        ),
      };
    }
    function re(e) {
      var t = o("WAWebHatchJsonReaders")
        .readStringOrEmpty(
          o("WAWebHatchJsonReaders").readField(e, "payment_selection"),
          "payment_id",
        )
        .trim();
      return t !== ""
        ? t
        : o("WAWebHatchJsonReaders").readStringOrEmpty(e, "payment_id").trim();
    }
    function oe(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders")
            .readStringOrEmpty(n, "payment_method")
            .trim(),
          a = o("WAWebHatchJsonReaders")
            .readStringOrEmpty(n, "payment_id")
            .trim();
        r === "" ||
          a === "" ||
          t.push({
            paymentMethod: r,
            paymentId: a,
            paymentMethodLabel: o("WAWebHatchJsonReaders")
              .readStringOrEmpty(n, "payment_method_label")
              .trim(),
            cardBrand: o("WAWebHatchJsonReaders")
              .readStringOrEmpty(n, "card_brand")
              .trim(),
            cardLast4: o("WAWebHatchJsonReaders")
              .readStringOrEmpty(n, "card_last4")
              .trim(),
          });
      }
      return t;
    }
    function ae(e) {
      var t,
        n,
        r = o("WAWebHatchJsonReaders").readStringOrEmpty(e, "url");
      if (o("WAWebHatchJsonReaders").isBlankText(r)) return null;
      var a =
          (t = o("WAWebHatchJsonReaders").readNumber(e, "width")) != null
            ? t
            : 0,
        i =
          (n = o("WAWebHatchJsonReaders").readNumber(e, "height")) != null
            ? n
            : 0,
        l = a > 0 && i > 0;
      return { url: r, width: l ? a : c, height: l ? i : d };
    }
    function ie(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "kind"),
          a = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "label_text");
        o("WAWebHatchJsonReaders").isBlankText(r) ||
          o("WAWebHatchJsonReaders").isBlankText(a) ||
          t.push({
            kind: r,
            labelText: a,
            alwaysScope: o("WAWebHatchJsonReaders").readStringOrEmpty(
              o("WAWebHatchJsonReaders").readField(n, "label"),
              "scope",
            ),
          });
      }
      return t;
    }
    function le(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "label"),
          a = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "value");
        !o("WAWebHatchJsonReaders").isBlankText(r) &&
          !o("WAWebHatchJsonReaders").isBlankText(a) &&
          t.push({ label: r, value: a });
      }
      return t;
    }
    function se(e) {
      return e === "connector"
        ? "connector"
        : e === "network"
          ? "network"
          : e === "device"
            ? "device"
            : e === "browser_action"
              ? "browser_action"
              : e === "browser_checkout"
                ? "browser_checkout"
                : e === "stripe_link_checkout"
                  ? "stripe_link_checkout"
                  : e === "shopify_checkout"
                    ? "shopify_checkout"
                    : e === "outgoing_media"
                      ? "outgoing_media"
                      : e === "browser_task_confirmation"
                        ? "browser_task_confirmation"
                        : e === "flight_checkout"
                          ? "flight_checkout"
                          : e === "delivery_checkout"
                            ? "delivery_checkout"
                            : "unknown";
    }
    l.decodeHatchApprovalRecordEvent = I;
  },
  98,
);
