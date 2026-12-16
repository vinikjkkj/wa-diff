__d(
  "WAWebHatchApprovalRecordDecoder",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchApprovalAttention",
    "WAWebHatchApprovalRequestPreview",
    "WAWebHatchBrowserCheckoutFacts",
    "WAWebHatchCheckoutWalletGroups",
    "WAWebHatchCredentialSelection",
    "WAWebHatchDenyOnlyReason",
    "WAWebHatchDenyOnlyWire",
    "WAWebHatchJsonReaders",
    "WAWebHatchOutgoingMedia",
    "WAWebHatchPurchasePreapprovalDecoder",
    "WAWebHatchPurchaseSignals",
    "WAWebHatchRetailOrderFacts",
    "WAWebHatchSecureMediaDecoder",
    "WAWebHatchWalletSignals",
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
        c = new Map(),
        d = function (t) {
          var e = r(t);
          return (c.set(t, e), e);
        },
        m = (u = o("WAWebHatchJsonReaders")).readField(e, "display"),
        _ = u.readField(e, "payload"),
        f = u.readStringOrEmpty(_, "type"),
        h = Oe(f),
        y = u.readStringOrEmpty(m, "presentation_kind") === p,
        C = G(e, _),
        b = babelHelpers.extends(
          {},
          pe(y ? _ : null, h),
          ce(
            y && h === "shopify_checkout" ? _ : null,
            o("WAWebHatchJsonReaders").readStringOrEmpty(m, "icon_url"),
            (a = C.checkoutProvider) != null ? a : "",
          ),
          ie(y && h === "browser_task_confirmation" ? _ : null, m),
        ),
        v = re(y && h === "purchase_preapproval" ? m : null),
        S = Me(o("WAWebHatchJsonReaders").readArray(e, "decision_options")),
        R = o(
          "WAWebHatchCredentialSelection",
        ).readHatchCredentialSelectionMarker(_),
        L = babelHelpers.extends(
          {},
          w(y && h === "flight_checkout" && R == null ? _ : null, S, d),
          A(y && h === "delivery_checkout" && R == null ? _ : null, S, d),
          F(y && h === "reservation_checkout" && R == null ? _ : null, m, S, d),
        ),
        E = B(e, h === "connector" && R == null ? _ : null, S, d),
        k = X(v, S, R, d),
        I = o("WAWebHatchPurchaseSignals").isHatchPurchaseRecord(e),
        T = Q(
          f,
          h,
          y,
          babelHelpers.extends({}, b, L, E),
          _,
          k,
          I,
          se(m, b.browserTaskConfirmation).cardTitle,
          o("WAWebHatchWalletSignals").paysWithHatchMuseWallet(e) ||
            o("WAWebHatchWalletSignals").needsHatchPaymentSetup(e),
        );
      Y(f, k);
      var D = K(S, Z(R, T));
      return D.length === 0
        ? (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: dropping record without decision options payloadType=",
                  "",
                ])),
              f,
            )
            .sendLogs("hatch-approval-no-decision-options"),
          null)
        : babelHelpers.extends(
            { approvalId: t },
            oe(_, h),
            {
              isExclusive:
                o("WAWebHatchJsonReaders").readBool(e, "is_exclusive") === !0,
            },
            U(e),
            V(e),
            {
              attentionMode:
                o("WAWebHatchJsonReaders").readStringOrEmpty(
                  m,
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
                m,
                "permission_caption",
              ),
              attentionLabel: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "attention_label",
              ),
              totalPromoCaption: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "total_promo_caption",
              ),
              reviewText: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "review_text",
              ),
              iconKey: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "icon_key",
              ),
              summaryTitle: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "summary_title",
              ),
              requestPresentation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "request_presentation",
              ),
              permissionQuestion: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readField(m, "permission_question"),
                "text",
              ),
            },
            se(m, b.browserTaskConfirmation),
            {
              richExplanation: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "rich_explanation",
              ),
              scopeSummary: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "scope_summary",
              ),
              detailRows: we(
                o("WAWebHatchJsonReaders").readArray(m, "detail_rows"),
              ),
              requestPreview: o(
                "WAWebHatchApprovalRequestPreview",
              ).decodeHatchApprovalRequestPreview(
                o("WAWebHatchJsonReaders").readField(
                  m,
                  "request_preview_document",
                ),
              ),
              requestPreviewText: o(
                "WAWebHatchApprovalRequestPreview",
              ).hatchApprovalFlatPreview(_),
              payloadType: h,
              rawPayloadType: f,
            },
            ne(I),
            te(
              !T &&
                S.some(function (e) {
                  return e.kind !== g;
                })
                ? o("WAWebHatchDenyOnlyReason").hatchDenyOnlyReason(e, {
                    rawPayloadType: f,
                    payloadType: h,
                    isRich: y,
                    hasCheckoutBody:
                      b.browserCheckout != null || b.shopifyCheckout != null,
                    hasPurchasePreapprovalBody: v.purchasePreapproval != null,
                    cardGateAnswer: function (t) {
                      return c.get(t);
                    },
                  })
                : null,
            ),
            Ae(h, _),
            {
              connectorHost: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(_, "connector_payload"),
                "host",
              ),
              connectorMethod: o("WAWebHatchJsonReaders").readStringOrEmpty(
                o("WAWebHatchJsonReaders").readObject(_, "connector_payload"),
                "method",
              ),
              iconUrl: o("WAWebHatchJsonReaders").readStringOrEmpty(
                m,
                "icon_url",
              ),
              decisionOptions: D,
            },
            b,
            L,
            E,
            o("WAWebHatchDenyOnlyWire").readHatchDenyOnlyWire(
              e,
              S.map(function (e) {
                return e.kind;
              }),
            ),
            o("WAWebHatchOutgoingMedia").hatchOutgoingMediaField(_),
            z(o("WAWebHatchJsonReaders").readObject(m, "payment_provider")),
            H(m),
            k ? v : null,
            ae(h === "purchase_preapproval" ? m : null),
            C,
            ee(R, S, T),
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
    function U(e) {
      return o("WAWebHatchJsonReaders").readBool(
        e,
        "editable_message_available",
      ) === !0
        ? { editableMessageAvailable: !0 }
        : {};
    }
    function V(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "message_revision");
      return o("WAWebHatchJsonReaders").isIntegerIn(
        t,
        0,
        Number.MAX_SAFE_INTEGER,
      )
        ? { messageRevision: Number(t) }
        : {};
    }
    function H(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, "footer"),
      );
      return t != null ? { footer: t } : {};
    }
    function G(e, t) {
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
    function z(e) {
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
              terms: j(o("WAWebHatchJsonReaders").readObject(e, "terms")),
            },
          };
    }
    function j(e) {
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
    function K(e, t) {
      return t
        ? e
        : e.filter(function (e) {
            return e.kind === g;
          });
    }
    function Q(e, t, n, r, a, i, l, s, u) {
      var c;
      return u
        ? !1
        : e === _
          ? i
          : l && t !== "connector"
            ? (r.browserCheckout != null &&
                o(
                  "WAWebHatchBrowserCheckoutFacts",
                ).showsHatchBrowserCheckoutFacts(r.browserCheckout, s)) ||
              (r.shopifyCheckout != null && J(r.shopifyCheckout)) ||
              (r.cardPayload != null && D.has(r.cardPayload.card)) ||
              r.browserTaskConfirmation != null
            : o("WAWebHatchJsonReaders").readField(a, S) != null &&
                ((c = r.cardPayload) == null ? void 0 : c.card) !== b
              ? !1
              : !n ||
                f.has(t) ||
                r.browserCheckout != null ||
                r.shopifyCheckout != null ||
                (r.cardPayload != null && D.has(r.cardPayload.card)) ||
                r.browserTaskConfirmation != null;
    }
    function X(e, t, n, r) {
      return e.purchasePreapproval != null && n == null && q(t) && r(k);
    }
    function Y(e, t) {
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
    function J(e) {
      return (
        e.bookingPayload != null ||
        o("WAWebHatchRetailOrderFacts").showsHatchRetailOrderFacts(e)
      );
    }
    function Z(e, t) {
      return e !== "required" && t;
    }
    function ee(e, t, n) {
      return e == null
        ? {}
        : { credentialSelection: { marker: e, decisionOptions: K(t, n) } };
    }
    function te(e) {
      return e != null ? { denyOnlyReason: e } : {};
    }
    function ne(e) {
      return e ? { isPurchase: !0 } : {};
    }
    function re(e) {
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
    function oe(e, t) {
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
    function ae(e) {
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
    function ie(e, t) {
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
        screenshot: Ne(o("WAWebHatchJsonReaders").readField(n, "screenshot")),
      };
      return le(t, r) ? { browserTaskConfirmation: r } : {};
    }
    function le(e, t) {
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
    function se(e, t) {
      return {
        cardTitle: ue(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "card_title"),
          t == null ? void 0 : t.title,
        ),
        purposeSummary: ue(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "purpose_summary"),
          t == null ? void 0 : t.body,
        ),
      };
    }
    function ue(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) && t != null ? t : e;
    }
    function ce(e, t, n) {
      var r = e != null ? _e(e, t) : null;
      if (r == null) return {};
      var a = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return {
        shopifyCheckout:
          o("WAWebHatchJsonReaders").readField(a, "lodging") != null || de(r, n)
            ? babelHelpers.extends({}, r, {
                bookingPayload: { rawCheckout: a, checkoutProvider: n },
              })
            : r,
      };
    }
    function de(e, t) {
      var n;
      return (
        t.trim().toLowerCase() === x &&
        e.items.length === 1 &&
        ((n = e.totals.at(-1)) == null
          ? void 0
          : n.type.trim().toLowerCase()) === "total"
      );
    }
    function me(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? null : t(e.trim());
    }
    function pe(e, t) {
      var n = e != null ? Ee(e, t) : null;
      return n != null ? { browserCheckout: n } : {};
    }
    function _e(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(
        e,
        "shopify_checkout_payload",
      );
      return n != null ? fe(n, t) : null;
    }
    function fe(e, t) {
      var n,
        r,
        a = (r = o("WAWebHatchJsonReaders")).readField(e, "merchant"),
        i = r.readField(e, "delivery"),
        l = r.readField(e, "contact"),
        s = $e(e),
        u = Pe(r.readArray(e, "payment_options"));
      return babelHelpers.extends(
        {
          merchantName: r.readStringOrEmpty(a, "name"),
          merchantUrl: r.readStringOrEmpty(a, "url"),
          merchantIconUrl: Le(r.readStringOrEmpty(a, "icon_url"), t),
          items: ge(r.readArray(e, "items")),
          deliveryLabel: r.readStringOrEmpty(i, "label"),
          estimatedDelivery: r.readStringOrEmpty(i, "estimated_delivery"),
          recipientName: ve(r.readField(e, "shipping_address")),
          shippingAddress: Se(r.readField(e, "shipping_address")),
          contactEmail: r.readStringOrEmpty(l, "email"),
          contactPhoneNumber: r.readStringOrEmpty(l, "phone_number"),
        },
        me(r.readStringOrEmpty(l, "display_name"), function (e) {
          return { contactDisplayName: e };
        }),
        {
          paymentMethodLabel: r.readStringOrEmpty(e, "payment_method_label"),
          cardBrand: r.readStringOrEmpty(e, "card_brand"),
          cardLast4: r.readStringOrEmpty(e, "card_last4"),
          amount: r.readStringOrEmpty(e, "amount"),
          currency: r.readStringOrEmpty(e, "currency"),
          totals: Ce(r.readArray(e, "totals")),
          cardExpiresInMs:
            (n = o("WAWebHatchJsonReaders").readNumber(
              e,
              "card_expires_in_ms",
            )) != null
              ? n
              : 0,
          paymentId: s,
          paymentOptions: u,
          paymentProvider: xe(e, s, u),
          legalLinks: be(
            o("WAWebHatchJsonReaders").readArray(e, "legal_links"),
          ),
        },
      );
    }
    function ge(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r = o("WAWebHatchJsonReaders").readStringOrEmpty(n, "name");
        o("WAWebHatchJsonReaders").isBlankText(r) ||
          t.push(
            babelHelpers.extends(
              {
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
              },
              he(n),
              ye(n),
            ),
          );
      }
      return t;
    }
    function he(e) {
      var t,
        n = (
          (t = o("WAWebHatchJsonReaders").readArray(e, "variant_options")) !=
          null
            ? t
            : []
        )
          .flatMap(function (e) {
            return typeof e == "string" ? [e.trim()] : [];
          })
          .filter(function (e) {
            return e !== "";
          });
      return n.length > 0 ? { variantOptions: n } : {};
    }
    function ye(e) {
      var t,
        n,
        r =
          (t = me(
            o("WAWebHatchJsonReaders").readStringOrEmpty(e, "total_amount"),
            function (e) {
              return { totalAmount: e };
            },
          )) != null
            ? t
            : {},
        a =
          (n = me(
            o("WAWebHatchJsonReaders").readStringOrEmpty(e, "currency"),
            function (e) {
              return { currency: e };
            },
          )) != null
            ? n
            : {};
      return babelHelpers.extends({}, r, a);
    }
    function Ce(e) {
      if (e == null) return [];
      var t = [];
      for (var n of e) {
        var r,
          a = (r = o("WAWebHatchJsonReaders")).readStringOrEmpty(
            n,
            "display_text",
          ),
          i = r.readStringOrEmpty(n, "amount"),
          l = r.readStringOrEmpty(n, "type").trim().toLowerCase(),
          s = r.isBlankText(i);
        o("WAWebHatchJsonReaders").isBlankText(a) ||
          (s && l === "total") ||
          t.push({
            displayText: a,
            amount: s ? "" : i,
            currency: o("WAWebHatchJsonReaders").readStringOrEmpty(
              n,
              "currency",
            ),
            type: l,
          });
      }
      return t;
    }
    function be(e) {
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
              me(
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
    function ve(e) {
      return Re(
        [
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "first_name"),
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "last_name"),
        ],
        " ",
      );
    }
    function Se(e) {
      var t,
        n = Re(
          [
            (t = o("WAWebHatchJsonReaders")).readStringOrEmpty(e, "city"),
            t.readStringOrEmpty(e, "state"),
            t.readStringOrEmpty(e, "postal_code"),
          ],
          " ",
        );
      return Re(
        [
          t.readStringOrEmpty(e, "street1"),
          t.readStringOrEmpty(e, "street2"),
          n,
          t.readStringOrEmpty(e, "country"),
        ],
        ", ",
      );
    }
    function Re(e, t) {
      return e
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(t);
    }
    function Le(e, t) {
      return o("WAWebHatchJsonReaders").isBlankText(e) ? t : e;
    }
    function Ee(e, t) {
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
            ? Te(o("WAWebHatchJsonReaders").readObject(a, "reconfirmation"))
            : null,
        s = $e(a),
        u = Pe(o("WAWebHatchJsonReaders").readArray(a, "payment_options"));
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
          screenshot: Ne(o("WAWebHatchJsonReaders").readField(a, "screenshot")),
          paymentId: s,
          paymentOptions: u,
          paymentProvider: De(xe(a, s, u), t),
        },
        l != null ? { reconfirmation: l } : {},
        ke(a, t),
        Ie(a, t),
      );
    }
    function ke(e, t) {
      return t === "browser_checkout" &&
        o("WAWebHatchJsonReaders").readBool(e, "opens_payment_verification") ===
          !0
        ? { opensPaymentVerification: !0 }
        : {};
    }
    function Ie(e, t) {
      return t === "browser_checkout" &&
        o("WAWebHatchJsonReaders").readBool(e, "replaces_payment") === !0
        ? { replacesPayment: !0 }
        : {};
    }
    function Te(e) {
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
    function De(e, t) {
      return e === "" && t === "stripe_link_checkout" ? "stripe_link" : e;
    }
    function xe(e, t, n) {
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
    function $e(e) {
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
    function Pe(e) {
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
    function Ne(e) {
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
    function Me(e) {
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
    function we(e) {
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
    function Ae(e, t) {
      if (e !== "device") return {};
      var n = o("WAWebHatchJsonReaders").readObject(t, "device_payload"),
        r = o("WAWebHatchJsonReaders").readTrimmedString(n, "host"),
        a = o("WAWebHatchJsonReaders").readTrimmedString(n, "policy_subject");
      return { device: { host: r, policySubject: a, command: Fe(r, a) } };
    }
    function Fe(e, t) {
      var n = t.toLowerCase(),
        r = "device." + e.toLowerCase() + ".";
      if (!o("WAWebHatchJsonReaders").isBlankText(e) && n.startsWith(r))
        return n.slice(r.length).trim();
      var a = n.split(".");
      return a[0] === "device" ? a.slice(2).join(".").trim() : "";
    }
    function Oe(e) {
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
    ((l.decodeHatchApprovalRecordEvent = P), (l.decodeHatchCheckoutBody = fe));
  },
  98,
);
