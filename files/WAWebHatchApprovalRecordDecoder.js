__d(
  "WAWebHatchApprovalRecordDecoder",
  [
    "WALogger",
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
      g = "opentable",
      h = "background";
    function y(t) {
      var n = C(t),
        r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "approval_id");
      if (o("WAWebHatchJsonReaders").isBlankText(r))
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
      var a = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "decision"),
        i = o("WAWebHatchJsonReaders").readStringOrEmpty(t, "lifecycle"),
        l = o("WAWebHatchJsonReaders").isBlankText(i)
          ? o("WAWebHatchJsonReaders").readStringOrEmpty(n, "status")
          : i;
      if (
        !o("WAWebHatchJsonReaders").isBlankText(a) ||
        (!o("WAWebHatchJsonReaders").isBlankText(l) && l !== u)
      ) {
        var s = o("WAWebHatchJsonReaders").readStringOrEmpty(
          o("WAWebHatchJsonReaders").readField(n, "display"),
          "outcome_label",
        );
        return babelHelpers.extends(
          {
            approvalId: r,
            resolvedDecision: o("WAWebHatchJsonReaders").isBlankText(a) ? l : a,
            record: null,
          },
          o("WAWebHatchJsonReaders").isBlankText(s)
            ? null
            : { outcomeLabel: s },
        );
      }
      return {
        approvalId: r,
        resolvedDecision: null,
        record: b(
          n,
          r,
          o("WAWebHatchSecureMediaDecoder").decodeSecureMediaMap(
            o("WAWebHatchJsonReaders").readField(t, "secure_media"),
          ),
        ),
      };
    }
    function C(e) {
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
    function b(e, t, n) {
      var r,
        a,
        i,
        l,
        u = (l = o("WAWebHatchJsonReaders")).readField(e, "display"),
        c = l.readField(e, "payload"),
        d = l.readStringOrEmpty(c, "type"),
        p = z(d),
        _ = l.readStringOrEmpty(u, "presentation_kind") === m,
        f = v(e, c),
        g = babelHelpers.extends(
          {},
          $(_ ? c : null, p),
          T(
            _ && p === "shopify_checkout" ? c : null,
            o("WAWebHatchJsonReaders").readStringOrEmpty(u, "icon_url"),
            (r = f.checkoutProvider) != null ? r : "",
          ),
          I(_ && p === "browser_task_confirmation" ? c : null),
        ),
        y = H(o("WAWebHatchJsonReaders").readArray(e, "decision_options")),
        C = o(
          "WAWebHatchCredentialSelection",
        ).readHatchCredentialSelectionMarker(c),
        b = R(d, p, _, g, n),
        L = S(y, E(C, b));
      return L.length === 0
        ? (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: dropping record without decision options approvalId=",
                  " payloadType=",
                  "",
                ])),
              t,
              d,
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
                  u,
                  "attention_mode",
                ) === h
                  ? "background"
                  : "foreground",
              threadId: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readField(e, "scope"),
                "thread_id",
              ),
              requestedAtMs:
                (a = o("WAWebHatchJsonReaders").readNumber(
                  e,
                  "requested_at_ms",
                )) != null
                  ? a
                  : 0,
              requestExpiresAtMs:
                (i = o("WAWebHatchJsonReaders").readNumber(
                  e,
                  "request_expires_at_ms",
                )) != null
                  ? i
                  : 0,
              permissionCaption: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "permission_caption",
              ),
              attentionLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "attention_label",
              ),
              totalPromoCaption: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "total_promo_caption",
              ),
              reviewText: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "review_text",
              ),
              iconKey: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "icon_key",
              ),
              summaryTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "summary_title",
              ),
              requestPresentation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "request_presentation",
              ),
              permissionQuestion: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readField(u, "permission_question"),
                "text",
              ),
              cardTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "card_title",
              ),
              purposeSummary: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "purpose_summary",
              ),
              richExplanation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "rich_explanation",
              ),
              detailRows: G(
                o("WAWebHatchJsonReaders").readArray(u, "detail_rows"),
              ),
              requestPreview: o(
                "WAWebHatchApprovalRequestPreview",
              ).decodeHatchApprovalRequestPreview(
                o("WAWebHatchJsonReaders").readField(
                  u,
                  "request_preview_document",
                ),
              ),
              requestPreviewText: o(
                "WAWebHatchApprovalRequestPreview",
              ).hatchApprovalFlatPreview(c),
              payloadType: p,
              rawPayloadType: d,
              connectorHost: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(c, "connector_payload"),
                "host",
              ),
              connectorMethod: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(c, "connector_payload"),
                "method",
              ),
              iconUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(
                u,
                "icon_url",
              ),
              decisionOptions: L,
            },
            g,
            f,
            k(C, y, b),
            { secureMedia: n },
          );
    }
    function v(e, t) {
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
    function S(e, t) {
      return t
        ? e
        : e.filter(function (e) {
            return e.kind === f;
          });
    }
    function R(e, t, n, r, o) {
      return e === p
        ? !1
        : !n ||
            _.has(t) ||
            r.browserCheckout != null ||
            r.shopifyCheckout != null ||
            L(r.browserTaskConfirmation, o);
    }
    function L(e, t) {
      var n,
        r,
        o = e == null || (n = e.screenshot) == null ? void 0 : n.url;
      return (
        o != null && ((r = t.get(o)) == null ? void 0 : r.mediaType) === "image"
      );
    }
    function E(e, t) {
      return e !== "required" && t;
    }
    function k(e, t, n) {
      return e == null
        ? {}
        : { credentialSelection: { marker: e, decisionOptions: S(t, n) } };
    }
    function I(e) {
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
              screenshot: V(
                o("WAWebHatchJsonReaders").readField(t, "screenshot"),
              ),
            },
          };
    }
    function T(e, t, n) {
      var r = e != null ? P(e, t) : null;
      if (r == null) return {};
      var a = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return {
        shopifyCheckout:
          o("WAWebHatchJsonReaders").readField(a, "lodging") != null || D(r, n)
            ? babelHelpers.extends({}, r, {
                bookingPayload: { rawCheckout: a, checkoutProvider: n },
              })
            : r,
      };
    }
    function D(e, t) {
      var n;
      return (
        t.trim().toLowerCase() === g &&
        e.items.length === 1 &&
        ((n = e.totals.at(-1)) == null
          ? void 0
          : n.type.trim().toLowerCase()) === "total"
      );
    }
    function x(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? null : t(e.trim());
    }
    function $(e, t) {
      var n = e != null ? W(e, t) : null;
      return n != null ? { browserCheckout: n } : {};
    }
    function P(e, t) {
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
          merchantIconUrl: B(
            o("WAWebHatchJsonReaders").readStringOrEmpty(a, "icon_url"),
            t,
          ),
          items: N(o("WAWebHatchJsonReaders").readArray(r, "items")),
          deliveryLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "label",
          ),
          estimatedDelivery: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "estimated_delivery",
          ),
          recipientName: A(
            o("WAWebHatchJsonReaders").readField(r, "shipping_address"),
          ),
          shippingAddress: F(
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
        x(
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
          totals: M(o("WAWebHatchJsonReaders").readArray(r, "totals")),
          cardExpiresInMs:
            (n = o("WAWebHatchJsonReaders").readNumber(
              r,
              "card_expires_in_ms",
            )) != null
              ? n
              : 0,
          paymentId: q(r),
          paymentOptions: U(
            o("WAWebHatchJsonReaders").readArray(r, "payment_options"),
          ),
          legalLinks: w(o("WAWebHatchJsonReaders").readArray(r, "legal_links")),
        },
      );
    }
    function N(e) {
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
    function M(e) {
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
    function w(e) {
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
              x(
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
    function A(e) {
      return O(
        [
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "first_name"),
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "last_name"),
        ],
        " ",
      );
    }
    function F(e) {
      var t,
        n = O(
          [
            (t = o("WAWebHatchJsonReaders")).readStringOrEmpty(e, "city"),
            t.readStringOrEmpty(e, "state"),
            t.readStringOrEmpty(e, "postal_code"),
          ],
          " ",
        );
      return O(
        [
          t.readStringOrEmpty(e, "street1"),
          t.readStringOrEmpty(e, "street2"),
          n,
          t.readStringOrEmpty(e, "country"),
        ],
        ", ",
      );
    }
    function O(e, t) {
      return e
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(t);
    }
    function B(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? t : e;
    }
    function W(e, t) {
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
        screenshot: V(o("WAWebHatchJsonReaders").readField(a, "screenshot")),
        paymentId: q(a),
        paymentOptions: U(
          o("WAWebHatchJsonReaders").readArray(a, "payment_options"),
        ),
      };
    }
    function q(e) {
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
    function U(e) {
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
    function V(e) {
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
    function H(e) {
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
    function G(e) {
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
    function z(e) {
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
                        : "unknown";
    }
    l.decodeHatchApprovalRecordEvent = y;
  },
  98,
);
