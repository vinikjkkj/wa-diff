__d(
  "WAWebContactsAndGroupsJoinRequestsBannerGating",
  ["WAWebContactsAndGroupsGatingUtils", "WAWebL10N", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      "en_*",
      "af_ZA",
      "am_ET",
      "ar_AR",
      "bg_BG",
      "bn_IN",
      "ca_ES",
      "cs_CZ",
      "da_DK",
      "de_DE",
      "el_GR",
      "es_LA",
      "et_EE",
      "fa_IR",
      "fi_FI",
      "fr_FR",
      "ga_IE",
      "gu_IN",
      "hi_IN",
      "hr_HR",
      "id_ID",
      "it_IT",
      "ja_JP",
      "kk_KZ",
      "kn_IN",
      "ko_KR",
      "lo_LA",
      "lt_LT",
      "lv_LV",
      "mk_MK",
      "mr_IN",
      "nb_NO",
      "nl_NL",
      "om_ET",
      "pa_IN",
      "pl_PL",
      "pt_BR",
      "ro_RO",
      "ru_RU",
      "sq_AL",
      "sr_RS",
      "sv_SE",
      "sw_KE",
      "ta_IN",
      "te_IN",
      "th_TH",
      "tr_TR",
      "uk_UA",
      "uz_UZ",
      "vi_VN",
    ]);
    function s() {
      return (
        c(d()) &&
        u() &&
        o("WAWebContactsAndGroupsGatingUtils").isContactsAndGroupsEnabled()
      );
    }
    function u() {
      return r("gkx")("13779");
    }
    function c(t) {
      var n = t.split("_"),
        r = n[0];
      return e.has(t) || e.has(r + "_*");
    }
    function d() {
      return r("WAWebL10N").getLocale();
    }
    l.isJoinRequestsBannerEnabled = s;
  },
  98,
);
