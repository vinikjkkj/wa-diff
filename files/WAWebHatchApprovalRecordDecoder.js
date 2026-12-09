__d(
  "WAWebHatchApprovalRecordDecoder",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchApprovalAttention",
    "WAWebHatchApprovalRequestPreview",
    "WAWebHatchCheckoutWalletGroups",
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
      v = "reservation",
      S = "connector_checkout_payload",
      R = "connector_payload",
      L = "request_preview_document",
      E = "turn_grant_eligible",
      k = "purchase_preapproval",
      I = new Set([h, "allow_always", g]),
      T = 3,
      D = new Set([y, C, b, v]),
      x = "opentable",
      $ = "background";
    function P(t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnFalse);
      var r = N(t),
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
        record: M(
          r,
          a,
          o("WAWebHatchSecureMediaDecoder").decodeSecureMediaMap(
            o("WAWebHatchJsonReaders").readField(t, "secure_media"),
          ),
          n,
        ),
      };
    }
    function N(e) {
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
    function M(e, t, n, r) {
      var a,
        i,
        l,
        u,
        c = (u = o("WAWebHatchJsonReaders")).readField(e, "display"),
        d = u.readField(e, "payload"),
        m = u.readStringOrEmpty(d, "type"),
        _ = ke(m),
        f = u.readStringOrEmpty(c, "presentation_kind") === p,
        g = U(e, d),
        h = babelHelpers.extends(
          {},
          le(f ? d : null, _),
          oe(
            f && _ === "shopify_checkout" ? d : null,
            o("WAWebHatchJsonReaders").readStringOrEmpty(c, "icon_url"),
            (a = g.checkoutProvider) != null ? a : "",
          ),
          ee(f && _ === "browser_task_confirmation" ? d : null, c),
        ),
        y = Y(f && _ === "purchase_preapproval" ? c : null),
        C = Le(o("WAWebHatchJsonReaders").readArray(e, "decision_options")),
        b = o(
          "WAWebHatchCredentialSelection",
        ).readHatchCredentialSelectionMarker(d),
        v = babelHelpers.extends(
          {},
          w(f && _ === "flight_checkout" && b == null ? d : null, C, r),
          A(f && _ === "delivery_checkout" && b == null ? d : null, C, r),
          F(f && _ === "reservation_checkout" && b == null ? d : null, c, C, r),
        ),
        S = B(e, f && _ === "connector" && b == null ? d : null, C, r),
        R = j(y, C, b, r),
        L = z(m, _, f, babelHelpers.extends({}, h, v, S), d, R);
      K(m, R);
      var E = G(C, Q(b, L));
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
            { approvalId: t },
            J(d, _),
            {
              isExclusive:
                o("WAWebHatchJsonReaders").readBool(e, "is_exclusive") === !0,
              attentionMode:
                o("WAWebHatchJsonReaders").readStringOrEmpty(
                  c,
                  "attention_mode",
                ) === $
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
            },
            ne(c, h.browserTaskConfirmation),
            {
              richExplanation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                c,
                "rich_explanation",
              ),
              detailRows: Ee(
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
            V(o("WAWebHatchJsonReaders").readObject(c, "payment_provider")),
            R ? y : null,
            Z(_ === "purchase_preapproval" ? c : null),
            g,
            X(b, C, L),
            { secureMedia: n },
          );
    }
    function w(e, t, n) {
      if (e == null || !q(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "flight_checkout_payload",
      );
      return r != null && n(C) ? { cardPayload: { card: C, raw: r } } : {};
    }
    function A(e, t, n) {
      if (e == null || !q(t)) return {};
      var r = o("WAWebHatchJsonReaders").readObject(
        e,
        "delivery_checkout_payload",
      );
      return r != null && n(y) ? { cardPayload: { card: y, raw: r } } : {};
    }
    function F(e, t, n, r) {
      return e == null || !O(n)
        ? {}
        : o("WAWebHatchJsonReaders").readObject(
              e,
              "reservation_checkout_payload",
            ) != null && r(v)
          ? { cardPayload: { card: v, raw: { payload: e, display: t } } }
          : {};
    }
    function O(e) {
      return (
        e.length > 0 &&
        e.length <= T &&
        e.every(function (e) {
          return I.has(e.kind);
        })
      );
    }
    function B(e, t, n, r) {
      if (t == null || !q(n) || !W(t)) return {};
      var a = o("WAWebHatchJsonReaders").readObject(t, S);
      return a != null &&
        o("WAWebHatchJsonReaders").readObject(
          o("WAWebHatchJsonReaders").readField(e, "display"),
          L,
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
    function W(e) {
      return (
        o("WAWebHatchJsonReaders").readField(
          o("WAWebHatchJsonReaders").readObject(e, R),
          E,
        ) === !1
      );
    }
    function q(e) {
      var t = new Set(
        e.map(function (e) {
          return e.kind;
        }),
      );
      return e.length === 2 && t.has(g) && t.has(h);
    }
    function U(e, t) {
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
    function V(e) {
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
              terms: H(o("WAWebHatchJsonReaders").readObject(e, "terms")),
            },
          };
    }
    function H(e) {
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
    function G(e, t) {
      return t
        ? e
        : e.filter(function (e) {
            return e.kind === g;
          });
    }
    function z(e, t, n, r, a, i) {
      var l;
      return e === _
        ? i
        : o("WAWebHatchJsonReaders").readField(a, S) != null &&
            ((l = r.cardPayload) == null ? void 0 : l.card) !== b
          ? !1
          : !n ||
            f.has(t) ||
            r.browserCheckout != null ||
            r.shopifyCheckout != null ||
            (r.cardPayload != null && D.has(r.cardPayload.card)) ||
            r.browserTaskConfirmation != null;
    }
    function j(e, t, n, r) {
      return e.purchasePreapproval != null && n == null && q(t) && r(k);
    }
    function K(e, t) {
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
    function Q(e, t) {
      return e !== "required" && t;
    }
    function X(e, t, n) {
      return e == null
        ? {}
        : { credentialSelection: { marker: e, decisionOptions: G(t, n) } };
    }
    function Y(e) {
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
    function J(e, t) {
      var n =
          t === "browser_checkout"
            ? "browser_checkout_payload"
            : t === "stripe_link_checkout"
              ? "stripe_link_checkout_payload"
              : t === "browser_task_confirmation"
                ? "browser_task_confirmation_payload"
                : null,
        r =
          n != null
            ? o("WAWebHatchJsonReaders").readTrimmedString(
                o("WAWebHatchJsonReaders").readObject(e, n),
                "browser_task_id",
              )
            : "";
      return r === "" ? {} : { browserTaskID: r };
    }
    function Z(e) {
      var t = o("WAWebHatchJsonReaders").readObject(
        o("WAWebHatchJsonReaders").readObject(e, "purchase_preapproval"),
        "max_total",
      );
      return t == null
        ? {}
        : {
            purchasePreapprovalCap: {
              value: o("WAWebHatchJsonReaders").readString(t, "value"),
              currency: o("WAWebHatchJsonReaders").readString(t, "currency"),
            },
          };
    }
    function ee(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(
        e,
        "browser_task_confirmation_payload",
      );
      if (n == null) return {};
      var r = {
        title: o("WAWebHatchJsonReaders").readStringOrEmpty(n, "title"),
        body: o("WAWebHatchJsonReaders").readStringOrEmpty(n, "body"),
        actionLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
          n,
          "browser_action_label",
        ),
        screenshot: Re(o("WAWebHatchJsonReaders").readField(n, "screenshot")),
      };
      return te(t, r) ? { browserTaskConfirmation: r } : {};
    }
    function te(e, t) {
      var n;
      return [
        (n = o("WAWebHatchJsonReaders")).readStringOrEmpty(
          n.readField(e, "permission_question"),
          "text",
        ),
        n.readStringOrEmpty(e, "card_title"),
        n.readStringOrEmpty(e, "purpose_summary"),
        t.title,
        t.body,
      ].some(function (e) {
        return !o("WAWebHatchJsonReaders").isBlankText(e);
      });
    }
    function ne(e, t) {
      return {
        cardTitle: re(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "card_title"),
          t == null ? void 0 : t.title,
        ),
        purposeSummary: re(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "purpose_summary"),
          t == null ? void 0 : t.body,
        ),
      };
    }
    function re(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) && t != null ? t : e;
    }
    function oe(e, t, n) {
      var r = e != null ? se(e, t) : null;
      if (r == null) return {};
      var a = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return {
        shopifyCheckout:
          o("WAWebHatchJsonReaders").readField(a, "lodging") != null || ae(r, n)
            ? babelHelpers.extends({}, r, {
                bookingPayload: { rawCheckout: a, checkoutProvider: n },
              })
            : r,
      };
    }
    function ae(e, t) {
      var n;
      return (
        t.trim().toLowerCase() === x &&
        e.items.length === 1 &&
        ((n = e.totals.at(-1)) == null
          ? void 0
          : n.type.trim().toLowerCase()) === "total"
      );
    }
    function ie(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? null : t(e.trim());
    }
    function le(e, t) {
      var n = e != null ? he(e, t) : null;
      return n != null ? { browserCheckout: n } : {};
    }
    function se(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return n != null ? ue(n, t) : null;
    }
    function ue(e, t) {
      var n,
        r,
        a = (r = o("WAWebHatchJsonReaders")).readField(e, "merchant"),
        i = r.readField(e, "delivery"),
        l = r.readField(e, "contact"),
        s = ve(e),
        u = Se(r.readArray(e, "payment_options"));
      return babelHelpers.extends(
        {
          merchantName: r.readStringOrEmpty(a, "name"),
          merchantUrl: r.readStringOrEmpty(a, "url"),
          merchantIconUrl: ge(r.readStringOrEmpty(a, "icon_url"), t),
          items: ce(r.readArray(e, "items")),
          deliveryLabel: r.readStringOrEmpty(i, "label"),
          estimatedDelivery: r.readStringOrEmpty(i, "estimated_delivery"),
          recipientName: pe(r.readField(e, "shipping_address")),
          shippingAddress: _e(r.readField(e, "shipping_address")),
          contactEmail: r.readStringOrEmpty(l, "email"),
          contactPhoneNumber: r.readStringOrEmpty(l, "phone_number"),
        },
        ie(r.readStringOrEmpty(l, "display_name"), function (e) {
          return { contactDisplayName: e };
        }),
        {
          paymentMethodLabel: r.readStringOrEmpty(e, "payment_method_label"),
          cardBrand: r.readStringOrEmpty(e, "card_brand"),
          cardLast4: r.readStringOrEmpty(e, "card_last4"),
          amount: r.readStringOrEmpty(e, "amount"),
          currency: r.readStringOrEmpty(e, "currency"),
          totals: de(r.readArray(e, "totals")),
          cardExpiresInMs:
            (n = o("WAWebHatchJsonReaders").readNumber(
              e,
              "card_expires_in_ms",
            )) != null
              ? n
              : 0,
          paymentId: s,
          paymentOptions: u,
          paymentProvider: be(e, s, u),
          legalLinks: me(
            o("WAWebHatchJsonReaders").readArray(e, "legal_links"),
          ),
        },
      );
    }
    function ce(e) {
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
    function de(e) {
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
    function me(e) {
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
              ie(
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
    function pe(e) {
      return fe(
        [
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "first_name"),
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "last_name"),
        ],
        " ",
      );
    }
    function _e(e) {
      var t,
        n = fe(
          [
            (t = o("WAWebHatchJsonReaders")).readStringOrEmpty(e, "city"),
            t.readStringOrEmpty(e, "state"),
            t.readStringOrEmpty(e, "postal_code"),
          ],
          " ",
        );
      return fe(
        [
          t.readStringOrEmpty(e, "street1"),
          t.readStringOrEmpty(e, "street2"),
          n,
          t.readStringOrEmpty(e, "country"),
        ],
        ", ",
      );
    }
    function fe(e, t) {
      return e
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(t);
    }
    function ge(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? t : e;
    }
    function he(e, t) {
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
      var i = o("WAWebHatchJsonReaders").readField(a, "tab"),
        l =
          t === "browser_checkout"
            ? ye(o("WAWebHatchJsonReaders").readObject(a, "reconfirmation"))
            : null,
        s = ve(a),
        u = Se(o("WAWebHatchJsonReaders").readArray(a, "payment_options"));
      return babelHelpers.extends(
        {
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
          screenshot: Re(o("WAWebHatchJsonReaders").readField(a, "screenshot")),
          paymentId: s,
          paymentOptions: u,
          paymentProvider: Ce(be(a, s, u), t),
        },
        l != null ? { reconfirmation: l } : {},
      );
    }
    function ye(e) {
      return e == null
        ? null
        : {
            previousAmount: o("WAWebHatchJsonReaders").trimToNull(
              o("WAWebHatchJsonReaders").readStringOrEmpty(
                e,
                "previous_amount",
              ),
            ),
          };
    }
    function Ce(e, t) {
      return e === "" && t === "stripe_link_checkout" ? "stripe_link" : e;
    }
    function be(e, t, n) {
      var r,
        a,
        i = o("WAWebHatchJsonReaders").readTrimmedString(
          o("WAWebHatchJsonReaders").readField(e, "payment_selection"),
          "payment_method",
        );
      if (i !== "") return i;
      var l = o("WAWebHatchCheckoutWalletGroups").matchFundingOptionId(
        t,
        n,
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, "card_brand"),
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, "card_last4"),
      );
      return (r =
        (a = n.find(function (e) {
          return e.paymentId === l;
        })) == null
          ? void 0
          : a.paymentMethod) != null
        ? r
        : "";
    }
    function ve(e) {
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
    function Se(e) {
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
    function Re(e) {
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
    function Le(e) {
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
    function Ee(e) {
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
    function ke(e) {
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
                    : e === "reservation_checkout"
                      ? "reservation_checkout"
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
    ((l.decodeHatchApprovalRecordEvent = P), (l.decodeHatchCheckoutBody = ue));
  },
  98,
);
