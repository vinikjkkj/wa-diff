__d(
  "WAWebHatchApprovalRecordDecoder",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchApprovalAttention",
    "WAWebHatchApprovalRequestPreview",
    "WAWebHatchCredentialSelection",
    "WAWebHatchJsonReaders",
    "WAWebHatchPurchasePreapprovalDecoder",
    "WAWebHatchSecureMediaDecoder",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = "pending",
      d = 16,
      m = 9,
      p = "rich",
      _ = "purchase_preapproval",
      f = new Set([
        "connector",
        "network",
        "device",
        "browser_action",
        "outgoing_media",
      ]),
      g = "deny",
      h = "allow_once",
      y = "delivery",
      C = "flight",
      b = "order",
      v = "connector_checkout_payload",
      S = "connector_payload",
      R = "request_preview_document",
      L = "turn_grant_eligible",
      E = "purchase_preapproval",
      k = new Set([y, C, b]),
      I = "opentable",
      T = "background";
    function D(t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnFalse);
      var r = x(t),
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
        (!o("WAWebHatchJsonReaders").isBlankText(s) && s !== c)
      ) {
        var u = o("WAWebHatchJsonReaders").readStringOrEmpty(
          o("WAWebHatchJsonReaders").readField(r, "display"),
          "outcome_label",
        );
        return babelHelpers.extends(
          {
            approvalId: a,
            resolvedDecision: o("WAWebHatchJsonReaders").isBlankText(i) ? s : i,
            record: null,
          },
          o("WAWebHatchJsonReaders").isBlankText(u)
            ? null
            : { outcomeLabel: u },
        );
      }
      return {
        approvalId: a,
        resolvedDecision: null,
        record: $(
          r,
          a,
          o("WAWebHatchSecureMediaDecoder").decodeSecureMediaMap(
            o("WAWebHatchJsonReaders").readField(t, "secure_media"),
          ),
          n,
        ),
      };
    }
    function x(e) {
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
    function $(e, t, n, r) {
      var a,
        i,
        l,
        u,
        c = (u = o("WAWebHatchJsonReaders")).readField(e, "display"),
        d = u.readField(e, "payload"),
        m = u.readStringOrEmpty(d, "type"),
        _ = pe(m),
        f = u.readStringOrEmpty(c, "presentation_kind") === p,
        g = F(e, d),
        h = babelHelpers.extends(
          {},
          J(f ? d : null, _),
          Q(
            f && _ === "shopify_checkout" ? d : null,
            o("WAWebHatchJsonReaders").readStringOrEmpty(c, "icon_url"),
            (a = g.checkoutProvider) != null ? a : "",
          ),
          K(f && _ === "browser_task_confirmation" ? d : null),
        ),
        y = j(f && _ === "purchase_preapproval" ? c : null),
        C = de(o("WAWebHatchJsonReaders").readArray(e, "decision_options")),
        b = o(
          "WAWebHatchCredentialSelection",
        ).readHatchCredentialSelectionMarker(d),
        v = babelHelpers.extends(
          {},
          P(f && _ === "flight_checkout" && b == null ? d : null, C, r),
          N(f && _ === "delivery_checkout" && b == null ? d : null, C, r),
        ),
        S = M(e, f && _ === "connector" && b == null ? d : null, C, r),
        R = U(y, C, b, r),
        L = q(m, _, f, babelHelpers.extends({}, h, v, S), n, d, R);
      V(m, R);
      var E = W(C, G(b, L));
      return E.length === 0
        ? (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: dropping record without decision options approvalId=",
                  " payloadType=",
                  "",
                ])),
              t,
              m,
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
                ) === T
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
              detailRows: me(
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
              rawPayloadType: m,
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
              decisionOptions: E,
            },
            h,
            v,
            S,
            O(o("WAWebHatchJsonReaders").readObject(c, "payment_provider")),
            R ? y : null,
            g,
            z(b, C, L),
            { secureMedia: n },
          );
    }
    function P(e, t, n) {
      if (e == null || !A(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "flight_checkout_payload",
      );
      return r != null && n(C) ? { cardPayload: { card: C, raw: r } } : {};
    }
    function N(e, t, n) {
      if (e == null || !A(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "delivery_checkout_payload",
      );
      return r != null && n(y) ? { cardPayload: { card: y, raw: r } } : {};
    }
    function M(e, t, n, r) {
      if (t == null || !A(n) || !w(t)) return {};
      var a = o("WAWebHatchJsonReaders").readObject(t, v);
      return a != null &&
        o("WAWebHatchJsonReaders").readObject(
          o("WAWebHatchJsonReaders").readField(e, "display"),
          R,
        ) != null &&
        r(b)
        ? {
            cardPayload: {
              card: b,
              raw: {
                display: o("WAWebHatchJsonReaders").readField(e, "display"),
                payload: t,
              },
            },
          }
        : {};
    }
    function w(e) {
      return (
        o("WAWebHatchJsonReaders").readField(
          o("WAWebHatchJsonReaders").readObject(e, S),
          L,
        ) === !1
      );
    }
    function A(e) {
      var t = new Set(
        e.map(function (e) {
          return e.kind;
        }),
      );
      return e.length === 2 && t.has(g) && t.has(h);
    }
    function F(e, t) {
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
    function O(e) {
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
              terms: B(o("WAWebHatchJsonReaders").readObject(e, "terms")),
            },
          };
    }
    function B(e) {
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
    function W(e, t) {
      return t
        ? e
        : e.filter(function (e) {
            return e.kind === g;
          });
    }
    function q(e, t, n, r, a, i, l) {
      var s;
      return e === _
        ? l
        : o("WAWebHatchJsonReaders").readField(i, v) != null &&
            ((s = r.cardPayload) == null ? void 0 : s.card) !== b
          ? !1
          : !n ||
            f.has(t) ||
            r.browserCheckout != null ||
            r.shopifyCheckout != null ||
            (r.cardPayload != null && k.has(r.cardPayload.card)) ||
            H(r.browserTaskConfirmation, a);
    }
    function U(e, t, n, r) {
      return e.purchasePreapproval != null && n == null && A(t) && r(E);
    }
    function V(e, t) {
      e === _ &&
        !t &&
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: purchase pre-approval offered Deny only",
              ])),
          )
          .sendLogs("hatch-approval-purchase-preapproval-deny-only", {
            sampling: 0,
            sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
            skipFBLoggerReporting: !0,
          });
    }
    function H(e, t) {
      var n,
        r,
        o = e == null || (n = e.screenshot) == null ? void 0 : n.url;
      return (
        o != null && ((r = t.get(o)) == null ? void 0 : r.mediaType) === "image"
      );
    }
    function G(e, t) {
      return e !== "required" && t;
    }
    function z(e, t, n) {
      return e == null
        ? {}
        : { credentialSelection: { marker: e, decisionOptions: W(t, n) } };
    }
    function j(e) {
      if (
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, "icon_key") ===
          o("WAWebHatchApprovalAttention").HATCH_WARNING_ICON_KEY ||
        !o("WAWebHatchJsonReaders").isBlankText(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "attention_label"),
        )
      )
        return {};
      var t = o(
        "WAWebHatchPurchasePreapprovalDecoder",
      ).decodeHatchPurchasePreapproval(
        o("WAWebHatchJsonReaders").readObject(e, "purchase_preapproval"),
      );
      return t != null ? { purchasePreapproval: t } : {};
    }
    function K(e) {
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
              screenshot: ce(
                o("WAWebHatchJsonReaders").readField(t, "screenshot"),
              ),
            },
          };
    }
    function Q(e, t, n) {
      var r = e != null ? Z(e, t) : null;
      if (r == null) return {};
      var a = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return {
        shopifyCheckout:
          o("WAWebHatchJsonReaders").readField(a, "lodging") != null || X(r, n)
            ? babelHelpers.extends({}, r, {
                bookingPayload: { rawCheckout: a, checkoutProvider: n },
              })
            : r,
      };
    }
    function X(e, t) {
      var n;
      return (
        t.trim().toLowerCase() === I &&
        e.items.length === 1 &&
        ((n = e.totals.at(-1)) == null
          ? void 0
          : n.type.trim().toLowerCase()) === "total"
      );
    }
    function Y(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? null : t(e.trim());
    }
    function J(e, t) {
      var n = e != null ? le(e, t) : null;
      return n != null ? { browserCheckout: n } : {};
    }
    function Z(e, t) {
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
          merchantIconUrl: ie(
            o("WAWebHatchJsonReaders").readStringOrEmpty(a, "icon_url"),
            t,
          ),
          items: ee(o("WAWebHatchJsonReaders").readArray(r, "items")),
          deliveryLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "label",
          ),
          estimatedDelivery: o("WAWebHatchJsonReaders").readStringOrEmpty(
            i,
            "estimated_delivery",
          ),
          recipientName: re(
            o("WAWebHatchJsonReaders").readField(r, "shipping_address"),
          ),
          shippingAddress: oe(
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
        Y(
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
          totals: te(o("WAWebHatchJsonReaders").readArray(r, "totals")),
          cardExpiresInMs:
            (n = o("WAWebHatchJsonReaders").readNumber(
              r,
              "card_expires_in_ms",
            )) != null
              ? n
              : 0,
          paymentId: se(r),
          paymentOptions: ue(
            o("WAWebHatchJsonReaders").readArray(r, "payment_options"),
          ),
          legalLinks: ne(
            o("WAWebHatchJsonReaders").readArray(r, "legal_links"),
          ),
        },
      );
    }
    function ee(e) {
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
    function te(e) {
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
    function ne(e) {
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
              Y(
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
    function re(e) {
      return ae(
        [
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "first_name"),
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "last_name"),
        ],
        " ",
      );
    }
    function oe(e) {
      var t,
        n = ae(
          [
            (t = o("WAWebHatchJsonReaders")).readStringOrEmpty(e, "city"),
            t.readStringOrEmpty(e, "state"),
            t.readStringOrEmpty(e, "postal_code"),
          ],
          " ",
        );
      return ae(
        [
          t.readStringOrEmpty(e, "street1"),
          t.readStringOrEmpty(e, "street2"),
          n,
          t.readStringOrEmpty(e, "country"),
        ],
        ", ",
      );
    }
    function ae(e, t) {
      return e
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(t);
    }
    function ie(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? t : e;
    }
    function le(e, t) {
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
        screenshot: ce(o("WAWebHatchJsonReaders").readField(a, "screenshot")),
        paymentId: se(a),
        paymentOptions: ue(
          o("WAWebHatchJsonReaders").readArray(a, "payment_options"),
        ),
      };
    }
    function se(e) {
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
    function ue(e) {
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
    function ce(e) {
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
      return { url: r, width: l ? a : d, height: l ? i : m };
    }
    function de(e) {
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
    function me(e) {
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
    function pe(e) {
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
                            : e === "purchase_preapproval"
                              ? "purchase_preapproval"
                              : "unknown";
    }
    l.decodeHatchApprovalRecordEvent = D;
  },
  98,
);
