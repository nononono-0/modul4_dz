function enableTooltips() {
  var globalTooltipElement = document.createElement("div");
  globalTooltipElement.style.cssText =
    "position:fixed;z-index:9999;max-width:420px;padding:10px 12px;border:1px solid #111;background:#fff;color:#111;pointer-events:none;display:none;";
  document.body.appendChild(globalTooltipElement);

  var internalHintElementsList = document.querySelectorAll(".hint");

  internalHintElementsList.forEach(function (currentHintNode) {
    var standardTitleText = currentHintNode.getAttribute("title") || "";
    currentHintNode.setAttribute("data-tip", standardTitleText);
    currentHintNode.removeAttribute("title");

    currentHintNode.addEventListener("mouseenter", function () {
      var tooltipContentString = currentHintNode.getAttribute("data-tip") || "";
      if (!tooltipContentString) return;

      globalTooltipElement.textContent = tooltipContentString;
      globalTooltipElement.style.display = "block";

      var boundBoxProperties = currentHintNode.getBoundingClientRect();
      var standardLayoutGap = 10;
      var edgePaddingDistance = 10;

      var calculatedCoordinateX = boundBoxProperties.left;
      var calculatedCoordinateY = boundBoxProperties.bottom + standardLayoutGap;

      var dynamicWidthValue = globalTooltipElement.offsetWidth;
      var dynamicHeightValue = globalTooltipElement.offsetHeight;

      if (calculatedCoordinateX + dynamicWidthValue + edgePaddingDistance > window.innerWidth) {
        calculatedCoordinateX = window.innerWidth - dynamicWidthValue - edgePaddingDistance;
      }
      if (calculatedCoordinateX < edgePaddingDistance) {
        calculatedCoordinateX = edgePaddingDistance;
      }

      if (calculatedCoordinateY + dynamicHeightValue + edgePaddingDistance > window.innerHeight) {
        calculatedCoordinateY = boundBoxProperties.top - dynamicHeightValue - standardLayoutGap;
      }
      if (calculatedCoordinateY < edgePaddingDistance) {
        calculatedCoordinateY = edgePaddingDistance;
      }

      globalTooltipElement.style.left = Math.round(calculatedCoordinateX) + "px";
      globalTooltipElement.style.top = Math.round(calculatedCoordinateY) + "px";
    });

    currentHintNode.addEventListener("mouseleave", function () {
      globalTooltipElement.style.display = "none";
    });
  });
}

window.enableTooltips = enableTooltips;