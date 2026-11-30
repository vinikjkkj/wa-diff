__d(
  "AdsInteractiveComponentConstants",
  ["fbt", "AdCampaignDestination", "AdsAPIObjectives", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f = (m = r("immutable")).Map(
        ((e = {}),
        (e.question_text = "Poll Question"),
        (e.option_a_text = "option 1"),
        (e.option_b_text = "option 2"),
        (e.theme_color = "FF6F9FFB"),
        e),
      ),
      g = m.Map(
        ((u = {}),
        (u.question_text = "Poll Question"),
        (u.option_a_text = "option 1"),
        (u.option_b_text = "option 2"),
        (u.link_display = "http://displaylink.com"),
        u),
      ),
      h = m.Map(
        ((c = {}),
        (c.question_text = I().toString()),
        (c.option_a_text = T(!0).toString()),
        (c.option_b_text = T(!1).toString()),
        (c.theme_color = "FF6F9FFB"),
        c),
      ),
      y = m.Map(
        ((d = {}),
        (d.x = 0.5),
        (d.y = 0.5),
        (d.width = 0.65),
        (d.height = 1),
        (d.rotation = 0),
        d),
      ),
      C = "POLL",
      b = "CTA_STICKER",
      v = "PRODUCT_TAG",
      S = { value: { link: "", link_format: "VIDEO_LPP" }, type: "LEARN_MORE" },
      R = m.List([
        { platform: "facebook", position: "feed" },
        { platform: "facebook", position: "story" },
      ]),
      L = m.List([
        (p = r("AdsAPIObjectives")).APP_INSTALLS,
        p.BRAND_AWARENESS,
        p.CONVERSIONS,
        p.LINK_CLICKS,
        p.REACH,
      ]),
      E = m.List([
        (_ = r("AdCampaignDestination")).APP,
        _.MESSENGER,
        _.WHATSAPP,
      ]),
      k = m.List([_.WHATSAPP]);
    function I() {
      return s._(/*BTDS*/ "");
    }
    function T(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    ((l.DEFAULT_POLL_SPEC = f),
      (l.DEFAULT_POLL_SPEC_WITH_DISPLAY_LINK = g),
      (l.DEFAULT_POLL_SPEC_PANEL_V2 = h),
      (l.DEFAULT_POLL_POSITION_SPEC = y),
      (l.INTERACTIVE_COMPONENT_POLL_TYPE = C),
      (l.INTERACTIVE_CTA_STICKER = b),
      (l.SHOPPING_PRODUCT_TAG = v),
      (l.DEFAULT_CTA_DATA = S),
      (l.SUPPORTED_PLACEMENTS = R),
      (l.SUPPORTED_OBJECTIVES = L),
      (l.UNSUPPORTED_DESTINATION_FOR_LINK_CLICKS = E),
      (l.UNSUPPORTED_DESTINATION_FOR_CONVERSIONS = k));
  },
  226,
);
