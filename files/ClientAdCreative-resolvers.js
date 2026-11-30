__d(
  "ClientAdCreative-resolvers",
  [
    "AdCreativeAuthorizationCategory",
    "AdsAdgroupSpecUtils",
    "AdsPagePostUtils",
    "getGraphQLEnumSafe",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.actor_type;
    }
    function s(e) {
      return e.ad_disclaimer_spec;
    }
    function u(e) {
      return e.app_experience_spec;
    }
    function c(e) {
      return e.applink_treatment;
    }
    function d(e) {
      return r("observeRuntimeType")(
        e.asset_feed_id,
        "ClientAdCreative-resolvers.asset_feed_id.return",
      );
    }
    function m(e) {
      return e.asset_feed_spec;
    }
    function p(e) {
      return r("getGraphQLEnumSafe")(
        r("AdCreativeAuthorizationCategory"),
        e.authorization_category,
      );
    }
    function _(e) {
      return e.body;
    }
    function f(e) {
      return e.branded_content;
    }
    function g(e) {
      return e.branded_content_sponsor_page_id;
    }
    function h(e) {
      return e.branded_content_boosting_type;
    }
    function y(e) {
      return e.call_to_action;
    }
    function C(e) {
      return e.call_to_action_type;
    }
    function b(e) {
      return e.categorization_criteria;
    }
    function v(e) {
      return e.category_media_source;
    }
    function S(e) {
      return e.collaborative_ads_lsb_image_bank_id;
    }
    function R(e) {
      return e.contextual_multi_ads;
    }
    function L(e) {
      return e.creative_id;
    }
    function E(e) {
      return e.creative_optional;
    }
    function k(e) {
      return e.creative_sourcing_spec;
    }
    function I(e) {
      var t;
      return (t = e.format_transformation_spec) != null ? t : [];
    }
    function T(e) {
      return e.destination_spec;
    }
    function D(e) {
      return e.degrees_of_freedom_spec;
    }
    function x(e) {
      return e.live_video_reminder;
    }
    function $(e) {
      return e.biz_ai;
    }
    function P(e) {
      return e.dynamic_ad_voice;
    }
    function N(e) {
      return e.effective_authorization_category;
    }
    function M(e) {
      return e.effective_instagram_media_id;
    }
    function w(e) {
      return e.effective_instagram_story_id;
    }
    function A(e) {
      return e.effective_object_story_id;
    }
    function F(e) {
      return e.enable_direct_install;
    }
    function O(e) {
      return e.facebook_branded_content;
    }
    function B(e) {
      return e.generative_asset_spec;
    }
    function W(e) {
      return e.media_sourcing_spec;
    }
    function q(e) {
      return e.id;
    }
    function U(e) {
      return e.image_crops;
    }
    function V(e) {
      return e.image_hash;
    }
    function H(e) {
      return e.image_url;
    }
    function G(e) {
      return e.instagram_actor_id;
    }
    function z(e) {
      return e.instagram_branded_content;
    }
    function j(e) {
      return e.instagram_permalink_url;
    }
    function K(e) {
      return e.instagram_story_id;
    }
    function Q(e) {
      return e.instant_checkout_setting;
    }
    function X(e) {
      return e.interactive_components_spec;
    }
    function Y(e) {
      return e.link_og_id;
    }
    function J(e) {
      return e.link_url;
    }
    function Z(e) {
      return e.media_type;
    }
    function ee(e) {
      return e.mockup_id;
    }
    function te(e) {
      return e.object_id;
    }
    function ne(e) {
      return e.object_story_id;
    }
    function re(e) {
      var t = o("AdsPagePostUtils").getPageIdFromPagePostId_BROKEN(
        e.object_story_id,
      );
      return t == null ? null : { id: t };
    }
    function oe(e) {
      return e.page_whatsapp_number_id;
    }
    function ae(e) {
      return e.object_story_spec;
    }
    function ie(e) {
      return e.object_story_spec;
    }
    function le(e) {
      return e.object_type;
    }
    function se(e) {
      return e.object_url;
    }
    function ue(e) {
      return e.omnichannel_link_spec;
    }
    function ce(e) {
      return e.page_welcome_message;
    }
    function de(e) {
      return e.place_page_set_id;
    }
    function me(e) {
      return e.platform_customizations;
    }
    function pe(e) {
      return e.playable_asset_id;
    }
    function _e(e) {
      return e.portrait_customizations;
    }
    function fe(e) {
      var t;
      return (t = e.product_data) != null ? t : [];
    }
    function ge(e) {
      return e.product_set_id;
    }
    function he(e) {
      return e.product_set_id != null ? { id: e.product_set_id } : null;
    }
    function ye(e) {
      return e.recommender_settings;
    }
    function Ce(e) {
      return e.shop_spec;
    }
    function be(e) {
      return e.source_instagram_media_id;
    }
    function ve(e) {
      return e.source_facebook_post_id;
    }
    function Se(e) {
      return e.template_url_spec;
    }
    function Re(e) {
      return e.template_url;
    }
    function Le(e) {
      return e.text_type;
    }
    function Ee(e) {
      return e.thumbnail_height;
    }
    function ke(e) {
      return e.thumbnail_url;
    }
    function Ie(e) {
      return e.thumbnail_width;
    }
    function Te(e) {
      return e.title;
    }
    function De(e) {
      return e.uca_draft_version;
    }
    function xe(e) {
      return e.url_tags;
    }
    function $e(e) {
      return e.use_page_actor_override;
    }
    function Pe(e) {
      var t = o("AdsAdgroupSpecUtils").getVideoID({ creative: e });
      return t != null ? { id: t } : null;
    }
    function Ne(e) {
      return e.video_id;
    }
    function Me(e) {
      return e.whatsapp_business_phone_number_id;
    }
    function we(e) {
      return e.whatsapp_business_profile_id;
    }
    function Ae(e) {
      return e.marketing_message_spec;
    }
    function Fe(e) {
      return e.marketing_message_structured_spec;
    }
    function Oe(e) {
      return e.whatsapp_channel_spec;
    }
    function Be(e) {
      return e.whatsapp_mm_business_phone_number_id;
    }
    function We(e) {
      return e.threads_user_id;
    }
    ((l.actor_type = e),
      (l.ad_disclaimer_spec = s),
      (l.app_experience_spec = u),
      (l.applink_treatment = c),
      (l.asset_feed_id = d),
      (l.asset_feed_spec = m),
      (l.authorization_category = p),
      (l.body = _),
      (l.branded_content = f),
      (l.branded_content_sponsor_page_id = g),
      (l.branded_content_boosting_type = h),
      (l.call_to_action = y),
      (l.call_to_action_type = C),
      (l.categorization_criteria = b),
      (l.category_media_source = v),
      (l.collaborative_ads_lsb_image_bank_id = S),
      (l.contextual_multi_ads = R),
      (l.creative_id = L),
      (l.creative_optional = E),
      (l.creative_sourcing_spec = k),
      (l.format_transformation_spec = I),
      (l.destination_spec = T),
      (l.degrees_of_freedom_spec = D),
      (l.live_video_reminder = x),
      (l.biz_ai = $),
      (l.dynamic_ad_voice = P),
      (l.effective_authorization_category = N),
      (l.effective_instagram_media_id = M),
      (l.effective_instagram_story_id = w),
      (l.effective_object_story_id = A),
      (l.enable_direct_install = F),
      (l.facebook_branded_content = O),
      (l.generative_asset_spec = B),
      (l.media_sourcing_spec = W),
      (l.id_ = q),
      (l.image_crops = U),
      (l.image_hash = V),
      (l.image_url = H),
      (l.instagram_actor_id = G),
      (l.instagram_branded_content = z),
      (l.instagram_permalink_url = j),
      (l.instagram_story_id = K),
      (l.instant_checkout_setting = Q),
      (l.interactive_components_spec = X),
      (l.link_og_id = Y),
      (l.link_url = J),
      (l.media_type = Z),
      (l.mockup_id = ee),
      (l.object_id = te),
      (l.object_story_id = ne),
      (l.page_from_object_story_id = re),
      (l.page_whatsapp_number_id = oe),
      (l.object_story_spec = ae),
      (l.object_story_spec_self = ie),
      (l.object_type = le),
      (l.object_url = se),
      (l.omnichannel_link_spec = ue),
      (l.page_welcome_message = ce),
      (l.place_page_set_id = de),
      (l.platform_customizations = me),
      (l.playable_asset_id = pe),
      (l.portrait_customizations = _e),
      (l.product_data = fe),
      (l.product_set_id = ge),
      (l.product_set = he),
      (l.recommender_settings = ye),
      (l.shop_spec = Ce),
      (l.source_instagram_media_id = be),
      (l.source_facebook_post_id = ve),
      (l.template_url_spec = Se),
      (l.template_url = Re),
      (l.text_type = Le),
      (l.thumbnail_height = Ee),
      (l.thumbnail_url = ke),
      (l.thumbnail_width = Ie),
      (l.title = Te),
      (l.uca_draft_version = De),
      (l.url_tags = xe),
      (l.use_page_actor_override = $e),
      (l.video = Pe),
      (l.video_id = Ne),
      (l.whatsapp_business_phone_number_id = Me),
      (l.whatsapp_business_profile_id = we),
      (l.marketing_message_spec = Ae),
      (l.marketing_message_structured_spec = Fe),
      (l.whatsapp_channel_spec = Oe),
      (l.whatsapp_mm_business_phone_number_id = Be),
      (l.threads_user_id = We));
  },
  98,
);
