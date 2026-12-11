__d(
  "WAWebMediaEditorToolbarMain",
  [
    "fbt",
    "WAWebAccessibility.react",
    "WAWebAttachMediaModel",
    "WAWebDropdown.react",
    "WAWebDropdownItem.react",
    "WAWebEmojiPanel.react",
    "WAWebFbtCommon",
    "WAWebFlex.react",
    "WAWebHDPhotoMediaEditorDropdown.react",
    "WAWebMediaEditorLayersImage",
    "WAWebMediaEditorLayersShape",
    "WAWebMediaEditorLayersText",
    "WAWebMediaEditorUtilsShapes",
    "WAWebMediaEditorUtilsShapesGetIconForShape",
    "WAWebMenuBar.react",
    "WAWebModalManager",
    "WAWebStickerPanel.react",
    "WAWebTimeSpentLoggingNavigation",
    "WAWebUimUie.react",
    "WAWebUimUieMenu.react",
    "WDSButtonGroup.react",
    "WDSDialog.react",
    "WDSDialogBridge",
    "WDSIconIcBlurOn.react",
    "WDSIconIcContentCut.react",
    "WDSIconIcCropRotate.react",
    "WDSIconIcCropSquare.react",
    "WDSIconIcEdit.react",
    "WDSIconIcMatchCase.react",
    "WDSIconIcMood.react",
    "WDSIconWdsIcHdCheckFilled.react",
    "WDSIconWdsIcHdSettings.react",
    "WDSIconWdsIcSticker.react",
    "WDSIconWdsIcWand.react",
    "WDSSpinner.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useRef,
      m = c.useState,
      p = {
        hdIcon: { opacity: "xyd83as", $$css: !0 },
        shapeIconSlot: {
          boxSizing: "x1afcbsf",
          height: "xnnlda6",
          paddingTop: "x1tiyuxx",
          paddingInlineEnd: "x1uc92m",
          paddingBottom: "x1nbhmlj",
          paddingInlineStart: "x181vq82",
          width: "x15yg21f",
          $$css: !0,
        },
      };
    function _(e) {
      var t = e.hdEligible,
        n = e.inCropRotateMode,
        a = e.inFilterMode,
        i = e.inOutlineMode,
        l = e.inPaintMode,
        c = e.inTextEditingMode,
        _ = e.isChangingQuality,
        g = _ === void 0 ? !1 : _,
        h = e.isSendHQPhotoEnabledProp,
        y = h === void 0 ? !0 : h,
        C = e.metadataByQuality,
        b = e.onBlurSelect,
        v = e.onChangeQuality,
        S = e.onCropRotateSelect,
        R = e.onEmojiSelect,
        L = e.onFilterSelect,
        E = e.onOutlineSelect,
        k = e.onPaintSelect,
        I = e.onShapeSelect,
        T = e.onStickerSelect,
        D = e.onTextSelect,
        x = e.onToggleEmojiPanel,
        $ = e.onToggleShapePanel,
        P = e.onToggleStickerPanel,
        N = e.selectedLayer,
        M = e.selectedQuality,
        w = e.showOutline,
        A = m(),
        F = A[0],
        O = A[1],
        B = m(),
        W = B[0],
        q = B[1],
        U = m(),
        V = U[0],
        H = U[1],
        G = d({
          inPaintMode: l,
          onEmojiSelect: R,
          onPaintSelect: k,
          onShapeSelect: I,
          onStickerSelect: T,
        }),
        z = function () {
          n ? S() : a ? L() : l ? k() : i && E();
        },
        j = function (t) {
          (t == null || t.preventDefault(), l || z(), k());
        },
        K = function (t) {
          (t == null || t.preventDefault(), z(), D());
        },
        Q = function (t) {
          (t == null || t.preventDefault(), n || z(), S());
        },
        X = function (t) {
          (t == null || t.preventDefault(), a || z(), L());
        },
        Y = function (t) {
          (t == null || t.preventDefault(), i || z(), E());
        },
        J = function (t) {
          (t == null || t.preventDefault(), z(), b());
        },
        Z = function () {
          (O(null), x(!1));
        },
        ee = function (t) {
          (t == null || t.preventDefault(),
            t == null || t.stopPropagation(),
            z());
          var e = function (t) {
              (G.current.inPaintMode && G.current.onPaintSelect(),
                G.current.onEmojiSelect(t),
                Z());
            },
            n = u.jsx(r("WAWebEmojiPanel.react"), {
              onEmoji: e,
              onFocusNext: Z,
              onFocusPrev: Z,
            });
          (O({
            menu: n,
            dirY: o("WAWebDropdown.react").DirY.TOP,
            type:
              o("WAWebDropdown.react").MenuType == null
                ? void 0
                : o("WAWebDropdown.react").MenuType.EmojiPicker,
            anchor: t == null ? void 0 : t.target,
          }),
            x(!0));
        },
        te = function () {
          (q(null), $(!1));
        },
        ne = function (t) {
          (G.current.inPaintMode && G.current.onPaintSelect(),
            G.current.onShapeSelect(t),
            te());
        },
        re = function (t) {
          (t == null || t.preventDefault(),
            t == null || t.stopPropagation(),
            z());
          var e = u.jsx("div", {
            className: "xrvj5dj x1lj1f8w x1qvou4u x1s70e7g",
            children: Array.from(
              o("WAWebMediaEditorUtilsShapes").ShapeType == null
                ? void 0
                : o("WAWebMediaEditorUtilsShapes").ShapeType.members(),
              function (e) {
                return u.jsx(
                  o("WAWebDropdownItem.react").DropdownItem,
                  {
                    testid: String(e).toLowerCase() + "-shape-button",
                    action: function () {
                      return ne(e);
                    },
                    children: u.jsx(o("WAWebFlex.react").FlexRow, {
                      xstyle: p.shapeIconSlot,
                      align: "center",
                      justify: "center",
                      children: o(
                        "WAWebMediaEditorUtilsShapesGetIconForShape",
                      ).getIconForShape(e),
                    }),
                  },
                  e,
                );
              },
            ),
          });
          (q({
            menu: e,
            dirY: o("WAWebDropdown.react").DirY.TOP,
            offsetX: -5,
            anchor: t == null ? void 0 : t.target,
          }),
            $(!0));
        },
        oe = function () {
          (H(null), P(!1));
        },
        ae = function (t) {
          (t == null || t.preventDefault(),
            t == null || t.stopPropagation(),
            z());
          var e = function (t) {
              (G.current.inPaintMode && G.current.onPaintSelect(),
                G.current.onStickerSelect(t),
                oe());
            },
            n = u.jsx(r("WAWebStickerPanel.react"), {
              onSticker: e,
              onFocusNext: oe,
              onFocusPrev: oe,
            });
          n &&
            (H({
              menu: n,
              dirY: o("WAWebDropdown.react").DirY.TOP,
              type:
                o("WAWebDropdown.react").MenuType == null
                  ? void 0
                  : o("WAWebDropdown.react").MenuType.StickerPicker,
              anchor: t == null ? void 0 : t.target,
            }),
            P(!0));
        },
        ie;
      y &&
        (t
          ? (ie = u.jsx(
              o("WAWebMenuBar.react").MenuBarItem,
              {
                icon: (function (e) {
                  return g
                    ? u.jsx(r("WDSSpinner.react"), {
                        embedded: !0,
                        size: 24,
                        testid: "hd-settings-spinner",
                      })
                    : M === o("WAWebAttachMediaModel").MediaQuality.HD
                      ? u.jsx(r("WDSIconWdsIcHdCheckFilled.react"), {})
                      : u.jsx(r("WDSIconWdsIcHdSettings.react"), {});
                })(!0),
                testid: "wds-ic-hd-settings",
                title: s._(/*BTDS*/ ""),
                dropdownMenu: {
                  menu: u.jsx(r("WAWebHDPhotoMediaEditorDropdown.react"), {
                    onChangeQuality: v,
                    selectedQuality: M,
                    metadataByQuality: C,
                  }),
                  flipOnRTL: !0,
                  type:
                    o("WAWebDropdown.react").MenuType == null
                      ? void 0
                      : o("WAWebDropdown.react").MenuType.Dropdown,
                  testid: "hd-photo-dropdown",
                },
              },
              "hd-settings",
            ))
          : (ie = u.jsx(
              o("WAWebMenuBar.react").MenuBarItem,
              {
                icon: u.jsx(r("WDSIconWdsIcHdSettings.react"), {
                  xstyle: p.hdIcon,
                }),
                testid: "wds-ic-hd-settings",
                title: s._(/*BTDS*/ ""),
                onClick: function () {
                  (o("WAWebModalManager").closeModalManager(),
                    o("WDSDialogBridge").openWDSDialog(u.jsx(f, {})));
                },
              },
              "hd-settings",
            )));
      var le =
          w &&
          u.jsx(
            o("WAWebMenuBar.react").MenuBarItem,
            {
              icon: u.jsx(r("WDSIconIcContentCut.react"), {
                height: 24,
                width: 24,
              }),
              testid: "outline-button",
              title: s._(/*BTDS*/ ""),
              onClick: Y,
              selected: i,
            },
            "outline",
          ),
        se = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcCropRotate.react"), {}),
            testid: "crop-rotate-button",
            title: s._(/*BTDS*/ ""),
            onClick: Q,
            selected: n,
          },
          "crop-rotate",
        ),
        ue = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconWdsIcWand.react"), {}),
            testid: "filter-button",
            title: s._(/*BTDS*/ ""),
            onClick: X,
            selected: a,
          },
          "filter",
        ),
        ce = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcEdit.react"), {}),
            testid: "paint-button",
            title: s._(/*BTDS*/ ""),
            onClick: j,
            selected: l,
          },
          "paint",
        ),
        de = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcMatchCase.react"), {}),
            testid: "text-button",
            title: s._(/*BTDS*/ ""),
            onClick: K,
            selected:
              c || N instanceof o("WAWebMediaEditorLayersText").TextLayer,
          },
          "text",
        ),
        me = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcBlurOn.react"), {}),
            testid: "blur-button",
            title: s._(/*BTDS*/ ""),
            onClick: J,
            selected:
              N instanceof o("WAWebMediaEditorLayersShape").ShapeLayer &&
              N.isBlur(),
          },
          "blur",
        ),
        pe = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcCropSquare.react"), {}),
            testid: "shape-button",
            title: s._(/*BTDS*/ ""),
            onClick: re,
            selected:
              !!W ||
              (N instanceof o("WAWebMediaEditorLayersShape").ShapeLayer &&
                !N.isBlur()),
          },
          "shapes",
        ),
        _e = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconIcMood.react"), {}),
            testid: "emoji-button",
            title: s._(/*BTDS*/ ""),
            onClick: ee,
            selected:
              !!F ||
              (N instanceof o("WAWebMediaEditorLayersImage").ImageLayer &&
                N.isEmoji()),
          },
          "emoji",
        ),
        fe = u.jsx(
          o("WAWebMenuBar.react").MenuBarItem,
          {
            icon: u.jsx(r("WDSIconWdsIcSticker.react"), {}),
            testid: "sticker-button",
            title: s._(/*BTDS*/ ""),
            onClick: ae,
            selected:
              !!V ||
              (N instanceof o("WAWebMediaEditorLayersImage").ImageLayer &&
                N.isSticker()),
          },
          "sticker",
        ),
        ge = [le, se, ue, ce, de, pe, me, _e, fe, ie];
      return u.jsxs(o("WAWebMenuBar.react").MenuBar, {
        theme: "media-editor",
        children: [
          ge,
          u.jsx("span", {
            "data-testid": "photo-quality-change-status",
            className: "x10l6tqk",
            children: u.jsx(
              o("WAWebAccessibility.react").InvisibleAnnouncement,
              { text: y && t && g ? s._(/*BTDS*/ "") : "" },
            ),
          }),
          W &&
            u.jsx(o("WAWebUimUie.react").UIE, {
              displayName: "ShapePicker",
              escapable: !0,
              popable: !0,
              dismissOnWindowResize: !0,
              requestDismiss: te,
              children: u.jsx(r("WAWebUimUieMenu.react"), { contextMenu: W }),
            }),
          V &&
            u.jsx(o("WAWebUimUie.react").UIE, {
              displayName: "StickerPicker",
              escapable: !0,
              popable: !0,
              dismissOnWindowResize: !0,
              requestDismiss: oe,
              children: u.jsx(r("WAWebUimUieMenu.react"), { contextMenu: V }),
            }),
          F &&
            u.jsx(o("WAWebUimUie.react").UIE, {
              displayName: "EmojiPicker",
              escapable: !0,
              popable: !0,
              dismissOnWindowResize: !0,
              requestDismiss: Z,
              children: u.jsx(r("WAWebUimUieMenu.react"), { contextMenu: F }),
            }),
        ],
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      return (
        o("WAWebTimeSpentLoggingNavigation").useTsNavigation({
          surface: "unknown",
        }),
        u.jsx(r("WDSDialog.react"), {
          closeButton: !1,
          description: s._(/*BTDS*/ ""),
          footer: u.jsx(r("WDSButtonGroup.react"), {
            orientation: "stacked",
            primaryButtonProps: {
              label: r("WAWebFbtCommon")("OK"),
              onPress: o("WDSDialogBridge").closeWDSDialog,
              testid: "popup-controls-ok",
            },
            width: "fill",
          }),
          headerType: "expressive",
          layoutType: "expressive",
          onDismiss: o("WDSDialogBridge").closeWDSDialog,
          open: !0,
          size: "sm",
          testid: "confirm-popup",
          title: s._(/*BTDS*/ ""),
        })
      );
    }
    ((f.displayName = f.name + " [from " + i.id + "]"), (l.default = _));
  },
  226,
);
