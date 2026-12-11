__d(
  "WAWebAssociationProtoUtils",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebAssociationProcessor",
    "WAWebE2EProtoUtils",
    "WAWebLidMigrationUtils",
    "WAWebMessageAssociation.flow",
    "WAWebMessageAssociationValidation",
    "WAWebNewsletterIsNewsletterMsg",
    "WAWebProtobufMsgKeyUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebStickerReactionGating",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "WAWebWidFactory",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = new Set([
        o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
          .STICKER_ANNOTATION,
        o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
          .POLL_ADD_OPTION,
      ]),
      m = new Set([
        o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HD_VIDEO_DUAL_UPLOAD,
        o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HEVC_VIDEO_DUAL_UPLOAD,
        o("WAWebMessageAssociation.flow").MessageAssociationType
          .AVIF_IMAGE_DUAL_UPLOAD,
      ]);
    function p(e) {
      var t = o("WAWebMessageAssociation.flow").MessageAssociationType.cast(
        o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType.getName(e),
      );
      return m.has(t) ||
        (t ===
          o("WAWebMessageAssociation.flow").MessageAssociationType
            .STICKER_ANNOTATION &&
          !o("WAWebStickerReactionGating").isStickerReactionReceivingEnabled())
        ? o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN
        : t != null
          ? t
          : o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN;
    }
    function _(e) {
      switch (e) {
        case o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HD_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HEVC_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .AV1_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HD_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .ORIGINAL_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .ORIGINAL_IMAGE_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HEVC_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .AVIF_IMAGE_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .POLL_ADD_OPTION:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STICKER_ANNOTATION:
          throw r("err")("Invalid outgoing association type");
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HD_IMAGE_DUAL_UPLOAD:
          return o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
            .HD_IMAGE_DUAL_UPLOAD;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .MEDIA_ALBUM:
          return o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
            .MEDIA_ALBUM;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .BOT_PLUGIN:
          return o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
            .BOT_PLUGIN;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .MEDIA_POLL:
          return o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
            .MEDIA_POLL;
      }
    }
    function f(e) {
      switch (e) {
        case o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HD_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HEVC_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .AV1_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HD_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .ORIGINAL_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .ORIGINAL_IMAGE_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STREAMED_HEVC_VIDEO_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .AVIF_IMAGE_DUAL_UPLOAD:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .POLL_ADD_OPTION:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .STICKER_ANNOTATION:
          return !1;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .HD_IMAGE_DUAL_UPLOAD:
          return !0;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .MEDIA_POLL:
          return !1;
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .MEDIA_ALBUM:
        case o("WAWebMessageAssociation.flow").MessageAssociationType
          .BOT_PLUGIN:
          return !1;
      }
    }
    function g(e, t) {
      if (!(e == null || t == null))
        return {
          messageAssociation: {
            associationType: _(e),
            parentMessageKey: o("WAWebProtobufMsgKeyUtils").msgKeyToProtobuf(t),
          },
        };
    }
    function h(e) {
      var t = e.baseMessage,
        n = e.msgContext,
        a = e.parentMessageKey,
        i = r("WAWebNewsletterIsNewsletterMsg")(t);
      return n === "history" && !i
        ? o("WAWebProtobufMsgKeyUtils").protobufToMsgKey(a)
        : o("WAWebE2EProtoUtils").translateRegularMessageKeyToLocalReference(
            a,
            t,
          );
    }
    function y(e) {
      var t = e.baseMessage,
        n = e.messageAssociation,
        a = e.msgContext,
        i = h({
          baseMessage: t,
          msgContext: a,
          parentMessageKey: n.parentMessageKey,
        }),
        l = p(n.associationType),
        s = o(
          "WAWebAssociationProcessor",
        ).getAssociationProcessorByAssociationType(l);
      if (s == null)
        throw new (o(
          "WAWebMessageAssociationValidation",
        ).MessageAssociationValidationError)(
          o("WAWebMessageAssociationValidation")
            .MessageAssociationValidationErrorCode.UNSUPPORTED_ASSOCIATION_TYPE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      return {
        associationParentMsgKey: r("nullthrows")(
          i,
          "associationParentMsgKey can't be null",
        ),
        associationType: l,
        viewMode: s.viewMode,
      };
    }
    function C(t, n, a, i) {
      var l = n == null ? void 0 : n.messageAssociation;
      if (l != null) {
        if (a === "history_quoted" || a === "quoted") return null;
        var m = l.parentMessageKey,
          p = l.associationType;
        if (
          p ===
          o("WAWebProtobufsE2E.pb").MessageAssociation$AssociationType
            .STATUS_NOTIFICATION
        )
          return null;
        if (m == null)
          throw new (o(
            "WAWebMessageAssociationValidation",
          ).MessageAssociationValidationError)(
            o("WAWebMessageAssociationValidation")
              .MessageAssociationValidationErrorCode.MISSING_PARENT_MESSAGE_KEY,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_MESSAGE,
          );
        if (p == null)
          throw new (o(
            "WAWebMessageAssociationValidation",
          ).MessageAssociationValidationError)(
            o("WAWebMessageAssociationValidation")
              .MessageAssociationValidationErrorCode.MISSING_ASSOCIATION_TYPE,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_MESSAGE,
          );
        if (a === "history") return { associationType: p, parentMessageKey: m };
        var _ = o(
          "WAWebE2EProtoUtils",
        ).translateRegularMessageKeyToLocalReference(m, t);
        if (_ == null)
          throw new (o(
            "WAWebMessageAssociationValidation",
          ).MessageAssociationValidationError)(
            o("WAWebMessageAssociationValidation")
              .MessageAssociationValidationErrorCode.INVALID_PARENT_MESSAGE_KEY,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_MESSAGE,
          );
        var f =
          _.fromMe === t.id.fromMe &&
          r("WAWebWid").equals.apply(
            r("WAWebWid"),
            o("WAWebLidMigrationUtils").toCommonAddressingMode(
              _.remote,
              t.id.remote,
            ),
          ) &&
          r("WAWebWid").equals.apply(
            r("WAWebWid"),
            o("WAWebLidMigrationUtils").toCommonAddressingMode(
              _.participant,
              t.id.participant,
            ),
          );
        if (!f && !d.has(p)) {
          var g,
            h,
            y,
            C,
            b,
            v,
            S,
            R,
            L,
            E,
            k = _.participant,
            I = t.id.participant,
            T = k != null && k.isLid() ? k : null,
            D = I != null && I.isLid() ? I : null,
            x = (g = i == null ? void 0 : i.length) != null ? g : 0,
            $ =
              T != null
                ? i == null
                  ? void 0
                  : i.find(function (e) {
                      return e.lid.equals(T);
                    })
                : null,
            P =
              D != null
                ? i == null
                  ? void 0
                  : i.find(function (e) {
                      return e.lid.equals(D);
                    })
                : null,
            N =
              k != null
                ? o("WAWebApiContact").getAlternateUserWid(
                    o("WAWebWidFactory").asUserWidOrThrow(k),
                  )
                : null,
            M =
              I != null
                ? o("WAWebApiContact").getAlternateUserWid(
                    o("WAWebWidFactory").asUserWidOrThrow(I),
                  )
                : null,
            w = o(
              "WAWebProtobufsE2E.pb",
            ).MessageAssociation$AssociationType.getName(p),
            A = _.remote.toLogString(),
            F = t.id.remote.toLogString(),
            O =
              (h = (y = _.participant) == null ? void 0 : y.toLogString()) !=
              null
                ? h
                : "null",
            B = (C = N == null ? void 0 : N.toLogString()) != null ? C : "null",
            W =
              (b = (v = t.id.participant) == null ? void 0 : v.toLogString()) !=
              null
                ? b
                : "null",
            q = (S = M == null ? void 0 : M.toLogString()) != null ? S : "null",
            U = (R = m.participant) != null ? R : "null",
            V = (L = t.type) != null ? L : "null",
            H = (E = t.subtype) != null ? E : "null",
            G =
              $ != null
                ? $.lid.toLogString() + " -> " + $.pn.toLogString()
                : "null",
            z =
              P != null
                ? P.lid.toLogString() + " -> " + P.pn.toLogString()
                : "null";
          throw (
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[MsgAssoc] sender mismatch type=",
                  " pRemote=",
                  " bRemote=",
                  "",
                ])),
              w,
              A,
              F,
            ),
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[MsgAssoc] pPart=",
                  " pPartAlt=",
                  " bPart=",
                  " bPartAlt=",
                  "",
                ])),
              O,
              B,
              W,
              q,
            ),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[MsgAssoc] protoPart=",
                  " msgType=",
                  " subtype=",
                  " ctx=",
                  "",
                ])),
              U,
              V,
              H,
              a,
            ),
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[MsgAssoc] maps=",
                  " parentMap=",
                  " baseMap=",
                  "",
                ])),
              x,
              G,
              z,
            ),
            new (o(
              "WAWebMessageAssociationValidation",
            ).MessageAssociationValidationError)(
              o("WAWebMessageAssociationValidation")
                .MessageAssociationValidationErrorCode.MISMATCH_SENDER,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .ERROR_PARENT_CHILD_SENDER_JID_MISMATCH,
            )
          );
        }
        return { associationType: p, parentMessageKey: m };
      }
      return null;
    }
    ((l.convertAssociationTypeFromProtoToClientSupportedAssociationType = p),
      (l.convertAssociationTypeFromClientToProtoSupportedAssociationType = _),
      (l.shouldWrapAssociatedChildForType = f),
      (l.getValidatedOutgoingMessageAssociationContextInfo = g),
      (l.getValidatedAssociationFieldsFromProto = y),
      (l.validateMessageAssociationInMessageContextInfo = C));
  },
  98,
);
