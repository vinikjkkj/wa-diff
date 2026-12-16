__d(
  "WAWebBBBroadcastCreationLogs",
  ["WAWebBBLoggerTypes", "WAWebBroadcastODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: babelHelpers.extends(
          {},
          t === "failure" ? { error_category: "unknown" } : {},
          { phase: n, save_result: t },
        ),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: "create_campaign",
      });
    }
    function s(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: te(t),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "create_from_media",
      });
    }
    function u(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: { create_from_gallery_target: t },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "create_from_gallery",
      });
    }
    function c(e, t, n, r) {
      var a = r != null ? babelHelpers.extends({}, n, te(r)) : n;
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        extraAttributes: a,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: o("WAWebBBLoggerTypes").UserActionTarget.PAGE,
      });
    }
    function d(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VALIDATION,
        entryPoint: t,
        extraAttributes: { validation_error_type: r, validation_succeeded: n },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.MAX_BID_INPUT,
      });
    }
    function m(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VALIDATION,
        entryPoint: t,
        extraAttributes: { validation_succeeded: n },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_BUDGET_INPUT,
      });
    }
    function p(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: {
          has_invalid_audience: t.hasInvalidAudience,
          has_no_bid: t.hasNoBid,
          has_no_budget: t.hasNoBudget,
          has_no_content: t.hasNoContent,
          has_required_action: t.hasRequiredAction,
          has_unsupported_attachment: t.hasUnsupportedAttachment,
          is_creating_campaign: t.isCreatingCampaign,
          is_disabled: t.isDisabled,
          is_max_bid_valid: t.isMaxBidValid,
          scheduled_send_enabled: t.scheduledSendEnabled,
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
      });
    }
    function _(e, t, n, r, a, i, l) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        extraAttributes: babelHelpers.extends({}, i, te(l), {
          attachment_type: a != null ? a : void 0,
          recipient_count: n != null ? n : void 0,
          scheduled: r,
        }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: r
          ? o("WAWebBBLoggerTypes").UserActionTarget.SCHEDULE_BROADCAST_BUTTON
          : o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
      });
    }
    function f(e, t, n, r, a, i, l, s, u, c, d, m) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        entryPoint: t,
        extraAttributes: babelHelpers.extends({}, c, te(d), ee(m), {
          attachment_type: i != null ? i : void 0,
          error_codes: u,
          error_type: l,
          failure_stage: s,
          recipient_count: n != null ? n : void 0,
          save_result: a,
          scheduled: r,
        }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: r
          ? o("WAWebBBLoggerTypes").UserActionTarget.SCHEDULE_BROADCAST_BUTTON
          : o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
      });
    }
    function g(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VALIDATION,
        entryPoint: t,
        extraAttributes: babelHelpers.extends({}, a, {
          daily_limit: n,
          has_over_limit_upsell: r,
        }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.OVER_LIMIT_AUDIENCE,
      });
    }
    function h(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        extraAttributes: babelHelpers.extends({}, a, {
          daily_limit: n,
          verification_offer: r,
        }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.OVER_LIMIT_NOTICE,
      });
    }
    function y(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        extraAttributes: babelHelpers.extends({}, r, { verification_offer: n }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .OVER_LIMIT_NOTICE_VERIFY_BUTTON,
      });
    }
    function C(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .ATTACHMENTS_IMAGE_VIDEOS_DROPDOWN,
      });
    }
    function b(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ATTACHMENTS_CAMERA_DROPDOWN,
      });
    }
    function v(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ATTACHMENTS_CATALOG_DROPDOWN,
      });
    }
    function S(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .ATTACHMENTS_DOCUMENT_DROPDOWN,
      });
    }
    function R(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ADD_ATTACHMENT_BUTTON,
      });
    }
    function L(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ATTACHMENT_SELECTION_PREVIEW,
      });
    }
    function E(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: n,
      });
    }
    function k(e) {
      var t = e.entryPoint,
        n = e.fileExt,
        r = e.fileSize,
        a = e.log,
        i = {};
      (n != null && (i.attachmentExt = n),
        r != null && (i.attachmentFileSize = r),
        a({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
          entryPoint: t,
          extraAttributes: i,
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget:
            o("WAWebBBLoggerTypes").UserActionTarget
              .ATTACHMENT_PREVIEW_SAVE_BUTTON,
        }));
    }
    function I(e) {
      var t = e.entryPoint,
        n = e.fileExt,
        r = e.fileSize,
        a = e.log,
        i = e.userActionTarget,
        l = {};
      (n != null && (l.attachmentExt = n),
        r != null && (l.attachmentFileSize = r),
        a({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
          entryPoint: t,
          extraAttributes: l,
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget: i,
        }));
    }
    function T(e, t, n, r, a) {
      var i = {};
      (r != null && (i.attachmentExt = r),
        a != null && (i.attachmentFileSize = a),
        e({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
          entryPoint: t,
          extraAttributes: i,
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget: n,
        }));
    }
    function D(e, t, n) {
      var r = {};
      (n != null && (r.errorType = n),
        e({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
          entryPoint: t,
          extraAttributes: r,
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget:
            o("WAWebBBLoggerTypes").UserActionTarget.ADD_ATTACHMENT_BUTTON,
        }));
    }
    function x(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .ATTACHMENT_SECTION_ERROR_RENDER,
      });
    }
    function $(e) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .DOCUMENT_PREVIEW_MESSAGE_BUBBLE_ERROR_RENDER,
      });
    }
    function P(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ADD_AUDIENCE_BUTTON,
      });
    }
    function N(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ADD_CTA_BUTTON,
      });
    }
    function M(e, t, n, r, a, i, l, s, u, c, d, m, p, _, f) {
      _ === void 0 && (_ = "campaign_creation");
      var g = babelHelpers.extends({}, te(f), {
        contact_count: t,
        phase: _,
        save_result: n,
      });
      (n === "failure" && (g.error_category = F(i)),
        s != null && ((g.audience_count = s), (g.is_multi_audience = s > 1)),
        a != null && (g.errorType = a),
        i != null && (g.campaign_sent_error_type = i),
        r != null && (g.attachmentExt = r),
        l != null && (g.attachment_type = l),
        c === !0 && (g.is_duplicate_bb = !0),
        d != null && (g.created_from_client_campaign_id = d),
        m != null && (g.ai_assisted_text = m),
        p != null && (g.ai_assisted_text_edited = p));
      var h = {
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        entryPoint: u,
        extraAttributes: g,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          _ === "delivery"
            ? "send_broadcast_delivery"
            : o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
      };
      (e(h),
        _ === "delivery" &&
          n === "failure" &&
          e(
            babelHelpers.extends({}, h, {
              userActionTarget:
                o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
            }),
          ));
    }
    function w(e, t, n, r, a, i, l) {
      (n === "success"
        ? o("WAWebBroadcastODS").bumpCoreBroadcastDeliverySuccess()
        : o("WAWebBroadcastODS").bumpCoreBroadcastDeliveryError(F(i)),
        M(
          e,
          t,
          n,
          r,
          a,
          i,
          l,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          "delivery",
        ));
    }
    function A(e, t, n) {
      (o("WAWebBroadcastODS").bumpCoreBroadcastPostSendError(),
        e({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
          extraAttributes: {
            contact_count: t,
            error_category: "unknown",
            errorType: n,
            phase: "post_send",
            save_result: "failure",
          },
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget: "send_broadcast_post_send",
        }));
    }
    function F(e) {
      return e === "not_authorized" ||
        e === "no_available_funds" ||
        e === "insufficient_free_quota" ||
        e === "integrity_permanent_blocked"
        ? "account"
        : e === "invalid_catalog_state"
          ? "service"
          : "unknown";
    }
    function O(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_REVIEW,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.SEND_CAMPAIGN_ACK,
      });
    }
    function B(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: t != null ? { suggested_audience_card_id: t } : void 0,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CHOOSE_AUDIENCE_BUTTON,
      });
    }
    function W(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: {
          has_existing_audiences: t,
          hidden_audience_count: a != null ? a : void 0,
          is_auto_opened: r ? !0 : void 0,
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: o("WAWebBBLoggerTypes").UserActionTarget.MENU,
      });
    }
    function q(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: n,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CREATE_AUDIENCE_BUTTON,
      });
    }
    function U(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: n,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.IMPORT_AUDIENCE_BUTTON,
      });
    }
    function V(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.EXISTING_AUDIENCES_BUTTON,
      });
    }
    function H(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget: o("WAWebBBLoggerTypes").UserActionTarget.BACK_BUTTON,
      });
    }
    function G(e, t, n, r, a, i, l, s, u, c, d) {
      var m = t.length,
        p = babelHelpers.extends({}, te(d), {
          audience_count: m,
          audience_id: t.join(","),
          is_multi_audience: m > 1,
          recipient_count: n,
        });
      (i != null && i > 0 && (p.overlapping_recipient_count = i),
        a != null && (p.attachment_type = a),
        l === !0 && (p.is_duplicate_bb = !0),
        s != null && (p.created_from_client_campaign_id = s),
        u != null && (p.ai_assisted_text = u),
        c != null && (p.ai_assisted_text_edited = c),
        e({
          action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
          entryPoint: r,
          extraAttributes: p,
          surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
          userActionTarget:
            o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
        }));
    }
    function z(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: {
          ai_assisted_text: t.aiAssistedText,
          ai_assisted_text_edited: t.aiAssistedTextEdited,
          checkout_failed: t.checkoutFailed,
          is_creating_campaign: t.isCreatingCampaign,
          is_disabled: t.isDisabled,
          is_loading_business_info: t.isLoadingBusinessInfo,
          is_message_empty: t.isMessageEmpty,
          missing_business_info: t.missingBusinessInfo,
          no_broadcast_jid: t.noBroadcastJid,
          pending_billing_action: t.pendingBillingAction,
          recipient_count: t.recipientCount,
          selected_chat_count: t.selectedChatCount,
          too_few_recipients: t.tooFewRecipients,
          too_many_recipients: t.tooManyRecipients,
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.SEND_BROADCAST_BUTTON,
      });
    }
    function j(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .EXIT_CONFIRMATION_DISMISS_BUTTON,
      });
    }
    function K(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .EXIT_CONFIRMATION_CONTINUE_BUTTON,
      });
    }
    function Q(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.EXISTING_AUDIENCES_MODAL,
      });
    }
    function X(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: { total_selected_count: t },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_CAMPAIGN_DRAFT,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.EXISTING_AUDIENCES_MODAL,
      });
    }
    function Y(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        extraAttributes: { audience_count: t },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_AFTER_PARTY,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.AFTER_PARTY_DIALOG,
      });
    }
    function J(e) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_AFTER_PARTY,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SEND_TO_MORE_AUDIENCES_BUTTON,
      });
    }
    function Z(e) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.DISMISS,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_AFTER_PARTY,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.AFTER_PARTY_DIALOG,
      });
    }
    function ee(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "shown" &&
          "verificationUpsellStatus" in e
        ) {
          var t = e.verificationUpsellStatus;
          return { over_limit_notice_shown: !0, verification_offer: t };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "hidden"
        )
          return { over_limit_notice_shown: !1 };
        if (e == null) return {};
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function te(e) {
      if (e == null) return {};
      var t = { creation_source: e.creationSource };
      return (
        e.isCreateFromPreviewThumbnail != null &&
          (t.is_create_from_preview_thumbnail = e.isCreateFromPreviewThumbnail),
        e.isCreateFromPreviewThumbnail === !0 &&
          e.createFromPreviewThumbnailPosition != null &&
          (t.create_from_preview_thumbnail_position =
            e.createFromPreviewThumbnailPosition),
        e.forYouSegment != null && (t.for_you_segment = e.forYouSegment),
        t
      );
    }
    ((l.campaignCreationResult = e),
      (l.createFromMediaClicked = s),
      (l.createFromGalleryClicked = u),
      (l.createBroadcastViewed = c),
      (l.proMaxBidValidated = d),
      (l.proCampaignBudgetValidated = m),
      (l.proSendButtonViewed = p),
      (l.proSendClicked = _),
      (l.proSendResult = f),
      (l.proOverLimitTriggered = g),
      (l.proOverLimitNoticeViewed = h),
      (l.proOverLimitVerifyClicked = y),
      (l.attachmentsImageVideoDropdownClicked = C),
      (l.attachmentsCameraDropdownClicked = b),
      (l.attachmentsCatalogDropdownClicked = v),
      (l.attachmentsDocumentDropdownClicked = S),
      (l.addAttachmentButtonClicked = R),
      (l.attachmentFileSelected = L),
      (l.catalogAttachmentSelected = E),
      (l.attachmentPreviewSaveButtonClicked = k),
      (l.attachmentPreviewButtonClicked = I),
      (l.attachmentRemoveButtonClicked = T),
      (l.attachmentUpload = D),
      (l.attachmentSectionErrorRender = x),
      (l.documentPreviewMessageBubbleErrorRender = $),
      (l.addAudienceButtonClicked = P),
      (l.addCTAButtonClicked = N),
      (l.sendBroadcastResult = M),
      (l.sendBroadcastDeliveryResult = w),
      (l.sendBroadcastPostSendError = A),
      (l.sendCampaignAck = O),
      (l.createBroadcastChooseAudienceClicked = B),
      (l.createBroadcastAudienceMenuViewed = W),
      (l.createAudienceButtonClicked = q),
      (l.importAudienceButtonClicked = U),
      (l.createBroadcastAudienceMenuExistingAudiencesClicked = V),
      (l.createBroadcastBackClicked = H),
      (l.createBroadcastSendClicked = G),
      (l.sendBroadcastButtonViewed = z),
      (l.createBroadcastExitConfirmationDismissed = j),
      (l.createBroadcastExitConfirmationConfirmed = K),
      (l.existingAudiencesModalViewed = Q),
      (l.existingAudiencesModalSaved = X),
      (l.afterPartyViewed = Y),
      (l.afterPartySendToMoreClicked = J),
      (l.afterPartyDismissed = Z),
      (l.getCreationAttributes = te));
  },
  98,
);
