ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([87.284971, 22.300490, 87.338713, 22.327709]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ARCHITECTUREDEPT_1 = new ol.format.GeoJSON();
var features_ARCHITECTUREDEPT_1 = format_ARCHITECTUREDEPT_1.readFeatures(json_ARCHITECTUREDEPT_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ARCHITECTUREDEPT_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARCHITECTUREDEPT_1.addFeatures(features_ARCHITECTUREDEPT_1);
var lyr_ARCHITECTUREDEPT_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARCHITECTUREDEPT_1, 
                style: style_ARCHITECTUREDEPT_1,
                popuplayertitle: 'ARCHITECTURE DEPT.',
                interactive: true,
                title: '<img src="styles/legend/ARCHITECTUREDEPT_1.png" /> ARCHITECTURE DEPT.'
            });
var format_AUDITORIUM_2 = new ol.format.GeoJSON();
var features_AUDITORIUM_2 = format_AUDITORIUM_2.readFeatures(json_AUDITORIUM_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_AUDITORIUM_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AUDITORIUM_2.addFeatures(features_AUDITORIUM_2);
var lyr_AUDITORIUM_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AUDITORIUM_2, 
                style: style_AUDITORIUM_2,
                popuplayertitle: 'AUDITORIUM',
                interactive: true,
                title: '<img src="styles/legend/AUDITORIUM_2.png" /> AUDITORIUM'
            });
var format_CHEMISTRYDEPT_3 = new ol.format.GeoJSON();
var features_CHEMISTRYDEPT_3 = format_CHEMISTRYDEPT_3.readFeatures(json_CHEMISTRYDEPT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_CHEMISTRYDEPT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CHEMISTRYDEPT_3.addFeatures(features_CHEMISTRYDEPT_3);
var lyr_CHEMISTRYDEPT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CHEMISTRYDEPT_3, 
                style: style_CHEMISTRYDEPT_3,
                popuplayertitle: 'CHEMISTRY DEPT.',
                interactive: true,
                title: '<img src="styles/legend/CHEMISTRYDEPT_3.png" /> CHEMISTRY DEPT.'
            });
var format_CIVILENGINEERINGDEPT_4 = new ol.format.GeoJSON();
var features_CIVILENGINEERINGDEPT_4 = format_CIVILENGINEERINGDEPT_4.readFeatures(json_CIVILENGINEERINGDEPT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_CIVILENGINEERINGDEPT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CIVILENGINEERINGDEPT_4.addFeatures(features_CIVILENGINEERINGDEPT_4);
var lyr_CIVILENGINEERINGDEPT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CIVILENGINEERINGDEPT_4, 
                style: style_CIVILENGINEERINGDEPT_4,
                popuplayertitle: 'CIVIL ENGINEERING DEPT.',
                interactive: true,
                title: '<img src="styles/legend/CIVILENGINEERINGDEPT_4.png" /> CIVIL ENGINEERING DEPT.'
            });
var format_COMPUTERSCIENCEENGINEERINGDEPT_5 = new ol.format.GeoJSON();
var features_COMPUTERSCIENCEENGINEERINGDEPT_5 = format_COMPUTERSCIENCEENGINEERINGDEPT_5.readFeatures(json_COMPUTERSCIENCEENGINEERINGDEPT_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_COMPUTERSCIENCEENGINEERINGDEPT_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMPUTERSCIENCEENGINEERINGDEPT_5.addFeatures(features_COMPUTERSCIENCEENGINEERINGDEPT_5);
var lyr_COMPUTERSCIENCEENGINEERINGDEPT_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMPUTERSCIENCEENGINEERINGDEPT_5, 
                style: style_COMPUTERSCIENCEENGINEERINGDEPT_5,
                popuplayertitle: 'COMPUTER SCIENCE & ENGINEERING DEPT.',
                interactive: true,
                title: '<img src="styles/legend/COMPUTERSCIENCEENGINEERINGDEPT_5.png" /> COMPUTER SCIENCE & ENGINEERING DEPT.'
            });
