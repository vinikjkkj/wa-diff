__d(
  "AdsWhatsAppVerificationUtils",
  [
    "AdsGraphAPI",
    "AdsWhatsAppConnectAccountDialogSendDownloadLinkFailureAction",
    "AdsWhatsAppLoggingUtils",
    "AsyncRequest",
    "InteractionTracing",
    "InteractionTracingMetrics",
    "WALinkingQPLJoinUtils",
    "XWhatsAppSendBusinessAppDownloadLinkController",
    "gkx",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o = r("XWhatsAppSendBusinessAppDownloadLinkController")
          .getURIBuilder()
          .getURI(),
        a = { page_token: e, whatsapp_number: t };
      new (r("AsyncRequest"))()
        .setURI(o)
        .setMethod("POST")
        .setData(a)
        .setHandler(n)
        .setErrorHandler(function () {
          r(
            "AdsWhatsAppConnectAccountDialogSendDownloadLinkFailureAction",
          ).dispatch(
            {},
            {
              line: "62",
              module: "AdsWhatsAppVerificationUtils.js",
              moduleID: i.id,
            },
          );
        })
        .send();
    }
    function s(e, t, n, a, l, s, u) {
      var c = !s && r("gkx")("4404"),
        d = {
          whatsapp_number: t,
          waive_business_number_requirement: s,
          force_verification_for_linked_number: c,
          request_source: n,
        };
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .object("page_id", e)
          .edge("page_whatsapp_number_verification")
          .post(d),
        function (n) {
          (o("AdsWhatsAppLoggingUtils").logClickToWhatsAppAdsUnifiedEvent(
            e,
            null,
            null,
            t,
            "verification_code_send_graph_api_request_success",
            u,
          ),
            a(n));
        },
        function (n) {
          (o("AdsWhatsAppLoggingUtils").logClickToWhatsAppAdsUnifiedEvent(
            e,
            null,
            null,
            t,
            "verification_code_send_graph_api_request_failure",
            u,
          ),
            l(n));
        },
      );
    }
    function u(e, t, n, a, l, s, u, m) {
      var p = c(),
        _ = {
          whatsapp_number: n,
          verification_code: t,
          waive_business_number_requirement: u,
          request_source: a,
          qpl_join_id: o("WALinkingQPLJoinUtils").startWALinkingQPLJoin(p),
        };
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .object("page_id", e)
          .edge("page_whatsapp_number_verification")
          .post(_),
        function (t) {
          (d(p, t),
            o("AdsWhatsAppLoggingUtils").logClickToWhatsAppAdsUnifiedEvent(
              e,
              null,
              null,
              n,
              "verification_code_submit_graph_api_request_success",
              m,
            ));
          var r = {
            verificationStatus: t.verification_status,
            error_message: t.error_message,
            whatsapp_number_type: t.whatsapp_number_type,
          };
          l(r);
        },
        function (t) {
          var a;
          (o("WALinkingQPLJoinUtils").markWALinkingQPLJoinResponseReceived(p),
            (a = r("InteractionTracing").getPendingInteractionById(p)) ==
              null || a.cancelTrace("mutation_error", !0),
            o("AdsWhatsAppLoggingUtils").logClickToWhatsAppAdsUnifiedEvent(
              e,
              null,
              null,
              n,
              "verification_code_submit_graph_api_request_failure",
              m,
            ),
            s(t));
        },
      );
    }
    function c() {
      var e = r("InteractionTracing").startInteraction({
        interactionClass: "fast",
        qplEvent: o("WALinkingQPLJoinUtils").PAGE_WA_LINKING,
        tracePolicy: o("WALinkingQPLJoinUtils")
          .PAGE_WA_LINKING_VERIFY_CODE_TRACE_POLICY,
        traceType: "INTERACTION",
      });
      return (
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "entry_point",
          "ads_manager_click_to_message",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "event_location",
          "ads_manager_page_wa_link_dialog_screen",
        ),
        e
      );
    }
    function d(e, t) {
      (o("WALinkingQPLJoinUtils").markWALinkingQPLJoinResponseReceived(e),
        r("InteractionTracingMetrics").addAnnotationBoolean(
          e,
          "biz_link_attempted",
          t.biz_link_attempted === !0,
        ));
      var n = t.verification_status;
      n != null &&
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "verification_result",
          n,
        );
      var a = r("InteractionTracing").getPendingInteractionById(e);
      t.error_message == null &&
      n != null &&
      o("WALinkingQPLJoinUtils").getWALinkingVerificationFailureCategory(n) ==
        null
        ? a == null || a.forceCompleteTrace()
        : a == null || a.cancelTrace(n != null ? n : "missing_result", !0);
    }
    function m(e, t, n) {
      return e && t === "ENTER_VERIFICATION_CODE" && ![1, 3].includes(n);
    }
    function p(e, t, n) {
      return e && n === 1 && t === "INSTALL_WHATSAPP_BUSINESS";
    }
    ((l.sendDownloadLink = e),
      (l.sendVerificationCode = s),
      (l.submitVerificationCode = u),
      (l.shouldUpsellWhatsappBusiness = m),
      (l.shouldShowBusinessNumberConnectedConfirmation = p));
  },
  98,
);
