var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_parkings_moscow_db_1 = new ol.format.GeoJSON();
var features_parkings_moscow_db_1 = format_parkings_moscow_db_1.readFeatures(json_parkings_moscow_db_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parkings_moscow_db_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkings_moscow_db_1.addFeatures(features_parkings_moscow_db_1);
var lyr_parkings_moscow_db_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkings_moscow_db_1, 
                style: style_parkings_moscow_db_1,
                popuplayertitle: 'parkings_moscow_db',
                interactive: true,
    title: 'parkings_moscow_db<br />\
    <img src="styles/legend/parkings_moscow_db_1_0.png" /> BICYCLE<br />\
    <img src="styles/legend/parkings_moscow_db_1_1.png" /> VIRTUAL<br />' });
var format_parkings_Irina_2 = new ol.format.GeoJSON();
var features_parkings_Irina_2 = format_parkings_Irina_2.readFeatures(json_parkings_Irina_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parkings_Irina_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkings_Irina_2.addFeatures(features_parkings_Irina_2);
var lyr_parkings_Irina_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkings_Irina_2, 
                style: style_parkings_Irina_2,
                popuplayertitle: 'parkings_Irina',
                interactive: true,
    title: 'parkings_Irina<br />\
    <img src="styles/legend/parkings_Irina_2_0.png" /> <2<br />\
    <img src="styles/legend/parkings_Irina_2_1.png" /> 2 - 10<br />\
    <img src="styles/legend/parkings_Irina_2_2.png" /> 10 - 50<br />\
    <img src="styles/legend/parkings_Irina_2_3.png" /> >50<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_parkings_moscow_db_1.setVisible(true);lyr_parkings_Irina_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_parkings_moscow_db_1,lyr_parkings_Irina_2];
lyr_parkings_moscow_db_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'internal_id': 'internal_id', 'created_by': 'created_by', 'created_at': 'created_at', 'modified_by': 'modified_by', 'modified_at': 'modified_at', 'region_id': 'region_id', 'revision': 'revision', 'name': 'name', 'address': 'address', 'coordinate': 'coordinate', 'location_permission': 'location_permission', 'is_manual_changed': 'is_manual_changed', 'external_id': 'external_id', 'status': 'status', 'parking_radius': 'parking_radius', 'parking_partner_id': 'parking_partner_id', 'demand': 'demand', 'total_devices': 'total_devices', 'available_devices': 'available_devices', 'cell_id': 'cell_id', 'type': 'type', 'needs_verification': 'needs_verification', 'last_verification_date': 'last_verification_date', 'pos': 'pos', 'data': 'data', 'coordinate_geom': 'coordinate_geom', 'coordinate_4326_geom': 'coordinate_4326_geom', 'is_hotspot': 'is_hotspot', 'capacity': 'capacity', 'manager': 'manager', 'owner': 'owner', 'length': 'length', 'administrative_control': 'administrative_control', 'is_marked_up': 'is_marked_up', 'photo': 'photo', 'parking_qr_stand_id': 'parking_qr_stand_id', 'parking_promo_settings_id': 'parking_promo_settings_id', 'ix_int': 'ix_int', });
lyr_parkings_Irina_2.set('fieldAliases', {'fid': 'fid', 'address': 'address', 'lng': 'lng', 'lat': 'lat', 'amount': 'amount', 'parking_type': 'parking_type', 'tech': 'tech', 'id': 'id', 'name': 'name', 'address_2': 'address_2', 'status': 'status', 'type': 'type', 'owner': 'owner', 'distance': 'distance', 'LNG_1': 'LNG_1', 'LAT_1': 'LAT_1', 'distance_2': 'distance_2', });
lyr_parkings_moscow_db_1.set('fieldImages', {'fid': '', 'id': '', 'internal_id': '', 'created_by': '', 'created_at': '', 'modified_by': '', 'modified_at': '', 'region_id': '', 'revision': '', 'name': '', 'address': '', 'coordinate': '', 'location_permission': '', 'is_manual_changed': '', 'external_id': '', 'status': '', 'parking_radius': '', 'parking_partner_id': '', 'demand': '', 'total_devices': '', 'available_devices': '', 'cell_id': '', 'type': '', 'needs_verification': '', 'last_verification_date': '', 'pos': '', 'data': '', 'coordinate_geom': '', 'coordinate_4326_geom': '', 'is_hotspot': '', 'capacity': '', 'manager': '', 'owner': '', 'length': '', 'administrative_control': '', 'is_marked_up': '', 'photo': '', 'parking_qr_stand_id': '', 'parking_promo_settings_id': '', 'ix_int': '', });
lyr_parkings_Irina_2.set('fieldImages', {'fid': '', 'address': '', 'lng': '', 'lat': '', 'amount': '', 'parking_type': '', 'tech': '', 'id': '', 'name': '', 'address_2': '', 'status': '', 'type': '', 'owner': '', 'distance': '', 'LNG_1': '', 'LAT_1': '', 'distance_2': '', });
lyr_parkings_moscow_db_1.set('fieldLabels', {'fid': 'hidden field', 'id': 'inline label - visible with data', 'internal_id': 'hidden field', 'created_by': 'hidden field', 'created_at': 'hidden field', 'modified_by': 'hidden field', 'modified_at': 'hidden field', 'region_id': 'hidden field', 'revision': 'hidden field', 'name': 'hidden field', 'address': 'inline label - visible with data', 'coordinate': 'hidden field', 'location_permission': 'hidden field', 'is_manual_changed': 'hidden field', 'external_id': 'hidden field', 'status': 'hidden field', 'parking_radius': 'hidden field', 'parking_partner_id': 'hidden field', 'demand': 'hidden field', 'total_devices': 'hidden field', 'available_devices': 'hidden field', 'cell_id': 'hidden field', 'type': 'inline label - visible with data', 'needs_verification': 'hidden field', 'last_verification_date': 'hidden field', 'pos': 'hidden field', 'data': 'hidden field', 'coordinate_geom': 'hidden field', 'coordinate_4326_geom': 'hidden field', 'is_hotspot': 'hidden field', 'capacity': 'hidden field', 'manager': 'hidden field', 'owner': 'hidden field', 'length': 'hidden field', 'administrative_control': 'hidden field', 'is_marked_up': 'hidden field', 'photo': 'hidden field', 'parking_qr_stand_id': 'hidden field', 'parking_promo_settings_id': 'hidden field', 'ix_int': 'hidden field', });
lyr_parkings_Irina_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'address': 'hidden field', 'lng': 'hidden field', 'lat': 'hidden field', 'amount': 'hidden field', 'parking_type': 'hidden field', 'tech': 'hidden field', 'id': 'hidden field', 'name': 'hidden field', 'address_2': 'hidden field', 'status': 'hidden field', 'type': 'hidden field', 'owner': 'hidden field', 'distance': 'hidden field', 'LNG_1': 'hidden field', 'LAT_1': 'hidden field', 'distance_2': 'hidden field', });
lyr_parkings_Irina_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});