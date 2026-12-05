__d(
  "LexicalText.dev",
  ["Lexical"],
  function $module_LexicalText_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function $rootTextContent() {
      var root = require("Lexical").$getRoot();
      return root.getTextContent();
    }

    function $isRootTextContentEmpty(isEditorComposing, trim) {
      if (trim === void 0) {
        trim = true;
      }
      if (isEditorComposing) {
        return false;
      }
      var text = $rootTextContent();
      if (trim) {
        text = text.trim();
      }
      return text === "";
    }

    function $isRootTextContentEmptyCurry(isEditorComposing, trim) {
      return function () {
        return $isRootTextContentEmpty(isEditorComposing, trim);
      };
    }

    function $canShowPlaceholder(isComposing) {
      if (!$isRootTextContentEmpty(isComposing, false)) {
        return false;
      }
      var root = require("Lexical").$getRoot();
      var children = root.getChildren();
      var childrenLength = children.length;
      if (childrenLength > 1) {
        return false;
      }
      for (var i = 0; i < childrenLength; i++) {
        var topBlock = children[i];
        if (require("Lexical").$isDecoratorNode(topBlock)) {
          return false;
        }
        if (require("Lexical").$isElementNode(topBlock)) {
          if (!require("Lexical").$isParagraphNode(topBlock)) {
            return false;
          }
          if (topBlock.__indent !== 0) {
            return false;
          }
          var topBlockChildren = topBlock.getChildren();
          var topBlockChildrenLength = topBlockChildren.length;
          for (var s = 0; s < topBlockChildrenLength; s++) {
            var child = topBlockChildren[s];
            if (!require("Lexical").$isTextNode(child)) {
              return false;
            }
          }
        }
      }
      return true;
    }

    function $canShowPlaceholderCurry(isEditorComposing) {
      return function () {
        return $canShowPlaceholder(isEditorComposing);
      };
    }

    function $findTextIntersectionFromCharacters(root, targetCharacters) {
      var node = root.getFirstChild();
      var currentCharacters = 0;
      mainLoop: while (node !== null) {
        if (require("Lexical").$isElementNode(node)) {
          var child = node.getFirstChild();
          if (child !== null) {
            node = child;
            continue;
          }
        } else if (require("Lexical").$isTextNode(node)) {
          var characters = node.getTextContentSize();
          if (currentCharacters + characters > targetCharacters) {
            return {
              node: node,
              offset: targetCharacters - currentCharacters,
            };
          }
          currentCharacters += characters;
        }
        var sibling = node.getNextSibling();
        if (sibling !== null) {
          node = sibling;
          continue;
        }
        var parent = node.getParent();
        while (parent !== null) {
          var parentSibling = parent.getNextSibling();
          if (parentSibling !== null) {
            node = parentSibling;
            continue mainLoop;
          }
          parent = parent.getParent();
        }
        break;
      }
      return null;
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var MAX_MATCHES_PASSED = 8;

    var MAX_TURNED_INTO_TEXT = 2;

    function $carryNodeState(from, to) {
      var fromState = from.getLatest().__state;
      if (fromState === undefined || fromState.size === 0) {
        return;
      }
      var held = new Set();
      var toState = to.getLatest().__state;
      if (toState !== undefined) {
        var _toState$getInternalS = toState.getInternalState(),
          heldUnknown = _toState$getInternalS[0],
          heldKnown = _toState$getInternalS[1];
        for (var key in heldUnknown) {
          held.add(key);
        }
        for (var stateConfig of heldKnown.keys()) {
          held.add(stateConfig.key);
        }
      }
      var _fromState$getInterna = fromState.getInternalState(),
        unknown = _fromState$getInterna[0],
        known = _fromState$getInterna[1];
      var state;
      var $state = function $state() {
        return state || (state = require("Lexical").$getWritableNodeState(to));
      };
      for (var _ref2 of known) {
        var _stateConfig = _ref2[0];
        var value = _ref2[1];
        {
          var _key = _stateConfig.key;
          if (held.has(_key)) {
            continue;
          }
          held.add(_key);
          if (_stateConfig.isEqual(value, _stateConfig.defaultValue)) {
            continue;
          }
          var writable = $state();
          var own = writable.sharedNodeState.sharedConfigMap.get(_key);
          if (own === undefined || own === _stateConfig) {
            writable.updateFromKnown(_stateConfig, value);
          } else {
            writable.updateFromUnknown(_key, _stateConfig.unparse(value));
          }
        }
      }
      if (unknown !== undefined) {
        for (var _ref4 of Object.entries(unknown)) {
          var _key2 = _ref4[0];
          var _value = _ref4[1];
          if (!held.has(_key2)) {
            $state().updateFromUnknown(_key2, _value);
          }
        }
      }
    }

    function readStateValue(state, stateConfig) {
      if (state === undefined) {
        return stateConfig.defaultValue;
      }
      var _state$getInternalSta = state.getInternalState(),
        unknown = _state$getInternalSta[0],
        known = _state$getInternalSta[1];
      if (known.has(stateConfig)) {
        return known.get(stateConfig);
      }
      if (unknown !== undefined && stateConfig.key in unknown) {
        return stateConfig.parse(unknown[stateConfig.key]);
      }
      return stateConfig.defaultValue;
    }

    function haveEquivalentNodeState(a, b) {
      var stateA = a.getLatest().__state;
      var stateB = b.getLatest().__state;
      if (stateA === stateB) {
        return true;
      }
      var keys = new Set();
      var hasUnequalKnown = function hasUnequalKnown(source, other) {
        if (source !== undefined) {
          for (var _ref6 of source.getInternalState()[1]) {
            var stateConfig = _ref6[0];
            var value = _ref6[1];
            if (keys.has(stateConfig.key)) {
              continue;
            }
            keys.add(stateConfig.key);
            var otherValue = readStateValue(other, stateConfig);
            if (
              otherValue !== value &&
              !stateConfig.isEqual(otherValue, value)
            ) {
              return true;
            }
          }
        }
        return false;
      };
      var hasUnequalUnknown = function hasUnequalUnknown(source, other) {
        var unknown = source === undefined ? undefined : source.unknownState;
        var otherUnknown = other === undefined ? undefined : other.unknownState;
        if (unknown !== undefined) {
          for (var _ref8 of Object.entries(unknown)) {
            var key = _ref8[0];
            var value = _ref8[1];
            if (keys.has(key)) {
              continue;
            }
            keys.add(key);
            if (
              value !==
              (otherUnknown === undefined ? undefined : otherUnknown[key])
            ) {
              return true;
            }
          }
        }
        return false;
      };
      return !(
        hasUnequalKnown(stateA, stateB) ||
        hasUnequalKnown(stateB, stateA) ||
        hasUnequalUnknown(stateA, stateB) ||
        hasUnequalUnknown(stateB, stateA)
      );
    }

    function $wouldMerge(a, b) {
      return (
        a.getFormat() === b.getFormat() &&
        a.getStyle() === b.getStyle() &&
        a.getDetail() === b.getDetail() &&
        haveEquivalentNodeState(a, b)
      );
    }

    function $moveSelectionIntoEntity(node, entity, count) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return;
      }
      var key = node.getKey();
      var entitySize = entity.getTextContentSize();
      for (var point of [selection.anchor, selection.focus]) {
        if (point.key === key && point.type === "text") {
          if (point.offset <= count) {
            point.set(entity.getKey(), entitySize + point.offset, "text");
          } else {
            point.set(key, point.offset - count, "text");
          }
        }
      }
    }

    var splitOffInUpdate = new WeakMap();

    var demotedInUpdate = new WeakMap();
    function $demotedParents(editor) {
      var editorState =
        require("Lexical").INTERNAL_getActiveEditorState() ||
        editor.getEditorState();
      var keys = demotedInUpdate.get(editorState);
      if (keys === undefined) {
        keys = new Set();
        demotedInUpdate.set(editorState, keys);
      }
      return keys;
    }

    function $isInsertedText(editor, node, text, start, end) {
      var prev = editor.getEditorState()._nodeMap.get(node.getKey());
      if (!require("Lexical").$isTextNode(prev)) {
        return false;
      }
      var parent = node.getParent();
      if (parent !== null && $demotedParents(editor).has(parent.getKey())) {
        return false;
      }

      var prevText = prev.__text;
      var max = Math.min(prevText.length, text.length);
      var prefix = 0;
      while (prefix < max && prevText[prefix] === text[prefix]) {
        prefix++;
      }
      var suffix = 0;
      while (
        suffix < max - prefix &&
        prevText[prevText.length - 1 - suffix] ===
          text[text.length - 1 - suffix]
      ) {
        suffix++;
      }
      return start >= prefix && end <= text.length - suffix && end > start;
    }
    function $splitOff(editor) {
      var editorState =
        require("Lexical").INTERNAL_getActiveEditorState() ||
        editor.getEditorState();
      var keys = splitOffInUpdate.get(editorState);
      if (keys === undefined) {
        keys = new Set();
        splitOffInUpdate.set(editorState, keys);
      }
      return keys;
    }

    function registerLexicalTextEntity(
      editor,
      getMatch,
      targetNode,
      createNode,
    ) {
      var isTargetNode = function isTargetNode(node) {
        return node instanceof targetNode;
      };
      var $replaceWithSimpleText = function $replaceWithSimpleText(node) {
        var parent = node.getParent();
        if (parent !== null) {
          $demotedParents(editor).add(parent.getKey());
        }
        var textNode = require("Lexical")
          .$createTextNode(node.getTextContent())
          .setFormat(node.getFormat())
          .setStyle(node.getStyle())
          .setDetail(node.getDetail());
        $carryNodeState(node, textNode);
        node.replace(textNode);

        require("Lexical").INTERNAL_$recordTextRetype(node, textNode);
      };

      var markedInUpdate = new WeakMap();

      var turnedIntoTextInUpdate = new WeakMap();

      var $wasTurnedIntoText = function $wasTurnedIntoText(entity, why) {
        if (why === void 0) {
          why = "";
        }

        var before = entity.getPreviousSibling();
        var entitiesBefore = 0;
        while (
          require("Lexical").$isTextNode(before) &&
          before.isTextEntity()
        ) {
          entitiesBefore += before.getTextContentSize();
          before = before.getPreviousSibling();
        }
        var at =
          (before === null ? "" : before.getKey()) + "+" + entitiesBefore;
        var parent = entity.getParent();
        var id =
          "" +
          why +
          (parent === null ? "" : parent.getKey()) +
          ":" +
          at +
          ":" +
          entity.getTextContent();
        var updateState =
          require("Lexical").INTERNAL_getActiveEditorState() ||
          editor.getEditorState();
        var turned = turnedIntoTextInUpdate.get(updateState);
        if (turned === undefined) {
          turned = new Map();
          turnedIntoTextInUpdate.set(updateState, turned);
        }
        var count = turned.get(id) || 0;
        if (count >= MAX_TURNED_INTO_TEXT) {
          return true;
        }
        turned.set(id, count + 1);
        return false;
      };
      var getMode = function getMode(node) {
        return node.getLatest().__mode;
      };

      var getFirstMatchAfter = function getFirstMatchAfter(text, textAfter) {
        var combinedText = text + textAfter;
        var offset = 0;
        for (var i = 0; i < MAX_MATCHES_PASSED; i++) {
          var match = getMatch(combinedText.slice(offset));
          if (match === null) {
            return false;
          }
          var start = offset + match.start;
          var end = offset + match.end;
          if (end <= start) {
            return null;
          }
          if (end >= text.length) {
            return start === text.length;
          }
          offset = end;
        }
        return null;
      };

      var isNextTextEntity = function isNextTextEntity(node) {
        var after = node.getNextSibling();
        return require("Lexical").$isTextNode(after) && after.isTextEntity();
      };

      var isTextAfterOutsideSource = function isTextAfterOutsideSource(entity) {
        var after = entity.getNextSibling();
        return (
          require("Lexical").$isTextNode(after) &&
          !(
            after.isSimpleText() &&
            !isTargetNode(after) &&
            after.getFormat() === entity.getFormat() &&
            after.getStyle() === entity.getStyle() &&
            after.getDetail() === entity.getDetail()
          )
        );
      };

      var isEntityAfter = function isEntityAfter(textBefore, entity, ifUnsure) {
        var holds = function holds(result) {
          return result === null ? ifUnsure : result;
        };
        var entityText = entity.getTextContent();
        var after = entity.getNextSibling();
        if (!require("Lexical").$isTextNode(after)) {
          return holds(getFirstMatchAfter(textBefore, entityText));
        }
        var isSuffix = !isTextAfterOutsideSource(entity);
        var withAfter = getFirstMatchAfter(
          textBefore,
          entityText + after.getTextContent(),
        );
        if (isSuffix) {
          return holds(withAfter);
        }
        return (
          holds(withAfter) && holds(getFirstMatchAfter(textBefore, entityText))
        );
      };

      var $checkNextSibling = function $checkNextSibling(node, text) {
        var nextSibling = node.getNextSibling();
        if (isTargetNode(nextSibling)) {
          var entityText = nextSibling.getTextContent();
          var entityMatch = getMatch(entityText);
          if (
            entityMatch === null ||
            entityMatch.start !== 0 ||
            entityMatch.end !== entityText.length
          ) {
            return;
          }
          if (!isEntityAfter(text, nextSibling, true)) {
            $replaceWithSimpleText(nextSibling);
          }
        }
      };
      var $textNodeTransform = function $textNodeTransform(node) {
        if (!node.isSimpleText()) {
          return;
        }

        var splitOff = $splitOff(editor).has(node.getKey())
          ? $splitOff(editor)
          : null;
        var prevSibling = node.getPreviousSibling();
        var text = node.getTextContent();
        var nodeText = text;
        var currentNode = node;
        var match;

        var firstMatch = null;
        if (require("Lexical").$isTextNode(prevSibling)) {
          var previousText = prevSibling.getTextContent();
          var combinedText = previousText + text;
          var prevMatch = getMatch(combinedText);
          firstMatch = prevMatch;
          if (isTargetNode(prevSibling)) {
            if (
              prevMatch === null ||
              (getMode(prevSibling) !== 0 &&
                !(
                  prevMatch.start === 0 &&
                  prevMatch.end >= previousText.length &&
                  $wasTurnedIntoText(prevSibling)
                ))
            ) {
              $replaceWithSimpleText(prevSibling);
              return;
            } else {
              var diff = prevMatch.end - previousText.length;

              var grows = diff > 0;
              var textBefore = prevSibling.getPreviousSibling();
              if (grows && require("Lexical").$isTextNode(textBefore)) {
                if (textBefore.isTextEntity()) {
                  grows = false;
                } else if (textBefore.isSimpleText()) {
                  var before = textBefore.getTextContent();
                  if (!isEntityAfter(before, prevSibling, true)) {
                    $replaceWithSimpleText(prevSibling);
                    return;
                  }
                  if (!isEntityAfter(before, prevSibling, false)) {
                    grows = false;
                  }
                }
              }
              if (
                grows &&
                (getMode(prevSibling) === 0 || $wouldMerge(prevSibling, node))
              ) {
                var concatText = text.slice(0, diff);
                var newTextContent = previousText + concatText;
                if (getMode(prevSibling) === 0) {
                  prevSibling.select();
                } else {
                  $moveSelectionIntoEntity(node, prevSibling, diff);
                }

                var entityNode = prevSibling;
                require("Lexical").INTERNAL_$recordTextMove(
                  node,
                  entityNode,
                  diff,
                  function () {
                    entityNode.setTextContent(newTextContent);
                    if (diff === text.length) {
                      node.remove();
                    } else {
                      var remainingText = text.slice(diff);
                      node.setTextContent(remainingText);
                    }
                  },
                );
                return;
              }
            }
          } else if (
            prevMatch === null ||
            prevMatch.start < previousText.length
          ) {
            $checkNextSibling(node, text);
            return;
          }
        }
        var prevMatchLengthToSkip = 0;
        while (true) {
          var remainingText = text;
          match = getMatch(remainingText);
          var nextText = match === null ? "" : remainingText.slice(match.end);
          text = nextText;
          if (nextText === "") {
            var nextSibling = currentNode.getNextSibling();
            if (require("Lexical").$isTextNode(nextSibling)) {
              var _combinedText = remainingText + nextSibling.getTextContent();
              var nextMatch = getMatch(_combinedText);
              if (nextMatch === null) {
                if (isTargetNode(nextSibling)) {
                  if (!isEntityAfter(remainingText, nextSibling, false)) {
                    $replaceWithSimpleText(nextSibling);
                  }
                } else {
                  nextSibling.markDirty();
                }
                return;
              } else if (match === null || nextMatch.start !== match.start) {
                return;
              }
            }
          }
          if (match === null) {
            return;
          }
          if (
            match.start === 0 &&
            require("Lexical").$isTextNode(prevSibling) &&
            (prevSibling.isTextEntity() ||
              (prevSibling.isSimpleText() &&
                match.end > 0 &&
                (prevMatchLengthToSkip > 0 ||
                  (getMatch(
                    prevSibling.getTextContent() +
                      remainingText.slice(0, match.end),
                  ) === null &&
                    !(
                      firstMatch !== null &&
                      firstMatch.start === prevSibling.getTextContentSize() &&
                      firstMatch.end ===
                        prevSibling.getTextContentSize() + match.end
                    )))))
          ) {
            prevMatchLengthToSkip += match.end;
            continue;
          }

          var base = nodeText.length - currentNode.getTextContentSize();
          var _ref9 =
              match.start === 0
                ? [base, base + match.end]
                : [
                    base + match.start + prevMatchLengthToSkip,
                    base + match.end + prevMatchLengthToSkip,
                  ],
            matchStart = _ref9[0],
            matchEnd = _ref9[1];
          var nodeToReplace = void 0;
          if (match.start === 0) {
            var _currentNode$splitTex = currentNode.splitText(match.end);
            nodeToReplace = _currentNode$splitTex[0];
            currentNode = _currentNode$splitTex[1];
          } else {
            var _currentNode$splitTex2 = currentNode.splitText(
              match.start + prevMatchLengthToSkip,
              match.end + prevMatchLengthToSkip,
            );
            nodeToReplace = _currentNode$splitTex2[1];
            currentNode = _currentNode$splitTex2[2];
          }
          if (splitOff !== null && currentNode !== undefined) {
            splitOff.add(currentNode.getKey());
          }
          if (!(nodeToReplace !== undefined)) {
            formatDevErrorMessage(
              "nodeToReplace" +
                " should not be undefined. You may want to check splitOffsets passed to the splitText.",
            );
          }
          var replacementNode = createNode(nodeToReplace);
          replacementNode
            .setFormat(nodeToReplace.getFormat())
            .setStyle(nodeToReplace.getStyle())
            .setDetail(nodeToReplace.getDetail());
          if (
            splitOff === null &&
            !$isInsertedText(editor, node, nodeText, matchStart, matchEnd)
          ) {
            $carryNodeState(nodeToReplace, replacementNode);
          }
          nodeToReplace.replace(replacementNode);

          require("Lexical").INTERNAL_$recordTextRetype(
            nodeToReplace,
            replacementNode,
          );
          if (currentNode == null) {
            return;
          }
          prevMatchLengthToSkip = 0;
          prevSibling = replacementNode;
        }
      };
      var $reverseNodeTransform = function $reverseNodeTransform(node) {
        var text = node.getTextContent();
        var match = getMatch(text);
        if (match === null || match.start !== 0) {
          $replaceWithSimpleText(node);
          return;
        }
        if (text.length > match.end) {
          var _node$splitText = node.splitText(match.end),
            rest = _node$splitText[1];
          if (rest !== undefined) {
            $splitOff(editor).add(rest.getKey());
          }
          return;
        }
        var prevSibling = node.getPreviousSibling();
        if (
          require("Lexical").$isTextNode(prevSibling) &&
          prevSibling.isSimpleText() &&
          !isNextTextEntity(node) &&
          !isEntityAfter(prevSibling.getTextContent(), node, true)
        ) {
          var updateState =
            require("Lexical").INTERNAL_getActiveEditorState() ||
            editor.getEditorState();
          var marked = markedInUpdate.get(updateState);
          if (marked === undefined) {
            marked = new Set();
            markedInUpdate.set(updateState, marked);
          }
          if (!marked.has(prevSibling.getKey())) {
            marked.add(prevSibling.getKey());
            prevSibling.markDirty();
          }
        }

        if (
          require("Lexical").$isTextNode(prevSibling) &&
          prevSibling.isTextEntity() &&
          !$wasTurnedIntoText(node, "adjacent:")
        ) {
          $replaceWithSimpleText(prevSibling);
          $replaceWithSimpleText(node);
        }
        var nextSibling = node.getNextSibling();
        if (
          require("Lexical").$isTextNode(nextSibling) &&
          nextSibling.isTextEntity() &&
          (!isTargetNode(node) || !$wasTurnedIntoText(node, "adjacent:"))
        ) {
          $replaceWithSimpleText(nextSibling);
          if (isTargetNode(node)) {
            $replaceWithSimpleText(node);
          }
        }
      };
      var removePlainTextTransform = editor.registerNodeTransform(
        require("Lexical").TextNode,
        $textNodeTransform,
      );
      var removeReverseNodeTransform = editor.registerNodeTransform(
        targetNode,
        $reverseNodeTransform,
      );
      return [removePlainTextTransform, removeReverseNodeTransform];
    }

    exports.$canShowPlaceholder = $canShowPlaceholder;
    exports.$canShowPlaceholderCurry = $canShowPlaceholderCurry;
    exports.$findTextIntersectionFromCharacters =
      $findTextIntersectionFromCharacters;
    exports.$isRootTextContentEmpty = $isRootTextContentEmpty;
    exports.$isRootTextContentEmptyCurry = $isRootTextContentEmptyCurry;
    exports.$rootTextContent = $rootTextContent;
    exports.registerLexicalTextEntity = registerLexicalTextEntity;
  },
  null,
);
