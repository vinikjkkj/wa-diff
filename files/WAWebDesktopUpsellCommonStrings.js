__d(
  "WAWebDesktopUpsellCommonStrings",
  ["fbt", "WAWebDesktopUpsellUtils"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u() {
      var t = o("WAWebDesktopUpsellUtils").getUserDesktopOs();
      if (t == null) return e();
      var n = o("WAWebDesktopUpsellUtils").getEmptyStateUpsellBannerVariant();
      if (
        n ===
          o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum
            .Variant2 ||
        n ===
          o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum
            .Variant3
      )
        return s._(/*BTDS*/ "");
      switch (t) {
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
          return s._(/*BTDS*/ "");
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
          return s._(/*BTDS*/ "");
      }
    }
    function c() {
      if (o("WAWebDesktopUpsellUtils").isAndroidAppUpsellEnabled())
        return s._(/*BTDS*/ "");
      var e = o("WAWebDesktopUpsellUtils").getUserDesktopOs();
      if (e == null) return null;
      switch (e) {
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
          return s._(/*BTDS*/ "");
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
          return s._(/*BTDS*/ "");
      }
    }
    function d() {
      return o("WAWebDesktopUpsellUtils").isAndroidAppUpsellEnabled()
        ? s._(/*BTDS*/ "")
        : m();
    }
    function m() {
      var e,
        t =
          (e = o("WAWebDesktopUpsellUtils").getUserDesktopOs()) != null
            ? e
            : o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS,
        n = o("WAWebDesktopUpsellUtils").getEmptyStateUpsellBannerVariant();
      if (
        n ===
        o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum.Variant2
      )
        switch (t) {
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
            return s._(/*BTDS*/ "");
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
            return s._(/*BTDS*/ "");
        }
      if (
        n ===
        o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum.Variant3
      )
        switch (t) {
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
            return s._(/*BTDS*/ "");
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
            return s._(/*BTDS*/ "");
        }
      switch (t) {
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
          return s._(/*BTDS*/ "");
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
          return s._(/*BTDS*/ "");
      }
    }
    function p() {
      return o("WAWebDesktopUpsellUtils").isAndroidAppUpsellEnabled()
        ? s._(/*BTDS*/ "")
        : _();
    }
    function _() {
      var e,
        t =
          (e = o("WAWebDesktopUpsellUtils").getUserDesktopOs()) != null
            ? e
            : o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS,
        n = o("WAWebDesktopUpsellUtils").getEmptyStateUpsellBannerVariant();
      if (
        n ===
        o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum.Variant2
      )
        switch (t) {
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
            return s._(/*BTDS*/ "");
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
            return s._(/*BTDS*/ "");
        }
      if (
        n ===
        o("WAWebDesktopUpsellUtils").EmptyStateUpsellBannerVariantEnum.Variant3
      )
        switch (t) {
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
            return s._(/*BTDS*/ "");
          case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
            return s._(/*BTDS*/ "");
        }
      switch (t) {
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.WINDOWS:
          return s._(/*BTDS*/ "");
        case o("WAWebDesktopUpsellUtils").UserDesktopOs.MACOS:
          return s._(/*BTDS*/ "");
      }
    }
    ((l.getDesktopAppDownloadBtnLabel = e),
      (l.getDesktopAppDownloadFromStoreBtnLabel = u),
      (l.getDesktopUpsellToastbarLabel = c),
      (l.getDesktopUpsellDownloadWhatsAppTitle = d),
      (l.getDesktopUpsellIntroPanelText = p));
  },
  226,
);
