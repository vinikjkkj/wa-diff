__d(
  "WAWebSendStickerAction",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebAuraGating",
    "WAWebBizBotTosUtils",
    "WAWebCmd",
    "WAWebConfirmPopup.react",
    "WAWebImportedStickerSound",
    "WAWebMediaOpaqueData",
    "WAWebMediaStickers",
    "WAWebModalManager",
    "WAWebRecentStickerCollection",
    "WAWebSendMsgResultAction",
    "WAWebSoundStickerUtils",
    "WAWebStateUtils",
    "WAWebStickerModel",
    "WAWebStickerPremiumStatus",
    "WAWebStickerSendWamEvent",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUploadExternalStickerAction",
    "WAWebWaPlusBenefitJourneyLogger",
    "WAWebWamEnumWpbujBenefitType",
    "WAWebWamEnumWpbujSurface",
    "WAWebWebpMetadata",
    "err",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = ["stickerSendOrigin"],
      u,
      c,
      d,
      m,
      p,
      _ = p || (p = o("react"));
    async function f(e, t, n) {
      var a,
        i,
        l,
        c = o("WAWebStateUtils").unproxy(e);
      if (
        (await o("WAWebBizBotTosUtils").maybeShowBizBot1pTos(c),
        !r("WAWebAuraGating").canUsePremiumSticker(
          (a = t.mediaData) == null ? void 0 : a.stickerPremiumStatus,
        ))
      )
        return (
          o("WAWebCmd").Cmd.closeExpressionPanels(),
          o("WAWebModalManager").ModalManager.openAlert(
            _.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
              title: s._(/*BTDS*/ ""),
              onOK: function () {
                return o("WAWebModalManager").ModalManager.closeAlert();
              },
              children: s._(/*BTDS*/ ""),
            }),
          ),
          {
            messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
              .ERROR_CANCELLED,
          }
        );
      var d =
          ((i = t.mediaData) == null ? void 0 : i.stickerPremiumStatus) ===
          o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM,
        m = (l = t.mediaData) == null ? void 0 : l.filehash;
      if (d && m != null && m !== "")
        try {
          var p = new (o(
            "WAWebWaPlusBenefitJourneyLogger",
          ).WaPlusBenefitJourneyLogger)({
            benefitType: o("WAWebWamEnumWpbujBenefitType").WPBUJ_BENEFIT_TYPE
              .STICKERS,
            surface: o("WAWebWamEnumWpbujSurface").WPBUJ_SURFACE.STICKER_TRAY,
          });
          (p.logSelect({ success: !0, actionTarget: m }),
            p.logApply({ success: !0, actionTarget: m }));
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "stickers:wpbuj telemetry failed during send",
                ])),
            )
            .catching(e instanceof Error ? e : r("err")(String(e)))
            .sendLogs("wpbuj-sticker-send-telemetry-failed");
        }
      return o("WAWebUploadExternalStickerAction").withExternalStickerSelection(
        t,
        function (e) {
          return g(c, e, n);
        },
      );
    }
    async function g(t, n, a) {
      var i, l, s, u;
      if (n.externalUrl != null)
        try {
          await o("WAWebUploadExternalStickerAction").uploadExternalSticker(n);
        } catch (e) {
          return (
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "External sticker upload failed during send",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("external-sticker-send-upload-failed"),
            {
              messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                .ERROR_UPLOAD,
            }
          );
        }
      var d = n.stickerAudio,
        m = await h(t, d),
        p = m.failure,
        _ = m.uploadedSound;
      if (p != null) return p;
      if (
        ((d = (i = _ == null ? void 0 : _.stickerAudio) != null ? i : d),
        o("WAWebImportedStickerSound").hasSendableImportedStickerSound(
          n,
          t.id,
        ) && (await y(t, n), (d = n.stickerAudio)),
        o("WAWebImportedStickerSound").requiresStickerSound(n) &&
          !o("WAWebSoundStickerUtils").canSendStickerAudio(d, t.id))
      )
        return (
          b(),
          {
            messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
              .ERROR_CANCELLED,
          }
        );
      var f =
        n.externalUrl != null
          ? new (o("WAWebStickerModel").StickerModel)(n.toDbData())
          : n;
      ((f.mediaData.accessibilityLabel = n.mediaData.accessibilityLabel),
        o("WAWebRecentStickerCollection").RecentStickerCollection.enqueue([f]),
        n.mediaData &&
          n.mediaData.mediaBlob instanceof r("WAWebMediaOpaqueData") &&
          n.mediaData.mediaBlob.retain());
      var g = a.stickerSendOrigin,
        C = babelHelpers.objectWithoutPropertiesLoose(a, e),
        v = await o("WAWebMediaStickers")
          .prepSticker(n)
          .sendToChat({
            chat: t,
            options: babelHelpers.extends({}, C, {
              stickerAudio:
                (l = _ == null ? void 0 : _.stickerAudio) != null
                  ? l
                  : o("WAWebSoundStickerUtils").getSendableStickerAudio(
                      d,
                      t.id,
                    ),
              stickerAudioMediaHandle: _ == null ? void 0 : _.mediaHandle,
            }),
          }),
        S = {
          stickerSendOrigin: g,
          stickerIsAi: !!n.mediaData.isAiSticker,
          stickerIsAnimated: !!n.mediaData.isAnimated,
          stickerIsFirstParty: !!n.mediaData.isFirstParty,
          stickerIsFromStickerMaker: !!n.mediaData.isFromStickerMaker,
          stickerIsLottie: !!((s = n.mediaData) != null && s.isLottie),
          stickerIsPremium:
            ((u = n.mediaData) == null ? void 0 : u.stickerPremiumStatus) ===
            o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM,
        },
        R = new (o("WAWebStickerSendWamEvent").StickerSendWamEvent)(S),
        L = o("WAWebWebpMetadata").getStickerMakerSourceType(
          n.mediaData.stickerMakerSourceType,
        );
      return (L != null && (R.stickerMakerSourceType = L), R.commit(), v);
    }
    async function h(e, t) {
      if (
        !e.id.isNewsletter() ||
        t == null ||
        !o("WAWebSoundStickerUtils").canSendStickerAudio(t, e.id)
      )
        return {};
      try {
        return { uploadedSound: await C(t) };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[sound-sticker] Channel sound upload failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sound-sticker-channel-upload-failed", {
              sampling: 0.01,
            }),
          b(),
          {
            failure: {
              messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                .ERROR_UPLOAD,
            },
          }
        );
      }
    }
    async function y(e, t) {
      try {
        var n = await r("JSResourceForInteraction")(
            "WAWebUploadImportedStickerSound",
          )
            .__setRef("WAWebSendStickerAction")
            .load(),
          a = n.maybeUploadImportedStickerSound;
        await a(t, e.id);
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[sound-sticker] imported sound upload step failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sound-sticker-imported-upload-step-failed", {
            sampling: 0.01,
          });
      }
    }
    async function C(e) {
      var t = await r("JSResourceForInteraction")(
        "WAWebUploadChannelStickerSound",
      )
        .__setRef("WAWebSendStickerAction")
        .load();
      return t.uploadChannelStickerSound(e);
    }
    function b() {
      o("WAWebToastManager").ToastManager.open(
        _.jsx(o("WAWebToast.react").Toast, {
          id: "sound-sticker-not-sent-without-sound",
          msg: s._(/*BTDS*/ ""),
        }),
      );
    }
    l.sendStickerToChat = f;
  },
  226,
);