var format_CRYOGENICENGINEERINGDEPT_6 = new ol.format.GeoJSON();
var features_CRYOGENICENGINEERINGDEPT_6 = format_CRYOGENICENGINEERINGDEPT_6.readFeatures(json_CRYOGENICENGINEERINGDEPT_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_CRYOGENICENGINEERINGDEPT_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CRYOGENICENGINEERINGDEPT_6.addFeatures(features_CRYOGENICENGINEERINGDEPT_6);
var lyr_CRYOGENICENGINEERINGDEPT_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CRYOGENICENGINEERINGDEPT_6, 
                style: style_CRYOGENICENGINEERINGDEPT_6,
                popuplayertitle: 'CRYOGENIC ENGINEERING DEPT.',
                interactive: true,
                title: '<img src="styles/legend/CRYOGENICENGINEERINGDEPT_6.png" /> CRYOGENIC ENGINEERING DEPT.'
            });
var format_GEOLOGYGEOPHYSICSDEPT_7 = new ol.format.GeoJSON();
var features_GEOLOGYGEOPHYSICSDEPT_7 = format_GEOLOGYGEOPHYSICSDEPT_7.readFeatures(json_GEOLOGYGEOPHYSICSDEPT_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_GEOLOGYGEOPHYSICSDEPT_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GEOLOGYGEOPHYSICSDEPT_7.addFeatures(features_GEOLOGYGEOPHYSICSDEPT_7);
var lyr_GEOLOGYGEOPHYSICSDEPT_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GEOLOGYGEOPHYSICSDEPT_7, 
                style: style_GEOLOGYGEOPHYSICSDEPT_7,
                popuplayertitle: 'GEOLOGY & GEOPHYSICS DEPT.',
                interactive: true,
                title: '<img src="styles/legend/GEOLOGYGEOPHYSICSDEPT_7.png" /> GEOLOGY & GEOPHYSICS DEPT.'
            });
var format_MAINBUILDING_8 = new ol.format.GeoJSON();
var features_MAINBUILDING_8 = format_MAINBUILDING_8.readFeatures(json_MAINBUILDING_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_MAINBUILDING_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MAINBUILDING_8.addFeatures(features_MAINBUILDING_8);
var lyr_MAINBUILDING_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MAINBUILDING_8, 
                style: style_MAINBUILDING_8,
                popuplayertitle: 'MAIN BUILDING',
                interactive: true,
                title: '<img src="styles/legend/MAINBUILDING_8.png" /> MAIN BUILDING'
            });
var format_MATHEMATICSDEPT_9 = new ol.format.GeoJSON();
var features_MATHEMATICSDEPT_9 = format_MATHEMATICSDEPT_9.readFeatures(json_MATHEMATICSDEPT_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_MATHEMATICSDEPT_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MATHEMATICSDEPT_9.addFeatures(features_MATHEMATICSDEPT_9);
var lyr_MATHEMATICSDEPT_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MATHEMATICSDEPT_9, 
                style: style_MATHEMATICSDEPT_9,
                popuplayertitle: 'MATHEMATICS DEPT.',
                interactive: true,
                title: '<img src="styles/legend/MATHEMATICSDEPT_9.png" /> MATHEMATICS DEPT.'
            });
var format_MECHANICALENGINEERINGDEPT_10 = new ol.format.GeoJSON();
var features_MECHANICALENGINEERINGDEPT_10 = format_MECHANICALENGINEERINGDEPT_10.readFeatures(json_MECHANICALENGINEERINGDEPT_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_MECHANICALENGINEERINGDEPT_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MECHANICALENGINEERINGDEPT_10.addFeatures(features_MECHANICALENGINEERINGDEPT_10);
var lyr_MECHANICALENGINEERINGDEPT_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MECHANICALENGINEERINGDEPT_10, 
                style: style_MECHANICALENGINEERINGDEPT_10,
                popuplayertitle: 'MECHANICAL ENGINEERING DEPT.',
                interactive: true,
                title: '<img src="styles/legend/MECHANICALENGINEERINGDEPT_10.png" /> MECHANICAL ENGINEERING DEPT.'
            });
var format_NEHRUMUSEUM_11 = new ol.format.GeoJSON();
var features_NEHRUMUSEUM_11 = format_NEHRUMUSEUM_11.readFeatures(json_NEHRUMUSEUM_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_NEHRUMUSEUM_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NEHRUMUSEUM_11.addFeatures(features_NEHRUMUSEUM_11);
var lyr_NEHRUMUSEUM_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NEHRUMUSEUM_11, 
                style: style_NEHRUMUSEUM_11,
                popuplayertitle: 'NEHRU MUSEUM',
                interactive: true,
                title: '<img src="styles/legend/NEHRUMUSEUM_11.png" /> NEHRU MUSEUM'
            });
