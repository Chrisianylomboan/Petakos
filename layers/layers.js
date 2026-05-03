var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_data_kos_1 = new ol.format.GeoJSON();
var features_data_kos_1 = format_data_kos_1.readFeatures(json_data_kos_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_data_kos_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_data_kos_1.addFeatures(features_data_kos_1);
var lyr_data_kos_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_data_kos_1, 
                style: style_data_kos_1,
                popuplayertitle: 'data_kos',
                interactive: true,
                title: '<img src="styles/legend/data_kos_1.png" /> data_kos'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_data_kos_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_data_kos_1];
lyr_data_kos_1.set('fieldAliases', {'id': 'id', 'nama_kos': 'nama_kos', 'alamat': 'alamat', 'harga_sewa': 'harga_sewa', 'fasilitas': 'fasilitas', 'no_kontak': 'no_kontak', 'tipe_kos': 'tipe_kos', 'kapasitas': 'kapasitas', });
lyr_data_kos_1.set('fieldImages', {'id': 'TextEdit', 'nama_kos': 'TextEdit', 'alamat': 'TextEdit', 'harga_sewa': 'TextEdit', 'fasilitas': 'TextEdit', 'no_kontak': 'TextEdit', 'tipe_kos': 'TextEdit', 'kapasitas': 'TextEdit', });
lyr_data_kos_1.set('fieldLabels', {'id': 'header label - visible with data', 'nama_kos': 'header label - always visible', 'alamat': 'inline label - visible with data', 'harga_sewa': 'inline label - visible with data', 'fasilitas': 'inline label - visible with data', 'no_kontak': 'inline label - visible with data', 'tipe_kos': 'inline label - visible with data', 'kapasitas': 'inline label - visible with data', });
lyr_data_kos_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});