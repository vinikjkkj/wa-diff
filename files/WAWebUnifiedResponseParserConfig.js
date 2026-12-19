__d(
  "WAWebUnifiedResponseParserConfig",
  [
    "MarkedMobileFlavorPlugin",
    "WAWebUnifiedResponseStrikethroughRule",
    "WDSInteractionTokens.stylex",
    "WDSVars.stylex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        cometAILegacyColorVars: {
          "--always-black": "x178xkhk",
          "--always-dark-overlay": "xiz2v2z",
          "--always-white": "xd53t3",
          "--divider": "x1sbyv9i",
          "--hover-overlay": "x9kql8n",
          "--secondary-text": "x1ldr7nx",
          $$css: !0,
        },
      },
      u = {
        citationBackgroundColor: (e = o("WDSVars.stylex")).WDSColors[
          "--WDS-surface-elevated-emphasized"
        ],
        citationLinkListHoverBackgroundColor:
          "rgba(" +
          e.WDSColors["--WDS-surface-highlight-RGB"] +
          ", " +
          o("WDSInteractionTokens.stylex").WDSInteractionTokens
            .hoveredStateLayerOpacity +
          ")",
        citationListLinkBorderRadius: e.WDSVars.spacingSingle,
        citationListLinkPadding: e.WDSVars.spacingDouble,
        composedTextOrderedListMultiDigitPaddingInlineStart: "30px",
        composedTextOrderedListPaddingInlineStart: e.WDSVars.spacingDoublePlus,
        composedTextUnorderedListPaddingInlineStart: "18px",
        dividerColor: e.WDSColors["--WDS-lines-divider"],
        primaryIcon: e.WDSVars["--WDS-content-default"],
        secondaryIcon: e.WDSVars["--WDS-content-deemphasized"],
        tableBorderColor: e.WDSVars["--WDS-lines-divider"],
        tableCellPaddingBottom: e.WDSVars.spacingSingle,
        tableCellPaddingInlineEnd: e.WDSVars.spacingSingle,
        tableCellPaddingInlineStart: e.WDSVars.spacingSingle,
        tableCellPaddingTop: e.WDSVars.spacingSingle,
        tableContainerBorderRadius: e.WDSVars.borderRadiusSingle,
        tableHeaderBackgroundColor: e.WDSVars["--WDS-surface-emphasized"],
        tableHeaderPaddingBottom: e.WDSVars.spacingSinglePlus,
        tableHeaderPaddingInlineEnd: e.WDSVars.spacingSingle,
        tableHeaderPaddingInlineStart: e.WDSVars.spacingSingle,
        tableHeaderPaddingTop: e.WDSVars.spacingSinglePlus,
      },
      c = { x73z65k: "x13cvgif x73z65k", $$css: !0 },
      d = { x73z65k: "x13cvgif x73z65k", $$css: !0 },
      m = babelHelpers.extends({}, u, {
        linkColor: e.WDSVars["--WDS-content-external-link"],
      }),
      p = { x73z65k: "xy7eyb1 x73z65k", $$css: !0 },
      _ = { x73z65k: "xy7eyb1 x73z65k", $$css: !0 },
      f = { light: c, dark: d },
      g = { light: p, dark: _ };
    function h(e) {
      return {
        isOptimistic: e,
        plugins: {
          katexBlock: y,
          katexInline: y,
          strong: o("MarkedMobileFlavorPlugin").strong,
        },
        rules: {
          inline: {
            del: o("WAWebUnifiedResponseStrikethroughRule")
              .STRIKETHROUGH_DEL_RULE,
          },
        },
      };
    }
    function y() {}
    ((l.unifiedResponseParserStyles = s),
      (l.themeOverrides = f),
      (l.linkifyThemeOverrides = g),
      (l.getMarkedTokenizeOptions = h));
  },
  98,
);
