__d(
  "MAIBADeferredValidationFollowupMessage",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e =
      "The draft you created has now finished its publish check in Ads Manager, and it found problems that will stop it from publishing. Tell the advertiser plainly which problems were found and how to fix each one, using the error text below, and include any link given in an error exactly as given. Do not edit the draft or retry an edit for a problem you cannot fix with your tools (such as a payment method, certification or phone verification this ad account needs); say they can publish once it is fixed. Name every problem in this list. Do not say the draft is ready to publish, and do not say that no other changes are needed: other parts of the draft, such as its media, may still need work. Problems found:";
    function l(t, n) {
      var r = [],
        o = [];
      for (var a of n) {
        var i = a.code,
          l = a.description,
          s = a.objectLabel,
          u = l.trim();
        if (u !== "") {
          var c = s != null ? s + ": " + u : u,
            d = i != null ? "- " + c + " (#" + i + ")" : "- " + c;
          r.includes(d) || (r.push(d), i != null && o.push(i));
        }
      }
      return r.length === 0
        ? null
        : {
            key: t + ":" + r.join("|"),
            message: [e].concat(r).join("\n"),
            postbackPayload: JSON.stringify({
              ad_draft_id: t,
              error_codes: o,
              type: "ads_manager_deferred_validation_errors",
            }),
          };
    }
    ((i.MAIBA_ADS_MANAGER_DEFERRED_VALIDATION_ERRORS_MESSAGE = e),
      (i.getMAIBADeferredValidationFollowup = l));
  },
  66,
);
