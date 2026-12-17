var size = 0;
var placement = 'point';
/* withText: false = marker-only style used by the marker layer (points always
   render); true = text included, used only by the labels-only companion layer,
   which declutters colliding labels. */
function categories_JacobSites_1(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat, withText) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    var textStyle = withText ? createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat) : null;
    switch(valueStr) {
        case 'false':
            return [ new ol.style.Style({
        image: new ol.style.Circle({radius: 10.0 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(255,255,255,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 1.71}), fill: new ol.style.Fill({color: 'rgba(37,99,235,1.0)'})}),
        text: textStyle
    })];
			break;

        case 'true':
            return [ new ol.style.Style({
        image: new ol.style.Circle({radius: 12.0 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(30,64,175,1.0)', lineDash: [6, 6], lineCap: 'butt', lineJoin: 'miter', width: 3.04}), fill: new ol.style.Fill({color: 'rgba(191,219,254,1.0)'})}),
        text: textStyle
    })];
			break;
    }};

function labelParams_JacobSites_1(feature) {
    var labelText = "";
    var value = feature.get("proposed_location");
    var labelFont = "14px 'Noto Sans CJK KR', sans-serif";
    var labelFill = "#172033";
    var bufferColor = "#ffffff";
    var bufferWidth = 3.2;
    var textAlign = feature.get("ta") || 'center';
    var offsetX = feature.get("ox") || 0;
    var offsetY = feature.get("oy") || 30;
    var overflow = false;
    var repeat = 0;
    return {labelText, labelFont, labelFill, bufferColor, bufferWidth,
            textAlign, offsetX, offsetY, overflow, repeat};
};

var style_JacobSites_1 = function(feature, resolution){
    var p = labelParams_JacobSites_1(feature);
    return categories_JacobSites_1(feature, feature.get("proposed_location"), size, resolution,
        feature.get("label_text"), p.labelFont, p.labelFill, p.bufferColor, p.bufferWidth,
        placement, p.textAlign, p.offsetX, p.offsetY, p.overflow, p.repeat, false);
};

/* Zoom-dependent labels:
   - Tier 2 sites (Peniel, Succoth, Ephrath/Bethlehem) hide their labels at
     low zoom, each below its own show_below resolution, so the default
     overview stays readable; pins remain visible at every zoom.
   - At low zoom (resolution > 250 m/px), the twin tells of Mahanaim and
     Peniel are only a few px apart, so Mahanaim shows one grouped label
     ("Mahanaim·Peniel") and Peniel shows no label of its own. The grouped
     label names two distinct proposed sites; each site keeps its own pin,
     popup and coordinates.
   - At higher zoom both sites show their own labels beside their own pins. */
var style_JacobSites_1_labels = function(feature, resolution){
    var p = labelParams_JacobSites_1(feature);
    var cid = feature.get("cluster_id");
    var lt = feature.get("label_text");
    var ox = p.offsetX, oy = p.offsetY, ta = p.textAlign;
    if (feature.get("tier") === "2" && resolution > (feature.get("show_below") || 320)) {
        lt = null;
    }
    if (resolution > 250) {
        if (cid === "peniel") {
            lt = null;
        } else if (cid === "mahanaim") {
            lt = "마하나임·브니엘\nMahanaim·Peniel\n(추정 proposed)";
            ta = 'center'; ox = 44; oy = 46;
        }
    }
    var base = categories_JacobSites_1(feature, feature.get("proposed_location"), size, resolution,
        lt, p.labelFont, p.labelFill, p.bufferColor, p.bufferWidth,
        placement, ta, ox, oy, p.overflow, p.repeat, true) || [];
    return base.map(function(s){
        return new ol.style.Style({text: s.getText()});
    });
};
