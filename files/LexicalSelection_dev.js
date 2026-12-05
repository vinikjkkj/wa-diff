__d(
  "LexicalSelection.dev",
  ["Lexical"],
  function $module_LexicalSelection_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function warnOnlyOnce(message) {
      {
        var run = false;
        return function () {
          if (!run) {
            console.warn(message);
          }
          run = true;
        };
      }
    }

    function getDOMPoint(editor, node, offset) {
      var dom = editor.getElementByKey(node.getKey());
      if (dom === null || require("Lexical").$isTextNode(node)) {
        return [require("Lexical").getDOMTextNode(dom), offset];
      }
      var parent = dom.parentNode;
      if (parent && dom.nodeName === "BR") {
        return [parent, Array.from(parent.childNodes).indexOf(dom)];
      }

      return editor.read("latest", function () {
        return require("Lexical").$getElementAndOffsetForPoint(
          editor,
          node,
          offset,
        );
      });
    }

    function createDOMRange(
      editor,
      anchorNode,
      _anchorOffset,
      focusNode,
      _focusOffset,
    ) {
      var range = require("Lexical")
        .getRootOwnerDocument(editor.getRootElement())
        .createRange();
      var _getDOMPoint = getDOMPoint(editor, anchorNode, _anchorOffset),
        anchorDOM = _getDOMPoint[0],
        anchorOffset = _getDOMPoint[1];
      var _getDOMPoint2 = getDOMPoint(editor, focusNode, _focusOffset),
        focusDOM = _getDOMPoint2[0],
        domFocusOffset = _getDOMPoint2[1];
      var focusOffset = domFocusOffset;
      if (anchorDOM === null || focusDOM === null) {
        return null;
      }
      var firstChild = anchorDOM.firstChild;
      if (
        anchorDOM === focusDOM &&
        firstChild != null &&
        firstChild.nodeName === "BR" &&
        anchorOffset === 0 &&
        focusOffset === 0
      ) {
        focusOffset = 1;
      }
      try {
        range.setStart(anchorDOM, anchorOffset);
        range.setEnd(focusDOM, focusOffset);
      } catch (_e) {
        return null;
      }
      if (
        range.collapsed &&
        (anchorOffset !== focusOffset || !anchorNode.is(focusNode))
      ) {
        range.setStart(focusDOM, focusOffset);
        range.setEnd(anchorDOM, anchorOffset);
      }
      return range;
    }

    function createRectsFromDOMRange(editor, range) {
      var rootElement = editor.getRootElement();
      if (rootElement === null) {
        return [];
      }
      var rootRect = rootElement.getBoundingClientRect();
      var computedStyle = getComputedStyle(rootElement);
      var rootPadding =
        parseFloat(computedStyle.paddingLeft) +
        parseFloat(computedStyle.paddingRight);
      var selectionRects = Array.from(range.getClientRects());
      var selectionRectsLength = selectionRects.length;

      selectionRects.sort(function (a, b) {
        var top = a.top - b.top;

        if (Math.abs(top) <= 3) {
          return a.left - b.left;
        }
        return top;
      });
      var prevRect;
      for (var i = 0; i < selectionRectsLength; i++) {
        var selectionRect = selectionRects[i];

        var isContainedRect =
          prevRect &&
          prevRect.top <= selectionRect.top &&
          prevRect.bottom >= selectionRect.bottom &&
          prevRect.left <= selectionRect.left &&
          prevRect.right >= selectionRect.right;

        var selectionSpansElement =
          selectionRect.width + rootPadding === rootRect.width;
        if (isContainedRect || selectionSpansElement) {
          selectionRects.splice(i--, 1);
          selectionRectsLength--;
          continue;
        }
        prevRect = selectionRect;
      }
      return selectionRects;
    }

    function getCSSFromStyleObject(styles) {
      var css = "";
      for (var style in styles) {
        if (style) {
          css += style + ": " + styles[style] + ";";
        }
      }
      return css;
    }

    function $getComputedStyleForElement(element) {
      var editor = require("Lexical").$getEditor();
      var domElement = editor.getElementByKey(element.getKey());
      if (domElement === null) {
        return null;
      }
      var view = domElement.ownerDocument.defaultView;
      if (view === null) {
        return null;
      }
      return view.getComputedStyle(domElement);
    }

    function $getComputedStyleForParent(node) {
      var parent = require("Lexical").$isRootNode(node)
        ? node
        : node.getParent();
      return parent && $getComputedStyleForElement(parent);
    }

    function $isParentRTL(node) {
      var styles = $getComputedStyleForParent(node);
      return styles !== null && styles.direction === "rtl";
    }

    function $sliceSelectedTextNodeContent(selection, textNode, mutates) {
      if (mutates === void 0) {
        mutates = "self";
      }
      var points = selection.getStartEndPoints();

      if (
        points !== null &&
        (points[0].key === textNode.__key ||
          points[1].key === textNode.__key) &&
        textNode.isSelected(selection) &&
        !require("Lexical").$isTokenOrSegmented(textNode)
      ) {
        var _ref = selection.isBackward() ? [points[1], points[0]] : points,
          start = _ref[0],
          end = _ref[1];

        var slice =
          require("Lexical").$isRangeSelection(selection) &&
          (start.type === "element" || end.type === "element")
            ? require("Lexical").$getTextPointCaretSliceForNode(
                require("Lexical")
                  .$caretRangeFromSelection(selection)
                  .getTextSlices(),
                textNode,
              )
            : undefined;
        var _ref2 = slice
            ? slice.getSliceIndices()
            : [
                textNode.__key === start.key ? start.offset : 0,
                textNode.__key === end.key ? end.offset : undefined,
              ],
          startOffset = _ref2[0],
          endOffset = _ref2[1];
        var text = textNode.__text.slice(startOffset, endOffset);

        if (text !== textNode.__text) {
          if (mutates === "clone") {
            textNode =
              require("Lexical").$cloneWithPropertiesEphemeral(textNode);
          }
          textNode.__text = text;
        }
      }
      return textNode;
    }

    function $isAtNodeEnd(point) {
      if (point.type === "text") {
        return point.offset === point.getNode().getTextContentSize();
      }
      var node = point.getNode();
      if (!require("Lexical").$isElementNode(node)) {
        formatDevErrorMessage(
          "isAtNodeEnd: node must be a TextNode or ElementNode",
        );
      }
      return point.offset === node.getChildrenSize();
    }

    function $trimTextContentFromAnchor(editor, anchor, delCount) {
      var currentNode = anchor.getNode();
      var remaining = delCount;
      if (require("Lexical").$isElementNode(currentNode)) {
        var descendantNode = currentNode.getDescendantByIndex(anchor.offset);
        if (descendantNode !== null) {
          currentNode = descendantNode;
        }
      }
      var _loop = function _loop() {
        if (require("Lexical").$isElementNode(currentNode)) {
          var lastDescendant = currentNode.getLastDescendant();
          if (lastDescendant !== null) {
            currentNode = lastDescendant;
          }
        }
        var nextNode = currentNode.getPreviousSibling();
        var additionalElementWhitespace = 0;
        if (nextNode === null) {
          var parent = currentNode.getParentOrThrow();
          var parentSibling = parent.getPreviousSibling();
          while (parentSibling === null) {
            parent = parent.getParent();
            if (parent === null) {
              nextNode = null;
              break;
            }
            parentSibling = parent.getPreviousSibling();
          }
          if (parent !== null) {
            additionalElementWhitespace = parent.isInline() ? 0 : 2;
            nextNode = parentSibling;
          }
        }
        var text = currentNode.getTextContent();

        if (
          text === "" &&
          require("Lexical").$isElementNode(currentNode) &&
          !currentNode.isInline()
        ) {
          text = "\n\n";
        }
        var currentNodeSize = text.length;
        if (
          !require("Lexical").$isTextNode(currentNode) ||
          remaining >= currentNodeSize
        ) {
          var _parent = currentNode.getParent();
          currentNode.remove();
          if (
            _parent != null &&
            _parent.getChildrenSize() === 0 &&
            !require("Lexical").$isRootNode(_parent)
          ) {
            _parent.remove();
          }
          remaining -= currentNodeSize + additionalElementWhitespace;
          currentNode = nextNode;
        } else {
          var key = currentNode.getKey();

          var prevTextContent = editor.read("latest", function () {
            var prevNode = require("Lexical").$getNodeByKey(key);
            if (
              require("Lexical").$isTextNode(prevNode) &&
              prevNode.isSimpleText()
            ) {
              return prevNode.getTextContent();
            }
            return null;
          });
          var offset = currentNodeSize - remaining;
          var slicedText = text.slice(0, offset);
          if (prevTextContent !== null && prevTextContent !== text) {
            var prevSelection = require("Lexical").$getPreviousSelection();
            var target = currentNode;
            if (!currentNode.isSimpleText()) {
              var textNode =
                require("Lexical").$createTextNode(prevTextContent);
              currentNode.replace(textNode);
              target = textNode;
            } else {
              currentNode.setTextContent(prevTextContent);
            }
            if (
              require("Lexical").$isRangeSelection(prevSelection) &&
              prevSelection.isCollapsed()
            ) {
              var prevOffset = prevSelection.anchor.offset;
              target.select(prevOffset, prevOffset);
            }
          } else if (currentNode.isSimpleText()) {
            var isSelected = anchor.key === key;
            var anchorOffset = anchor.offset;

            if (anchorOffset < remaining) {
              anchorOffset = currentNodeSize;
            }
            var splitStart = isSelected ? anchorOffset - remaining : 0;
            var splitEnd = isSelected ? anchorOffset : offset;
            if (isSelected && splitStart === 0) {
              var _currentNode$splitTex = currentNode.splitText(
                  splitStart,
                  splitEnd,
                ),
                excessNode = _currentNode$splitTex[0];
              excessNode.remove();
            } else {
              var _currentNode$splitTex2 = currentNode.splitText(
                  splitStart,
                  splitEnd,
                ),
                _excessNode = _currentNode$splitTex2[1];
              _excessNode.remove();
            }
          } else {
            var _textNode = require("Lexical").$createTextNode(slicedText);
            currentNode.replace(_textNode);
          }
          remaining = 0;
        }
      };
      while (remaining > 0 && currentNode !== null) {
        _loop();
      }
    }

    var $addNodeStyle = warnOnlyOnce(
      "$addNodeStyle is a deprecated no-op and calls should be removed",
    );

    function $patchStyle(target, patch) {
      if (
        !(require("Lexical").$isRangeSelection(target)
          ? target.isCollapsed()
          : require("Lexical").$isTextNode(target) ||
            require("Lexical").$isElementNode(target))
      ) {
        formatDevErrorMessage(
          "$patchStyle must only be called with a TextNode, ElementNode, or collapsed RangeSelection",
        );
      }
      var prevStyles = require("Lexical").getStyleObjectFromCSS(
        require("Lexical").$isRangeSelection(target)
          ? target.style
          : require("Lexical").$isTextNode(target)
            ? target.getStyle()
            : target.getTextStyle(),
      );
      var newStyles = Object.entries(patch).reduce(
        function (styles, _ref3) {
          var key = _ref3[0],
            value = _ref3[1];
          if (typeof value === "function") {
            styles[key] = value(prevStyles[key], target);
          } else if (value === null) {
            delete styles[key];
          } else {
            styles[key] = value;
          }
          return styles;
        },
        babelHelpers["extends"]({}, prevStyles),
      );
      var newCSSText = getCSSFromStyleObject(newStyles);
      if (
        require("Lexical").$isRangeSelection(target) ||
        require("Lexical").$isTextNode(target)
      ) {
        target.setStyle(newCSSText);
      } else {
        target.setTextStyle(newCSSText);
      }
    }

    function $patchStyleText(selection, patch) {
      var patchedElementKeys = new Set();
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        $patchStyle(selection, patch);
        var emptyNode = selection.anchor.getNode();
        if (
          require("Lexical").$isElementNode(emptyNode) &&
          emptyNode.isEmpty()
        ) {
          patchedElementKeys.add(emptyNode.getKey());
          $patchStyle(emptyNode, patch);
        }
      }
      $forEachSelectedTextNodeInSelection(selection, function (textNode) {
        $patchStyle(textNode, patch);
      });
      var nodes = selection.getNodes();
      if (nodes.length > 0) {
        for (var node of nodes) {
          if (
            !require("Lexical").$isElementNode(node) ||
            !node.canBeEmpty() ||
            node.getChildrenSize() !== 0
          ) {
            continue;
          }
          var key = node.getKey();
          if (patchedElementKeys.has(key)) {
            continue;
          }
          patchedElementKeys.add(key);
          $patchStyle(node, patch);
        }
      }
    }
    function $forEachSelectedTextNode(fn) {
      $forEachSelectedTextNodeInSelection(
        require("Lexical").$getSelection(),
        fn,
      );
    }
    function $forEachSelectedTextNodeInSelection(selection, fn) {
      if (!selection) {
        return;
      }
      var slices = require("Lexical").$isRangeSelection(selection)
        ? require("Lexical").$caretRangeFromSelection(selection).getTextSlices()
        : [];
      for (var node of selection.getNodes()) {
        if (!require("Lexical").$isTextNode(node) || !node.canHaveFormat()) {
          continue;
        }
        var slice = require("Lexical").$getTextPointCaretSliceForNode(
          slices,
          node,
        );
        if (slice ? slice.distance === 0 : node.getTextContentSize() === 0) {
          continue;
        }
        fn(
          slice && !require("Lexical").$isTokenOrSegmented(node)
            ? require("Lexical").$splitTextPointCaretSlice(
                slice,
                require("Lexical").$isRangeSelection(selection)
                  ? selection
                  : null,
              )
            : node,
        );
      }

      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.anchor.type === "text" &&
        selection.focus.type === "text" &&
        selection.anchor.key === selection.focus.key
      ) {
        $ensureForwardRangeSelection(selection);
      }
    }

    function $ensureForwardRangeSelection(selection) {
      if (selection.isBackward()) {
        var anchor = selection.anchor,
          focus = selection.focus;

        var key = anchor.key,
          offset = anchor.offset,
          type = anchor.type;
        anchor.set(focus.key, focus.offset, focus.type);
        focus.set(key, offset, type);
      }
    }

    function $copyBlockFormatIndent(srcNode, destNode) {
      var format = srcNode.getFormatType();
      var indent = srcNode.getIndent();
      if (format !== destNode.getFormatType()) {
        destNode.setFormat(format);
      }
      if (indent !== destNode.getIndent()) {
        destNode.setIndent(indent);
      }
    }

    function $isAtEdgeOfElement(point, element, direction) {
      var caret = require("Lexical").$caretFromPoint(point, direction);
      if (require("Lexical").$isExtendableTextPointCaret(caret)) {
        return false;
      }

      for (; caret; caret = caret.getParentCaret()) {
        var parent = caret.getParentAtCaret();
        if (!parent || caret.getNodeAtCaret()) {
          return false;
        }
        if (element.is(parent)) {
          return true;
        }
      }
      return false;
    }

    function $isPointAtBlockEdge(point, block, direction) {
      var node = point.getNode();
      if (require("Lexical").$isElementNode(node) && node.isEmpty()) {
        return false;
      }
      return $isAtEdgeOfElement(point, block, direction);
    }

    function $setBlocksType(selection, $createElement, $afterCreateElement) {
      if ($afterCreateElement === void 0) {
        $afterCreateElement = $copyBlockFormatIndent;
      }
      if (!selection) {
        return;
      }

      var anchorAndFocus = selection.getStartEndPoints();
      var skipFocus = false;
      var focusBlock = null;
      var blockMap = new Map();
      if (anchorAndFocus) {
        var _require_Lexical;
        var anchor = anchorAndFocus[0],
          focus = anchorAndFocus[1];
        var anchorBlock =
          (_require_Lexical = require("Lexical")).$findMatchingParent(
            anchor.getNode(),
            _require_Lexical.INTERNAL_$isBlock,
          );
        focusBlock = _require_Lexical.$findMatchingParent(
          focus.getNode(),
          _require_Lexical.INTERNAL_$isBlock,
        );

        var direction = selection.isBackward() ? "previous" : "next";
        skipFocus =
          require("Lexical").$isElementNode(focusBlock) &&
          !focusBlock.is(anchorBlock) &&
          $isPointAtBlockEdge(
            focus,
            focusBlock,
            require("Lexical").flipDirection(direction),
          );
        if (require("Lexical").$isElementNode(anchorBlock)) {
          blockMap.set(anchorBlock.getKey(), anchorBlock);
        }
        if (require("Lexical").$isElementNode(focusBlock) && !skipFocus) {
          blockMap.set(focusBlock.getKey(), focusBlock);
        }
      }
      for (var node of selection.getNodes()) {
        if (
          require("Lexical").$isElementNode(node) &&
          require("Lexical").INTERNAL_$isBlock(node)
        ) {
          if (skipFocus && node.is(focusBlock)) {
            continue;
          }
          blockMap.set(node.getKey(), node);
        } else if (!anchorAndFocus) {
          var ancestorBlock = require("Lexical").$findMatchingParent(
            node,
            require("Lexical").INTERNAL_$isBlock,
          );
          if (require("Lexical").$isElementNode(ancestorBlock)) {
            blockMap.set(ancestorBlock.getKey(), ancestorBlock);
          }
        }
      }

      for (var prevNode of blockMap.values()) {
        if (require("Lexical").$getSlotHost(prevNode) !== null) {
          continue;
        }
        if (require("Lexical").$isBlockContainer(prevNode)) {
          var points = [];
          for (var s of new Set([
            selection,
            require("Lexical").$getSelection(),
          ])) {
            if (require("Lexical").$isRangeSelection(s)) {
              for (var point of [s.anchor, s.focus]) {
                if (point.key === prevNode.getKey()) {
                  points.push(point);
                }
              }
            }
          }
          if (points.length > 0 && prevNode.isEmpty()) {
            var _element = $createElement();
            prevNode.append(_element);
            for (var _point of points) {
              _point.set(_element.getKey(), 0, "element");
            }
          }
          continue;
        }
        var element = $createElement();
        $afterCreateElement(prevNode, element);
        prevNode.replace(element, true);
      }
    }
    function isPointAttached(point) {
      return point.getNode().isAttached();
    }
    function $removeParentEmptyElements(startingNode) {
      var node = startingNode;
      while (node !== null && !require("Lexical").$isBlockContainer(node)) {
        var latest = node.getLatest();
        var parentNode = node.getParent();
        if (latest.getChildrenSize() === 0) {
          node.remove(true);
        }
        node = parentNode;
      }
    }

    function $wrappedBlock(node, cache) {
      if (cache === void 0) {
        cache = new Map();
      }

      var walked = [];
      var block = node;
      var found;
      while (found === undefined) {
        if (block === null) {
          found = null;
        } else if (cache.has(block.getKey())) {
          found = cache.get(block.getKey());
        } else if (
          require("Lexical").$isBlockContainer(block) ||
          (require("Lexical").$isElementNode(block) &&
            !require("Lexical").INTERNAL_isInlineContent(block))
        ) {
          found = block;
        } else {
          walked.push(block.getKey());
          block = block.getParent();
        }
      }
      for (var key of walked) {
        cache.set(key, found);
      }
      return found;
    }

    function $isBlockLeafInElement(node, cache) {
      if (cache === void 0) {
        cache = new Map();
      }
      var parent = node.getParent();
      if (
        parent === null ||
        !require("Lexical").$isLeafNode(node) ||
        require("Lexical").INTERNAL_isInlineContent(node) ||
        require("Lexical").$isBlockContainer(parent)
      ) {
        return false;
      }
      var blocksOnly = cache.get(parent.getKey());
      if (blocksOnly === undefined) {
        blocksOnly = parent.getChildren().every(function (child) {
          return !require("Lexical").INTERNAL_isInlineContent(child);
        });
        cache.set(parent.getKey(), blocksOnly);
      }
      return blocksOnly;
    }

    function $isEmptyBlock(node) {
      return (
        require("Lexical").$isElementNode(node) &&
        node.getChildrenSize() === 0 &&
        !require("Lexical").INTERNAL_isInlineContent(node)
      );
    }

    function $childIn(container, node, cache) {
      if (cache === void 0) {
        cache = new Map();
      }
      var walked = [];
      var child = node;
      var found = cache.get(child.getKey());
      while (found === undefined) {
        var parent = child.getParent();
        if (parent === null || parent.is(container)) {
          found = child;
          break;
        }
        walked.push(child.getKey());
        child = parent;
        found = cache.get(child.getKey());
      }
      for (var key of walked) {
        cache.set(key, found);
      }
      cache.set(node.getKey(), found);
      return found;
    }

    function $inlineRun(child) {
      var first = child;
      for (
        var prev = first.getPreviousSibling();
        prev !== null && require("Lexical").INTERNAL_isInlineContent(prev);
        prev = prev.getPreviousSibling()
      ) {
        first = prev;
      }
      var run = [];
      for (
        var it = first;
        it !== null && require("Lexical").INTERNAL_isInlineContent(it);
        it = it.getNextSibling()
      ) {
        run.push(it);
      }
      return run;
    }

    function $wrapNodes(selection, createElement, wrappingElement) {
      if (wrappingElement === void 0) {
        wrappingElement = null;
      }
      var anchorAndFocus = selection.getStartEndPoints();
      var anchor = anchorAndFocus ? anchorAndFocus[0] : null;
      var nodes = selection.getNodes();
      var nodesLength = nodes.length;

      if (anchor !== null) {
        var slotFrame = require("Lexical").$getSlotFrame(anchor.getNode());
        if (
          slotFrame !== null &&
          !require("Lexical").$isBlockContainer(slotFrame)
        ) {
          return;
        }
      }
      if (
        anchor !== null &&
        (nodesLength === 0 ||
          (nodesLength === 1 &&
            anchor.type === "element" &&
            anchor.getNode().getChildrenSize() === 0))
      ) {
        var target = $wrappedBlock(anchor.getNode());
        if (target === null) {
          return;
        }
        var children = target.getChildren();
        var element = createElement();

        var intoContainer = require("Lexical").$isBlockContainer(target);
        if (!intoContainer) {
          element.setFormat(target.getFormatType());
          element.setIndent(target.getIndent());
        }
        children.forEach(function (child) {
          return element.append(child);
        });
        if (wrappingElement) {
          element = wrappingElement.append(element);
        }
        if (intoContainer) {
          target.append(element);
          element.selectStart();
        } else {
          target.replace(element);
        }
        return;
      }
      var topLevelNode = null;
      var descendants = [];
      for (var i = 0; i < nodesLength; i++) {
        var node = nodes[i];

        if (require("Lexical").$isBlockContainer(node)) {
          $wrapNodesImpl(
            selection,
            descendants,
            descendants.length,
            createElement,
            wrappingElement,
          );
          descendants = [];
          topLevelNode = node;
        } else if (
          topLevelNode === null ||
          (topLevelNode !== null &&
            require("Lexical").$hasAncestor(node, topLevelNode))
        ) {
          descendants.push(node);
        } else {
          $wrapNodesImpl(
            selection,
            descendants,
            descendants.length,
            createElement,
            wrappingElement,
          );
          descendants = [node];
        }
      }
      $wrapNodesImpl(
        selection,
        descendants,
        descendants.length,
        createElement,
        wrappingElement,
      );
    }

    function $wrapNodesImpl(
      selection,
      nodes,
      nodesLength,
      createElement,
      wrappingElement,
    ) {
      var _nodes$find;
      if (wrappingElement === void 0) {
        wrappingElement = null;
      }
      if (nodes.length === 0) {
        return;
      }

      var firstNode =
        (_nodes$find = nodes.find(function (node, i) {
          return (
            i < nodesLength &&
            ((require("Lexical").$isLeafNode(node) &&
              node.getParent() !== null) ||
              $isEmptyBlock(node))
          );
        })) != null
          ? _nodes$find
          : nodes[0];
      var elementMapping = new Map();
      var elements = [];

      var blockOf = new Map();
      var childOf = new Map();
      var blockLeafParents = new Map();
      var firstNodeBlock = $wrappedBlock(firstNode, blockOf);
      if (firstNodeBlock === null) {
        return;
      }

      var target = firstNodeBlock;
      if (require("Lexical").$isBlockContainer(firstNodeBlock)) {
        var child = $childIn(firstNodeBlock, firstNode, childOf);
        target = require("Lexical").INTERNAL_isInlineContent(child)
          ? $inlineRun(child)[0]
          : child;
      } else if ($isBlockLeafInElement(firstNode, blockLeafParents)) {
        target = firstNode;
      }
      var targetIsPrevSibling = false;
      while (target !== null) {
        var prevSibling = target.getPreviousSibling();
        if (prevSibling !== null) {
          target = prevSibling;
          targetIsPrevSibling = true;
          break;
        }
        target = target.getParentOrThrow();
        if (require("Lexical").$isBlockContainer(target)) {
          break;
        }
      }
      var emptyElements = new Set();

      for (var i = 0; i < nodesLength; i++) {
        var node = nodes[i];
        if ($isEmptyBlock(node)) {
          emptyElements.add(node.getKey());
        }
      }
      var movedNodes = new Set();

      var removals = [];

      var units = [];
      var runOf = new Map();
      for (var _i = 0; _i < nodesLength; _i++) {
        var nodeParent = nodes[_i].getParent();
        if (
          nodeParent !== null &&
          $isBlockLeafInElement(nodes[_i], blockLeafParents)
        ) {
          units.push({
            block: nodeParent,
            key: nodes[_i].getKey(),
            run: [nodes[_i]],
          });
          continue;
        }
        var block =
          nodeParent === null ? null : $wrappedBlock(nodeParent, blockOf);
        if (block === null || !require("Lexical").$isBlockContainer(block)) {
          units.push(
            block && {
              block: block,
              key: block.getKey(),
              run: null,
            },
          );
          continue;
        }
        var _child = $childIn(block, nodes[_i], childOf);
        var inline = require("Lexical").INTERNAL_isInlineContent(_child);
        if (!inline && !require("Lexical").$isLeafNode(_child)) {
          units.push(null);
          continue;
        }
        var unit = runOf.get(_child.getKey());
        if (unit === undefined) {
          var run = inline ? $inlineRun(_child) : [_child];
          unit = {
            block: block,
            key: run[0].getKey(),
            run: run,
          };
          for (var _node of run) {
            runOf.set(_node.getKey(), unit);
          }
        }
        units.push(unit);
      }
      var _loop2 = function _loop2() {
        var node = nodes[_i2];
        var unit = units[_i2];
        if (
          unit !== null &&
          require("Lexical").$isLeafNode(node) &&
          !movedNodes.has(node.getKey())
        ) {
          var parent = unit.block;
          var parentKey = unit.key;
          if (elementMapping.get(parentKey) === undefined) {
            var _unit$run;
            var targetElement = createElement();
            if (unit.run === null) {
              targetElement.setFormat(parent.getFormatType());
              targetElement.setIndent(parent.getIndent());
            }
            elements.push(targetElement);
            elementMapping.set(parentKey, targetElement);

            var children =
              (_unit$run = unit.run) != null ? _unit$run : parent.getChildren();
            targetElement.splice(targetElement.getChildrenSize(), 0, children);
            for (var _child2 of children) {
              movedNodes.add(_child2.getKey());
              if (require("Lexical").$isElementNode(_child2)) {
                for (var key of _child2.getChildrenKeys()) {
                  movedNodes.add(key);
                }
              }
            }
            removals.push(function () {
              return $removeParentEmptyElements(parent);
            });
          }
        } else if (emptyElements.has(node.getKey())) {
          if (!require("Lexical").$isElementNode(node)) {
            formatDevErrorMessage(
              "Expected node in emptyElements to be an ElementNode",
            );
          }
          var _targetElement = createElement();
          _targetElement.setFormat(node.getFormatType());
          _targetElement.setIndent(node.getIndent());
          elements.push(_targetElement);
          removals.push(function () {
            return node.remove(true);
          });
        }
      };
      for (var _i2 = 0; _i2 < nodesLength; _i2++) {
        _loop2();
      }
      if (wrappingElement !== null) {
        for (var _i3 = 0; _i3 < elements.length; _i3++) {
          var element = elements[_i3];
          wrappingElement.append(element);
        }
      }
      var lastElement = null;

      if (require("Lexical").$isBlockContainer(target)) {
        if (targetIsPrevSibling) {
          if (wrappingElement !== null) {
            target.insertAfter(wrappingElement);
          } else {
            for (var _i4 = elements.length - 1; _i4 >= 0; _i4--) {
              var _element2 = elements[_i4];
              target.insertAfter(_element2);
            }
          }
        } else {
          var rootTarget = target;
          var firstChild = rootTarget.getFirstChild();
          if (require("Lexical").$isElementNode(firstChild)) {
            target = firstChild;
          }
          if (firstChild === null) {
            if (wrappingElement) {
              rootTarget.append(wrappingElement);
            } else {
              for (var _i5 = 0; _i5 < elements.length; _i5++) {
                var _element3 = elements[_i5];
                rootTarget.append(_element3);
                lastElement = _element3;
              }
            }
          } else {
            if (wrappingElement !== null) {
              firstChild.insertBefore(wrappingElement);
            } else {
              for (var _i6 = 0; _i6 < elements.length; _i6++) {
                var _element4 = elements[_i6];
                firstChild.insertBefore(_element4);
                lastElement = _element4;
              }
            }
          }
        }
      } else {
        if (wrappingElement) {
          target.insertAfter(wrappingElement);
        } else {
          for (var _i7 = elements.length - 1; _i7 >= 0; _i7--) {
            var _element5 = elements[_i7];
            target.insertAfter(_element5);
            lastElement = _element5;
          }
        }
      }
      for (var removal of removals) {
        removal();
      }
      var prevSelection = require("Lexical").$getPreviousSelection();
      if (
        require("Lexical").$isRangeSelection(prevSelection) &&
        isPointAttached(prevSelection.anchor) &&
        isPointAttached(prevSelection.focus)
      ) {
        require("Lexical").$setSelection(prevSelection.clone());
      } else if (lastElement !== null) {
        lastElement.selectEnd();
      } else {
        selection.dirty = true;
      }
    }

    function $isEditorVerticalOrientation(selection) {
      var computedStyle = $getComputedStyle(selection);
      return (
        computedStyle !== null && computedStyle.writingMode === "vertical-rl"
      );
    }

    function $getComputedStyle(selection) {
      var anchorNode = selection.anchor.getNode();
      if (require("Lexical").$isElementNode(anchorNode)) {
        return $getComputedStyleForElement(anchorNode);
      }
      return $getComputedStyleForParent(anchorNode);
    }

    function $shouldOverrideDefaultCharacterSelection(selection, isBackward) {
      var isVertical = $isEditorVerticalOrientation(selection);

      var adjustedIsBackward = isVertical ? !isBackward : isBackward;

      if ($isParentElementRTL(selection)) {
        adjustedIsBackward = !adjustedIsBackward;
      }
      var focusCaret = require("Lexical").$caretFromPoint(
        selection.focus,
        adjustedIsBackward ? "previous" : "next",
      );
      if (require("Lexical").$isExtendableTextPointCaret(focusCaret)) {
        return false;
      }

      if (
        require("Lexical").$isTextPointCaret(focusCaret) &&
        !require("Lexical").$isTabNode(focusCaret.origin) &&
        focusCaret.origin.isUnmergeable()
      ) {
        var sibling = focusCaret.getNodeAtCaret();
        if (
          require("Lexical").$isTextNode(sibling) &&
          !require("Lexical").$isTabNode(sibling)
        ) {
          return true;
        }
      }
      for (var nextCaret of require("Lexical").$extendCaretToRange(
        focusCaret,
      )) {
        if (require("Lexical").$isChildCaret(nextCaret)) {
          return !nextCaret.origin.isInline();
        } else if (require("Lexical").$isElementNode(nextCaret.origin)) {
          continue;
        } else if (require("Lexical").$isDecoratorNode(nextCaret.origin)) {
          return true;
        }
        break;
      }
      return false;
    }

    function $moveCaretSelection(
      selection,
      isHoldingShift,
      isBackward,
      granularity,
    ) {
      selection.modify(
        isHoldingShift ? "extend" : "move",
        isBackward,
        granularity,
      );
    }

    function $isParentElementRTL(selection) {
      var computedStyle = $getComputedStyle(selection);
      return computedStyle !== null && computedStyle.direction === "rtl";
    }

    function $moveCharacter(selection, isHoldingShift, isBackward) {
      var isRTL = $isParentElementRTL(selection);
      var isVertical = $isEditorVerticalOrientation(selection);

      var adjustedIsBackward;
      if (isVertical) {
        adjustedIsBackward = !isBackward;
      } else if (isRTL) {
        adjustedIsBackward = !isBackward;
      } else {
        adjustedIsBackward = isBackward;
      }

      $moveCaretSelection(
        selection,
        isHoldingShift,
        adjustedIsBackward,
        "character",
      );
    }

    function $getNodeStyleValueForProperty(node, styleProperty, defaultValue) {
      var css = node.getStyle();
      var styleObject = require("Lexical").getStyleObjectFromCSS(css);
      if (styleObject !== null) {
        return styleObject[styleProperty] || defaultValue;
      }
      return defaultValue;
    }

    function $getSelectionStyleValueForProperty(
      selection,
      styleProperty,
      defaultValue,
    ) {
      if (defaultValue === void 0) {
        defaultValue = "";
      }
      var styleValue = null;
      var nodes = selection.getNodes();

      var startNode;
      var endNode;
      if (require("Lexical").$isRangeSelection(selection)) {
        if (selection.isCollapsed() && selection.style !== "") {
          var styleObject = require("Lexical").getStyleObjectFromCSS(
            selection.style,
          );
          if (styleObject !== null && styleProperty in styleObject) {
            return styleObject[styleProperty];
          }
        }
        var anchor = selection.anchor,
          focus = selection.focus;
        var isBackward = selection.isBackward();
        var firstNode = isBackward ? focus.getNode() : anchor.getNode();
        var lastNode = isBackward ? anchor.getNode() : focus.getNode();
        var startOffset = isBackward ? focus.offset : anchor.offset;
        var endOffset = isBackward ? anchor.offset : focus.offset;

        if (
          require("Lexical").$isTextNode(firstNode) &&
          startOffset === firstNode.getTextContentSize()
        ) {
          startNode = firstNode;
        }
        if (endOffset === 0) {
          endNode = lastNode;
        }
      }
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];

        if (
          require("Lexical").$isTextNode(node) &&
          !node.is(i === 0 ? startNode : endNode)
        ) {
          var nodeStyleValue = $getNodeStyleValueForProperty(
            node,
            styleProperty,
            defaultValue,
          );
          if (styleValue === null) {
            styleValue = nodeStyleValue;
          } else if (styleValue !== nodeStyleValue) {
            styleValue = "";
            break;
          }
        }
      }
      return styleValue === null ? defaultValue : styleValue;
    }

    var getStyleObjectFromCSS = require("Lexical").getStyleObjectFromCSS;

    var trimTextContentFromAnchor = $trimTextContentFromAnchor;

    exports.$cloneWithProperties = require("Lexical").$cloneWithProperties;
    exports.$selectAll = require("Lexical").$selectAll;
    exports.$addNodeStyle = $addNodeStyle;
    exports.$copyBlockFormatIndent = $copyBlockFormatIndent;
    exports.$ensureForwardRangeSelection = $ensureForwardRangeSelection;
    exports.$forEachSelectedTextNode = $forEachSelectedTextNode;
    exports.$getComputedStyleForElement = $getComputedStyleForElement;
    exports.$getComputedStyleForParent = $getComputedStyleForParent;
    exports.$getSelectionStyleValueForProperty =
      $getSelectionStyleValueForProperty;
    exports.$isAtEdgeOfElement = $isAtEdgeOfElement;
    exports.$isAtNodeEnd = $isAtNodeEnd;
    exports.$isParentElementRTL = $isParentElementRTL;
    exports.$isParentRTL = $isParentRTL;
    exports.$moveCaretSelection = $moveCaretSelection;
    exports.$moveCharacter = $moveCharacter;
    exports.$patchStyleText = $patchStyleText;
    exports.$setBlocksType = $setBlocksType;
    exports.$shouldOverrideDefaultCharacterSelection =
      $shouldOverrideDefaultCharacterSelection;
    exports.$sliceSelectedTextNodeContent = $sliceSelectedTextNodeContent;
    exports.$trimTextContentFromAnchor = $trimTextContentFromAnchor;
    exports.$wrapNodes = $wrapNodes;
    exports.createDOMRange = createDOMRange;
    exports.createRectsFromDOMRange = createRectsFromDOMRange;
    exports.getCSSFromStyleObject = getCSSFromStyleObject;
    exports.getStyleObjectFromCSS = getStyleObjectFromCSS;
    exports.trimTextContentFromAnchor = trimTextContentFromAnchor;
  },
  null,
);
