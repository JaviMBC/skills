// Run after the scene has settled. Coordinates are CSS pixels in the viewport.
export async function checkTargets(page, selector) {
  const report = await page.locator(selector).evaluateAll(nodes => nodes.map(node => {
    const {left, top, width, height} = node.getBoundingClientRect();
    const x = left + width/2, y = top + height/2;
    const hit = document.elementFromPoint(x,y);
    return {name:node.getAttribute("aria-label") || node.className, x,y,width,height,
      blocked:!node.contains(hit), by:hit?.closest("button")?.className || hit?.tagName};
  }));
  if (!report.length) throw Error("No matching controls: " + selector);
  const blocked = report.filter(item => item.blocked);
  if (blocked.length) throw Error(JSON.stringify(blocked));
  return report;
}
