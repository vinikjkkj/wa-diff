__d(
  "WhatsAppMarketingCampaignCustomerListPicker",
  [
    "fbt",
    "BizWebCometWhatsAppManagerAudienceSizeUtils",
    "CometPlaceholder.react",
    "ErrorBoundary.react",
    "GeoFlexbox.react",
    "GeoHeading.react",
    "GeoSearchableSelector.react",
    "MAIBAChatNavigationContext",
    "MAIBAInlinedContext",
    "MAIBALatestTurnBoundary",
    "MAIBASystemPostbackEvent",
    "SearchableEntry",
    "StaticSearchSource",
    "WAManagerCustomerListCTAButton",
    "WhatsAppMarketingCampaignCustomerListPickerListsQuery.graphql",
    "intlNumUtils",
    "react",
    "react-relay",
    "useJSON",
    "useMAIBASendMessageFromInsideChat",
    "useSafeJSON",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useLayoutEffect,
      p = d.useMemo,
      _ = d.useRef,
      f = d.useState,
      g = JSON.stringify({
        action: o("MAIBASystemPostbackEvent")
          .MAIBA_CUSTOMER_LIST_CTA_OPEN_ACTION,
      }),
      h = "CA_INTEGRITY_SENSITIVE_DATA_RESTRICTION";
    function y(e) {
      var t = e.approximate_count,
        n = e.approximate_count_lower_bound,
        r = e.approximate_count_upper_bound;
      return (function (e) {
        if (e === "NOT_AVAILABLE") return s._(/*BTDS*/ "");
        if (e === "BELOW_THRESHOLD")
          return s._(/*BTDS*/ "", [
            s._param(
              "audience size threshold",
              o("intlNumUtils").formatNumberWithThousandDelimiters(1e3, 0),
            ),
          ]);
        if (e === "RANGE")
          return s._(/*BTDS*/ "", [
            s._param(
              "size range",
              o(
                "BizWebCometWhatsAppManagerAudienceSizeUtils",
              ).getFormattedAudienceSizeRange(t, n, r),
            ),
          ]);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        o(
          "BizWebCometWhatsAppManagerAudienceSizeUtils",
        ).getAudienceSizeLabelKind(t, n, r),
      );
    }
    function C(e) {
      var t = e.attributesJson,
        n = r("useJSON")(t),
        a = r("useSafeJSON")(n.choices_json, null),
        l = p(
          function () {
            var e,
              t = Array.isArray(a)
                ? a
                : (e = a == null ? void 0 : a.choices) != null
                  ? e
                  : [];
            return t.filter(function (e) {
              return (
                e != null &&
                typeof e == "object" &&
                typeof e.audience_id == "string" &&
                e.audience_id !== "" &&
                typeof e.name == "string" &&
                e.name !== ""
              );
            });
          },
          [a],
        ),
        u = f(null),
        d = u[0],
        m = u[1],
        _ = d != null ? d : l,
        h = o("MAIBAChatNavigationContext").useMAIBAChatNavigationContext(),
        C = h.externalConversationId,
        v = o("MAIBALatestTurnBoundary").useIsInLatestTurn(),
        S = r("useMAIBASendMessageFromInsideChat")(),
        R = f(!1),
        L = R[0],
        E = R[1],
        k = f(null),
        I = k[0],
        T = k[1],
        D = f(null),
        x = D[0],
        $ = D[1],
        P = p(
          function () {
            return new (r("StaticSearchSource"))(
              _.map(function (e) {
                return new (r("SearchableEntry"))({
                  auxiliaryData: e,
                  subtitle: y(e),
                  title: e.name,
                  uniqueID: e.audience_id,
                });
              }),
            );
          },
          [_],
        );
      if (l.length === 0 || C == null) return null;
      var N = L || I === C || !v,
        M = function (t) {
          if (!N) {
            var e = t.getAuxiliaryData();
            ($(t),
              E(!0),
              S({
                externalConversationId: C,
                hideUserMessage: !0,
                isSentFromOutOfChat: !1,
                message: o(
                  "MAIBASystemPostbackEvent",
                ).buildMAIBAMarketingCustomerListSelectedPostback(
                  e.audience_id,
                  e.name,
                ),
                originComponent: "WhatsAppMarketingCampaignCustomerListPicker",
              }));
          }
        },
        w = s._(/*BTDS*/ ""),
        A = s._(/*BTDS*/ ""),
        F = s._(/*BTDS*/ ""),
        O = s._(/*BTDS*/ "");
      return c.jsxs(r("GeoFlexbox.react"), {
        direction: "column",
        rowGap: 4,
        children: [
          v
            ? c.jsx(r("ErrorBoundary.react"), {
                fallback: function () {
                  return c.jsx(r("GeoFlexbox.react"), {});
                },
                children: c.jsx(r("CometPlaceholder.react"), {
                  fallback: null,
                  name: i.id,
                  children: c.jsx(b, { onLoad: m }),
                }),
              })
            : null,
          c.jsxs(r("GeoFlexbox.react"), {
            alignItems: "center",
            direction: "row",
            justifyContent: "space-between",
            children: [
              c.jsx(r("GeoHeading.react"), {
                display: "inline",
                level: 4,
                children: w,
              }),
              c.jsx(r("WAManagerCustomerListCTAButton"), {
                attributesJson: g,
                isDisabled: N,
                onCustomerListSelected: T,
                placement: "customer_list_picker",
              }),
            ],
          }),
          c.jsx(r("GeoSearchableSelector.react"), {
            emptySearchResultsContent: O,
            isDisabled: N,
            isLabelHidden: !0,
            label: w,
            onChange: M,
            placeholder: A,
            searchPlaceholder: F,
            searchSource: P,
            value: x,
          }),
        ],
      });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = e.onLoad,
        n = p(function () {
          var e, t;
          return (e =
            (t = o("MAIBAInlinedContext").getInlinedContext()) == null
              ? void 0
              : t.waba_id) != null
            ? e
            : null;
        }, []);
      return n == null || n === "" ? null : c.jsx(v, { onLoad: t, wabaId: n });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(t) {
      var r = t.onLoad,
        a = t.wabaId,
        i = o("react-relay").useLazyLoadQuery(
          e !== void 0
            ? e
            : (e = n(
                "WhatsAppMarketingCampaignCustomerListPickerListsQuery.graphql",
              )),
          { wabaId: a },
          { fetchPolicy: "store-or-network" },
        ),
        l = _(!1);
      return (
        m(
          function () {
            var e, t;
            if (!l.current) {
              var n =
                  (e =
                    (t = i.whatsAppBusinessAccount) == null ||
                    (t = t.default_subscriber_pool_subscriber_lists) == null
                      ? void 0
                      : t.nodes) != null
                    ? e
                    : [],
                o = [];
              for (var a of n) {
                var s, u, c;
                a.id == null ||
                  a.id === "" ||
                  a.name == null ||
                  a.name === "" ||
                  ((s = a.operation_status) == null
                    ? void 0
                    : s.status_code) === h ||
                  o.push({
                    approximate_count: a.approximate_count,
                    approximate_count_lower_bound:
                      (u = a.audience_size_range) == null
                        ? void 0
                        : u.lower_bound,
                    approximate_count_upper_bound:
                      (c = a.audience_size_range) == null
                        ? void 0
                        : c.upper_bound,
                    audience_id: a.id,
                    name: a.name,
                  });
              }
              o.length !== 0 && ((l.current = !0), r(o));
            }
          },
          [i, r],
        ),
        null
      );
    }
    ((v.displayName = v.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
