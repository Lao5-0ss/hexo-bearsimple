/**
 * Sets up Justified Gallery.
 */
if (!!$.prototype.justifiedGallery) {
  var options = {
    rowHeight: 140,
    margins: 4,
    lastRow: "justify"
  };
  $(".article-gallery").justifiedGallery(options);
}

$(document).ready(function() {
  $("#header #nav .icon a").on("click", function(event) {
    event.preventDefault();
    var list = $(this).closest("ul").toggleClass("responsive");
    $(this).attr("aria-expanded", list.hasClass("responsive"));
  });

  var tools = $("#post-tools");
  if (!tools.length) return;

  var buttons = tools.find("button[aria-controls]");
  function closePanels() {
    buttons.attr("aria-expanded", "false");
    tools.find(".post-panel").removeClass("is-open");
  }

  buttons.on("click", function() {
    var open = this.getAttribute("aria-expanded") === "true";
    closePanels();
    if (!open) {
      this.setAttribute("aria-expanded", "true");
      $("#" + this.getAttribute("aria-controls")).addClass("is-open");
    }
  });
  tools.on("click", "a", closePanels);

  var lastScrollTop = window.scrollY;
  $(window).on("pageshow", function() {
    lastScrollTop = window.scrollY;
    tools.removeClass("is-hidden");
  });

  // Only the bottom toolbar auto-hides. Keep it visible near the top.
  $(window).on("scroll", function() {
    var top = window.scrollY;
    tools.toggleClass("is-hidden", top > 100 && top > lastScrollTop);
    lastScrollTop = top;
    closePanels();
  });
});
