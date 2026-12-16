// Mintlify prints "Last modified on <date>". The shop's standard wording is
// "Last updated <date>". Rewrite it on load and after each page change.
(function () {
  var FROM = /^Last modified on\b/;
  function fix() {
    var el = document.querySelector("#content + div");
    if (!el) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (FROM.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(FROM, "Last updated");
    }
  }
  function start() {
    fix();
    new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