var format_PHYSICSDEPT_12 = new ol.format.GeoJSON();
var features_PHYSICSDEPT_12 = format_PHYSICSDEPT_12.readFeatures(json_PHYSICSDEPT_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PHYSICSDEPT_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PHYSICSDEPT_12.addFeatures(features_PHYSICSDEPT_12);
var lyr_PHYSICSDEPT_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PHYSICSDEPT_12, 
                style: style_PHYSICSDEPT_12,
                popuplayertitle: 'PHYSICS DEPT.',
                interactive: true,
                title: '<img src="styles/legend/PHYSICSDEPT_12.png" /> PHYSICS DEPT.'
            });
var format_RUBBERTECHNOLOGYDEPT_13 = new ol.format.GeoJSON();
var features_RUBBERTECHNOLOGYDEPT_13 = format_RUBBERTECHNOLOGYDEPT_13.readFeatures(json_RUBBERTECHNOLOGYDEPT_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_RUBBERTECHNOLOGYDEPT_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RUBBERTECHNOLOGYDEPT_13.addFeatures(features_RUBBERTECHNOLOGYDEPT_13);
var lyr_RUBBERTECHNOLOGYDEPT_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RUBBERTECHNOLOGYDEPT_13, 
                style: style_RUBBERTECHNOLOGYDEPT_13,
                popuplayertitle: 'RUBBER TECHNOLOGY DEPT.',
                interactive: true,
                title: '<img src="styles/legend/RUBBERTECHNOLOGYDEPT_13.png" /> RUBBER TECHNOLOGY DEPT.'
            });
var format_SCHOOLOFMANAGEMENT_14 = new ol.format.GeoJSON();
var features_SCHOOLOFMANAGEMENT_14 = format_SCHOOLOFMANAGEMENT_14.readFeatures(json_SCHOOLOFMANAGEMENT_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SCHOOLOFMANAGEMENT_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SCHOOLOFMANAGEMENT_14.addFeatures(features_SCHOOLOFMANAGEMENT_14);
var lyr_SCHOOLOFMANAGEMENT_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SCHOOLOFMANAGEMENT_14, 
                style: style_SCHOOLOFMANAGEMENT_14,
                popuplayertitle: 'SCHOOL OF MANAGEMENT',
                interactive: true,
                title: '<img src="styles/legend/SCHOOLOFMANAGEMENT_14.png" /> SCHOOL OF MANAGEMENT'
            });
var format_SCHOOLOFWATERRESOURCES_15 = new ol.format.GeoJSON();
var features_SCHOOLOFWATERRESOURCES_15 = format_SCHOOLOFWATERRESOURCES_15.readFeatures(json_SCHOOLOFWATERRESOURCES_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SCHOOLOFWATERRESOURCES_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SCHOOLOFWATERRESOURCES_15.addFeatures(features_SCHOOLOFWATERRESOURCES_15);
var lyr_SCHOOLOFWATERRESOURCES_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SCHOOLOFWATERRESOURCES_15, 
                style: style_SCHOOLOFWATERRESOURCES_15,
                popuplayertitle: 'SCHOOL OF WATER RESOURCES',
                interactive: true,
                title: '<img src="styles/legend/SCHOOLOFWATERRESOURCES_15.png" /> SCHOOL OF WATER RESOURCES'
            });
var format_SIRJCBOSELABORATORYCOMPLEX_16 = new ol.format.GeoJSON();
var features_SIRJCBOSELABORATORYCOMPLEX_16 = format_SIRJCBOSELABORATORYCOMPLEX_16.readFeatures(json_SIRJCBOSELABORATORYCOMPLEX_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SIRJCBOSELABORATORYCOMPLEX_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIRJCBOSELABORATORYCOMPLEX_16.addFeatures(features_SIRJCBOSELABORATORYCOMPLEX_16);
var lyr_SIRJCBOSELABORATORYCOMPLEX_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIRJCBOSELABORATORYCOMPLEX_16, 
                style: style_SIRJCBOSELABORATORYCOMPLEX_16,
                popuplayertitle: 'SIR JC BOSE LABORATORY COMPLEX',
                interactive: true,
                title: '<img src="styles/legend/SIRJCBOSELABORATORYCOMPLEX_16.png" /> SIR JC BOSE LABORATORY COMPLEX'
            });
