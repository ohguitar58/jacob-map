var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,


            source: new ol.source.XYZ({
            attributions: ' &copy; OpenStreetMap contributors',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

/* Jacob's return route (approximate): dashed brown line, not interactive. */
var format_JacobRoute_2 = new ol.format.GeoJSON();
var features_JacobRoute_2 = format_JacobRoute_2.readFeatures(json_JacobRoute_2,
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JacobRoute_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JacobRoute_2.addFeatures(features_JacobRoute_2);
var style_JacobRoute_2 = function(feature, resolution) {
    var leg = feature.get('leg');
    var color = leg === '1' ? 'rgba(70,70,170,1.0)'
              : leg === '3' ? 'rgba(30,120,70,1.0)'
              : 'rgba(146,64,14,1.0)';
    var stroke = {
            color: color,
            width: 3.5,
            lineCap: 'round',
            lineJoin: 'round'
    };
    if (leg === '1') { stroke.lineDash = [10, 8]; }
    return new ol.style.Style({
        stroke: new ol.style.Stroke(stroke)
    });
};
var lyr_JacobRoute_2 = new ol.layer.Vector({
                declutter: false,
                source: jsonSource_JacobRoute_2,
                style: style_JacobRoute_2,
                interactive: false,
    title: '야곱의 여정 경로(대략적 추정) / Jacob\'s journey routes (approximate)'
});

/* Region and river labels (text only, no markers), not interactive. */
var format_JacobLabels_3 = new ol.format.GeoJSON();
var features_JacobLabels_3 = format_JacobLabels_3.readFeatures(json_JacobLabels_3,
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JacobLabels_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JacobLabels_3.addFeatures(features_JacobLabels_3);
var style_JacobLabels_3 = function(feature, resolution) {
    var kind = feature.get('label_kind');
    var isRiver = (kind === 'river');
    // Zoom-dependent: at the overview the river label has no room beside the
    // cluster labels, so it appears only once the user zooms in.
    if (isRiver && resolution > 300) {
        return null;
    }
    return new ol.style.Style({
        text: new ol.style.Text({
            font: (isRiver ? 'italic 14px' : '600 15px') + " 'Noto Sans CJK KR', sans-serif",
            text: String(feature.get('label_text') || ''),
            textBaseline: 'middle',
            textAlign: 'center',
            placement: 'point',
            maxAngle: 0,
            fill: new ol.style.Fill({
                color: isRiver ? 'rgba(30,100,190,1.0)' : 'rgba(120,72,40,1.0)'
            }),
            stroke: new ol.style.Stroke({color: '#ffffff', width: 3.2})
        })
    });
};
var lyr_JacobLabels_3 = new ol.layer.Vector({
                declutter: 'geo-labels',
                source: jsonSource_JacobLabels_3,
                style: style_JacobLabels_3,
                interactive: false,
    title: '지역·강 표시 / Region and river labels'
});

/* Jacob sites (interactive points with popups). */
var format_JacobSites_1 = new ol.format.GeoJSON();
var features_JacobSites_1 = format_JacobSites_1.readFeatures(json_JacobSites_1,
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JacobSites_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JacobSites_1.addFeatures(features_JacobSites_1);
var lyr_JacobSites_1 = new ol.layer.Vector({
                declutter: false,
                source: jsonSource_JacobSites_1,
                style: style_JacobSites_1,
                popuplayertitle: 'Jacob Sites / 야곱의 장소',
                interactive: true,
    title: 'Jacob Sites / 야곱의 장소<br />\
    <img src="styles/legend/JacobSites_1_0.png" /> Confirmed site / 확인된 장소<br />\
    <img src="styles/legend/JacobSites_1_1.png" /> Proposed site / 추정 장소<br />' });

/* Labels-only layer: shares the same source; declutters label text only, so
   point markers stay visible at every zoom while overlapping labels are
   dropped. Not in layersList; added to the map in resources/qgis2web.js after
   map creation, and excluded from popups. */
var lyr_JacobSites_1_labels = new ol.layer.Vector({
                declutter: true,
                source: jsonSource_JacobSites_1,
                style: style_JacobSites_1_labels,
                interactive: false
});

lyr_OpenStreetMap_0.setVisible(true);lyr_JacobSites_1.setVisible(true);lyr_JacobRoute_2.setVisible(true);lyr_JacobLabels_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_JacobLabels_3,lyr_JacobRoute_2,lyr_JacobSites_1];
lyr_JacobSites_1.set('fieldAliases', {'name': 'Site / 장소', 'description': 'Description / 설명', 'proposed_location': 'proposed_location', 'cluster_id': 'cluster_id', 'label_text': 'label_text', 'ta': 'ta', 'ox': 'ox', 'oy': 'oy', 'tier': 'tier', 'show_below': 'show_below', });
lyr_JacobSites_1.set('fieldImages', {'name': '', 'description': '', 'proposed_location': '', 'cluster_id': '', 'label_text': '', 'ta': '', 'ox': '', 'oy': '', 'tier': '', 'show_below': '', });
lyr_JacobSites_1.set('fieldLabels', {'name': 'header label - always visible', 'description': 'inline label - always visible', 'proposed_location': 'hidden field', 'cluster_id': 'hidden field', 'label_text': 'hidden field', 'ta': 'hidden field', 'ox': 'hidden field', 'oy': 'hidden field', 'tier': 'hidden field', 'show_below': 'hidden field', });
lyr_JacobSites_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});

/* Charted Territory (Esri) vector basemap, same as the hosea-map template.
   Public Esri-owned style item, loaded live and anonymously: no API key, no
   ArcGIS item created, no credit-metered storage. The "Powered by Esri"
   attribution line must stay visible (Esri's usage condition). */
var lyr_ChartedTerritory_0 = new ol.layer.VectorTile({
    'title': 'Charted Territory (Esri)',
    'opacity': 1.000000,
    declutter: true
});
fetch('https://www.arcgis.com/sharing/rest/content/items/1c365daf37a744fbad748b67aa69dac8/resources/styles/root.json')
    .then(function (r) { return r.json(); })
    .then(function (style) {
        Object.keys(style.sources || {}).forEach(function (k) {
            var src = style.sources[k];
            delete src.url; // Esri's TileJSON serves relative tile URLs; use the absolute template instead
            src.tiles = ['https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf'];
        });
        return olms.applyStyle(lyr_ChartedTerritory_0, style, 'esri');
    })
    .then(function () {
        var s = lyr_ChartedTerritory_0.getSource();
        if (s && s.setAttributions) {
            s.setAttributions('Powered by Esri &middot; &copy; Esri and its data providers');
        }
    });
lyr_ChartedTerritory_0.setVisible(true);
lyr_OpenStreetMap_0.setVisible(false);
layersList.unshift(lyr_ChartedTerritory_0);
