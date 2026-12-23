__d(
  "WAWebContactsAndGroupsActivityV11Gating",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      "en_*",
      "am_ET",
      "ar_AR",
      "bg_BG",
      "bn_IN",
      "ca_ES",
      "cs_CZ",
      "da_DK",
      "es_LA",
      "fa_IR",
      "fi_FI",
      "fr_FR",
      "ga_IE",
      "he_IL",
      "hi_IN",
      "hu_HU",
      "it_IT",
      "ja_JP",
      "kk_KZ",
      "kn_IN",
      "lt_LT",
      "mk_MK",
      "ml_IN",
      "mr_IN",
      "ms_MY",
      "nb_NO",
      "nl_NL",
      "om_ET",
      "pa_IN",
      "pt_PT",
      "ro_RO",
      "ru_RU",
      "sk_SK",
      "sv_SE",
      "sw_KE",
      "ta_IN",
      "te_IN",
      "th_TH",
      "tl_PH",
      "tr_TR",
      "uk_UA",
      "uz_UZ",
      "zh_HK",
      "zh_TW",
    ]);
    function s() {
      return u(r("WAWebL10N").getLocale());
    }
    function u(t) {
      var n = t.split("_"),
        r = n[0];
      return e.has(t) || e.has(r + "_*");
    }
    l.isActivityV11Shown = s;
  },
  98,
);