var format_TAGOREOAT_17 = new ol.format.GeoJSON();
var features_TAGOREOAT_17 = format_TAGOREOAT_17.readFeatures(json_TAGOREOAT_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_TAGOREOAT_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TAGOREOAT_17.addFeatures(features_TAGOREOAT_17);
var lyr_TAGOREOAT_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TAGOREOAT_17, 
                style: style_TAGOREOAT_17,
                popuplayertitle: 'TAGORE OAT',
                interactive: true,
                title: '<img src="styles/legend/TAGOREOAT_17.png" /> TAGORE OAT'
            });
var format_SEISMOLOGICALOBSERVATORY_18 = new ol.format.GeoJSON();
var features_SEISMOLOGICALOBSERVATORY_18 = format_SEISMOLOGICALOBSERVATORY_18.readFeatures(json_SEISMOLOGICALOBSERVATORY_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SEISMOLOGICALOBSERVATORY_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SEISMOLOGICALOBSERVATORY_18.addFeatures(features_SEISMOLOGICALOBSERVATORY_18);
var lyr_SEISMOLOGICALOBSERVATORY_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SEISMOLOGICALOBSERVATORY_18, 
                style: style_SEISMOLOGICALOBSERVATORY_18,
                popuplayertitle: 'SEISMOLOGICAL OBSERVATORY',
                interactive: true,
                title: '<img src="styles/legend/SEISMOLOGICALOBSERVATORY_18.png" /> SEISMOLOGICAL OBSERVATORY'
            });
var format_TAKSHASHILACOMPLEX_19 = new ol.format.GeoJSON();
var features_TAKSHASHILACOMPLEX_19 = format_TAKSHASHILACOMPLEX_19.readFeatures(json_TAKSHASHILACOMPLEX_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_TAKSHASHILACOMPLEX_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TAKSHASHILACOMPLEX_19.addFeatures(features_TAKSHASHILACOMPLEX_19);
var lyr_TAKSHASHILACOMPLEX_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TAKSHASHILACOMPLEX_19, 
                style: style_TAKSHASHILACOMPLEX_19,
                popuplayertitle: 'TAKSHASHILA COMPLEX',
                interactive: true,
                title: '<img src="styles/legend/TAKSHASHILACOMPLEX_19.png" /> TAKSHASHILA COMPLEX'
            });
var format_VIKRAMSHILACOMPLEX_20 = new ol.format.GeoJSON();
var features_VIKRAMSHILACOMPLEX_20 = format_VIKRAMSHILACOMPLEX_20.readFeatures(json_VIKRAMSHILACOMPLEX_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_VIKRAMSHILACOMPLEX_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIKRAMSHILACOMPLEX_20.addFeatures(features_VIKRAMSHILACOMPLEX_20);
var lyr_VIKRAMSHILACOMPLEX_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIKRAMSHILACOMPLEX_20, 
                style: style_VIKRAMSHILACOMPLEX_20,
                popuplayertitle: 'VIKRAMSHILA COMPLEX',
                interactive: true,
                title: '<img src="styles/legend/VIKRAMSHILACOMPLEX_20.png" /> VIKRAMSHILA COMPLEX'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ARCHITECTUREDEPT_1.setVisible(true);lyr_AUDITORIUM_2.setVisible(true);lyr_CHEMISTRYDEPT_3.setVisible(true);lyr_CIVILENGINEERINGDEPT_4.setVisible(true);lyr_COMPUTERSCIENCEENGINEERINGDEPT_5.setVisible(true);lyr_CRYOGENICENGINEERINGDEPT_6.setVisible(true);lyr_GEOLOGYGEOPHYSICSDEPT_7.setVisible(true);lyr_MAINBUILDING_8.setVisible(true);lyr_MATHEMATICSDEPT_9.setVisible(true);lyr_MECHANICALENGINEERINGDEPT_10.setVisible(true);lyr_NEHRUMUSEUM_11.setVisible(true);lyr_PHYSICSDEPT_12.setVisible(true);lyr_RUBBERTECHNOLOGYDEPT_13.setVisible(true);lyr_SCHOOLOFMANAGEMENT_14.setVisible(true);lyr_SCHOOLOFWATERRESOURCES_15.setVisible(true);lyr_SIRJCBOSELABORATORYCOMPLEX_16.setVisible(true);lyr_TAGOREOAT_17.setVisible(true);lyr_SEISMOLOGICALOBSERVATORY_18.setVisible(true);lyr_TAKSHASHILACOMPLEX_19.setVisible(true);lyr_VIKRAMSHILACOMPLEX_20.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ARCHITECTUREDEPT_1,lyr_AUDITORIUM_2,lyr_CHEMISTRYDEPT_3,lyr_CIVILENGINEERINGDEPT_4,lyr_COMPUTERSCIENCEENGINEERINGDEPT_5,lyr_CRYOGENICENGINEERINGDEPT_6,lyr_GEOLOGYGEOPHYSICSDEPT_7,lyr_MAINBUILDING_8,lyr_MATHEMATICSDEPT_9,lyr_MECHANICALENGINEERINGDEPT_10,lyr_NEHRUMUSEUM_11,lyr_PHYSICSDEPT_12,lyr_RUBBERTECHNOLOGYDEPT_13,lyr_SCHOOLOFMANAGEMENT_14,lyr_SCHOOLOFWATERRESOURCES_15,lyr_SIRJCBOSELABORATORYCOMPLEX_16,lyr_TAGOREOAT_17,lyr_SEISMOLOGICALOBSERVATORY_18,lyr_TAKSHASHILACOMPLEX_19,lyr_VIKRAMSHILACOMPLEX_20];
