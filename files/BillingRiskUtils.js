__d(
  "BillingRiskUtils",
  [
    "$InternalEnum",
    "BillingError",
    "BillingRiskUtilsSendSDCAuthMutation.graphql",
    "BillingRiskUtils_SDCErrorInfo.graphql",
    "BillingWizardRootUPLogger",
    "RelayHooks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("BillingRiskUtilsSendSDCAuthMutation.graphql")),
      c = s !== void 0 ? s : (s = n("BillingRiskUtils_SDCErrorInfo.graphql"));
    function d() {
      return async function (e, t, n) {
        var o = !1;
        try {
          var a,
            i = await p(e, t);
          o =
            (i == null || (a = i.pay_send_dynamic_descriptor_auth) == null
              ? void 0
              : a.sent) === !0;
        } catch (e) {
          var l,
            s = m(t.credential_id, n, (l = t.intent) != null ? l : "SFI");
          throw (
            r("BillingWizardRootUPLogger").logBillingPayloadError(
              s.type,
              s.errorPayload,
            ),
            e
          );
        }
        return o;
      };
    }
    function m(e, t, n) {
      return (
        t === void 0 && (t = !1),
        n === void 0 && (n = "SFI"),
        new (r("BillingError"))(
          "Sending SDC Failed",
          "mutation response came back with missing or invalid value",
          {
            event_action: "mutation",
            event_data: {
              credential_id: e != null ? e : "",
              intent: n,
              skipAuthScreen: t.toString(),
            },
            event_result: "failure",
            event_side: "client_side",
          },
          { action: "mutate", document_name: "sdc_send_auth" },
          "critical_error",
        )
      );
    }
    function p(e, t) {
      var n,
        o = e.commitMutation,
        a = babelHelpers.extends({}, t, {
          upl_logging_data: babelHelpers.extends(
            {},
            r("BillingWizardRootUPLogger").getLoggingData("sendSDCAuth"),
            t.upl_logging_data,
          ),
        });
      return o(
        { mutation: u, mutationName: u.params.name, variables: { input: a } },
        {
          event_data: { credential_id: (n = t.credential_id) != null ? n : "" },
        },
      );
    }
    function _(e) {
      var t,
        n,
        r = o("RelayHooks").readInlineData(c, e);
      return {
        cardAssociationName:
          (t = r == null ? void 0 : r.card_association_name) != null ? t : "",
        lastFour:
          (n = r == null ? void 0 : r.last_four_digits) != null ? n : "****",
      };
    }
    var f = n("$InternalEnum").Mirrored(["UNVERIFIABLE"]);
    ((l.sendSDCAuthWithNonBlockingError = d),
      (l.getSDCErrorInfo = _),
      (l.SDCErrorStatus = f));
  },
  98,
);
