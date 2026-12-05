__d(
  "MAIBAPBCContextualEntrypointGatingUtil",
  ["errorCode", "AdsAIUtils", "justknobx", "qex"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new Map([
      [2446880, "amd_pbc_whatsapp_disconnected_entrypoint"],
      [1443121, "amd_pbc_missing_page_entrypoint"],
      [2061006, "amd_pbc_invalid_link_entrypoint"],
    ]);
    function u(t) {
      var n,
        r = typeof t == "string" ? Number(t) : t;
      return typeof r == "number" && (n = e.get(r)) != null ? n : null;
    }
    var c = new Map([
        [
          "amd_pbc_whatsapp_disconnected_entrypoint",
          "Connect a WhatsApp number to my Click to WhatsApp ad's Facebook Page, so the ad can deliver again.",
        ],
        [
          "amd_pbc_missing_page_entrypoint",
          "Add a Facebook Page to my ad, so it can be published.",
        ],
        [
          "amd_pbc_invalid_link_entrypoint",
          "Fix my ad's website link, so the ad can be published.",
        ],
      ]),
      d =
        "Have Meta support make this fix for me as your first step, and do not diagnose the error or list fix steps yourself.";
    function m(e, t, n, r, o) {
      var a;
      return (
        ((a = c.get(e)) != null ? a : "Fix this error on my ad.") +
        "\nAd Account ID: " +
        (t != null ? t : "") +
        "\nAd ID: " +
        (n != null ? n : "") +
        "\nError Code: " +
        String(r) +
        "\nError Message: " +
        o +
        "\n\n" +
        d
      );
    }
    function p(e) {
      var t = u(e);
      return t != null && r("justknobx")._("8348") ? t : null;
    }
    function _(e) {
      return u(e) != null;
    }
    function f() {
      return r("qex")._("2602") === !0;
    }
    function g() {
      return r("qex")._("2603") === !0;
    }
    function h(e, t) {
      return (
        _(e) &&
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(t) &&
        g()
      );
    }
    ((l.getPBCContextualEntrypointPromptID = u),
      (l.PBC_SUPPORT_FIX_REQUEST = d),
      (l.createPBCSupportHandoffMessage = m),
      (l.getPBCSupportHandoffPromptID = p),
      (l.isPBCContextualEntrypointErrorCode = _),
      (l.isAllocatedToPBCContextualEntrypointExperiment = f),
      (l.isInPBCContextualEntrypointTestArm = g),
      (l.shouldShowPBCContextualEntrypointMAIBACTA = h));
  },
  98,
);