lyr_ARCHITECTUREDEPT_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_AUDITORIUM_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_CHEMISTRYDEPT_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_CIVILENGINEERINGDEPT_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_COMPUTERSCIENCEENGINEERINGDEPT_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_CRYOGENICENGINEERINGDEPT_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_GEOLOGYGEOPHYSICSDEPT_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_MAINBUILDING_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_MATHEMATICSDEPT_9.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_MECHANICALENGINEERINGDEPT_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_NEHRUMUSEUM_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_PHYSICSDEPT_12.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_RUBBERTECHNOLOGYDEPT_13.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_SCHOOLOFMANAGEMENT_14.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_SCHOOLOFWATERRESOURCES_15.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_SIRJCBOSELABORATORYCOMPLEX_16.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_TAGOREOAT_17.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_SEISMOLOGICALOBSERVATORY_18.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_TAKSHASHILACOMPLEX_19.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_VIKRAMSHILACOMPLEX_20.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_ARCHITECTUREDEPT_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_AUDITORIUM_2.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_CHEMISTRYDEPT_3.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_CIVILENGINEERINGDEPT_4.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_COMPUTERSCIENCEENGINEERINGDEPT_5.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_CRYOGENICENGINEERINGDEPT_6.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_GEOLOGYGEOPHYSICSDEPT_7.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_MAINBUILDING_8.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_MATHEMATICSDEPT_9.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_MECHANICALENGINEERINGDEPT_10.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_NEHRUMUSEUM_11.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_PHYSICSDEPT_12.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_RUBBERTECHNOLOGYDEPT_13.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_SCHOOLOFMANAGEMENT_14.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_SCHOOLOFWATERRESOURCES_15.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_SIRJCBOSELABORATORYCOMPLEX_16.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_TAGOREOAT_17.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_SEISMOLOGICALOBSERVATORY_18.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_TAKSHASHILACOMPLEX_19.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_VIKRAMSHILACOMPLEX_20.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', });
lyr_ARCHITECTUREDEPT_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_AUDITORIUM_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_CHEMISTRYDEPT_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_CIVILENGINEERINGDEPT_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_COMPUTERSCIENCEENGINEERINGDEPT_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_CRYOGENICENGINEERINGDEPT_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_GEOLOGYGEOPHYSICSDEPT_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_MAINBUILDING_8.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_MATHEMATICSDEPT_9.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_MECHANICALENGINEERINGDEPT_10.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_NEHRUMUSEUM_11.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_PHYSICSDEPT_12.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_RUBBERTECHNOLOGYDEPT_13.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_SCHOOLOFMANAGEMENT_14.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_SCHOOLOFWATERRESOURCES_15.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_SIRJCBOSELABORATORYCOMPLEX_16.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_TAGOREOAT_17.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_SEISMOLOGICALOBSERVATORY_18.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_TAKSHASHILACOMPLEX_19.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_VIKRAMSHILACOMPLEX_20.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_VIKRAMSHILACOMPLEX_20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});