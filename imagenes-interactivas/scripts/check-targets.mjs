// Run after the scene has settled. Coordinates are CSS pixels in the viewport.
export async function checkTargets(page, selector, {expected, strictEdges=false}={}) {
  const report = await page.locator(selector).evaluateAll(nodes => nodes.map(node => {
    const {left, top, width, height} = node.getBoundingClientRect();
    const x = left + width/2, y = top + height/2;
    const hit = document.elementFromPoint(x,y);
    const edges = [[.2,.5],[.8,.5],[.5,.2],[.5,.8]];
    const missed = edges.filter(([dx,dy])=>!node.contains(document.elementFromPoint(left+width*dx,top+height*dy)));
    return {missed,name:node.getAttribute("aria-label") || node.className, x,y,width,height,
      blocked:!node.contains(hit), by:hit?.closest("button")?.className || hit?.tagName};
  }));
  if (!report.length) throw Error("No matching controls: " + selector);
  if (expected !== undefined && report.length !== expected) throw Error("Expected " + expected + " targets, found " + report.length);
  const blocked = report.filter(item => item.blocked || (strictEdges && item.missed.length));
  if (blocked.length) throw Error(JSON.stringify(blocked));
  return report;
}
