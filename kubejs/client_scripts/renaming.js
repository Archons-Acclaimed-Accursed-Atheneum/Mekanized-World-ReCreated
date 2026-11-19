ClientEvents.lang('en_us', event => {
  var createItems = [
    'casing', 'funnel', 'tunnel', 'table_cloth', 'door',
    'ladder', 'bars', 'scaffolding'
  ]

  for (var item of createItems) {
    event.add('block.create.andesite_' + item, 'Igneous ' + item.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' '))
    event.add('item.create.andesite_' + item, 'Igneous ' + item.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' '))
  }

  var casingItems = [
    'cogwheel', 'large_cogwheel', 'fluid_pipe', 'mechanical_pump',
    'smart_fluid_pipe', 'fluid_tank', 'steam_engine', 'item_drain',
    'fluid_valve', 'valve_handle', 'hose_pulley',
    'portable_fluid_interface', 'steam_whistle', 'spout'
  ]

  for (var item of casingItems) {
    event.add('block.createcasing.andesite_' + item, 'Igneous ' + item.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' '))
    event.add('item.createcasing.andesite_' + item, 'Igneous ' + item.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' '))
  }


  event.renameItem('kubejs:unsaponified_cholesterol_ampule', '&[unsaponified_cholesterol]Unsaponified Cholesterol §rAmpule')
  event.renameItem('kubejs:cholesterol_wax', '&[cholesterol]Cholesterol Wax')
  event.renameItem('createcasing:andesite_automatic_clutch', 'Igneous Automatic Clutch')
  event.renameItem('createcasing:andesite_configurable_gearbox', 'Igneous Configurable Gearbox')
  event.renameItem('createdieselgenerators:andesite_girder', 'Igneous Girder')
})