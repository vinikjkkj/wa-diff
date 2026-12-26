__d(
  "WDSExtraLargeButtonConfig",
  ["WDSExtraLargeButtonConfig.stylex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      return e && n
        ? r
          ? o("WDSExtraLargeButtonConfig.stylex")
              .WDSButtonExtraLargeIconAndLabelBorderlessStyles
          : o("WDSExtraLargeButtonConfig.stylex")
              .WDSButtonExtraLargeIconAndLabelStyles
        : n
          ? r
            ? o("WDSExtraLargeButtonConfig.stylex")
                .WDSButtonExtraLargeLabelOnlyBorderlessStyles
            : o("WDSExtraLargeButtonConfig.stylex")
                .WDSButtonExtraLargeLabelOnlyStyles
          : e && t
            ? o("WDSExtraLargeButtonConfig.stylex")
                .WDSButtonExtraLargeIconAndDropdownOnlyStyles
            : e
              ? o("WDSExtraLargeButtonConfig.stylex")
                  .WDSButtonExtraLargeIconOnlyStyles
              : {};
    }
    l.getExtraLargeButtonSizeStyles = e;
  },
  98,
);
