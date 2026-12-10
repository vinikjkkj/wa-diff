__d(
  "WAWebCustomerManagerUiQplGeometry",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      if (document.hidden) return !1;
      var e = document.querySelector('[data-testid="customer-manager-panel"]');
      if (
        e == null ||
        e.closest('[inert], [hidden], [aria-hidden="true"]') != null
      )
        return !1;
      var t = e.querySelector('[data-testid="customer-manager-toolbar"]');
      return (t == null ? void 0 : t.hasAttribute("inert")) === !0
        ? !1
        : u(e) && c(e.getBoundingClientRect());
    }
    function l() {
      return Array.from(
        document.querySelectorAll(
          '[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"]',
        ),
      ).some(function (e) {
        return e.closest('[hidden], [aria-hidden="true"]') == null && u(e);
      });
    }
    function s(e) {
      return (
        !document.hidden &&
        e.isConnected &&
        e.closest('[inert], [hidden], [aria-hidden="true"]') == null &&
        u(e)
      );
    }
    function u(e) {
      var t = e.getBoundingClientRect();
      return e.getClientRects().length > 0 && t.width > 0 && t.height > 0;
    }
    function c(e) {
      return (
        e.left >= -1 &&
        e.top >= -1 &&
        e.right <= window.innerWidth + 1 &&
        e.bottom <= window.innerHeight + 1
      );
    }
    ((i.isCustomerManagerPanelDrawReady = e),
      (i.hasCustomerManagerBlockingDialog = l),
      (i.isCustomerManagerElementDrawReady = s),
      (i.isWithinViewport = c));
  },
  66,
);
